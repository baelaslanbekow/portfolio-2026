/**
 * Unified 416K WebGL Micro-Dot Hero Choreography
 *
 * Act 1 (0.0s  -> 2.5s):   Rotating dark-black obsidian 3D Particle Sphere dancing silently
 *                          to a 128 BPM Central Asian Toi / Disco rhythm on warm paper.
 * Act 2 (2.5s  -> 5.0s):   Fluid 3D Curl-Smoke Stream Morph into Bael's 416,015-dot portrait.
 *
 * Endless 3-Second Showcase Loop (repeats seamlessly forever, auto-pauses off-screen):
 *   Stage A (3.0s):        Bael's razor-sharp 416K micro-dot photo.
 *   Morph A->B (2.5s):     3D Curl-Smoke Vortex into the Marlis AI Logo.
 *   Stage B (3.2s):        Live Marlis AI Logo — serious half-lidded eyes smoothly observing
 *                          LEFT -> quick blink -> RIGHT -> CENTER + 68-dot wreath orbit.
 *   Morph B->C (2.4s):     Silky 3D Ribbon Unspool into full-color 3D Soundwave.
 *   Stage C (3.2s):        Living 3D Intertwined Soundwave Ribbons (burgundy -> gold -> emerald -> blue).
 *   Morph C->A (2.5s):     Silky 3D Ribbon-to-Smoke Blossom smoothly back into Bael's 416K photo.
 *
 * Zero <img> tag, zero background box, zero cursor-tracking.
 */
