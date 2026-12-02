/**
 * Unified 416K WebGL Micro-Dot Hero Choreography
 * Stage 1 (0.0s -> 3.85s): Rotating dark-black obsidian ink 3D Fibonacci Particle Sphere
 *                          ("Полумесяц", speed 2.5x, turb 0.65, bright 1.60, ~208K dots)
 *                          spinning smoothly in 3D while dancing silently to a 128 BPM
 *                          Central Asian Toi / Disco rhythm directly on warm paper.
 * Stage 2 (3.85s -> 6.65s): Fluid Curl-Smoke Stream Morph — the rotating 3D sphere
 *                           unwinds into graceful curved obsidian-ink smoke currents
 *                           (driven by live 3D Curl-Noise, zero rigid tilted silhouette,
 *                           zero dark flash) and crystallizes smoothly upright into
 *                           Bael's razor-sharp 416,015-dot photo.
 *
 * Zero <img> tag, zero background box, zero cursor-tracking, 0% CPU/GPU once settled.
 */
(() => {
  'use strict';

  // Silent 128 BPM Central Asian Toi / Disco visual beat engine (zero audio!)
  function computeGroove(tSec, strength) {
    if (strength <= 0.0001) {
      return { kick: 0, toiSync: 0, offBeat: 0, drop: 0, phase: 0, swayX: 0, swayY: 0 };
    }
    const bpm = 128.0;
    const beatPos = tSec * (bpm / 60.0);
    const beatFrac = beatPos - Math.floor(beatPos);

    // 1. Punchy 4-on-the-floor disco kick drum
    const kick = Math.exp(-beatFrac * 7.2) * strength;

    // 2. Classic upbeat Toi 3+3+2 syncopated percussion bounce ("ta-da-dam! ta-da-dam!")
    const bar16 = (beatPos * 4.0) % 16.0;
    const toiHits = [0.0, 1.5, 3.0, 4.0, 6.0, 7.5, 8.0, 9.5, 11.0, 12.0, 13.5, 14.5];
    let toiSync = 0.0;
    for (let i = 0; i < toiHits.length; i++) {
      let d = bar16 - toiHits[i];
      if (d < 0) d += 16.0;
      if (d < 1.6) {
        const pulse = Math.exp(-d * 3.4);
        if (pulse > toiSync) toiSync = pulse;
      }
    }
    toiSync *= strength;

    // 3. Crisp disco off-beat clap / hi-hat
    const offPos = (beatPos + 0.5) % 1.0;
    const offBeat = Math.exp(-offPos * 9.5) * strength;

    // 4. 8-beat phrase drop & rhythmic build-up
    const phrasePos = (beatPos / 8.0) % 1.0;
    const dropBoom = Math.exp(-phrasePos * 16.0);
    const buildUp = phrasePos > 0.80
      ? ((phrasePos - 0.80) / 0.20) * (0.5 + 0.5 * Math.sin(beatPos * 25.13))
      : 0.0;
    const drop = Math.min(1.0, dropBoom * 1.15 + buildUp * 0.65) * strength;

    // 5. Rhythmic 3D disco groove sway
    const swayY = Math.sin(beatPos * Math.PI * 0.5) * 0.14 * strength;
    const swayX = (Math.cos(beatPos * Math.PI) * 0.07 + kick * 0.045) * strength;

    return { kick, toiSync, offBeat, drop, phase: beatPos, swayX, swayY };
  }

  function initHeroPortrait() {
    const canvas = document.getElementById('hero-dot-canvas');
    const stage = document.getElementById('hero-portrait-stage');
    const DATA = window.DOT_PORTRAIT_DATA;
    if (!canvas || !stage || !DATA) return;

    const legacyCode = document.getElementById('hero-code-canvas');
    if (legacyCode) legacyCode.style.display = 'none';

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // -----------------------------------------------------------------------
    // 1. Decode 416,015 micro-dots & build flawless Golden-Angle Fibonacci 3D Sphere
    // -----------------------------------------------------------------------
    const bin = atob(DATA.dotsBase64);
    const rawBytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) rawBytes[i] = bin.charCodeAt(i);
    const view = new DataView(rawBytes.buffer, rawBytes.byteOffset, rawBytes.byteLength);

    const COUNT = DATA.count;
    const IMG_W = DATA.width;
    const IMG_H = DATA.height;
    const BASE_R = DATA.baseRadius || 0.72;
    const BBOX = DATA.bbox;
    const SUBJ_W = BBOX.maxX - BBOX.minX;
    const SUBJ_H = BBOX.maxY - BBOX.minY;
    const FACE_CX = DATA.faceCenter.x;
    const FACE_CY = DATA.faceCenter.y;
    const SUBJ_CX = (BBOX.minX + BBOX.maxX) * 0.5;
    const SUBJ_CY = (BBOX.minY + BBOX.maxY) * 0.48;
    const DOT_SCALE = 1.09;

    const posXY = new Float32Array(COUNT * 2);
    const colorRGBA = new Uint8Array(COUNT * 4);
    const sphereAttr = new Float32Array(COUNT * 4); // [theta, cosPhi, layerRole, seed]
    const detailAttr = new Float32Array(COUNT * 4); // [randR, randZ, sizeRand, shellId]
    const metaU8 = new Uint8Array(COUNT * 4);       // [delay, imp, radialNorm, arcWeight]

    function hash01(i) {
      let x = Math.imul(i ^ 0x9e3779b9, 0x85ebca6b);
      x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35);
      return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
    }

    function gaussianish(i) {
      return (hash01(i * 3 + 11) + hash01(i * 3 + 12) + hash01(i * 3 + 13) - 1.5) * 0.85;
    }

    // Fast O(N) counting sort by portrait Y into 256 bands so top-of-sphere pairs with head
    // AND pure Golden-Angle theta keeps the 3D sphere 100% seamless with ZERO polar gaps!
    const BUCKETS = 256;
    const bucketCounts = new Uint32Array(BUCKETS);
    const dotBucket = new Uint8Array(COUNT);

    for (let i = 0; i < COUNT; i++) {
      const off = i * 8;
      const x = view.getUint16(off, true) / 16;
      const y = view.getUint16(off + 2, true) / 16;
      posXY[i * 2] = x;
      posXY[i * 2 + 1] = y;

      const c4 = i * 4;
      colorRGBA[c4] = rawBytes[off + 4];
      colorRGBA[c4 + 1] = rawBytes[off + 5];
      colorRGBA[c4 + 2] = rawBytes[off + 6];
      const packed = rawBytes[off + 7];
      colorRGBA[c4 + 3] = Math.round((((packed >> 4) & 0x0f) / 15) * 255);

      const ny = Math.max(0, Math.min(0.9999, (y - BBOX.minY) / Math.max(1, SUBJ_H)));
      const b = (ny * BUCKETS) | 0;
      dotBucket[i] = b;
      bucketCounts[b]++;
    }

    const bucketCursor = new Uint32Array(BUCKETS);
    let running = 0;
    for (let b = 0; b < BUCKETS; b++) {
      bucketCursor[b] = running;
      running += bucketCounts[b];
    }

    const maxDistFromFace = Math.hypot(IMG_W * 0.58, IMG_H * 0.84);
    const maxRadial = Math.hypot(SUBJ_W * 0.55, SUBJ_H * 0.55);
    const goldenAngle = Math.PI * (3.0 - Math.sqrt(5.0));

    for (let i = 0; i < COUNT; i++) {
      const x = posXY[i * 2];
      const y = posXY[i * 2 + 1];
      const c4 = i * 4;
      const imp = (rawBytes[i * 8 + 7] & 0x0f) / 15;

      const b = dotBucket[i];
      const rank = bucketCursor[b]++;
      const uY = (rank + 0.5) / COUNT;
      const cosPhi = 1.0 - 2.0 * uY;
      // Flawless Golden-Angle Fibonacci longitude -> 100% uniform seamless 3D sphere!
      const theta = (rank * goldenAngle) % (Math.PI * 2.0);

      const h1 = hash01(i * 5 + 1);
      const h2 = hash01(i * 5 + 2);
      const h3 = hash01(i * 5 + 3);
      const h4 = hash01(i * 5 + 4);
      const h5 = hash01(i * 5 + 5);

      const isPrimary = (i & 1) === 0;
      let layerRole = 2.0;
      if (isPrimary) {
        layerRole = h2 < 0.84 ? 0.0 : 1.0;
      }

      sphereAttr[c4] = theta;
      sphereAttr[c4 + 1] = cosPhi;
      sphereAttr[c4 + 2] = layerRole;
      sphereAttr[c4 + 3] = h3;

      detailAttr[c4] = gaussianish(i + 17);
      detailAttr[c4 + 1] = gaussianish(i + 911);
      detailAttr[c4 + 2] = h4;
      detailAttr[c4 + 3] = (rank % 3) / 2.0;

      // Smooth organic wave arrival: eyes/face crystallize cleanly out of flowing smoke tendrils
      const dFace = Math.hypot(x - FACE_CX, y - FACE_CY) / maxDistFromFace;
      const rNorm = Math.min(1.0, Math.hypot(x - SUBJ_CX, y - SUBJ_CY) / maxRadial);
      const waveOffset = (0.5 + 0.5 * Math.sin(theta * 2.0 + cosPhi * 2.4)) * 0.14;
      const delay = Math.min(0.42, dFace * 0.16 + waveOffset + h5 * 0.12);

      metaU8[c4] = Math.round(delay * 255);
      metaU8[c4 + 1] = Math.round(imp * 255);
      metaU8[c4 + 2] = Math.round(rNorm * 255);
      metaU8[c4 + 3] = Math.round((0.45 + h1 * 0.55) * 255);
    }

    // -----------------------------------------------------------------------
    // 2. WebGL Setup (Unified Single-Canvas GPU Renderer)
    // -----------------------------------------------------------------------
    let gl = null;
    try {
      gl = canvas.getContext('webgl', {
        alpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        premultipliedAlpha: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      });
    } catch (_) {
      gl = null;
    }

    const BLEED_X = 220;
    const BLEED_TOP = 110;
    let cssW = 448 + BLEED_X * 2;
    let cssH = 520 + BLEED_TOP;
    let stageW = 448;
    let stageH = 520;
    let dpr = Math.min(window.devicePixelRatio || 1, 2.25);
    let drawScale = 1;
    let offsetX = 0;
    let offsetY = 0;

    function computeFit() {
      const rect = stage.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return false;
      dpr = Math.min(window.devicePixelRatio || 1, 2.25);
      stageW = rect.width;
      stageH = rect.height;
      cssW = stageW + BLEED_X * 2;
      cssH = stageH + BLEED_TOP;

      const pw = Math.round(cssW * dpr);
      const ph = Math.round(cssH * dpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      if (gl) gl.viewport(0, 0, pw, ph);

      drawScale = Math.min(stageW / SUBJ_W, stageH / SUBJ_H);
      const renderedW = SUBJ_W * drawScale;
      const renderedH = SUBJ_H * drawScale;
      offsetX = BLEED_X + (stageW - renderedW) * 0.5 - BBOX.minX * drawScale;
      offsetY = cssH - renderedH - BBOX.minY * drawScale;
      return true;
    }

    // Graceful 2D fallback if WebGL is unavailable
    if (!gl) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const draw2D = () => {
        if (!computeFit()) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cssW, cssH);
        for (let i = 0; i < COUNT; i++) {
          const c4 = i * 4;
          const a = colorRGBA[c4 + 3] / 255;
          if (a <= 0.01) continue;
          const r = BASE_R * DOT_SCALE * (metaU8[i * 4 + 1] > 115 ? 0.92 : 1.0) * drawScale;
          ctx.fillStyle = `rgba(${colorRGBA[c4]},${colorRGBA[c4 + 1]},${colorRGBA[c4 + 2]},${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(posXY[i * 2] * drawScale + offsetX, posXY[i * 2 + 1] * drawScale + offsetY, r, 0, Math.PI * 2);
          ctx.fill();
        }
        canvas.classList.add('is-ready');
      };
      draw2D();
      window.addEventListener('resize', draw2D, { passive: true });
      return;
    }

    const vsSource = `
      precision highp float;

      attribute vec2 aPos;
      attribute vec4 aColorAlpha;
      attribute vec4 aSphere; // x: theta, y: cosPhi, z: layerRole (0=shell, 1=volume, 2=companion), w: seed
      attribute vec4 aDetail; // x: randR, y: randZ, z: sizeRand, w: shellId
      attribute vec4 aMeta;   // x: delay, y: imp, z: radialNorm, w: arcWeight

      uniform vec2 uResolution;
      uniform vec2 uOffset;
      uniform vec2 uOrbCenter;
      uniform float uOrbRadiusPx;
      uniform float uScale;
      uniform float uDpr;
      uniform float uBaseR;
      uniform float uDotScale;
      uniform float uTime;
      uniform float uSpin;    // continuous visible 3D sphere rotation!
      uniform float uBeatPhase;
      uniform vec4 uBeat;     // x: kick, y: toiSync, z: offBeat, w: drop
      uniform vec2 uSway;     // x: swayX, y: swayY
      uniform float uMorph;   // 0.0 = rotating dancing 3D sphere, 1.0 = settled photo
      uniform float uMaxPt;

      varying vec3 vColor;
      varying float vAlpha;
      varying float vPointSize;
      varying float vRadiusPx;

      const float PI = 3.14159265359;

      // 3D Simplex Noise with Analytical Gradient
      vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
      vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

      vec4 snoiseGrad(vec3 v) {
        const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
        const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

        vec3 i  = floor(v + dot(v, C.yyy));
        vec3 x0 = v - i + dot(i, C.xxx);

        vec3 g = step(x0.yzx, x0.xyz);
        vec3 l = 1.0 - g;
        vec3 i1 = min(g.xyz, l.zxy);
        vec3 i2 = max(g.xyz, l.zxy);

        vec3 x1 = x0 - i1 + C.xxx;
        vec3 x2 = x0 - i2 + C.yyy;
        vec3 x3 = x0 - D.yyy;

        i = mod289(i);
        vec4 p = permute(permute(permute(
                   i.z + vec4(0.0, i1.z, i2.z, 1.0))
                 + i.y + vec4(0.0, i1.y, i2.y, 1.0))
                 + i.x + vec4(0.0, i1.x, i2.x, 1.0));

        float n_ = 0.142857142857;
        vec3 ns = n_ * D.wyz - D.xzx;

        vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
        vec4 x_ = floor(j * ns.z);
        vec4 y_ = floor(j - 7.0 * x_);

        vec4 x = x_ * ns.x + ns.yyyy;
        vec4 y = y_ * ns.x + ns.yyyy;
        vec4 h = 1.0 - abs(x) - abs(y);

        vec4 b0 = vec4(x.xy, y.xy);
        vec4 b1 = vec4(x.zw, y.zw);

        vec4 s0 = floor(b0) * 2.0 + 1.0;
        vec4 s1 = floor(b1) * 2.0 + 1.0;
        vec4 sh = -step(h, vec4(0.0));

        vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
        vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

        vec3 p0 = vec3(a0.xy, h.x);
        vec3 p1 = vec3(a0.zw, h.y);
        vec3 p2 = vec3(a1.xy, h.z);
        vec3 p3 = vec3(a1.zw, h.w);

        vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
        p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;

        vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
        vec4 m2 = m * m;
        vec4 m3 = m2 * m;
        vec4 m4 = m2 * m2;

        vec4 px = vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3));
        vec3 grad = -8.0 * (m3.x * px.x * x0 + m3.y * px.y * x1 + m3.z * px.z * x2 + m3.w * px.w * x3)
                  + (m4.x * p0 + m4.y * p1 + m4.z * p2 + m4.w * p3);

        return 42.0 * vec4(dot(m4, px), grad);
      }

      vec3 fastCurl(vec3 p, vec3 offset) {
        vec3 g1 = snoiseGrad(p).yzw;
        vec3 g2 = snoiseGrad(p + offset).yzw;
        vec3 c = cross(g1, g2) * 0.22;
        float len = length(c);
        return c / (1.0 + len * 0.42);
      }

      mat2 rot2(float a) {
        float c = cos(a);
        float s = sin(a);
        return mat2(c, -s, s, c);
      }

      // Quintic smootherstep blended with silky quartic landing
      float easeSilky(float t) {
        float t2 = t * t;
        float t3 = t2 * t;
        float smoother = t3 * (t * (t * 6.0 - 15.0) + 10.0);
        float inv = 1.0 - t;
        float outQ = 1.0 - inv * inv * inv * inv;
        return mix(smoother, outQ, 0.30);
      }

      void main() {
        vec2 targetScreenPx = aPos * uScale + uOffset;

        // Instant zero-noise fast path once settled into the crisp final portrait
        if (uMorph >= 0.9999) {
          float rFinal = uBaseR * uDotScale;
          if (aMeta.y > 0.45) rFinal *= 0.92;
          vec2 clipFinal = (targetScreenPx / uResolution) * 2.0 - 1.0;
          gl_Position = vec4(clipFinal.x, -clipFinal.y, 0.0, 1.0);
          float radPx = rFinal * uScale * uDpr;
          gl_PointSize = clamp(radPx * 2.0 + 2.0, 1.0, uMaxPt);
          vColor = aColorAlpha.rgb;
          vAlpha = aColorAlpha.a;
          vPointSize = gl_PointSize;
          vRadiusPx = radPx;
          return;
        }

        float layerRole = aSphere.z;
        float isCompanion = step(1.5, layerRole);

        // During Stage 1 (dancing 3D sphere), skip companion dots so 208K live dots run at 60 FPS!
        if (uMorph <= 0.0001 && isCompanion > 0.5) {
          gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
          gl_PointSize = 0.0;
          vColor = vec3(0.0); vAlpha = 0.0; vPointSize = 0.0; vRadiusPx = 0.0;
          return;
        }

        // --- Stage 1: Rotating Dark-Black Obsidian 3D Sphere ("Полумесяц", 2.5x, turb 0.65, bright 1.60) ---
        float baseTheta = aSphere.x;
        float cosPhi = aSphere.y;
        float seed = aSphere.w;
        float randR = aDetail.x;
        float sizeRand = aDetail.z;
        float shellId = aDetail.w;

        float t = uTime;
        float kick = uBeat.x;
        float toiSync = uBeat.y;
        float offBeat = uBeat.z;
        float drop = uBeat.w;
        float bPhase = uBeatPhase;

        float isShell = (layerRole < 0.5 || isCompanion > 0.5) ? 1.0 : 0.0;
        float sinPhi = sqrt(max(1.0 - cosPhi * cosPhi, 0.0001));

        // Smooth swirling spherical currents + lively Toi/Disco beat spin
        float spinTheta = baseTheta + t * (0.14 + 0.05 * shellId) * (shellId > 0.5 ? 1.0 : -0.65)
                        + 0.055 * sin(bPhase * 1.5708) + 0.03 * toiSync;
        vec3 dir = vec3(sinPhi * cos(spinTheta), cosPhi, sinPhi * sin(spinTheta));

        // Sweeping "Полумесяц" luminous hemisphere / dual-cap wave rotating around the 3D sphere
        float waveAng = t * 0.34 + sin(t * 0.23) * 0.95 + sin(bPhase * 0.7854) * 0.28;
        vec3 waveDir = normalize(vec3(cos(waveAng), sin(waveAng) * 0.85, sin(t * 0.29) * 0.55));
        float hemi = 0.5 + 0.5 * dot(dir, waveDir);
        float shapedHemi = hemi * hemi * (3.0 - 2.0 * hemi);
        float crescentCap = smoothstep(0.22, 0.70, hemi);
        float oppRim = smoothstep(0.55, 0.96, 1.0 - hemi) * 0.42;
        float energy = max(crescentCap * (0.34 + 0.66 * shapedHemi), oppRim);

        // Disco / Toi equalizer ripples dancing over the 3D sphere surface!
        float eqBass = kick * (0.068 + 0.032 * hemi);
        float eqMid  = toiSync * 0.044 * sin(cosPhi * 7.0 - bPhase * 2.5 + spinTheta * 2.0);
        float eqHigh = offBeat * 0.028 * cos(spinTheta * 9.0 + bPhase * 5.0 + seed * 3.14);
        float eqDrop = drop * 0.048 * sin(cosPhi * 4.0 + bPhase * 3.14);
        float danceRadial = (eqBass + eqMid + eqHigh + eqDrop) * (0.45 + 0.55 * energy);
        float danceJumpY = kick * 0.026 - offBeat * 0.014 + drop * 0.020;

        float baseR;
        float orbBaseAlpha;
        float orbSize;
        if (isShell > 0.5) {
          baseR = 0.74 + (shellId - 0.5) * 0.055 + randR * mix(0.045, 0.008, energy) + danceRadial;
          orbBaseAlpha = 0.045 + 0.145 * energy;
          orbSize = 0.72 + sizeRand * 0.56 + energy * 0.16 + kick * 0.24 + drop * 0.16;
        } else {
          float volR = 0.28 + sqrt(max(seed, 0.0001)) * 0.52;
          baseR = volR + randR * 0.04 + danceRadial * 1.12;
          orbBaseAlpha = (0.032 + 0.090 * energy) * (0.45 + 0.55 * seed);
          orbSize = 0.65 + sizeRand * 0.48 + offBeat * 0.20;
        }

        vec3 sPos = dir * baseR;
        sPos.y += danceJumpY;

        // Turbulence 0.65 whipped dynamically on every beat
        float turb = 0.65 * (1.0 + kick * 0.28 + toiSync * 0.22 + drop * 0.32);
        float driftT = t * 0.22 + kick * 0.08 + drop * 0.14;

        vec3 pFlow1 = sPos * 1.95 + vec3(driftT * 0.48, -driftT * 0.38, driftT * 0.62);
        vec3 c1 = fastCurl(pFlow1, vec3(19.3, 47.1, 11.7));
        sPos += c1 * ((isShell > 0.5 ? 0.058 : 0.068) * turb);

        float foldBoost = 0.0;
        vec3 c2 = vec3(0.0);
        if (isCompanion < 0.5 || uMorph > 0.0001) {
          vec3 pFlow2 = sPos * 3.85 + vec3(-driftT * 0.78, driftT * 0.62, driftT * 0.86);
          c2 = fastCurl(pFlow2, vec3(31.7, 13.4, 59.2));
          sPos += c2 * ((isShell > 0.5 ? (0.028 + 0.022 * energy) : 0.034) * turb);
          foldBoost = smoothstep(0.65, 1.75, length(c2)) * energy;
        }

        // Soft spherical outer containment -> crisp round 3D orb
        float r3D = length(sPos);
        float maxSphereR = (isShell > 0.5 ? 0.84 : 0.88) + kick * 0.055 + drop * 0.045;
        if (r3D > maxSphereR && r3D > 0.001) {
          sPos *= (mix(r3D, maxSphereR, 0.78) / r3D);
        }

        // Visible, graceful 3D orbital rotation of the whole sphere + subtle axial tilt + disco sway!
        float rotY = uSpin + uSway.y;
        float rotX = 0.16 + sin(uSpin * 0.65) * 0.14 + uSway.x;
        float rotZ = sin(uSpin * 0.45) * 0.10;
        sPos.xy = rot2(rotZ) * sPos.xy;
        sPos.yz = rot2(rotX) * sPos.yz;
        sPos.xz = rot2(rotY) * sPos.xz;

        float rAfter = max(length(sPos), 0.001);
        float normZ = sPos.z / rAfter;
        float limb = 1.0 - abs(normZ);
        float limbBoost = 0.62 + 0.68 * limb * limb;

        float persp = 2.02 / max(2.65 - sPos.z, 0.6);
        vec2 orbNorm = sPos.xy * persp;
        vec2 orbScreenPx = uOrbCenter + vec2(orbNorm.x, -orbNorm.y) * uOrbRadiusPx;

        // Deep Obsidian-Black Ink palette (brightness 1.60, velvety on warm paper)
        float depthFade = clamp(0.68 + normZ * 0.42, 0.34, 1.16);
        float twinkle = 0.84 + 0.16 * sin(t * 2.2 + seed * 62.83 + offBeat * 3.14);
        float beatFlash = 1.0 + kick * 0.34 + toiSync * 0.16 + drop * 0.28;
        float crescentCut = smoothstep(0.08, 0.46, energy);

        float orbAlpha = clamp(
          orbBaseAlpha * (1.0 + foldBoost * 0.92) * limbBoost * depthFade * twinkle * beatFlash * crescentCut * 1.60 * 2.15,
          0.0,
          0.95
        );

        vec3 inkMist = vec3(0.15, 0.17, 0.21);
        vec3 inkCore = vec3(0.02, 0.024, 0.034);
        float coreMix = clamp(energy * 0.60 + foldBoost * 0.60 + limb * 0.28 + kick * 0.22, 0.0, 1.0);
        vec3 inkColor = mix(inkMist, inkCore, coreMix);

        // --- Stage 2: Fluid Curl-Smoke Stream Morph (ZERO tilted silhouette, ZERO dark smudge!) ---
        vec2 finalScreenPx = orbScreenPx;
        vec3 finalCol = inkColor;
        float finalAlpha = orbAlpha;
        float finalRadPx = clamp(orbSize * persp * 0.54 * uDpr, 0.55 * uDpr, 2.3 * uDpr);

        if (uMorph > 0.0001) {
          float st = aMeta.x * 0.40;
          float local = clamp((uMorph - st) / max(0.001, 1.0 - st), 0.0, 1.0);
          float e = easeSilky(local);

          // Upright path from rotating 3D sphere -> exact upright target portrait pixel
          vec2 linearPx = mix(orbScreenPx, targetScreenPx, e);
          vec2 delta = targetScreenPx - orbScreenPx;
          float dist = length(delta) + 0.001;
          vec2 perp = vec2(-delta.y, delta.x) / dist;

          // Bell curve peaks cleanly in mid-flight and vanishes smoothly at both ends (e=0 and e=1)
          float bell = sin(e * PI);
          float bellCurve = bell * bell; // extra smooth tangent departure & arrival!
          float scaleNorm = uOrbRadiusPx / 210.0;

          // 1. Live 3D Curl-Noise ink-smoke tendrils carrying particles along organic fluid streams!
          //    Reuses already-computed divergence-free c1 & c2 -> zero extra GPU cost, gorgeous fluid ribbons!
          vec2 curlSmoke = (c1.xy * 115.0 + c2.xy * 68.0) * scaleNorm * bell;

          // 2. Graceful S-curve ribbon sweep along each particle's flight path
          float sCurve = (sin(e * PI) * 44.0 + sin(e * 2.0 * PI) * 26.0 * (aMeta.w - 0.5)) * scaleNorm * (1.0 - e * 0.45);

          // 3. Soft radial ink-cloud breathing so particles spread airily into ribbons before crystallizing
          vec2 outDir = normalize(linearPx - uOrbCenter + vec2(0.001, 0.0));
          vec2 airyBreath = outDir * (28.0 + 34.0 * aMeta.z) * scaleNorm * bellCurve;

          finalScreenPx = linearPx + curlSmoke + perp * sCurve + airyBreath;

          // Smooth color blossom: deep obsidian ink -> true portrait RGB colors while crystallizing
          float colorMorph = smoothstep(0.32, 0.86, e);
          finalCol = mix(inkColor, aColorAlpha.rgb, colorMorph);

          float rPhoto = uBaseR * uDotScale;
          if (aMeta.y > 0.45 && e > 0.88) rPhoto *= 0.92;
          float photoRadPx = rPhoto * uScale * uDpr;

          // Delicate fine dust grains while flowing as smoke streams, locking cleanly at exact portrait size
          float midAirFine = 1.0 - bell * 0.26;
          finalRadPx = mix(finalRadPx, photoRadPx, smoothstep(0.25, 0.94, e)) * midAirFine;

          // Density-conserving silky alpha (zero sudden black flash, zero harsh edge cut!)
          if (isCompanion > 0.5) {
            float compIn = smoothstep(0.38, 0.90, e);
            finalAlpha = aColorAlpha.a * compIn;
          } else {
            float alphaEase = smoothstep(0.14, 0.88, e);
            float airyDamp = 1.0 - bell * 0.24 * (1.0 - colorMorph);
            finalAlpha = mix(orbAlpha, aColorAlpha.a, alphaEase) * airyDamp;
          }
        }

        if (finalAlpha <= 0.002 || finalRadPx <= 0.04) {
          gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
          gl_PointSize = 0.0;
          vColor = vec3(0.0); vAlpha = 0.0; vPointSize = 0.0; vRadiusPx = 0.0;
          return;
        }

        vec2 clip = (finalScreenPx / uResolution) * 2.0 - 1.0;
        gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);

        float ptSize = clamp(finalRadPx * 2.0 + 2.0, 1.0, uMaxPt);
        gl_PointSize = ptSize;

        vColor = finalCol;
        vAlpha = finalAlpha;
        vPointSize = ptSize;
        vRadiusPx = finalRadPx;
      }
    `;

    const fsSource = `
      precision highp float;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vPointSize;
      varying float vRadiusPx;

      void main() {
        if (vAlpha <= 0.002 || vRadiusPx <= 0.04) discard;
        vec2 p = gl_PointCoord - vec2(0.5);
        float distPx = length(p) * vPointSize;
        float aa = min(0.55, max(0.36, vRadiusPx * 0.5));
        float circle = 1.0 - smoothstep(vRadiusPx - aa, vRadiusPx + aa, distPx);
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
        console.error('Hero WebGL shader error:', gl.getShaderInfoLog(sh));
        return null;
      }
      return sh;
    }

    const vs = compile(gl.VERTEX_SHADER, vsSource);
    const fs = compile(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('Hero WebGL link error:', gl.getProgramInfoLog(prog));
      return;
    }
    gl.useProgram(prog);

    const ptRange = gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE);
    const maxPt = ptRange ? ptRange[1] : 128;

    function bindBuf(name, data, size, type, norm) {
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, name);
      if (loc >= 0) {
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, size, type, norm, 0, 0);
      }
    }

    bindBuf('aPos', posXY, 2, gl.FLOAT, false);
    bindBuf('aColorAlpha', colorRGBA, 4, gl.UNSIGNED_BYTE, true);
    bindBuf('aSphere', sphereAttr, 4, gl.FLOAT, false);
    bindBuf('aDetail', detailAttr, 4, gl.FLOAT, false);
    bindBuf('aMeta', metaU8, 4, gl.UNSIGNED_BYTE, true);

    const u = {
      res: gl.getUniformLocation(prog, 'uResolution'),
      off: gl.getUniformLocation(prog, 'uOffset'),
      orbCenter: gl.getUniformLocation(prog, 'uOrbCenter'),
      orbRadiusPx: gl.getUniformLocation(prog, 'uOrbRadiusPx'),
      scale: gl.getUniformLocation(prog, 'uScale'),
      dpr: gl.getUniformLocation(prog, 'uDpr'),
      baseR: gl.getUniformLocation(prog, 'uBaseR'),
      dotScale: gl.getUniformLocation(prog, 'uDotScale'),
      time: gl.getUniformLocation(prog, 'uTime'),
      spin: gl.getUniformLocation(prog, 'uSpin'),
      beatPhase: gl.getUniformLocation(prog, 'uBeatPhase'),
      beat: gl.getUniformLocation(prog, 'uBeat'),
      sway: gl.getUniformLocation(prog, 'uSway'),
      morph: gl.getUniformLocation(prog, 'uMorph'),
      maxPt: gl.getUniformLocation(prog, 'uMaxPt'),
    };

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    // -----------------------------------------------------------------------
    // 3. Master Timeline:
    //    0.0s -> 2.5s: Rotating dark-black 3D Sphere dancing at 2.5x speed to 128 BPM Toi/Disco beat
    //    2.5s -> 5.3s: Silky Curl-Smoke Stream Morph into Bael's 416K upright portrait
    // -----------------------------------------------------------------------
    const DANCE_DURATION = 2500;
    const MORPH_DURATION = 2800;
    const TOTAL_DURATION = DANCE_DURATION + MORPH_DURATION;
    const USER_SPEED = 2.5;

    let morphProg = reducedMotion ? 1.0 : 0.0;
    let simTime = 1.4;
    let beatTime = 0.0;
    let spinAngle = 0.0;
    let startTime = 0;
    let lastTime = 0;

    function drawFrame(mProg, sTime, bTime, sAngle) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const grooveStrength = mProg <= 0.0
        ? 1.0
        : Math.max(0.0, 1.0 - Math.min(1.0, mProg / 0.30));
      const groove = computeGroove(bTime, grooveStrength);

      const orbCx = BLEED_X + stageW * 0.5;
      const orbCy = BLEED_TOP + stageH * 0.47;
      const orbRadiusPx = Math.min(stageW, stageH) * 0.54;

      gl.uniform2f(u.res, cssW, cssH);
      gl.uniform2f(u.off, offsetX, offsetY);
      gl.uniform2f(u.orbCenter, orbCx, orbCy);
      gl.uniform1f(u.orbRadiusPx, orbRadiusPx);
      gl.uniform1f(u.scale, drawScale);
      gl.uniform1f(u.dpr, dpr);
      gl.uniform1f(u.baseR, BASE_R);
      gl.uniform1f(u.dotScale, DOT_SCALE);
      gl.uniform1f(u.time, sTime);
      gl.uniform1f(u.spin, sAngle);
      gl.uniform1f(u.beatPhase, groove.phase);
      gl.uniform4f(u.beat, groove.kick, groove.toiSync, groove.offBeat, groove.drop);
      gl.uniform2f(u.sway, groove.swayX, groove.swayY);
      gl.uniform1f(u.morph, mProg);
      gl.uniform1f(u.maxPt, maxPt);

      gl.drawArrays(gl.POINTS, 0, COUNT);
    }

    function tick(now) {
      const elapsed = now - startTime;
      const dtSec = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (elapsed <= DANCE_DURATION) {
        morphProg = 0.0;
        simTime += dtSec * USER_SPEED;
        beatTime += dtSec;
        // Noticeable, graceful 3D orbital spin (~40 deg/sec) while dancing!
        spinAngle += dtSec * 0.72;
      } else {
        morphProg = Math.min(1.0, (elapsed - DANCE_DURATION) / MORPH_DURATION);
        const coast = Math.max(0.0, 1.0 - morphProg);
        simTime += dtSec * USER_SPEED * coast * coast;
        beatTime += dtSec * coast;
        spinAngle += dtSec * 0.72 * coast * coast;
      }

      drawFrame(morphProg, simTime, beatTime, spinAngle);

      if (elapsed < TOTAL_DURATION) {
        requestAnimationFrame(tick);
      } else {
        morphProg = 1.0;
        drawFrame(1.0, simTime, beatTime, spinAngle);
      }
    }

    function startSequence() {
      if (!computeFit()) return;
      canvas.classList.add('is-ready');

      if (reducedMotion) {
        morphProg = 1.0;
        drawFrame(1.0, simTime, beatTime, spinAngle);
        return;
      }

      startTime = performance.now();
      lastTime = startTime;
      morphProg = 0.0;
      simTime = 1.4;
      beatTime = 0.0;
      spinAngle = 0.0;
      drawFrame(0.0, simTime, beatTime, spinAngle);
      requestAnimationFrame(tick);
    }

    const onResize = () => {
      if (!computeFit()) return;
      drawFrame(morphProg, simTime, beatTime, spinAngle);
      canvas.classList.add('is-ready');
    };

    window.addEventListener('resize', onResize, { passive: true });
    if ('ResizeObserver' in window) {
      new ResizeObserver(onResize).observe(stage);
    }

    startSequence();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeroPortrait);
  } else {
    initHeroPortrait();
  }
})();
