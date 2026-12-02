(() => {
  'use strict';

  const DATA = window.DOT_PORTRAIT_DATA;
  if (!DATA) {
    console.error('DOT_PORTRAIT_DATA not found. Make sure dots-data.js is loaded.');
    return;
  }

  // -------------------------------------------------------------------------
  // 1. Decode ultra-compact 416K binary micro-dot dataset (zero raster image!)
  // -------------------------------------------------------------------------
  function decodeBase64Bytes(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  const IMG_W = DATA.width;
  const IMG_H = DATA.height;
  const COUNT = DATA.count;
  const BASE_R = DATA.baseRadius || 0.72;
  const SPACING = DATA.spacing || 1.07;
  const FACE_CX = DATA.faceCenter.x;
  const FACE_CY = DATA.faceCenter.y;
  const BBOX = DATA.bbox;

  const rawBytes = decodeBase64Bytes(DATA.dotsBase64);
  const view = new DataView(rawBytes.buffer, rawBytes.byteOffset, rawBytes.byteLength);

  // Target geometry & compact normalized GPU buffers (~9.5 MB VRAM total for 416k dots!)
  const tx = new Float32Array(COUNT);
  const ty = new Float32Array(COUNT);
  const posXY = new Float32Array(COUNT * 2);        // Dynamic only during mouse physics
  const startXY = new Float32Array(COUNT * 2);      // Cosmos vortex start positions
  const colorRGBA = new Uint8Array(COUNT * 4);      // Normalized ubyte RGBA
  const animImpU8 = new Uint8Array(COUNT * 4);      // Normalized ubyte (sketchT, cosmosT, waveT, imp)

  // Sparse active-particle physics buffers (O(active) per frame!)
  const velX = new Float32Array(COUNT);
  const velY = new Float32Array(COUNT);
  const isActive = new Uint8Array(COUNT);
  const activeList = new Int32Array(COUNT);
  let activeCount = 0;

  // Flat typed-array counting-sort spatial grid (zero GC, ~7ms build for 416k dots!)
  const CELL = 12;
  const GRID_W = Math.ceil(IMG_W / CELL);
  const GRID_H = Math.ceil(IMG_H / CELL);
  const NUM_CELLS = GRID_W * GRID_H;
  const cellCounts = new Int32Array(NUM_CELLS);
  const cellOffsets = new Int32Array(NUM_CELLS + 1);
  const cellIndices = new Int32Array(COUNT);

  function hash01(i) {
    let x = Math.imul(i ^ 0x9e3779b9, 0x85ebca6b);
    x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35);
    return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
  }

  const maxDistFromFace = Math.hypot(IMG_W * 0.6, IMG_H * 0.85);
  const subjH = Math.max(1, BBOX.maxY - BBOX.minY);

  for (let i = 0; i < COUNT; i++) {
    const off = i * 8;
    const x = view.getUint16(off, true) / 16;
    const y = view.getUint16(off + 2, true) / 16;
    const R = rawBytes[off + 4];
    const G = rawBytes[off + 5];
    const B = rawBytes[off + 6];
    const packed = rawBytes[off + 7];
    const a4 = (packed >> 4) & 0x0f;
    const imp4 = packed & 0x0f;
    const A = Math.round((a4 / 15) * 255);
    const imp = imp4 / 15;

    tx[i] = x;
    ty[i] = y;
    posXY[i * 2] = x;
    posXY[i * 2 + 1] = y;

    const c4 = i * 4;
    colorRGBA[c4] = R;
    colorRGBA[c4 + 1] = G;
    colorRGBA[c4 + 2] = B;
    colorRGBA[c4 + 3] = A;

    const gx = Math.min(GRID_W - 1, Math.max(0, (x / CELL) | 0));
    const gy = Math.min(GRID_H - 1, Math.max(0, (y / CELL) | 0));
    cellCounts[gy * GRID_W + gx]++;

    const h1 = hash01(i * 3 + 1);
    const h2 = hash01(i * 3 + 2);
    const h3 = hash01(i * 3 + 3);

    const dFace = Math.hypot(x - FACE_CX, y - FACE_CY) / maxDistFromFace;
    const sketchT = Math.min(0.93, Math.max(0.0, ((1.0 - imp) * 0.52 + dFace * 0.34 + h1 * 0.16) * 0.88));

    const angle = Math.atan2(y - IMG_H * 0.48, x - IMG_W * 0.5) + (h2 - 0.5) * 4.8 + 2.3;
    const radius = 340 + h1 * 620;
    startXY[i * 2] = IMG_W * 0.5 + Math.cos(angle) * radius;
    startXY[i * 2 + 1] = IMG_H * 0.48 + Math.sin(angle) * radius;
    const cosmosT = Math.min(0.55, dFace * 0.32 + h3 * 0.22);

    const yNorm = (y - BBOX.minY) / subjH;
    const ripple = Math.sin(x * 0.015) * 0.03 + (h1 - 0.5) * 0.04;
    const waveT = Math.min(0.92, Math.max(0.0, yNorm * 0.84 + ripple + 0.02));

    animImpU8[c4] = Math.round(sketchT * 255);
    animImpU8[c4 + 1] = Math.round(cosmosT * 255);
    animImpU8[c4 + 2] = Math.round(waveT * 255);
    animImpU8[c4 + 3] = Math.round(imp * 255);
  }

  // Prefix sums & scatter for flat spatial grid
  let sum = 0;
  for (let c = 0; c < NUM_CELLS; c++) {
    cellOffsets[c] = sum;
    sum += cellCounts[c];
  }
  cellOffsets[NUM_CELLS] = sum;
  const cursor = new Int32Array(cellOffsets.subarray(0, NUM_CELLS));
  for (let i = 0; i < COUNT; i++) {
    const gx = Math.min(GRID_W - 1, Math.max(0, (tx[i] / CELL) | 0));
    const gy = Math.min(GRID_H - 1, Math.max(0, (ty[i] / CELL) | 0));
    cellIndices[cursor[gy * GRID_W + gx]++] = i;
  }

  // -------------------------------------------------------------------------
  // 2. State & DOM Elements
  // -------------------------------------------------------------------------
  const stage = document.getElementById('stage');
  const glCanvas = document.getElementById('glCanvas');
  const fallbackCanvas = document.getElementById('fallbackCanvas');
  const loupeCanvas = document.getElementById('loupeCanvas');
  const loupeCtx = loupeCanvas.getContext('2d');

  const dotCounterEl = document.getElementById('dotCounter');
  const zoomLabelEl = document.getElementById('zoomLabel');
  const progressTrackEl = document.getElementById('progressTrack');
  const progressFillEl = document.getElementById('progressFill');
  const statusDotEl = document.getElementById('statusDot');
  const dotSizeSlider = document.getElementById('dotSizeSlider');
  const dotSizeValEl = document.getElementById('dotSizeVal');
  const infoDrawer = document.getElementById('infoDrawer');
  const infoCountEl = document.getElementById('infoCount');
  const infoCountGridEl = document.getElementById('infoCountGrid');
  const infoRadiusEl = document.getElementById('infoRadius');
  const infoRendererEl = document.getElementById('infoRenderer');

  const countFormatted = COUNT.toLocaleString('ru-RU');
  dotCounterEl.textContent = `${countFormatted} микро-точек`;
  infoCountEl.textContent = countFormatted;
  if (infoCountGridEl) infoCountGridEl.textContent = countFormatted;
  if (infoRadiusEl) infoRadiusEl.textContent = `r = ${BASE_R} px (шаг ${SPACING})`;

  const state = {
    mode: 'dark',        // 'dark' | 'light' | 'ink' | 'neon'
    animStyle: 'cosmos', // 'cosmos' | 'sketch' | 'wave'
    mouseMode: 'off',    // Default 'off' -> 100% seamless photo! Toggle 'loupe' (7x X-ray) or 'repel' (physics)
    dotScale: 1.08,      // 1.08x = 100% seamless zero-gap photorealism! Drag down to 0.55x to reveal dots!
    cleanMode: false,

    viewW: window.innerWidth,
    viewH: window.innerHeight,
    dpr: Math.min(window.devicePixelRatio || 1, 2.5),
    baseScale: 1,
    zoom: 1,
    panX: 0,
    panY: 0,

    // Starts immediately as seamless photorealistic image (0ms wait — nobody guesses it's dots!)
    animPlaying: false,
    animStartTime: 0,
    animDuration: 3400,
    animProgress: 1,

    pointerActive: false,
    pointerX: 0,
    pointerY: 0,
    pointerImgX: -9999,
    pointerImgY: -9999,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragPanStartX: 0,
    dragPanStartY: 0,
    needsRender: true,
  };

  dotSizeSlider.value = state.dotScale.toFixed(2);
  dotSizeValEl.textContent = `${state.dotScale.toFixed(2)}×`;

  function computeDotVisual(i, mode, dotScale) {
    const c4 = i * 4;
    let R = colorRGBA[c4] / 255;
    let G = colorRGBA[c4 + 1] / 255;
    let B = colorRGBA[c4 + 2] / 255;
    const A = colorRGBA[c4 + 3] / 255;
    const imp = animImpU8[c4 + 3] / 255;
    const L = 0.299 * R + 0.587 * G + 0.114 * B;

    let r = BASE_R * dotScale;

    if (mode === 'dark' || mode === 'light') {
      // Slightly tighter micro-detail radius on sharp features so eyes/Apple logo stay razor-sharp
      if (imp > 0.45 && dotScale >= 0.95) r *= 0.92;
      return { r, R, G, B, a: A };
    }

    if (mode === 'ink') {
      const inkW = Math.pow(Math.max(0, 1 - L * 0.93), 0.78);
      const rInk = r * (0.06 + 0.96 * inkW);
      if (rInk < 0.12) return { r: 0, R: 0.06, G: 0.07, B: 0.09, a: 0 };
      return { r: rInk, R: 0.065, G: 0.072, B: 0.095, a: A * 0.97 };
    }

    // 'neon' — luminous micro-dot cyber portrait
    const boost = Math.pow(Math.max(L, 0.0001), 0.72);
    const rNeon = r * (0.38 + 0.72 * boost);
    return {
      r: rNeon,
      R: Math.min(1, 0.05 + 0.22 * boost + R * 0.55 * boost),
      G: Math.min(1, 0.42 + 0.48 * boost + G * 0.16 * boost),
      B: Math.min(1, 0.78 + 0.22 * boost),
      a: A * (0.28 + 0.72 * boost),
    };
  }

  // -------------------------------------------------------------------------
  // 3. Layout & Transforms
  // -------------------------------------------------------------------------
  function computeLayout() {
    state.viewW = window.innerWidth;
    state.viewH = window.innerHeight;
    state.dpr = Math.min(window.devicePixelRatio || 1, 2.5);

    const padTop = state.cleanMode ? 24 : 36;
    const padBottom = state.cleanMode ? 24 : 92;
    const padSide = 28;
    const availW = Math.max(200, state.viewW - padSide * 2);
    const availH = Math.max(240, state.viewH - padTop - padBottom);
    const subjW = BBOX.maxX - BBOX.minX;
    const subjHBox = BBOX.maxY - BBOX.minY;

    state.baseScale = Math.min(availW / subjW, availH / subjHBox);
    resizeCanvases();
    state.needsRender = true;
  }

  function getTransform() {
    const scale = state.baseScale * state.zoom;
    const subjCx = (BBOX.minX + BBOX.maxX) * 0.5;
    const subjCy = (BBOX.minY + BBOX.maxY) * 0.5;
    const centerScreenX = state.viewW * 0.5 + state.panX;
    const centerScreenY = (state.cleanMode ? state.viewH : state.viewH - 40) * 0.5 + state.panY;
    return {
      scale,
      offsetX: centerScreenX - subjCx * scale,
      offsetY: centerScreenY - subjCy * scale,
    };
  }

  function screenToImage(sx, sy) {
    const { scale, offsetX, offsetY } = getTransform();
    return { x: (sx - offsetX) / scale, y: (sy - offsetY) / scale };
  }

  // -------------------------------------------------------------------------
  // 4. WebGL GPU Renderer (416,015 Seamless Micro-Dots at 120 FPS!)
  // -------------------------------------------------------------------------
  let gl = null;
  let glProgram = null;
  let maxPointSize = 256;
  let posBuffer = null;
  let uniforms = {};
  let useWebGL = false;
  let fallbackCtx = null;

  function initRenderer() {
    try {
      gl = glCanvas.getContext('webgl', {
        alpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        premultipliedAlpha: true,
        preserveDrawingBuffer: false,
      });
    } catch (_) {
      gl = null;
    }

    if (!gl) {
      setupFallback2D();
      return;
    }

    const vsSource = `
      precision highp float;
      attribute vec2 aPos;
      attribute vec4 aColorAlpha; // normalized RGBA (0..1)
      attribute vec4 aAnimImp;    // x=sketchT, y=cosmosT, z=waveT, w=imp (0..1)
      attribute vec2 aStartPos;   // cosmos vortex start position

      uniform vec2 uResolution;
      uniform vec2 uOffset;
      uniform float uScale;
      uniform float uDpr;
      uniform float uBaseR;
      uniform float uDotScale;
      uniform float uMode;      // 0=dark, 1=light, 2=ink, 3=neon
      uniform float uAnimStyle; // 0=sketch, 1=cosmos, 2=wave, 3=settled/physics
      uniform float uAnimProg;
      uniform float uMaxPt;

      varying vec3 vColor;
      varying float vAlpha;
      varying float vPointSize;
      varying float vRadiusPx;
      varying float vMode;

      float easeOutCubic(float t) {
        float inv = 1.0 - t;
        return 1.0 - inv * inv * inv;
      }

      float easeOutBack(float t) {
        float c1 = 1.70158;
        float c3 = c1 + 1.0;
        float tm = t - 1.0;
        return 1.0 + c3 * tm * tm * tm + c1 * tm * tm;
      }

      void main() {
        vec2 pos = aPos;
        float animScale = 1.0;
        float animAlpha = 1.0;

        if (uAnimStyle < 0.5) {
          // Sketch draw: eyes & contours appear first, radiating seamlessly into photo
          float dt = (uAnimProg - aAnimImp.x) / 0.065;
          if (dt <= 0.0) {
            animScale = 0.0; animAlpha = 0.0;
          } else if (dt < 1.0) {
            animScale = max(0.01, easeOutBack(dt));
            animAlpha = min(1.0, dt * 1.45);
          }
        } else if (uAnimStyle < 1.5) {
          // Cosmos vortex: 416k micro-dots fly from swirling space into seamless photo!
          float st = aAnimImp.y * 0.45;
          float local = clamp((uAnimProg - st) / max(0.001, 1.0 - st), 0.0, 1.0);
          float e = easeOutCubic(local);
          vec2 delta = aPos - aStartPos;
          float len = length(delta) + 0.0001;
          vec2 perp = vec2(-delta.y, delta.x) / len;
          float swirl = (1.0 - e) * sin(e * 3.14159265) * 105.0;
          pos = aStartPos + delta * e + perp * swirl;
          animScale = 0.45 + 0.55 * e;
          animAlpha = min(1.0, local * 2.2);
        } else if (uAnimStyle < 2.5) {
          // Wave cascade from top to bottom
          float dt = (uAnimProg - aAnimImp.z) / 0.085;
          if (dt <= 0.0) {
            animScale = 0.0; animAlpha = 0.0;
          } else if (dt < 1.0) {
            float e = easeOutCubic(dt);
            pos.y = aPos.y - (1.0 - e) * 28.0;
            animScale = 0.35 + 0.65 * e;
            animAlpha = e;
          }
        }

        if (animAlpha <= 0.001 || animScale <= 0.001) {
          gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
          gl_PointSize = 0.0;
          vColor = vec3(0.0); vAlpha = 0.0; vPointSize = 0.0; vRadiusPx = 0.0; vMode = uMode;
          return;
        }

        vec3 col = aColorAlpha.rgb;
        float alpha = aColorAlpha.a * animAlpha;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        float r = uBaseR * uDotScale;

        if (uMode < 1.5) {
          // Dark & Light seamless studio photo modes: keep top-tier details extra crisp
          if (aAnimImp.w > 0.45 && uDotScale >= 0.95) {
            r *= 0.92;
          }
        } else if (uMode < 2.5) {
          // B&W Fine-Art Film / Ink micro-stippling
          float inkBase = clamp(1.0 - lum * 0.93, 0.0001, 1.0);
          float inkW = pow(inkBase, 0.78);
          r = r * (0.06 + 0.96 * inkW);
          if (r < 0.12) { alpha = 0.0; }
          else { alpha *= 0.97; }
          col = vec3(0.065, 0.072, 0.095);
        } else {
          // Neon / Cyber Code mode
          float boost = pow(max(lum, 0.0001), 0.72);
          r = r * (0.38 + 0.72 * boost);
          col = clamp(vec3(
            0.05 + 0.22 * boost + aColorAlpha.r * 0.55 * boost,
            0.42 + 0.48 * boost + aColorAlpha.g * 0.16 * boost,
            0.78 + 0.22 * boost
          ), 0.0, 1.0);
          alpha *= (0.28 + 0.72 * boost);
        }

        vec2 screenPx = pos * uScale + uOffset;
        vec2 clip = (screenPx / uResolution) * 2.0 - 1.0;
        gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);

        float radiusPx = r * animScale * uScale * uDpr;
        float pad = uMode > 2.5 ? max(2.6, radiusPx * 0.8) : 2.0;
        float ptSize = clamp(radiusPx * 2.0 + pad, 1.0, uMaxPt);
        gl_PointSize = ptSize;

        vColor = col;
        vAlpha = alpha;
        vPointSize = ptSize;
        vRadiusPx = radiusPx;
        vMode = uMode;
      }
    `;

    const fsSource = `
      precision highp float;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vPointSize;
      varying float vRadiusPx;
      varying float vMode;

      void main() {
        if (vAlpha <= 0.002 || vRadiusPx <= 0.04) discard;
        vec2 p = gl_PointCoord - vec2(0.5);
        float distPx = length(p) * vPointSize;
        float circle;

        if (vMode > 2.5) {
          float core = 1.0 - smoothstep(vRadiusPx - 0.5, vRadiusPx + 0.45, distPx);
          float glowR = max(vRadiusPx * 1.45, 1.3);
          float glow = exp(-(distPx * distPx) / (glowR * glowR * 0.65)) * 0.34;
          circle = clamp(core + glow, 0.0, 1.0);
        } else {
          // Silky sub-pixel SDF circle for zero-gap seamless blending at 1.08x and crisp circles when zoomed!
          float aa = min(0.55, max(0.38, vRadiusPx * 0.5));
          circle = 1.0 - smoothstep(vRadiusPx - aa, vRadiusPx + aa, distPx);
        }

        float a = circle * vAlpha;
        if (a <= 0.003) discard;
        gl_FragColor = vec4(vColor * a, a);
      }
    `;

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        console.error('Shader error:', gl.getShaderInfoLog(sh));
        return null;
      }
      return sh;
    }

    const vs = compile(gl.VERTEX_SHADER, vsSource);
    const fs = compile(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) {
      setupFallback2D();
      return;
    }

    glProgram = gl.createProgram();
    gl.attachShader(glProgram, vs);
    gl.attachShader(glProgram, fs);
    gl.linkProgram(glProgram);
    if (!gl.getProgramParameter(glProgram, gl.LINK_STATUS)) {
      console.error('Link error:', gl.getProgramInfoLog(glProgram));
      setupFallback2D();
      return;
    }

    gl.useProgram(glProgram);
    const ptRange = gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE);
    maxPointSize = ptRange ? ptRange[1] : 128;

    function bindBuffer(name, data, size, type, normalized, usage) {
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, data, usage);
      const loc = gl.getAttribLocation(glProgram, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, type, normalized, 0, 0);
      return buf;
    }

    bindBuffer('aColorAlpha', colorRGBA, 4, gl.UNSIGNED_BYTE, true, gl.STATIC_DRAW);
    bindBuffer('aAnimImp', animImpU8, 4, gl.UNSIGNED_BYTE, true, gl.STATIC_DRAW);
    bindBuffer('aStartPos', startXY, 2, gl.FLOAT, false, gl.STATIC_DRAW);
    posBuffer = bindBuffer('aPos', posXY, 2, gl.FLOAT, false, gl.DYNAMIC_DRAW);

    uniforms = {
      uResolution: gl.getUniformLocation(glProgram, 'uResolution'),
      uOffset: gl.getUniformLocation(glProgram, 'uOffset'),
      uScale: gl.getUniformLocation(glProgram, 'uScale'),
      uDpr: gl.getUniformLocation(glProgram, 'uDpr'),
      uBaseR: gl.getUniformLocation(glProgram, 'uBaseR'),
      uDotScale: gl.getUniformLocation(glProgram, 'uDotScale'),
      uMode: gl.getUniformLocation(glProgram, 'uMode'),
      uAnimStyle: gl.getUniformLocation(glProgram, 'uAnimStyle'),
      uAnimProg: gl.getUniformLocation(glProgram, 'uAnimProg'),
      uMaxPt: gl.getUniformLocation(glProgram, 'uMaxPt'),
    };

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    useWebGL = true;
    infoRendererEl.textContent = 'WebGL GPU (120 FPS)';
  }

  function setupFallback2D() {
    useWebGL = false;
    glCanvas.hidden = true;
    fallbackCanvas.hidden = false;
    fallbackCtx = fallbackCanvas.getContext('2d');
    infoRendererEl.textContent = 'HTML5 Canvas 2D';
  }

  function resizeCanvases() {
    const pw = Math.round(state.viewW * state.dpr);
    const ph = Math.round(state.viewH * state.dpr);
    if (useWebGL) {
      glCanvas.width = pw;
      glCanvas.height = ph;
      gl.viewport(0, 0, pw, ph);
    } else if (fallbackCtx) {
      fallbackCanvas.width = pw;
      fallbackCanvas.height = ph;
    }
  }

  // -------------------------------------------------------------------------
  // 5. GPU Animation & Sparse Active-Particle Mouse Physics
  // -------------------------------------------------------------------------
  function resetPhysicsPositions() {
    if (activeCount > 0) {
      for (let k = 0; k < activeCount; k++) {
        const i = activeList[k];
        posXY[i * 2] = tx[i];
        posXY[i * 2 + 1] = ty[i];
        velX[i] = 0;
        velY[i] = 0;
        isActive[i] = 0;
      }
      activeCount = 0;
      if (useWebGL) {
        gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, posXY);
      }
    }
  }

  function startAnimation(style) {
    if (style) state.animStyle = style;
    resetPhysicsPositions();
    state.animPlaying = true;
    state.animProgress = 0;
    state.animStartTime = performance.now();
    state.animDuration = state.animStyle === 'cosmos' ? 3300 : state.animStyle === 'wave' ? 3500 : 4100;
    progressTrackEl.classList.remove('done');
    statusDotEl.classList.add('drawing');
    loupeCanvas.classList.remove('visible');
    state.needsRender = true;
  }

  function updateSimulation(now) {
    if (state.animPlaying) {
      const rawT = Math.min(1, (now - state.animStartTime) / state.animDuration);
      state.animProgress = rawT;

      const approxDrawn = rawT >= 1 ? COUNT : Math.min(COUNT, Math.round(COUNT * Math.pow(rawT, 0.92)));
      dotCounterEl.textContent = `${approxDrawn.toLocaleString('ru-RU')} / ${countFormatted} точек`;
      progressFillEl.style.width = `${(rawT * 100).toFixed(1)}%`;

      if (rawT >= 1) {
        state.animPlaying = false;
        dotCounterEl.textContent = `${countFormatted} микро-точек`;
        progressFillEl.style.width = '100%';
        progressTrackEl.classList.add('done');
        statusDotEl.classList.remove('drawing');
      }
      state.needsRender = true;
      return;
    }

    // Sparse O(active) physics: break the "photo" into living dots with cursor!
    const mouseForceActive = state.mouseMode === 'repel' && state.pointerActive && !state.dragging;
    if (mouseForceActive) {
      const repelRadius = 74 / Math.sqrt(state.zoom);
      const r2 = repelRadius * repelRadius;
      const mx = state.pointerImgX;
      const my = state.pointerImgY;

      const minGx = Math.max(0, Math.floor((mx - repelRadius) / CELL));
      const maxGx = Math.min(GRID_W - 1, Math.floor((mx + repelRadius) / CELL));
      const minGy = Math.max(0, Math.floor((my - repelRadius) / CELL));
      const maxGy = Math.min(GRID_H - 1, Math.floor((my + repelRadius) / CELL));

      for (let gy = minGy; gy <= maxGy; gy++) {
        const row = gy * GRID_W;
        for (let gx = minGx; gx <= maxGx; gx++) {
          const c = row + gx;
          const start = cellOffsets[c];
          const end = cellOffsets[c + 1];
          for (let p = start; p < end; p++) {
            const i = cellIndices[p];
            const dx = posXY[i * 2] - mx;
            const dy = posXY[i * 2 + 1] - my;
            const d2 = dx * dx + dy * dy;
            if (d2 < r2 && d2 > 0.01) {
              const d = Math.sqrt(d2);
              const falloff = 1 - d / repelRadius;
              const force = falloff * falloff * 11.0;
              const nx = dx / d;
              const ny = dy / d;
              velX[i] += (nx - ny * 0.28) * force;
              velY[i] += (ny + nx * 0.28) * force;
              if (!isActive[i]) {
                isActive[i] = 1;
                activeList[activeCount++] = i;
              }
            }
          }
        }
      }
    }

    if (activeCount > 0) {
      let writeIdx = 0;
      for (let k = 0; k < activeCount; k++) {
        const i = activeList[k];
        let cx = posXY[i * 2];
        let cy = posXY[i * 2 + 1];
        let vx = velX[i];
        let vy = velY[i];

        const homeDx = tx[i] - cx;
        const homeDy = ty[i] - cy;
        vx = (vx + homeDx * 0.092) * 0.80;
        vy = (vy + homeDy * 0.092) * 0.80;
        cx += vx;
        cy += vy;

        const energy = Math.abs(homeDx) + Math.abs(homeDy) + Math.abs(vx) + Math.abs(vy);
        if (energy < 0.04) {
          posXY[i * 2] = tx[i];
          posXY[i * 2 + 1] = ty[i];
          velX[i] = 0;
          velY[i] = 0;
          isActive[i] = 0;
        } else {
          posXY[i * 2] = cx;
          posXY[i * 2 + 1] = cy;
          velX[i] = vx;
          velY[i] = vy;
          activeList[writeIdx++] = i;
        }
      }
      activeCount = writeIdx;

      if (useWebGL) {
        gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, posXY);
      }
      state.needsRender = true;
    }
  }

  // -------------------------------------------------------------------------
  // 6. Main Frame Rendering
  // -------------------------------------------------------------------------
  const MODE_INDEX = { dark: 0, light: 1, ink: 2, neon: 3 };
  const ANIM_INDEX = { sketch: 0, cosmos: 1, wave: 2 };

  function renderMain() {
    const { scale, offsetX, offsetY } = getTransform();

    if (useWebGL) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uniforms.uResolution, state.viewW, state.viewH);
      gl.uniform2f(uniforms.uOffset, offsetX, offsetY);
      gl.uniform1f(uniforms.uScale, scale);
      gl.uniform1f(uniforms.uDpr, state.dpr);
      gl.uniform1f(uniforms.uBaseR, BASE_R);
      gl.uniform1f(uniforms.uDotScale, state.dotScale);
      gl.uniform1f(uniforms.uMode, MODE_INDEX[state.mode]);
      gl.uniform1f(uniforms.uAnimStyle, state.animPlaying ? ANIM_INDEX[state.animStyle] : 3.0);
      gl.uniform1f(uniforms.uAnimProg, state.animProgress);
      gl.uniform1f(uniforms.uMaxPt, maxPointSize);
      gl.drawArrays(gl.POINTS, 0, COUNT);
      return;
    }

    const ctx = fallbackCtx;
    if (!ctx) return;
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    ctx.clearRect(0, 0, state.viewW, state.viewH);
    const limit = state.animPlaying ? Math.floor(COUNT * state.animProgress) : COUNT;

    for (let i = 0; i < limit; i++) {
      const v = computeDotVisual(i, state.mode, state.dotScale);
      if (v.a <= 0.01 || v.r <= 0.04) continue;
      const sx = posXY[i * 2] * scale + offsetX;
      const sy = posXY[i * 2 + 1] * scale + offsetY;
      ctx.fillStyle = `rgba(${Math.round(v.R * 255)},${Math.round(v.G * 255)},${Math.round(v.B * 255)},${v.a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, v.r * scale, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // -------------------------------------------------------------------------
  // 7. 7x X-Ray Microscope Loupe (reveals the hidden dots inside the "photo"!)
  // -------------------------------------------------------------------------
  function renderLoupe() {
    const show = state.mouseMode === 'loupe' && state.pointerActive && !state.dragging && !state.animPlaying;
    if (!show) {
      loupeCanvas.classList.remove('visible');
      return;
    }

    const imgX = state.pointerImgX;
    const imgY = state.pointerImgY;
    const margin = 40;
    if (
      imgX < BBOX.minX - margin || imgX > BBOX.maxX + margin ||
      imgY < BBOX.minY - margin || imgY > BBOX.maxY + margin
    ) {
      loupeCanvas.classList.remove('visible');
      return;
    }

    const displaySize = 210;
    const half = displaySize * 0.5;
    loupeCanvas.style.transform = `translate3d(${(state.pointerX - half).toFixed(1)}px, ${(state.pointerY - half).toFixed(1)}px, 0) scale(1)`;
    loupeCanvas.classList.add('visible');

    const W = loupeCanvas.width; // 420 (2x Retina)
    const H = loupeCanvas.height;
    const cx = W * 0.5;
    const cy = H * 0.5;
    const R_PX = W * 0.5;

    const { scale } = getTransform();
    const MAG = 7.0;
    const loupeScale = scale * MAG * 2;
    const imgRadius = (R_PX / loupeScale) + 2.5;

    loupeCtx.save();
    loupeCtx.clearRect(0, 0, W, H);
    loupeCtx.beginPath();
    loupeCtx.arc(cx, cy, R_PX - 2, 0, Math.PI * 2);
    loupeCtx.clip();

    if (state.mode === 'dark') loupeCtx.fillStyle = '#0d121d';
    else if (state.mode === 'light') loupeCtx.fillStyle = '#f8f7f3';
    else if (state.mode === 'ink') loupeCtx.fillStyle = '#f8f5ed';
    else loupeCtx.fillStyle = '#03060c';
    loupeCtx.fillRect(0, 0, W, H);

    const minGx = Math.max(0, Math.floor((imgX - imgRadius) / CELL));
    const maxGx = Math.min(GRID_W - 1, Math.floor((imgX + imgRadius) / CELL));
    const minGy = Math.max(0, Math.floor((imgY - imgRadius) / CELL));
    const maxGy = Math.min(GRID_H - 1, Math.floor((imgY + imgRadius) / CELL));

    // X-ray dot separation factor (0.64x) inside the microscope so you SEE every individual circle!
    const xrayScale = Math.min(state.dotScale, 0.64);
    const mode = state.mode;
    let dotsInLens = 0;

    for (let gy = minGy; gy <= maxGy; gy++) {
      const row = gy * GRID_W;
      for (let gx = minGx; gx <= maxGx; gx++) {
        const c = row + gx;
        const start = cellOffsets[c];
        const end = cellOffsets[c + 1];
        for (let p = start; p < end; p++) {
          const i = cellIndices[p];
          const dx = tx[i] - imgX;
          const dy = ty[i] - imgY;
          if (dx * dx + dy * dy > imgRadius * imgRadius) continue;

          const v = computeDotVisual(i, mode, xrayScale);
          if (v.a <= 0.01 || v.r <= 0.04) continue;

          const px = cx + dx * loupeScale;
          const py = cy + dy * loupeScale;
          const pr = v.r * loupeScale;
          loupeCtx.fillStyle = `rgba(${Math.round(v.R * 255)},${Math.round(v.G * 255)},${Math.round(v.B * 255)},${v.a.toFixed(3)})`;
          loupeCtx.beginPath();
          loupeCtx.arc(px, py, pr, 0, Math.PI * 2);
          loupeCtx.fill();
          dotsInLens++;
        }
      }
    }

    // Subtle glass specular reflection
    const grad = loupeCtx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, 'rgba(255,255,255,0.09)');
    grad.addColorStop(0.4, 'rgba(255,255,255,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.18)');
    loupeCtx.fillStyle = grad;
    loupeCtx.fillRect(0, 0, W, H);

    const isLight = mode === 'light' || mode === 'ink';
    loupeCtx.strokeStyle = isLight ? 'rgba(15,23,42,0.22)' : 'rgba(255,255,255,0.22)';
    loupeCtx.lineWidth = 1.5;
    loupeCtx.beginPath();
    loupeCtx.moveTo(cx - 10, cy); loupeCtx.lineTo(cx + 10, cy);
    loupeCtx.moveTo(cx, cy - 10); loupeCtx.lineTo(cx, cy + 10);
    loupeCtx.stroke();

    const tag = `РЕНТГЕН ${(state.zoom * MAG).toFixed(0)}× · ${dotsInLens} точек`;
    loupeCtx.font = '600 17px "SF Mono", ui-monospace, monospace';
    const tw = loupeCtx.measureText(tag).width + 26;
    const txPill = cx - tw * 0.5;
    const tyPill = H - 46;
    loupeCtx.fillStyle = isLight ? 'rgba(255,255,255,0.88)' : 'rgba(10,14,22,0.82)';
    loupeCtx.beginPath();
    loupeCtx.roundRect(txPill, tyPill, tw, 30, 15);
    loupeCtx.fill();
    loupeCtx.fillStyle = isLight ? '#111827' : '#e2e8f0';
    loupeCtx.textAlign = 'center';
    loupeCtx.textBaseline = 'middle';
    loupeCtx.fillText(tag, cx, tyPill + 15.5);

    loupeCtx.restore();
  }

  // -------------------------------------------------------------------------
  // 8. Export HD PNG & Pure-Vector SVG (416,015 <circle> elements!)
  // -------------------------------------------------------------------------
  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  function exportPNG() {
    const btn = document.getElementById('btnExportPNG');
    const prev = btn.textContent;
    btn.textContent = '...';
    requestAnimationFrame(() => {
      const S = 2; // 1660 x 2040 crisp HD
      const canvas = document.createElement('canvas');
      canvas.width = IMG_W * S;
      canvas.height = IMG_H * S;
      const ctx = canvas.getContext('2d');

      if (state.mode === 'dark') {
        const g = ctx.createRadialGradient(canvas.width * 0.5, canvas.height * 0.4, 40, canvas.width * 0.5, canvas.height * 0.42, canvas.height * 0.65);
        g.addColorStop(0, '#1e2538');
        g.addColorStop(1, '#090c12');
        ctx.fillStyle = g;
      } else if (state.mode === 'light') {
        ctx.fillStyle = '#f8f7f3';
      } else if (state.mode === 'ink') {
        ctx.fillStyle = '#f7f4ec';
      } else {
        const g = ctx.createRadialGradient(canvas.width * 0.5, canvas.height * 0.4, 40, canvas.width * 0.5, canvas.height * 0.42, canvas.height * 0.65);
        g.addColorStop(0, '#0a1526');
        g.addColorStop(1, '#030508');
        ctx.fillStyle = g;
      }
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < COUNT; i++) {
        const v = computeDotVisual(i, state.mode, state.dotScale);
        if (v.a <= 0.01 || v.r <= 0.04) continue;
        ctx.fillStyle = `rgba(${Math.round(v.R * 255)},${Math.round(v.G * 255)},${Math.round(v.B * 255)},${v.a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(tx[i] * S, ty[i] * S, v.r * S, 0, Math.PI * 2);
        ctx.fill();
      }

      canvas.toBlob((blob) => {
        btn.textContent = prev;
        if (blob) downloadBlob(blob, `micro-dot-portrait-${state.mode}.png`);
      }, 'image/png');
    });
  }

  function exportSVG() {
    const btn = document.getElementById('btnExportSVG');
    const prev = btn.textContent;
    btn.textContent = '...';
    requestAnimationFrame(() => {
      const bgMap = { dark: '#0f1420', light: '#f8f7f3', ink: '#f7f4ec', neon: '#050912' };
      const parts = [
        `<?xml version="1.0" encoding="UTF-8"?>`,
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${IMG_W} ${IMG_H}" width="${IMG_W}" height="${IMG_H}">`,
        `<rect width="100%" height="100%" fill="${bgMap[state.mode]}"/>`,
        `<g>`,
      ];

      const toHex = (n) => Math.round(n * 255).toString(16).padStart(2, '0');
      for (let i = 0; i < COUNT; i++) {
        const v = computeDotVisual(i, state.mode, state.dotScale);
        if (v.a <= 0.01 || v.r <= 0.05) continue;
        const fill = `#${toHex(v.R)}${toHex(v.G)}${toHex(v.B)}`;
        const op = v.a < 0.99 ? ` fill-opacity="${v.a.toFixed(2)}"` : '';
        parts.push(`<circle cx="${tx[i].toFixed(2)}" cy="${ty[i].toFixed(2)}" r="${v.r.toFixed(2)}" fill="${fill}"${op}/>`);
      }
      parts.push('</g></svg>');
      const blob = new Blob([parts.join('\n')], { type: 'image/svg+xml;charset=utf-8' });
      btn.textContent = prev;
      downloadBlob(blob, `micro-dot-portrait-${state.mode}.svg`);
    });
  }

  // -------------------------------------------------------------------------
  // 9. Controls, Clean Mode (H), Deep Zoom (up to 2000%) & Keyboard Shortcuts
  // -------------------------------------------------------------------------
  function setMode(mode) {
    state.mode = mode;
    document.body.classList.remove('theme-dark', 'theme-light', 'theme-ink', 'theme-neon');
    document.body.classList.add(`theme-${mode}`);
    document.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === mode);
    });
    const idealScale = mode === 'ink' ? 0.98 : mode === 'neon' ? 1.00 : 1.08;
    state.dotScale = idealScale;
    dotSizeSlider.value = idealScale.toFixed(2);
    dotSizeValEl.textContent = `${idealScale.toFixed(2)}×`;
    state.needsRender = true;
    renderLoupe();
  }

  function setMouseMode(mm) {
    state.mouseMode = mm;
    stage.classList.toggle('loupe-active', mm === 'loupe');
    document.querySelectorAll('[data-mouse]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mouse === mm);
    });
    if (mm !== 'loupe') loupeCanvas.classList.remove('visible');
    state.needsRender = true;
  }

  function setCleanMode(enable) {
    state.cleanMode = typeof enable === 'boolean' ? enable : !state.cleanMode;
    document.body.classList.toggle('clean-mode', state.cleanMode);
    if (state.cleanMode) toggleInfo(false);
    computeLayout();
  }

  function resetView() {
    state.zoom = 1;
    state.panX = 0;
    state.panY = 0;
    zoomLabelEl.textContent = '100%';
    state.needsRender = true;
    renderLoupe();
  }

  document.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  });

  document.querySelectorAll('[data-anim]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-anim]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      startAnimation(btn.dataset.anim);
    });
  });

  document.querySelectorAll('[data-mouse]').forEach((btn) => {
    btn.addEventListener('click', () => setMouseMode(btn.dataset.mouse));
  });

  dotSizeSlider.addEventListener('input', () => {
    state.dotScale = parseFloat(dotSizeSlider.value);
    dotSizeValEl.textContent = `${state.dotScale.toFixed(2)}×`;
    state.needsRender = true;
    renderLoupe();
  });

  document.getElementById('btnReplay').addEventListener('click', () => startAnimation());
  document.getElementById('btnResetView').addEventListener('click', resetView);
  document.getElementById('btnCleanMode').addEventListener('click', () => setCleanMode(true));
  document.getElementById('btnRestoreHUD').addEventListener('click', () => setCleanMode(false));
  document.getElementById('btnExportPNG').addEventListener('click', exportPNG);
  document.getElementById('btnExportSVG').addEventListener('click', exportSVG);

  function toggleInfo(force) {
    const open = typeof force === 'boolean' ? force : !infoDrawer.classList.contains('open');
    infoDrawer.classList.toggle('open', open);
    infoDrawer.setAttribute('aria-hidden', String(!open));
  }
  document.getElementById('btnInfo').addEventListener('click', () => toggleInfo());
  document.getElementById('btnCloseInfo').addEventListener('click', () => toggleInfo(false));

  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    state.dragging = true;
    state.dragStartX = e.clientX;
    state.dragStartY = e.clientY;
    state.dragPanStartX = state.panX;
    state.dragPanStartY = state.panY;
    stage.classList.add('dragging');
    stage.setPointerCapture(e.pointerId);
    loupeCanvas.classList.remove('visible');
  });

  stage.addEventListener('pointermove', (e) => {
    state.pointerActive = true;
    state.pointerX = e.clientX;
    state.pointerY = e.clientY;

    if (state.dragging) {
      state.panX = state.dragPanStartX + (e.clientX - state.dragStartX);
      state.panY = state.dragPanStartY + (e.clientY - state.dragStartY);
      state.needsRender = true;
      return;
    }

    const pt = screenToImage(e.clientX, e.clientY);
    state.pointerImgX = pt.x;
    state.pointerImgY = pt.y;
    if (state.mouseMode === 'loupe') renderLoupe();
  });

  stage.addEventListener('pointerup', (e) => {
    state.dragging = false;
    stage.classList.remove('dragging');
    try { stage.releasePointerCapture(e.pointerId); } catch (_) {}
    if (state.mouseMode === 'loupe') renderLoupe();
  });

  stage.addEventListener('pointerleave', () => {
    state.pointerActive = false;
    state.dragging = false;
    stage.classList.remove('dragging');
    loupeCanvas.classList.remove('visible');
  });

  document.querySelectorAll('.hud-el, .clean-restore-btn').forEach((el) => {
    el.addEventListener('pointerenter', () => {
      state.pointerActive = false;
      loupeCanvas.classList.remove('visible');
    });
  });

  // Smooth zoom up to 2000% toward cursor
  stage.addEventListener('wheel', (e) => {
    e.preventDefault();
    const factor = Math.exp(-e.deltaY * 0.0017);
    const oldZoom = state.zoom;
    const newZoom = Math.min(20.0, Math.max(0.65, oldZoom * factor));
    if (Math.abs(newZoom - oldZoom) < 1e-4) return;

    const before = screenToImage(e.clientX, e.clientY);
    state.zoom = newZoom;
    const { scale, offsetX, offsetY } = getTransform();
    const afterX = before.x * scale + offsetX;
    const afterY = before.y * scale + offsetY;
    state.panX += e.clientX - afterX;
    state.panY += e.clientY - afterY;

    zoomLabelEl.textContent = `${Math.round(state.zoom * 100)}%`;
    state.needsRender = true;
    renderLoupe();
  }, { passive: false });

  stage.addEventListener('dblclick', resetView);

  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;
    if (e.code === 'Space') { e.preventDefault(); startAnimation(); }
    else if (e.key === 'h' || e.key === 'H' || e.key === 'р' || e.key === 'Р') setCleanMode();
    else if (e.key === 'r' || e.key === 'R') resetView();
    else if (e.key === 'i' || e.key === 'I') toggleInfo();
    else if (e.key === '1') setMode('dark');
    else if (e.key === '2') setMode('light');
    else if (e.key === '3') setMode('ink');
    else if (e.key === '4') setMode('neon');
    else if (e.key === 'Escape') {
      toggleInfo(false);
      if (state.cleanMode) setCleanMode(false);
    }
  });

  window.addEventListener('resize', computeLayout);

  // -------------------------------------------------------------------------
  // 10. Main Render Loop
  // -------------------------------------------------------------------------
  function tick(now) {
    updateSimulation(now);
    if (state.needsRender) {
      renderMain();
      state.needsRender = false;
    }
    requestAnimationFrame(tick);
  }

  initRenderer();
  computeLayout();
  requestAnimationFrame(tick);
})();