(() => {
  'use strict';

  // Exact 68 organic dots of the Marlis AI logo from marlisai.com: [rNorm, baseAngle, radNorm, aspect]
  const MARLIS_LOGO_RAW_DOTS = [
    [0.3991, -1.7484, 0.0214, 0.808], [0.398, -1.453, 0.02, 0.907], [0.3926, 0.8063, 0.0199, 1.07],
    [0.4137, -2.9897, 0.0188, 1.0], [0.4198, -2.3779, 0.0183, 1.079], [0.3781, 1.0723, 0.0182, 0.974],
    [0.4262, 2.3737, 0.0176, 1.029], [0.3777, -0.8188, 0.0175, 0.868], [0.3827, -1.0851, 0.0175, 0.944],
    [0.3933, -2.6094, 0.0174, 1.029], [0.3644, -0.5746, 0.0172, 0.892], [0.4222, 2.7514, 0.0172, 0.944],
    [0.3842, 0.4361, 0.0171, 1.029], [0.3883, 1.3972, 0.017, 1.121], [0.3926, -2.1303, 0.0164, 0.941],
    [0.3977, 2.1333, 0.0163, 0.97], [0.4258, -2.7483, 0.0162, 1.156], [0.4196, 3.0509, 0.0162, 1.0],
    [0.4001, 1.7763, 0.0162, 1.03], [0.4271, -2.0136, 0.0157, 0.969], [0.3313, -1.8904, 0.0152, 0.938],
    [0.4838, 2.893, 0.015, 0.968], [0.4471, 1.1705, 0.015, 1.259], [0.3357, 1.9073, 0.0148, 0.938],
    [0.3484, 2.9183, 0.0148, 1.0], [0.4484, 0.2752, 0.0147, 0.935], [0.3673, 0.5875, 0.0146, 0.967],
    [0.4104, 2.6158, 0.0145, 1.0], [0.3783, 0.154, 0.0141, 0.966], [0.322, -1.3382, 0.0141, 0.966],
    [0.3451, -2.8928, 0.014, 0.966], [0.4242, 1.4996, 0.014, 1.0], [0.3161, 0.2581, 0.0136, 0.929],
    [0.3641, -0.2592, 0.0134, 1.0], [0.4462, -0.2775, 0.0133, 0.964], [0.3793, 0.0007, 0.0133, 0.929],
    [0.3947, -0.1544, 0.0131, 0.964], [0.4814, 2.2153, 0.013, 0.963], [0.4692, 1.8942, 0.0125, 1.0],
    [0.4514, -0.607, 0.0123, 0.923], [0.3984, -0.4155, 0.0122, 0.96], [0.3216, 1.3309, 0.0121, 1.0],
    [0.4831, -2.5767, 0.0113, 0.917], [0.4447, 2.0042, 0.0113, 1.045], [0.3101, -0.2595, 0.0111, 0.957],
    [0.4789, -2.2179, 0.0111, 1.0], [0.4546, -1.304, 0.011, 1.0], [0.4593, -0.98, 0.0107, 1.0],
    [0.4595, 0.9769, 0.0104, 1.0], [0.4582, 1.3184, 0.0104, 0.955], [0.3433, 2.6075, 0.0102, 0.952],
    [0.334, 2.2122, 0.0097, 0.95], [0.329, -2.1949, 0.0095, 1.053], [0.4642, 0.5954, 0.0088, 0.944],
    [0.3177, -1.0351, 0.0085, 1.0], [0.4151, -1.1839, 0.0085, 0.889], [0.4935, 2.5884, 0.0082, 1.062],
    [0.3161, 1.0211, 0.0078, 0.938], [0.463, -1.8936, 0.0071, 0.933], [0.45, -1.738, 0.0057, 0.917],
    [0.492, -3.141, 0.0055, 1.0], [0.3304, 1.6202, 0.0052, 0.909], [0.3388, 2.3902, 0.0023, 1.0],
    [0.4502, 0.0077, 0.0023, 1.25], [0.4622, -1.5992, 0.0021, 0.8], [0.4828, -2.8785, 0.0019, 1.0],
    [0.4736, 1.6075, 0.0019, 1.0], [0.4615, 1.7089, 0.0017, 1.333]
  ];

  function easeInOutCubic(u) {
    return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  }

  function easeOutBack(u) {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2);
  }

  function singleBlink(local, dur) {
    if (local < 0 || local > dur) return 1;
    const u = local / dur;
    const minOpen = 0.08;
    if (u < 0.42) return 1 - (1 - minOpen) * easeInOutCubic(u / 0.42);
    if (u < 0.54) return minOpen;
    return minOpen + (1 - minOpen) * easeOutBack((u - 0.54) / 0.46);
  }

  function smoothstepJS(e0, e1, x) {
    const t = Math.max(0, Math.min(1, (x - e0) / Math.max(0.0001, e1 - e0)));
    return t * t * (3 - 2 * t);
  }

  // Choreographed 3.0s Marlis AI Logo:
  //   0.0s -> 1.5s: Classic friendly full-pill Marlis eyes (alive greeting blink + subtle curiosity)
  //   1.5s -> 3.0s: Serious half-lidded eyes smoothly looking LEFT -> RIGHT -> CENTER!
  function computeMarlisLogoState(holdSec, logoMorphProg) {
    let open = 1.0;
    let blinkTilt = 0.0;
    let rippleAge = 99.0;
    let gazeX = 0.0;
    let gazeY = 0.0;
    let lidLower = 0.0;
    let browSlant = 0.0;

    if (logoMorphProg < 1.0) {
      // Wake up from photo vortex into the classic full-pill Marlis AI eyes
      const wakeU = Math.max(0, Math.min(1, (logoMorphProg - 0.58) / 0.40));
      open = 0.14 + 0.86 * (wakeU >= 1 ? 1 : easeOutBack(wakeU));
      blinkTilt = Math.sin(wakeU * Math.PI) * -0.05;
      if (logoMorphProg > 0.72) {
        rippleAge = (logoMorphProg - 0.72) * 2.2;
      }
    } else {
      const t = Math.max(0, holdSec);
      rippleAge = 0.616 + t;

      // --- HALF 1 (0.0s -> 1.5s): Classic full-pill Marlis AI eyes ---
      // Crisp cute greeting blink at 0.45s -> 0.72s with gentle curious head sway
      if (t >= 0.42 && t <= 0.70) {
        open = Math.min(open, singleBlink(t - 0.42, 0.28));
        rippleAge = (t - 0.42) * 1.4;
      }
      const classicMask = 1.0 - smoothstepJS(1.32, 1.55, t);
      const classicGazeX = Math.sin(t * 2.3) * 0.014 * classicMask;
      const classicGazeY = Math.cos(t * 2.1) * 0.006 * classicMask;
      const classicTilt = Math.sin(t * 2.1) * 0.032 * classicMask;

      // --- HALF 2 (1.5s -> 3.0s): Serious half-lidded eyes observing LEFT -> RIGHT -> CENTER ---
      const seriousIn = smoothstepJS(1.42, 1.66, t);
      lidLower = 0.48 * seriousIn;
      browSlant = 0.17 * seriousIn;
      if (t >= 1.44 && t <= 2.10) {
        rippleAge = Math.min(rippleAge, (t - 1.44) * 1.5);
      }

      // Sweep: 1.52..1.92 (LEFT) -> 1.92..2.12 (hold LEFT) -> 2.12..2.56 (RIGHT) -> 2.56..2.76 (hold RIGHT) -> 2.76..3.00 (CENTER)
      const lookLeft = easeInOutCubic(Math.max(0, Math.min(1, (t - 1.50) / 0.40)));
      const sweepRight = easeInOutCubic(Math.max(0, Math.min(1, (t - 2.10) / 0.46)));
      const returnCenter = easeInOutCubic(Math.max(0, Math.min(1, (t - 2.74) / 0.26)));

      const seriousGazeX = -0.062 * lookLeft + 0.124 * sweepRight - 0.062 * returnCenter;
      const seriousGazeY = -0.007 * seriousIn;
      const seriousTilt = -0.095 * lookLeft + 0.190 * sweepRight - 0.095 * returnCenter;

      gazeX = classicGazeX + seriousGazeX;
      gazeY = classicGazeY + seriousGazeY;
      blinkTilt = classicTilt + seriousTilt;
    }

    const idleTilt = Math.sin(holdSec * 1.1) * 0.012 * (logoMorphProg >= 1.0 ? 1.0 : 0.0);
    const headTilt = idleTilt + blinkTilt;
    const breath = 1.0 + 0.015 * Math.sin(holdSec * 2.1) * (logoMorphProg >= 1.0 ? 1.0 : 0.0);

    return { open, headTilt, gazeX, gazeY, breath, rippleAge, lidLower, browSlant };
  }

  // Silent 128 BPM Central Asian Toi / Disco visual beat engine (Act 1)
  function computeGroove(tSec, strength) {
    if (strength <= 0.0001) {
      return { kick: 0, toiSync: 0, offBeat: 0, drop: 0, phase: 0, swayX: 0, swayY: 0 };
    }
    const bpm = 128.0;
    const beatPos = tSec * (bpm / 60.0);
    const beatFrac = beatPos - Math.floor(beatPos);
    const kick = Math.exp(-beatFrac * 7.2) * strength;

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

    const offPos = (beatPos + 0.5) % 1.0;
    const offBeat = Math.exp(-offPos * 9.5) * strength;

    const phrasePos = (beatPos / 8.0) % 1.0;
    const dropBoom = Math.exp(-phrasePos * 16.0);
    const buildUp = phrasePos > 0.80
      ? ((phrasePos - 0.80) / 0.20) * (0.5 + 0.5 * Math.sin(beatPos * 25.13))
      : 0.0;
    const drop = Math.min(1.0, dropBoom * 1.15 + buildUp * 0.65) * strength;

    const swayY = Math.sin(beatPos * Math.PI * 0.5) * 0.14 * strength;
    const swayX = (Math.cos(beatPos * Math.PI) * 0.07 + kick * 0.045) * strength;
    return { kick, toiSync, offBeat, drop, phase: beatPos, swayX, swayY };
  }

  function initHeroPortrait() {
    const canvas = document.getElementById('hero-dot-canvas');
    const stage = document.getElementById('hero-portrait-stage');
    if (!canvas || !stage) return;

    const legacyCode = document.getElementById('hero-code-canvas');
    if (legacyCode) legacyCode.style.display = 'none';

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const DOT_SCALE = 1.09;
    const goldenAngle = Math.PI * (3.0 - Math.sqrt(5.0));
    const PILL_RECT_FRAC = 0.6815;
    const BUCKETS = 256;

    // Portrait metadata (populated once dot-portrait/dots-data.js finishes loading in background)
    let hasMeta = false;
    let COUNT = 0;
    let IMG_W = 1000;
    let IMG_H = 1000;
    let BASE_R = 0.72;
    let BBOX = { minX: 0, maxX: 1000, minY: 0, maxY: 1000 };
    let SUBJ_W = 1000;
    let SUBJ_H = 1000;
    let FACE_CX = 500;
    let FACE_CY = 400;
    let SUBJ_CX = 500;
    let SUBJ_CY = 480;

    function hash01(i) {
      let x = Math.imul(i ^ 0x9e3779b9, 0x85ebca6b);
      x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35);
      return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
    }

    function gaussianish(i) {
      return (hash01(i * 3 + 11) + hash01(i * 3 + 12) + hash01(i * 3 + 13) - 1.5) * 0.85;
    }

    const numMarlisDots = MARLIS_LOGO_RAW_DOTS.length;
    const marlisCdf = new Float32Array(numMarlisDots);
    let areaSum = 0;
    for (let m = 0; m < numMarlisDots; m++) {
      const rad = Math.max(0.0032, MARLIS_LOGO_RAW_DOTS[m][2]);
      areaSum += rad * rad;
      marlisCdf[m] = areaSum;
    }
    for (let m = 0; m < numMarlisDots; m++) marlisCdf[m] /= areaSum;

    // -----------------------------------------------------------------------
    // 1. WebGL Setup FIRST (Instant Frame-0 3D Sphere Boot in <15ms — zero wait for 4.2MB dot data!)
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

      if (hasMeta) {
        drawScale = Math.min(stageW / SUBJ_W, stageH / SUBJ_H);
        const renderedW = SUBJ_W * drawScale;
        const renderedH = SUBJ_H * drawScale;
        offsetX = BLEED_X + (stageW - renderedW) * 0.5 - BBOX.minX * drawScale;
        offsetY = cssH - renderedH - BBOX.minY * drawScale;
      }
      return true;
    }

    // 2D Canvas fallback (if WebGL is unavailable): waits cleanly for async dots-data.js
    if (!gl) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const run2D = () => {
        const DATA = window.DOT_PORTRAIT_DATA;
        if (!DATA) {
          setTimeout(run2D, 80);
          return;
        }
        const bin = atob(DATA.dotsBase64);
        const rawBytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) rawBytes[i] = bin.charCodeAt(i);
        const view = new DataView(rawBytes.buffer, rawBytes.byteOffset, rawBytes.byteLength);
        COUNT = DATA.count;
        BASE_R = DATA.baseRadius || 0.72;
        BBOX = DATA.bbox;
        SUBJ_W = BBOX.maxX - BBOX.minX;
        SUBJ_H = BBOX.maxY - BBOX.minY;
        hasMeta = true;

        const draw2D = () => {
          if (!computeFit()) return;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, cssW, cssH);
          for (let i = 0; i < COUNT; i++) {
            const off = i * 8;
            const packed = rawBytes[off + 7];
            const a = ((packed >> 4) & 0x0f) / 15;
            if (a <= 0.01) continue;
            const imp = (packed & 0x0f) / 15;
            const x = view.getUint16(off, true) / 16;
            const y = view.getUint16(off + 2, true) / 16;
            const r = BASE_R * DOT_SCALE * (imp > 0.45 ? 0.92 : 1.0) * drawScale;
            ctx.fillStyle = `rgba(${rawBytes[off + 4]},${rawBytes[off + 5]},${rawBytes[off + 6]},${a.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x * drawScale + offsetX, y * drawScale + offsetY, r, 0, Math.PI * 2);
            ctx.fill();
          }
          canvas.classList.add('is-ready');
        };
        draw2D();
        window.addEventListener('resize', draw2D, { passive: true });
      };
      run2D();
      return;
    }

    const vsSource = `
      precision highp float;

      attribute vec2 aPos;
      attribute vec4 aColorAlpha;
      attribute vec4 aSphere; // x: theta, y: cosPhi, z: layerRole (0=shell, 1=volume, 2=companion), w: seed
      attribute vec4 aDetail; // x: randR, y: randZ, z: sizeRand, w: shellId
      attribute vec4 aMeta;   // x: delay, y: imp, z: radialNorm, w: arcWeight
      attribute vec4 aLogoA;  // eyes: [u, vCaps, eyeSign, keeper] | ring: [rNorm, baseAngle, offX, offY]
      attribute vec4 aLogoB;  // [partType(0=L,1=R,2=RingFade,3=RingKeep), wavePhase, swayAmp, swaySpeed]
      attribute vec4 aWave;   // [uX (-1..1), crossV (-1..1), ribbonIdx (0..2), tubeZ (-1..1)]

      uniform vec2 uResolution;
      uniform vec2 uOffset;
      uniform vec2 uOrbCenter;
      uniform float uOrbRadiusPx;
      uniform float uLogoSpanPx;
      uniform float uScale;
      uniform float uDpr;
      uniform float uBaseR;
      uniform float uDotScale;
      uniform float uTime;
      uniform float uSpin;
      uniform float uBeatPhase;
      uniform vec4 uBeat;
      uniform vec2 uSway;
      uniform float uMorph;       // 0->1: 3D Sphere -> Photo
      uniform float uLogoMorph;   // 0->1: Photo -> 3D Marlis AI Logo
      uniform float uLogoTime;    // live clock for Marlis AI Logo
      uniform vec4 uLogoEyes;     // x: open, y: headTilt, z: gazeX, w: gazeY
      uniform vec2 uLogoBrow;     // x: lidLower (serious half-lid cut), y: browSlant (inward angle)
      uniform float uLogoBreath;
      uniform float uLogoRipple;
      uniform float uWaveMorph;   // 0->1: Marlis AI Logo -> Living 3D Intertwined Soundwave
      uniform float uWaveTime;    // live clock for flowing 3D Soundwave ribbons
      uniform float uReturnMorph; // 0->1: Living 3D Soundwave -> Bael's 416K Photo (endless loop!)
      uniform float uMaxPt;

      varying vec3 vColor;
      varying float vAlpha;
      varying float vPointSize;
      varying float vRadiusPx;

      const float PI = 3.14159265359;
      const float SHARED_ORBIT_SPEED = 0.145;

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

      float easeSilky(float t) {
        float t2 = t * t;
        float t3 = t2 * t;
        float smoother = t3 * (t * (t * 6.0 - 15.0) + 10.0);
        float inv = 1.0 - t;
        float outQ = 1.0 - inv * inv * inv * inv;
        return mix(smoother, outQ, 0.30);
      }

      // Exact rich jewel-tone horizontal color ramp matching the 3D soundwave reference:
      // Deep Wine Burgundy -> Magenta Plum -> Warm Marigold Gold -> Deep Forest Emerald -> Ocean Teal -> Sapphire Blue
      vec3 sampleSoundwaveColor(float tNorm, float tubeShade) {
        vec3 cBurgundy = vec3(0.50, 0.04, 0.24);
        vec3 cMagenta  = vec3(0.62, 0.08, 0.28);
        vec3 cAmber    = vec3(0.93, 0.64, 0.13);
        vec3 cEmerald  = vec3(0.08, 0.44, 0.25);
        vec3 cTeal     = vec3(0.06, 0.31, 0.42);
        vec3 cCobalt   = vec3(0.06, 0.31, 0.59);

        vec3 col = mix(cBurgundy, cMagenta, smoothstep(0.00, 0.20, tNorm));
        col = mix(col, cAmber,   smoothstep(0.24, 0.46, tNorm));
        col = mix(col, cEmerald, smoothstep(0.50, 0.67, tNorm));
        col = mix(col, cTeal,    smoothstep(0.70, 0.84, tNorm));
        col = mix(col, cCobalt,  smoothstep(0.84, 1.00, tNorm));

        return clamp(col * tubeShade, 0.0, 1.0);
      }

      // Compute exact live animated 3D Intertwined Soundwave Ribbons (faithful to uploaded reference!)
      void computeSoundwave(out vec2 wavePx, out vec3 waveCol, out float waveDotScale, out float waveDepthZ) {
        float uX = aWave.x;         // [-1..1] left -> right (center-weighted density)
        float crossV = aWave.y;     // [-1..1] uniform across rounded ribbon thickness
        float rIdx = aWave.z;       // 0, 1, 2
        float wt = uWaveTime;

        // Smooth bell pinch envelope -> both left & right tips converge cleanly into rounded points!
        float xNorm = (uX + 1.0) * 0.5;
        float sPinch = sin(xNorm * PI);
        float envCore = sPinch * sPinch * exp(-uX * uX * 1.45);
        float envWide = sPinch * exp(-uX * uX * 0.92);

        // Expressive living voice cadence (gentle organic swells like AI speaking smoothly)
        float voiceBreath = 0.88 + 0.14 * sin(wt * 1.55) + 0.07 * sin(wt * 2.75 + 1.1);
        float voiceShift  = 0.90 + 0.13 * cos(wt * 1.30 + 0.7);

        float xScale = 0.56; // wide, sleek horizontal proportion matching reference
        float yCenter;
        float dyDu;
        float zRibbon;
        float thickNorm;

        if (rIdx < 0.5) {
          // Ribbon 0: Tall iconic central marigold peak -> deep emerald trough -> pinched tips
          float ph = uX * 9.4 - wt * 1.95 + 1.42;
          float amp = 0.37 * envCore * voiceBreath;
          float s2 = 0.042 * envWide;
          float ph2 = uX * 4.2 - wt * 1.05;
          yCenter = -sin(ph) * amp + cos(ph2) * s2;
          dyDu = -cos(ph) * 9.4 * amp - sin(ph2) * 4.2 * s2;
          zRibbon = cos(ph) * 0.22 * envWide;
          thickNorm = 0.0195;
        } else if (rIdx < 1.5) {
          // Ribbon 1: Secondary intertwined harmonic arch wave (creates signature braided loops!)
          float ph = uX * 6.6 + wt * 1.50 - 0.85;
          float amp = 0.28 * envWide * voiceShift;
          float s2 = 0.032 * envWide;
          float ph2 = uX * 3.1 - wt * 0.85;
          yCenter = sin(ph) * amp - sin(ph2) * s2;
          dyDu = cos(ph) * 6.6 * amp - cos(ph2) * 3.1 * s2;
          zRibbon = sin(ph + 1.1) * 0.25 * envWide;
          thickNorm = 0.0185;
        } else {
          // Ribbon 2: Deep sweeping counter-ribbon (creates lush 3D woven loops left & right!)
          float ph = uX * 5.0 - wt * 1.25 + 2.05;
          float amp = 0.26 * envWide * (0.91 + 0.11 * sin(wt * 1.95 - 0.8));
          float s2 = 0.028 * envCore;
          float ph2 = uX * 8.0 + wt * 1.60;
          yCenter = cos(ph) * amp + sin(ph2) * s2;
          dyDu = -sin(ph) * 5.0 * amp + cos(ph2) * 8.0 * s2;
          zRibbon = -cos(ph + 0.7) * 0.23 * envWide;
          thickNorm = 0.0180;
        }

        // Exact analytical slope dy/dx = (dy/du) / xScale -> uniform buttery ribbon thickness even on steepest peaks!
        float dyDx = dyDu / xScale;
        float slopeLen = sqrt(1.0 + dyDx * dyDx);
        vec2 normal = vec2(-dyDx, 1.0) / slopeLen;

        // Smoothly rounded pill-cap tips at both left & right ends!
        float endRound = sqrt(max(0.02, smoothstep(0.0, 0.075, sPinch)));
        float tipTaper = (0.76 + 0.24 * smoothstep(0.0, 0.20, sPinch)) * endRound;
        vec2 localXY = vec2(uX * xScale, yCenter) + normal * (crossV * thickNorm * tipTaper);

        // Subtle living 3D perspective tilt as the wave flows
        float edgeRound = sqrt(max(0.0, 1.0 - crossV * crossV));
        float zTotal = zRibbon + edgeRound * thickNorm * 0.85;
        vec3 p3 = vec3(localXY.x, localXY.y, zTotal);
        p3.xz = rot2(sin(wt * 0.45) * 0.16) * p3.xz;
        p3.yz = rot2(cos(wt * 0.35) * 0.09) * p3.yz;

        float persp = 2.50 / max(2.50 - p3.z, 0.85);
        float waveSpan = uLogoSpanPx * 1.06;
        wavePx = uOrbCenter + p3.xy * persp * waveSpan;

        // Smooth deterministic 3D tubular silk shading (zero speckle noise, silky glossy spine!)
        float cylHighlight = 0.82 + 0.24 * edgeRound - 0.09 * crossV;
        float depthShade = clamp(0.84 + zRibbon * 0.56, 0.64, 1.12);
        float ribbonTint = (rIdx > 1.5) ? 0.90 : 1.0;

        waveCol = sampleSoundwaveColor(xNorm, cylHighlight * depthShade * ribbonTint);
        // Subtle radius compensation on steep slopes keeps steep peaks 100% solid & liquid-smooth!
        float slopeFill = 1.0 + min(0.55, (slopeLen - 1.0) * 0.15);
        waveDotScale = 1.34 * slopeFill * (0.86 + 0.14 * persp);
        waveDepthZ = p3.z;
      }

      // Compute exact live animated Marlis AI Logo position in screen pixels (faithful to marlisai.com!)
      vec2 computeMarlisLogoPx(out float logoDotScale) {
        float partType = aLogoB.x;
        float openAmt = uLogoEyes.x;
        float headTilt = uLogoEyes.y;
        float gazeX = uLogoEyes.z;
        float gazeY = uLogoEyes.w;
        float lt = uLogoTime;

        if (partType < 1.5) {
          float eyeSign = aLogoA.z;
          float uPill = aLogoA.x;
          float vCaps = aLogoA.y;

          float squashW = 1.0 + max(0.0, 1.0 - openAmt) * 0.14;
          float eyeW = 0.0815 * squashW;
          float eyeH = max(eyeW * 0.28, 0.2185 * uLogoBreath * openAmt);
          float halfW = eyeW * 0.5;
          float halfH = eyeH * 0.5;
          float capR = min(halfW, halfH);
          float halfStraight = max(0.0, halfH - capR);

          float lx = uPill * halfW;
          float ly;
          if (abs(vCaps) <= 1.0) {
            ly = vCaps * halfStraight;
          } else {
            float capSign = vCaps >= 0.0 ? 1.0 : -1.0;
            ly = capSign * (halfStraight + (abs(vCaps) - 1.0) * capR);
          }

          // Serious half-lidded upper eyelid cut (crisp slanted brow + softly rounded U-bottom!)
          float blinkMask = smoothstep(0.28, 0.72, openAmt);
          float effLid = uLogoBrow.x * blinkMask;
          float effSlant = uLogoBrow.y * blinkMask;
          if (effLid > 0.001) {
            float capArc = sqrt(max(0.0, capR * capR - lx * lx));
            float yPillTop = -(halfStraight + capArc);
            float lidTopY = min(-halfH + effLid * eyeH + effSlant * (-eyeSign * lx), halfStraight * 0.45);
            if (ly < 0.0 && lidTopY > yPillTop) {
              float uTop = clamp((ly - yPillTop) / max(0.0005, -yPillTop), 0.0, 1.0);
              float lyCut = mix(lidTopY, 0.0, uTop);
              ly = mix(ly, lyCut, smoothstep(0.0, 0.06, effLid));
            }
            // Gently re-center the half-lidded eye vertically inside the 68-dot ring
            ly -= effLid * eyeH * 0.28;
          }

          float eyeTilt = headTilt + eyeSign * gazeX * 0.55;
          vec2 pEye = rot2(eyeTilt) * vec2(lx, ly);

          // Subtle 3D head-turn perspective when observing left & right!
          float eyeTurnScale = 1.0 + eyeSign * gazeX * 1.15;
          vec2 eyeOffset = rot2(headTilt) * vec2(eyeSign * 0.1227 * eyeTurnScale, 0.0);
          vec2 localNorm = eyeOffset + pEye + vec2(gazeX, gazeY);

          float zEye = 0.09 * sin(headTilt) * eyeSign - eyeSign * gazeX * 1.25;
          float pScale = 2.4 / max(2.4 - zEye, 0.8);
          logoDotScale = 1.38;
          return uOrbCenter + localNorm * pScale * uLogoSpanPx;
        } else {
          float rNorm = aLogoA.x;
          float baseAngle = aLogoA.y;
          vec2 dotOff = aLogoA.zw;

          float wavePhase = aLogoB.y;
          float swayAmp = aLogoB.z;
          float swaySpeed = aLogoB.w;

          float sharedAngle = lt * SHARED_ORBIT_SPEED;
          float microSway = sin(lt * swaySpeed + wavePhase) * swayAmp;
          float angle = baseAngle + sharedAngle + microSway;
          float ecc = 0.008 + fract(wavePhase * 0.37) * 0.008;
          float radialBreath = 1.0 + ecc * sin(lt * 1.05 + wavePhase);

          float rippleBoost = 0.0;
          if (uLogoRipple < 0.90) {
            float waveFront = 0.26 + uLogoRipple * 0.62;
            float distW = abs(rNorm - waveFront);
            if (distW < 0.15) {
              rippleBoost = cos((distW / 0.15) * PI * 0.5) * exp(-uLogoRipple * 3.6);
            }
          }

          vec2 rotOff = rot2(sharedAngle + microSway) * dotOff * (1.0 + rippleBoost * 0.22);
          float r = rNorm * radialBreath * (1.0 + rippleBoost * 0.075);

          vec2 centerNorm = vec2(cos(angle) * r, sin(angle) * r) + rotOff;
          vec3 p3 = vec3(centerNorm.x, centerNorm.y, sin(angle * 2.0 + lt * 0.6) * 0.045 + rippleBoost * 0.12);
          p3.xz = rot2(gazeX * 1.6) * p3.xz;
          p3.yz = rot2(headTilt * 0.65) * p3.yz;

          float persp = 2.35 / max(2.35 - p3.z, 0.8);
          logoDotScale = 1.32 * (1.0 + rippleBoost * 0.20);
          return uOrbCenter + (p3.xy * persp + vec2(gazeX, gazeY) * 0.25 * rNorm) * uLogoSpanPx;
        }
      }

      void main() {
        vec2 targetScreenPx = aPos * uScale + uOffset;

        // --- ACT 8: Silky 3D Soundwave -> Bael's 416K Photo Return Morph (seamless endless cycle!) ---
        if (uReturnMorph > 0.0001) {
          float partType = aLogoB.x;
          float isKeeper = (partType < 1.5) ? aLogoA.w : step(2.5, partType);

          vec2 wavePx;
          vec3 waveCol;
          float waveDotScale;
          float waveDepthZ;
          computeSoundwave(wavePx, waveCol, waveDotScale, waveDepthZ);

          // Center-outward ribbon release so the colored waves blossom gracefully back into Bael's portrait!
          float xNorm = (aWave.x + 1.0) * 0.5;
          float st = clamp(abs(aWave.x) * 0.16 + aMeta.x * 0.18 + aSphere.w * 0.08, 0.0, 0.38);
          float local = clamp((uReturnMorph - st) / max(0.001, 1.0 - st), 0.0, 1.0);
          float e = easeSilky(local);
          float bell = sin(e * PI);

          vec2 normWave = (wavePx - uOrbCenter) / max(uLogoSpanPx * 0.5, 1.0);
          vec3 curl3D = fastCurl(vec3(normWave * 2.1 + aWave.z * 1.1, e * 1.85 + uReturnMorph * 0.9), vec3(53.1, 29.4, 71.8));

          vec2 linearPx = mix(wavePx, targetScreenPx, e);
          vec2 delta = targetScreenPx - wavePx;
          float dist = length(delta) + 0.001;
          vec2 perp = vec2(-delta.y, delta.x) / dist;

          float scaleNorm = uLogoSpanPx / 340.0;
          float rDir = aWave.z < 0.5 ? 1.0 : (aWave.z < 1.5 ? -1.0 : -0.5);
          float zArc = bell * (0.55 * curl3D.z + 0.26 * rDir * sin(xNorm * PI));
          float persp3D = 2.50 / max(2.50 - zArc, 0.85);

          vec2 rel = (linearPx - uOrbCenter) * (1.0 + bell * 0.12);
          vec2 curvedPx = uOrbCenter + (rot2(bell * -0.22 * rDir) * rel) * persp3D;
          vec2 silkSmoke = curl3D.xy * (96.0 * scaleNorm) * bell + perp * (sin(e * PI) * 28.0 * rDir * scaleNorm);
          vec2 finalScreenPx = curvedPx + silkSmoke;

          vec3 finalCol = mix(waveCol, aColorAlpha.rgb, smoothstep(0.18, 0.82, e));

          float rPhoto = uBaseR * uDotScale * (aMeta.y > 0.45 && e > 0.85 ? 0.92 : 1.0);
          float photoRadPx = rPhoto * uScale * uDpr;
          float waveRadPx = clamp(uBaseR * uDotScale * waveDotScale * uScale * uDpr, 1.0 * uDpr, 4.4 * uDpr);
          float finalRadPx = mix(waveRadPx, photoRadPx, smoothstep(0.24, 0.92, e)) * (1.0 - bell * 0.22) * (0.85 + 0.15 * persp3D);

          float finalAlpha;
          if (isKeeper > 0.5) {
            finalAlpha = mix(0.96, aColorAlpha.a, smoothstep(0.22, 0.90, e)) * (1.0 - bell * 0.18);
          } else {
            // 312K companion photo dots materialize smoothly from the colored silk streams
            finalAlpha = aColorAlpha.a * smoothstep(0.22, 0.86, e);
          }

          if (finalAlpha <= 0.003 || finalRadPx <= 0.04) {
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
          return;
        }

        // --- ACT 7: Live Flowing 3D Intertwined Voice Soundwave (fast zero-noise GPU loop at 120 FPS!) ---
        if (uWaveMorph >= 0.9999) {
          float partType = aLogoB.x;
          float isKeeper = (partType < 1.5) ? aLogoA.w : step(2.5, partType);
          if (isKeeper < 0.5) {
            gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
            gl_PointSize = 0.0;
            vColor = vec3(0.0); vAlpha = 0.0; vPointSize = 0.0; vRadiusPx = 0.0;
            return;
          }
          vec2 wavePx;
          vec3 waveCol;
          float waveDotScale;
          float waveDepthZ;
          computeSoundwave(wavePx, waveCol, waveDotScale, waveDepthZ);

          vec2 clipW = (wavePx / uResolution) * 2.0 - 1.0;
          gl_Position = vec4(clipW.x, -clipW.y, 0.0, 1.0);
          float radPx = clamp(uBaseR * uDotScale * waveDotScale * uScale * uDpr, 1.0 * uDpr, 4.4 * uDpr);
          float ptSize = clamp(radPx * 2.0 + 2.0, 1.0, uMaxPt);
          gl_PointSize = ptSize;
          vColor = waveCol;
          vAlpha = 0.96;
          vPointSize = ptSize;
          vRadiusPx = radPx;
          return;
        }

        // --- ACT 6: Silky 3D Ribbon Morph (Marlis AI Logo -> Living 3D Colored Soundwave!) ---
        if (uLogoMorph >= 0.9999 && uWaveMorph > 0.0001) {
          float partType = aLogoB.x;
          float isKeeper = (partType < 1.5) ? aLogoA.w : step(2.5, partType);
          if (isKeeper < 0.5) {
            gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
            gl_PointSize = 0.0;
            vColor = vec3(0.0); vAlpha = 0.0; vPointSize = 0.0; vRadiusPx = 0.0;
            return;
          }

          float logoDotScale;
          vec2 logoPx = computeMarlisLogoPx(logoDotScale);

          vec2 wavePx;
          vec3 waveCol;
          float waveDotScale;
          float waveDepthZ;
          computeSoundwave(wavePx, waveCol, waveDotScale, waveDepthZ);

          // Musical left-to-right harp-sweep stagger so every Marlis dot melts into 3 flowing silk threads!
          float xNorm = (aWave.x + 1.0) * 0.5;
          float ribbonLag = aWave.z * 0.065;
          float st = clamp(xNorm * 0.20 + ribbonLag + aSphere.w * 0.14, 0.0, 0.42);
          float local = clamp((uWaveMorph - st) / max(0.001, 1.0 - st), 0.0, 1.0);
          float e = easeSilky(local);
          float bell = sin(e * PI);

          // Per-ribbon 3D Curl-Noise silk lift splits each Marlis dot cleanly into 3 luminous streams!
          vec2 normPos = (logoPx - uOrbCenter) / max(uLogoSpanPx * 0.5, 1.0);
          vec3 curl3D = fastCurl(vec3(normPos * 2.5 + aWave.z * 1.7, e * 1.9 + uWaveMorph * 0.8), vec3(41.2, 17.8, 63.5));

          vec2 linearPx = mix(logoPx, wavePx, e);
          vec2 delta = wavePx - logoPx;
          float dist = length(delta) + 0.001;
          vec2 perp = vec2(-delta.y, delta.x) / dist;

          // Graceful 3D orbital arc + ribbon-specific vertical braid lift!
          float scaleNorm = uLogoSpanPx / 340.0;
          float rDir = aWave.z < 0.5 ? 1.0 : (aWave.z < 1.5 ? -1.0 : 0.4);
          float zArc = bell * (0.52 * curl3D.z + 0.30 * rDir * sin(xNorm * PI));
          float persp3D = 2.45 / max(2.45 - zArc, 0.85);

          vec2 rel = (linearPx - uOrbCenter) * (1.0 + bell * 0.12);
          vec2 curvedPx = uOrbCenter + (rot2(bell * 0.26 * rDir) * rel) * persp3D;
          vec2 silkFlow = curl3D.xy * (86.0 * scaleNorm) * bell + perp * (sin(e * PI) * 32.0 * rDir * scaleNorm);
          vec2 finalScreenPx = curvedPx + silkFlow;

          // Velvety obsidian ink blooms seamlessly into rich burgundy -> gold -> emerald -> sapphire!
          vec3 marlisInk = vec3(0.075, 0.078, 0.090);
          vec3 finalCol = mix(marlisInk, waveCol, smoothstep(0.12, 0.76, e));

          float logoRadPx = clamp(uBaseR * uDotScale * logoDotScale * uScale * uDpr, 1.0 * uDpr, 4.2 * uDpr);
          float waveRadPx = clamp(uBaseR * uDotScale * waveDotScale * uScale * uDpr, 1.0 * uDpr, 4.4 * uDpr);
          float finalRadPx = mix(logoRadPx, waveRadPx, smoothstep(0.20, 0.90, e)) * (1.0 - bell * 0.20) * (0.85 + 0.15 * persp3D);

          vec2 clip = (finalScreenPx / uResolution) * 2.0 - 1.0;
          gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
          float ptSize = clamp(finalRadPx * 2.0 + 2.0, 1.0, uMaxPt);
          gl_PointSize = ptSize;
          vColor = finalCol;
          vAlpha = 0.96 * (1.0 - bell * 0.16);
          vPointSize = ptSize;
          vRadiusPx = finalRadPx;
          return;
        }

        // --- ACT 5: Live Animated Marlis AI Logo (fast zero-noise GPU loop at 120 FPS!) ---
        if (uLogoMorph >= 0.9999) {
          float partType = aLogoB.x;
          float isKeeper = (partType < 1.5) ? aLogoA.w : step(2.5, partType);
          if (isKeeper < 0.5) {
            gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
            gl_PointSize = 0.0;
            vColor = vec3(0.0); vAlpha = 0.0; vPointSize = 0.0; vRadiusPx = 0.0;
            return;
          }
          float logoDotScale;
          vec2 logoPx = computeMarlisLogoPx(logoDotScale);
          vec2 clipLogo = (logoPx / uResolution) * 2.0 - 1.0;
          gl_Position = vec4(clipLogo.x, -clipLogo.y, 0.0, 1.0);
          float radPx = clamp(uBaseR * uDotScale * logoDotScale * uScale * uDpr, 1.0 * uDpr, 4.2 * uDpr);
          float ptSize = clamp(radPx * 2.0 + 2.0, 1.0, uMaxPt);
          gl_PointSize = ptSize;
          vColor = vec3(0.075, 0.078, 0.090);
          vAlpha = 0.96;
          vPointSize = ptSize;
          vRadiusPx = radPx;
          return;
        }

        // --- ACT 3: Crisp 3.0s Hold on Bael's 416,015-Dot Photo (instant zero-noise path!) ---
        if (uMorph >= 0.9999 && uLogoMorph <= 0.0001) {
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

        // --- ACT 4: Choreographed 3D Curl-Smoke Vortex & Comet-Sweep Morph (Photo -> Marlis AI Logo!) ---
        if (uMorph >= 0.9999 && uLogoMorph > 0.0001) {
          float partType = aLogoB.x;
          float isKeeper = (partType < 1.5) ? aLogoA.w : step(2.5, partType);

          float logoDotScale;
          vec2 logoPx = computeMarlisLogoPx(logoDotScale);

          float ringSweep = (partType >= 1.5) ? (0.5 + 0.5 * sin(aLogoA.y - 1.2)) * 0.20 : 0.0;
          float outerFirst = (1.0 - aMeta.z) * 0.16;
          float eyeHold = (partType < 1.5) ? 0.10 : 0.0;
          float st = clamp(outerFirst + ringSweep + eyeHold + aSphere.w * 0.08, 0.0, 0.42);

          float local = clamp((uLogoMorph - st) / max(0.001, 1.0 - st), 0.0, 1.0);
          float e = easeSilky(local);
          float bell = sin(e * PI);
          float bellSoft = bell * (1.0 - 0.30 * e);

          vec2 normStart = (targetScreenPx - uOrbCenter) / max(uLogoSpanPx * 0.5, 1.0);
          vec3 flowSample = vec3(normStart * 1.85, e * 1.65 + uLogoMorph * 0.85);
          vec3 curl3D = fastCurl(flowSample, vec3(27.4, 61.9, 14.3));

          vec2 linearPx = mix(targetScreenPx, logoPx, e);
          vec2 rel = linearPx - uOrbCenter;

          float scaleNorm = uLogoSpanPx / 340.0;
          float zDepth3D = bell * (0.62 * curl3D.z + 0.38 * sin(aSphere.x * 2.0 + e * PI));
          vec3 p3D = vec3(rel / max(uLogoSpanPx * 0.5, 1.0), zDepth3D);

          float vortexSpin = bellSoft * (0.48 + 0.42 * aMeta.z);
          p3D.xy = rot2(vortexSpin) * p3D.xy;
          p3D.xz = rot2(bell * 0.42) * p3D.xz;
          p3D.yz = rot2(bell * -0.22) * p3D.yz;
          p3D.xy *= (1.0 + bell * (0.18 + 0.12 * aMeta.z));

          float persp3D = 2.55 / max(2.55 - p3D.z, 0.85);
          vec2 projectedPx = uOrbCenter + p3D.xy * persp3D * (uLogoSpanPx * 0.5);

          vec2 delta = logoPx - targetScreenPx;
          float dist = length(delta) + 0.001;
          vec2 perp = vec2(-delta.y, delta.x) / dist;
          vec2 smokeFlow = curl3D.xy * (108.0 * scaleNorm) * bell;
          float sWave = sin(e * 2.0 * PI + aSphere.y * 1.8) * (24.0 * scaleNorm) * bell;

          vec2 finalScreenPx = projectedPx + smokeFlow + perp * sWave;

          vec3 marlisInk = vec3(0.075, 0.078, 0.090);
          vec3 champagneMist = vec3(0.42, 0.39, 0.34);
          float colorMorph = smoothstep(0.16, 0.78, e);
          float ridgeGlint = smoothstep(0.55, 1.45, length(curl3D)) * bell * (1.0 - smoothstep(0.65, 0.95, e)) * 0.35;
          vec3 finalCol = mix(aColorAlpha.rgb, marlisInk, colorMorph);
          finalCol = mix(finalCol, champagneMist, ridgeGlint);

          float rPhoto = uBaseR * uDotScale * (aMeta.y > 0.45 ? 0.92 : 1.0);
          float photoRadPx = rPhoto * uScale * uDpr;
          float logoRadPx = clamp(uBaseR * uDotScale * logoDotScale * uScale * uDpr, 1.0 * uDpr, 4.2 * uDpr);
          float midFine = 1.0 - bell * 0.26;
          float finalRadPx = mix(photoRadPx, logoRadPx, smoothstep(0.35, 0.95, e)) * midFine * (0.78 + 0.22 * persp3D);

          float keepFade = mix(1.0 - smoothstep(0.14, 0.68, e), 1.0, isKeeper);
          float depthAlpha = clamp(0.76 + p3D.z * 0.32, 0.45, 1.15);
          float airyDamp = 1.0 - bell * 0.26;
          float finalAlpha = mix(aColorAlpha.a, 0.96, smoothstep(0.28, 0.92, e)) * keepFade * airyDamp * depthAlpha;

          if (finalAlpha <= 0.003 || finalRadPx <= 0.04) {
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
          return;
        }

        // --- ACT 1 & ACT 2: Rotating Dancing 3D Sphere -> Fluid Curl-Smoke Morph -> Photo ---
        float layerRole = aSphere.z;
        float isCompanion = step(1.5, layerRole);

        if (uMorph <= 0.0001 && isCompanion > 0.5) {
          gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
          gl_PointSize = 0.0;
          vColor = vec3(0.0); vAlpha = 0.0; vPointSize = 0.0; vRadiusPx = 0.0;
          return;
        }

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

        float spinTheta = baseTheta + t * (0.14 + 0.05 * shellId) * (shellId > 0.5 ? 1.0 : -0.65)
                        + 0.055 * sin(bPhase * 1.5708) + 0.03 * toiSync;
        vec3 dir = vec3(sinPhi * cos(spinTheta), cosPhi, sinPhi * sin(spinTheta));

        float waveAng = t * 0.34 + sin(t * 0.23) * 0.95 + sin(bPhase * 0.7854) * 0.28;
        vec3 waveDir = normalize(vec3(cos(waveAng), sin(waveAng) * 0.85, sin(t * 0.29) * 0.55));
        float hemi = 0.5 + 0.5 * dot(dir, waveDir);
        float shapedHemi = hemi * hemi * (3.0 - 2.0 * hemi);
        float crescentCap = smoothstep(0.22, 0.70, hemi);
        float oppRim = smoothstep(0.55, 0.96, 1.0 - hemi) * 0.42;
        float energy = max(crescentCap * (0.34 + 0.66 * shapedHemi), oppRim);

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

        float r3D = length(sPos);
        float maxSphereR = (isShell > 0.5 ? 0.84 : 0.88) + kick * 0.055 + drop * 0.045;
        if (r3D > maxSphereR && r3D > 0.001) {
          sPos *= (mix(r3D, maxSphereR, 0.78) / r3D);
        }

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

        vec2 finalScreenPx = orbScreenPx;
        vec3 finalCol = inkColor;
        float finalAlpha = orbAlpha;
        float finalRadPx = clamp(orbSize * persp * 0.54 * uDpr, 0.55 * uDpr, 2.3 * uDpr);

        if (uMorph > 0.0001) {
          float st = aMeta.x * 0.40;
          float local = clamp((uMorph - st) / max(0.001, 1.0 - st), 0.0, 1.0);
          float e = easeSilky(local);

          vec2 linearPx = mix(orbScreenPx, targetScreenPx, e);
          vec2 delta = targetScreenPx - orbScreenPx;
          float dist = length(delta) + 0.001;
          vec2 perp = vec2(-delta.y, delta.x) / dist;

          float bell = sin(e * PI);
          float bellCurve = bell * bell;
          float scaleNorm = uOrbRadiusPx / 210.0;

          vec2 curlSmoke = (c1.xy * 115.0 + c2.xy * 68.0) * scaleNorm * bell;
          float sCurve = (sin(e * PI) * 44.0 + sin(e * 2.0 * PI) * 26.0 * (aMeta.w - 0.5)) * scaleNorm * (1.0 - e * 0.45);
          vec2 outDir = normalize(linearPx - uOrbCenter + vec2(0.001, 0.0));
          vec2 airyBreath = outDir * (28.0 + 34.0 * aMeta.z) * scaleNorm * bellCurve;

          finalScreenPx = linearPx + curlSmoke + perp * sCurve + airyBreath;

          float colorMorph = smoothstep(0.32, 0.86, e);
          finalCol = mix(inkColor, aColorAlpha.rgb, colorMorph);

          float rPhoto = uBaseR * uDotScale;
          if (aMeta.y > 0.45 && e > 0.88) rPhoto *= 0.92;
          float photoRadPx = rPhoto * uScale * uDpr;

          float midAirFine = 1.0 - bell * 0.26;
          finalRadPx = mix(finalRadPx, photoRadPx, smoothstep(0.25, 0.94, e)) * midAirFine;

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
    // Keep aSphere at location 0 so attrib 0 is ALWAYS an active array buffer during instant Frame-0 boot!
    gl.bindAttribLocation(prog, 0, 'aSphere');
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('Hero WebGL link error:', gl.getProgramInfoLog(prog));
      return;
    }
    gl.useProgram(prog);

    const ptRange = gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE);
    const maxPt = ptRange ? ptRange[1] : 128;

    const attribLocs = {
      aPos: gl.getAttribLocation(prog, 'aPos'),
      aColorAlpha: gl.getAttribLocation(prog, 'aColorAlpha'),
      aSphere: gl.getAttribLocation(prog, 'aSphere'),
      aDetail: gl.getAttribLocation(prog, 'aDetail'),
      aMeta: gl.getAttribLocation(prog, 'aMeta'),
      aLogoA: gl.getAttribLocation(prog, 'aLogoA'),
      aLogoB: gl.getAttribLocation(prog, 'aLogoB'),
      aWave: gl.getAttribLocation(prog, 'aWave'),
    };

    function createVBO(data) {
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      return b;
    }

    function attachVBO(name, buf, size, type, norm) {
      const loc = attribLocs[name];
      if (loc >= 0) {
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, size, type, norm, 0, 0);
      }
    }

    // -----------------------------------------------------------------------
    // 2A. Instant Frame-0 Procedural 3D Sphere (208K primary dots in ~8ms!)
    //     Uses inline xorshift32 + exact Fibonacci distribution so Frame 0 paints immediately
    //     and the background swap to 416K is 100% visually seamless!
    // -----------------------------------------------------------------------
    const BOOT_COUNT = 208000;
    const bootSphere = new Float32Array(BOOT_COUNT * 4);
    const bootDetail = new Float32Array(BOOT_COUNT * 4);
    const invBoot = 1.0 / BOOT_COUNT;
    const twoPi = Math.PI * 2.0;
    const invU32 = 1.0 / 4294967296.0;
    let rng = 0x13579bdf;
    for (let i = 0; i < BOOT_COUNT; i++) {
      const c4 = i * 4;
      const uY = (i + 0.5) * invBoot;
      bootSphere[c4] = (i * goldenAngle) % twoPi;
      bootSphere[c4 + 1] = 1.0 - 2.0 * uY;

      rng ^= rng << 13; rng ^= rng >>> 17; rng ^= rng << 5;
      const r1 = (rng >>> 0) * invU32;
      rng ^= rng << 13; rng ^= rng >>> 17; rng ^= rng << 5;
      const r2 = (rng >>> 0) * invU32;
      rng ^= rng << 13; rng ^= rng >>> 17; rng ^= rng << 5;
      const r3 = (rng >>> 0) * invU32;
      rng ^= rng << 13; rng ^= rng >>> 17; rng ^= rng << 5;
      const r4 = (rng >>> 0) * invU32;

      bootSphere[c4 + 2] = r1 < 0.84 ? 0.0 : 1.0;
      bootSphere[c4 + 3] = r2;
      bootDetail[c4] = (r1 + r2 + r3 - 1.5) * 0.85;
      bootDetail[c4 + 1] = (r2 + r3 + r4 - 1.5) * 0.85;
      bootDetail[c4 + 2] = r4;
      bootDetail[c4 + 3] = (i % 3) * 0.5;
    }

    const bootBufSphere = createVBO(bootSphere);
    const bootBufDetail = createVBO(bootDetail);
    attachVBO('aSphere', bootBufSphere, 4, gl.FLOAT, false);
    attachVBO('aDetail', bootBufDetail, 4, gl.FLOAT, false);

    // Disable portrait/logo/wave arrays until background hydration finishes (Act 1 only reads aSphere & aDetail)
    ['aPos', 'aColorAlpha', 'aMeta', 'aLogoA', 'aLogoB', 'aWave'].forEach((name) => {
      const loc = attribLocs[name];
      if (loc >= 0) {
        gl.disableVertexAttribArray(loc);
        gl.vertexAttrib4f(loc, 0.0, 0.0, 0.0, 0.0);
      }
    });

    let activeCount = BOOT_COUNT;
    let isHydrated = false;

    // -----------------------------------------------------------------------
    // 2B. Zero-Stutter Background Time-Sliced Hydrator (decodes 4.2MB dot-data in <=5ms frames!)
    // -----------------------------------------------------------------------
    let hPhase = 0; // 0: wait DATA, 1: chunked base64->bytes, 2: Y-buckets, 3: main attrs, 4: X-buckets, 5: wave attrs, 6: GPU VBO upload, 7: done
    let hCursor = 0;
    let hByteOff = 0;
    let hB64 = null;
    let hRawBytes = null;
    let hView = null;
    let hPosXY = null;
    let hColorRGBA = null;
    let hSphereAttr = null;
    let hDetailAttr = null;
    let hMetaU8 = null;
    let hLogoA = null;
    let hLogoB = null;
    let hWaveAttr = null;
    let hBucketCounts = null;
    let hDotBucket = null;
    let hBucketCursor = null;
    let hLogoApproxX = null;
    let hXCounts = null;
    let hXBucket = null;
    let hXCursor = null;
    let hMaxDistFromFace = 1;
    let hMaxRadial = 1;
    let hUploadQueue = null;
    let hUploadedVBOs = null;

    function stepHydration(budgetMs) {
      if (isHydrated) return;
      const tEnd = performance.now() + budgetMs;

      while (performance.now() < tEnd && !isHydrated) {
        if (hPhase === 0) {
          const DATA = window.DOT_PORTRAIT_DATA;
          if (!DATA) return;
          COUNT = DATA.count;
          IMG_W = DATA.width;
          IMG_H = DATA.height;
          BASE_R = DATA.baseRadius || 0.72;
          BBOX = DATA.bbox;
          SUBJ_W = BBOX.maxX - BBOX.minX;
          SUBJ_H = BBOX.maxY - BBOX.minY;
          FACE_CX = DATA.faceCenter.x;
          FACE_CY = DATA.faceCenter.y;
          SUBJ_CX = (BBOX.minX + BBOX.maxX) * 0.5;
          SUBJ_CY = (BBOX.minY + BBOX.maxY) * 0.48;
          hMaxDistFromFace = Math.hypot(IMG_W * 0.58, IMG_H * 0.84);
          hMaxRadial = Math.hypot(SUBJ_W * 0.55, SUBJ_H * 0.55);
          hasMeta = true;

          hB64 = DATA.dotsBase64;
          hRawBytes = new Uint8Array(COUNT * 8);
          hCursor = 0;
          hByteOff = 0;
          hPhase = 1;
        } else if (hPhase === 1) {
          // Chunked base64 decode (exact multiple of 4 chars -> ~2ms per slice, zero frame hitch!)
          const b64Len = hB64.length;
          const end = Math.min(b64Len, hCursor + 262144);
          const chunkBin = atob(hB64.slice(hCursor, end));
          for (let j = 0; j < chunkBin.length; j++) {
            hRawBytes[hByteOff++] = chunkBin.charCodeAt(j);
          }
          hCursor = end;
          if (hCursor >= b64Len) {
            hB64 = null;
            hView = new DataView(hRawBytes.buffer, hRawBytes.byteOffset, hRawBytes.byteLength);
            hPosXY = new Float32Array(COUNT * 2);
            hColorRGBA = new Uint8Array(COUNT * 4);
            hSphereAttr = new Float32Array(COUNT * 4);
            hDetailAttr = new Float32Array(COUNT * 4);
            hMetaU8 = new Uint8Array(COUNT * 4);
            hLogoA = new Float32Array(COUNT * 4);
            hLogoB = new Float32Array(COUNT * 4);
            hWaveAttr = new Float32Array(COUNT * 4);
            hBucketCounts = new Uint32Array(BUCKETS);
            hDotBucket = new Uint8Array(COUNT);
            hLogoApproxX = new Float32Array(COUNT);
            hCursor = 0;
            hPhase = 2;
          }
        } else if (hPhase === 2) {
          const end = Math.min(COUNT, hCursor + 36000);
          const invSubjH = 1.0 / Math.max(1, SUBJ_H);
          const minY = BBOX.minY;
          for (let i = hCursor; i < end; i++) {
            const off = i * 8;
            const x = hView.getUint16(off, true) / 16;
            const y = hView.getUint16(off + 2, true) / 16;
            hPosXY[i * 2] = x;
            hPosXY[i * 2 + 1] = y;

            const c4 = i * 4;
            hColorRGBA[c4] = hRawBytes[off + 4];
            hColorRGBA[c4 + 1] = hRawBytes[off + 5];
            hColorRGBA[c4 + 2] = hRawBytes[off + 6];
            const packed = hRawBytes[off + 7];
            hColorRGBA[c4 + 3] = Math.round((((packed >> 4) & 0x0f) / 15) * 255);

            const ny = Math.max(0, Math.min(0.9999, (y - minY) * invSubjH));
            const b = (ny * BUCKETS) | 0;
            hDotBucket[i] = b;
            hBucketCounts[b]++;
          }
          hCursor = end;
          if (hCursor >= COUNT) {
            hBucketCursor = new Uint32Array(BUCKETS);
            let running = 0;
            for (let b = 0; b < BUCKETS; b++) {
              hBucketCursor[b] = running;
              running += hBucketCounts[b];
            }
            hCursor = 0;
            hPhase = 3;
          }
        } else if (hPhase === 3) {
          const end = Math.min(COUNT, hCursor + 20000);
          for (let i = hCursor; i < end; i++) {
            const x = hPosXY[i * 2];
            const y = hPosXY[i * 2 + 1];
            const c4 = i * 4;
            const imp = (hRawBytes[i * 8 + 7] & 0x0f) / 15;

            const b = hDotBucket[i];
            const rank = hBucketCursor[b]++;
            const uY = (rank + 0.5) / COUNT;
            const cosPhi = 1.0 - 2.0 * uY;
            const theta = (rank * goldenAngle) % (Math.PI * 2.0);

            const h1 = hash01(i * 7 + 1);
            const h2 = hash01(i * 7 + 2);
            const h3 = hash01(i * 7 + 3);
            const h4 = hash01(i * 7 + 4);
            const h5 = hash01(i * 7 + 5);
            const h6 = hash01(i * 7 + 6);
            const h7 = hash01(i * 7 + 7);

            const isPrimary = (i & 1) === 0;
            let layerRole = 2.0;
            if (isPrimary) {
              layerRole = h2 < 0.84 ? 0.0 : 1.0;
            }

            hSphereAttr[c4] = theta;
            hSphereAttr[c4 + 1] = cosPhi;
            hSphereAttr[c4 + 2] = layerRole;
            hSphereAttr[c4 + 3] = h3;

            hDetailAttr[c4] = gaussianish(i + 17);
            hDetailAttr[c4 + 1] = gaussianish(i + 911);
            hDetailAttr[c4 + 2] = h4;
            hDetailAttr[c4 + 3] = (rank % 3) / 2.0;

            const dFace = Math.hypot(x - FACE_CX, y - FACE_CY) / hMaxDistFromFace;
            const rNorm = Math.min(1.0, Math.hypot(x - SUBJ_CX, y - SUBJ_CY) / hMaxRadial);
            const waveOffset = (0.5 + 0.5 * Math.sin(theta * 2.0 + cosPhi * 2.4)) * 0.14;
            const delay = Math.min(0.42, dFace * 0.16 + waveOffset + h5 * 0.12);

            hMetaU8[c4] = Math.round(delay * 255);
            hMetaU8[c4 + 1] = Math.round(imp * 255);
            hMetaU8[c4 + 2] = Math.round(rNorm * 255);
            hMetaU8[c4 + 3] = Math.round((0.45 + h1 * 0.55) * 255);

            const isLogoKeeper = (i & 3) === 0;
            const assignEye = rNorm < 0.44 || (rNorm < 0.56 && h6 < 0.42);

            if (assignEye) {
              const isRight = x >= SUBJ_CX;
              let uPill, vCaps;
              if (h7 < PILL_RECT_FRAC) {
                uPill = h1 * 2.0 - 1.0;
                vCaps = h3 * 2.0 - 1.0;
              } else {
                const ang = h1 * Math.PI;
                const rr = Math.sqrt(h3);
                uPill = Math.cos(ang) * rr;
                const capSign = h4 < 0.5 ? -1.0 : 1.0;
                vCaps = capSign * (1.0 + Math.sin(ang) * rr);
              }
              hLogoA[c4] = uPill;
              hLogoA[c4 + 1] = vCaps;
              hLogoA[c4 + 2] = isRight ? 1.0 : -1.0;
              hLogoA[c4 + 3] = isLogoKeeper ? 1.0 : 0.0;

              hLogoB[c4] = isRight ? 1.0 : 0.0;
              hLogoB[c4 + 1] = h5 * 6.283185;
              hLogoB[c4 + 2] = 0.0;
              hLogoB[c4 + 3] = 0.0;

              hLogoApproxX[i] = (isRight ? 0.1227 : -0.1227) + uPill * 0.041;
            } else {
              let lo = 0;
              let hi = numMarlisDots - 1;
              while (lo < hi) {
                const mid = (lo + hi) >> 1;
                if (marlisCdf[mid] < h7) lo = mid + 1;
                else hi = mid;
              }
              const mIdx = lo;
              const mDot = MARLIS_LOGO_RAW_DOTS[mIdx];
              const mRNorm = mDot[0];
              const mBaseAng = mDot[1];
              const mRad = Math.max(0.0028, mDot[2]);
              const mAspect = mDot[3];

              const discAng = h1 * Math.PI * 2.0;
              const discR = Math.sqrt(h3);
              const rx = mRad * Math.sqrt(mAspect);
              const ry = mRad / Math.sqrt(mAspect);
              const ex = Math.cos(discAng) * discR * rx;
              const ey = Math.sin(discAng) * discR * ry;
              const dotTilt = mBaseAng + (mIdx % 3) * 0.4;
              const ct = Math.cos(dotTilt);
              const st = Math.sin(dotTilt);
              const offX = ex * ct - ey * st;
              const offY = ex * st + ey * ct;

              hLogoA[c4] = mRNorm;
              hLogoA[c4 + 1] = mBaseAng;
              hLogoA[c4 + 2] = offX;
              hLogoA[c4 + 3] = offY;

              hLogoB[c4] = isLogoKeeper ? 3.0 : 2.0;
              hLogoB[c4 + 1] = mIdx * 0.73;
              hLogoB[c4 + 2] = 0.010 + (mIdx % 3) * 0.0035;
              hLogoB[c4 + 3] = 0.72 + (mIdx % 5) * 0.14;

              hLogoApproxX[i] = Math.cos(mBaseAng) * mRNorm + offX;
            }
          }
          hCursor = end;
          if (hCursor >= COUNT) {
            hRawBytes = null;
            hView = null;
            hDotBucket = null;
            hBucketCounts = null;
            hBucketCursor = null;
            hXCounts = new Uint32Array(BUCKETS);
            hXBucket = new Uint8Array(COUNT);
            hCursor = 0;
            hPhase = 4;
          }
        } else if (hPhase === 4) {
          const end = Math.min(COUNT, hCursor + 48000);
          for (let i = hCursor; i < end; i++) {
            const nx = Math.max(0, Math.min(0.9999, (hLogoApproxX[i] + 0.52) / 1.04));
            const b = (nx * BUCKETS) | 0;
            hXBucket[i] = b;
            hXCounts[b]++;
          }
          hCursor = end;
          if (hCursor >= COUNT) {
            hXCursor = new Uint32Array(BUCKETS);
            let xRun = 0;
            for (let b = 0; b < BUCKETS; b++) {
              hXCursor[b] = xRun;
              xRun += hXCounts[b];
            }
            hLogoApproxX = null;
            hCursor = 0;
            hPhase = 5;
          }
        } else if (hPhase === 5) {
          const end = Math.min(COUNT, hCursor + 48000);
          for (let i = hCursor; i < end; i++) {
            const c4 = i * 4;
            const xRank = hXCursor[hXBucket[i]]++;
            const uLin = ((xRank + 0.5) / COUNT) * 2.0 - 1.0;
            const uX = uLin * (0.70 + 0.30 * uLin * uLin);
            const hA = hash01(i * 11 + 3);
            const hB = hash01(i * 11 + 7);
            hWaveAttr[c4] = uX;
            hWaveAttr[c4 + 1] = hA * 2.0 - 1.0;
            hWaveAttr[c4 + 2] = xRank % 3;
            hWaveAttr[c4 + 3] = hB * 2.0 - 1.0;
          }
          hCursor = end;
          if (hCursor >= COUNT) {
            hXCounts = null;
            hXBucket = null;
            hXCursor = null;
            hUploadQueue = [
              ['aPos', hPosXY, 2, gl.FLOAT, false],
              ['aColorAlpha', hColorRGBA, 4, gl.UNSIGNED_BYTE, true],
              ['aSphere', hSphereAttr, 4, gl.FLOAT, false],
              ['aDetail', hDetailAttr, 4, gl.FLOAT, false],
              ['aMeta', hMetaU8, 4, gl.UNSIGNED_BYTE, true],
              ['aLogoA', hLogoA, 4, gl.FLOAT, false],
              ['aLogoB', hLogoB, 4, gl.FLOAT, false],
              ['aWave', hWaveAttr, 4, gl.FLOAT, false],
            ];
            hUploadedVBOs = [];
            hCursor = 0;
            hPhase = 6;
          }
        } else if (hPhase === 6) {
          // Upload 1 VBO per step so GPU upload never causes a micro-stutter on the dancing sphere
          const item = hUploadQueue[hCursor];
          hUploadedVBOs.push([item[0], createVBO(item[1]), item[2], item[3], item[4]]);
          hCursor++;
          if (hCursor >= hUploadQueue.length) {
            // Atomically swap from instant 208K boot sphere -> full 416K unified buffers!
            for (let k = 0; k < hUploadedVBOs.length; k++) {
              const v = hUploadedVBOs[k];
              attachVBO(v[0], v[1], v[2], v[3], v[4]);
            }
            gl.deleteBuffer(bootBufSphere);
            gl.deleteBuffer(bootBufDetail);
            activeCount = COUNT;
            computeFit();

            // Free temporary JS typed arrays for GC
            hPosXY = hColorRGBA = hSphereAttr = hDetailAttr = null;
            hMetaU8 = hLogoA = hLogoB = hWaveAttr = null;
            hUploadQueue = hUploadedVBOs = null;
            isHydrated = true;
            hPhase = 7;
          }
          return; // yield after each GPU buffer upload
        }
      }
    }

    const u = {
      res: gl.getUniformLocation(prog, 'uResolution'),
      off: gl.getUniformLocation(prog, 'uOffset'),
      orbCenter: gl.getUniformLocation(prog, 'uOrbCenter'),
      orbRadiusPx: gl.getUniformLocation(prog, 'uOrbRadiusPx'),
      logoSpanPx: gl.getUniformLocation(prog, 'uLogoSpanPx'),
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
      logoMorph: gl.getUniformLocation(prog, 'uLogoMorph'),
      logoTime: gl.getUniformLocation(prog, 'uLogoTime'),
      logoEyes: gl.getUniformLocation(prog, 'uLogoEyes'),
      logoBrow: gl.getUniformLocation(prog, 'uLogoBrow'),
      logoBreath: gl.getUniformLocation(prog, 'uLogoBreath'),
      logoRipple: gl.getUniformLocation(prog, 'uLogoRipple'),
      waveMorph: gl.getUniformLocation(prog, 'uWaveMorph'),
      waveTime: gl.getUniformLocation(prog, 'uWaveTime'),
      returnMorph: gl.getUniformLocation(prog, 'uReturnMorph'),
      maxPt: gl.getUniformLocation(prog, 'uMaxPt'),
    };

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    // -----------------------------------------------------------------------
    // 3. Master Timeline + Seamless Endless ~3-Second Showcase Loop:
    //    Intro (once on load):
    //      0.0s -> 2.5s: 3D Obsidian Sphere dancing to 128 BPM Toi/Disco beat
    //      2.5s -> 5.0s: Silky Curl-Smoke Morph -> Bael's 416K Portrait
    //    Endless Showcase Cycle (repeats forever, auto-pauses off-screen):
    //      [0.0s -> 3.0s]:   3.0s crisp hold on Bael's 416K Photo
    //      [3.0s -> 5.5s]:   2.5s 3D Curl-Smoke Vortex Morph -> Marlis AI Logo
    //      [5.5s -> 8.7s]:   3.2s Live Marlis AI Logo (serious eyes look LEFT -> blink -> RIGHT -> CENTER!)
    //      [8.7s -> 11.1s]:  2.4s Silky 3D Ribbon Morph -> Colored 3D Soundwave
    //      [11.1s -> 14.3s]: 3.2s Living 3D Intertwined Soundwave Ribbons
    //      [14.3s -> 16.8s]: 2.5s Silky 3D Ribbon-to-Portrait Blossom -> back to Bael's 416K Photo!
    // -----------------------------------------------------------------------
    const DANCE_DURATION = 2500;
    const INTRO_MORPH_DURATION = 2500;
    const INTRO_END = DANCE_DURATION + INTRO_MORPH_DURATION; // 5000 ms

    const PHOTO_HOLD_MS = 3000;
    const LOGO_MORPH_MS = 2500;
    const LOGO_HOLD_MS = 3000;
    const WAVE_MORPH_MS = 2400;
    const WAVE_HOLD_MS = 3000;
    const RETURN_MORPH_MS = 2500;

    const T_PHOTO_END = PHOTO_HOLD_MS;                     // 3000
    const T_LOGO_MORPH_END = T_PHOTO_END + LOGO_MORPH_MS;  // 5500
    const T_LOGO_HOLD_END = T_LOGO_MORPH_END + LOGO_HOLD_MS; // 8700
    const T_WAVE_MORPH_END = T_LOGO_HOLD_END + WAVE_MORPH_MS; // 11100
    const T_WAVE_HOLD_END = T_WAVE_MORPH_END + WAVE_HOLD_MS;  // 14300
    const CYCLE_TOTAL_MS = T_WAVE_HOLD_END + RETURN_MORPH_MS; // 16800

    const USER_SPEED = 2.5;

    let morphProg = reducedMotion ? 1.0 : 0.0;
    let logoMorphProg = 0.0;
    let waveMorphProg = 0.0;
    let returnMorphProg = 0.0;
    let simTime = 1.4;
    let beatTime = 0.0;
    let spinAngle = 0.0;
    let logoOrbitTime = 0.0;
    let logoHoldSec = 0.0;
    let waveTime = 0.0;
    let timelineMs = 0.0;
    let lastTime = 0;
    let isHeroVisible = true;

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        isHeroVisible = entries[0]?.isIntersecting !== false;
      }, { threshold: 0.02 }).observe(stage);
    }

    function drawFrame(mProg, lProg, wProg, rProg, sTime, bTime, sAngle, lOrbitTime, lHoldSec, wTime) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const grooveStrength = mProg <= 0.0
        ? 1.0
        : Math.max(0.0, 1.0 - Math.min(1.0, mProg / 0.30));
      const groove = computeGroove(bTime, grooveStrength);
      const logoState = (lProg > 0.0001 && wProg < 0.9999 && rProg <= 0.0001)
        ? computeMarlisLogoState(lHoldSec, lProg)
        : { open: 1.0, headTilt: 0.0, gazeX: 0.0, gazeY: 0.0, breath: 1.0, rippleAge: 99.0, lidLower: 0.0, browSlant: 0.0 };

      const orbCx = BLEED_X + stageW * 0.5;
      const orbCy = BLEED_TOP + stageH * 0.47;
      const orbRadiusPx = Math.min(stageW, stageH) * 0.54;
      const logoSpanPx = Math.min(stageW, stageH) * 0.90;

      gl.uniform2f(u.res, cssW, cssH);
      gl.uniform2f(u.off, offsetX, offsetY);
      gl.uniform2f(u.orbCenter, orbCx, orbCy);
      gl.uniform1f(u.orbRadiusPx, orbRadiusPx);
      gl.uniform1f(u.logoSpanPx, logoSpanPx);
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
      gl.uniform1f(u.logoMorph, lProg);
      gl.uniform1f(u.logoTime, lOrbitTime);
      gl.uniform4f(u.logoEyes, logoState.open, logoState.headTilt, logoState.gazeX, logoState.gazeY);
      gl.uniform2f(u.logoBrow, logoState.lidLower, logoState.browSlant);
      gl.uniform1f(u.logoBreath, logoState.breath);
      gl.uniform1f(u.logoRipple, logoState.rippleAge);
      gl.uniform1f(u.waveMorph, wProg);
      gl.uniform1f(u.waveTime, wTime);
      gl.uniform1f(u.returnMorph, rProg);
      gl.uniform1f(u.maxPt, maxPt);

      gl.drawArrays(gl.POINTS, 0, activeCount);
    }

    function tick(now) {
      const dtSec = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (reducedMotion) {
        if (!isHydrated) {
          stepHydration(14.0);
          if (isHydrated) {
            drawFrame(1.0, 0.0, 0.0, 0.0, simTime, beatTime, spinAngle, 0.0, 0.0, 0.0);
          } else {
            requestAnimationFrame(tick);
          }
        }
        return;
      }

      // Advance master choreography clock only while visible (so returning to hero resumes seamlessly!)
      if (isHeroVisible && !document.hidden) {
        if (!isHydrated) {
          // Keep the instant 3D Sphere dancing smoothly until 416K portrait buffers finish hydrating
          timelineMs = Math.min(DANCE_DURATION, timelineMs + dtSec * 1000);
          morphProg = 0.0;
          logoMorphProg = 0.0;
          waveMorphProg = 0.0;
          returnMorphProg = 0.0;
          simTime += dtSec * USER_SPEED;
          beatTime += dtSec;
          spinAngle += dtSec * 0.72;
        } else {
          timelineMs += dtSec * 1000;

          if (timelineMs <= DANCE_DURATION) {
            morphProg = 0.0;
            logoMorphProg = 0.0;
            waveMorphProg = 0.0;
            returnMorphProg = 0.0;
            simTime += dtSec * USER_SPEED;
            beatTime += dtSec;
            spinAngle += dtSec * 0.72;
          } else if (timelineMs <= INTRO_END) {
            morphProg = Math.min(1.0, (timelineMs - DANCE_DURATION) / INTRO_MORPH_DURATION);
            logoMorphProg = 0.0;
            waveMorphProg = 0.0;
            returnMorphProg = 0.0;
            const coast = Math.max(0.0, 1.0 - morphProg);
            simTime += dtSec * USER_SPEED * coast * coast;
            beatTime += dtSec * coast;
            spinAngle += dtSec * 0.72 * coast * coast;
          } else {
            // Seamless endless 3-second showcase cycle: Photo -> Marlis Logo -> 3D Soundwave -> Photo!
            morphProg = 1.0;
            const cycleMs = (timelineMs - INTRO_END) % CYCLE_TOTAL_MS;

            if (cycleMs <= T_PHOTO_END) {
              logoMorphProg = 0.0;
              waveMorphProg = 0.0;
              returnMorphProg = 0.0;
              logoHoldSec = 0.0;
            } else if (cycleMs <= T_LOGO_MORPH_END) {
              logoMorphProg = Math.min(1.0, (cycleMs - T_PHOTO_END) / LOGO_MORPH_MS);
              waveMorphProg = 0.0;
              returnMorphProg = 0.0;
              logoHoldSec = 0.0;
              if (logoMorphProg > 0.5) {
                logoOrbitTime += dtSec * ((logoMorphProg - 0.5) * 2.0);
              }
            } else if (cycleMs <= T_LOGO_HOLD_END) {
              logoMorphProg = 1.0;
              waveMorphProg = 0.0;
              returnMorphProg = 0.0;
              logoHoldSec = (cycleMs - T_LOGO_MORPH_END) / 1000;
              logoOrbitTime += dtSec;
            } else if (cycleMs <= T_WAVE_MORPH_END) {
              logoMorphProg = 1.0;
              waveMorphProg = Math.min(1.0, (cycleMs - T_LOGO_HOLD_END) / WAVE_MORPH_MS);
              returnMorphProg = 0.0;
              logoHoldSec = LOGO_HOLD_MS / 1000;
              logoOrbitTime += dtSec * (1.0 - waveMorphProg);
              waveTime += dtSec * Math.max(0.25, waveMorphProg);
            } else if (cycleMs <= T_WAVE_HOLD_END) {
              logoMorphProg = 1.0;
              waveMorphProg = 1.0;
              returnMorphProg = 0.0;
              waveTime += dtSec;
            } else {
              logoMorphProg = 1.0;
              waveMorphProg = 1.0;
              returnMorphProg = Math.min(1.0, (cycleMs - T_WAVE_HOLD_END) / RETURN_MORPH_MS);
              waveTime += dtSec * (1.0 - returnMorphProg * 0.65);
            }
          }
        }

        drawFrame(
          morphProg, logoMorphProg, waveMorphProg, returnMorphProg,
          simTime, beatTime, spinAngle, logoOrbitTime, logoHoldSec, waveTime
        );
      }

      // Run background hydration slice AFTER submitting GPU frame (keeps 60-120 FPS silky smooth!)
      if (!isHydrated) {
        stepHydration(5.0);
      }

      requestAnimationFrame(tick);
    }

    let hasStarted = false;

    function startSequence() {
      if (hasStarted) return;
      if (!computeFit()) return;
      hasStarted = true;
      canvas.classList.add('is-ready');

      lastTime = performance.now();
      timelineMs = 0.0;
      morphProg = 0.0;
      logoMorphProg = 0.0;
      waveMorphProg = 0.0;
      returnMorphProg = 0.0;
      simTime = 1.4;
      beatTime = 0.0;
      spinAngle = 0.0;
      logoOrbitTime = 0.0;
      logoHoldSec = 0.0;
      waveTime = 0.0;

      if (reducedMotion) {
        stepHydration(14.0);
        if (isHydrated) {
          drawFrame(1.0, 0.0, 0.0, 0.0, simTime, beatTime, spinAngle, 0.0, 0.0, 0.0);
        } else {
          drawFrame(0.0, 0.0, 0.0, 0.0, simTime, beatTime, spinAngle, 0.0, 0.0, 0.0);
          requestAnimationFrame(tick);
        }
        return;
      }

      // Draw Frame 0 IMMEDIATELY on page open!
      drawFrame(0.0, 0.0, 0.0, 0.0, simTime, beatTime, spinAngle, 0.0, 0.0, 0.0);
      requestAnimationFrame(tick);
    }

    const onResize = () => {
      if (!hasStarted) {
        startSequence();
        return;
      }
      if (!computeFit()) return;
      drawFrame(
        morphProg, logoMorphProg, waveMorphProg, returnMorphProg,
        simTime, beatTime, spinAngle, logoOrbitTime, logoHoldSec, waveTime
      );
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
