(function () {
  'use strict';

  var MAX_PARTICLES = 200000;
  var DEFAULT_PARTICLES = 200000;

  var PALETTES = {
    obsidian: {
      lightBg: true,
      bg: [0.969, 0.965, 0.949],
      core: [0.022, 0.025, 0.034],
      mist: [0.16, 0.18, 0.22]
    },
    gold: {
      lightBg: false,
      bg: [0.0, 0.0, 0.0],
      core: [1.0, 0.97, 0.88],
      mist: [0.96, 0.70, 0.32]
    },
    silver: {
      lightBg: false,
      bg: [0.0, 0.0, 0.0],
      core: [0.98, 0.99, 1.0],
      mist: [0.76, 0.79, 0.85]
    },
    ice: {
      lightBg: false,
      bg: [0.0, 0.0, 0.0],
      core: [0.92, 0.98, 1.0],
      mist: [0.38, 0.74, 1.0]
    },
    emerald: {
      lightBg: false,
      bg: [0.0, 0.0, 0.0],
      core: [0.90, 1.0, 0.96],
      mist: [0.16, 0.88, 0.56]
    },
    nebula: {
      lightBg: false,
      bg: [0.0, 0.0, 0.0],
      core: [0.97, 0.93, 1.0],
      mist: [0.66, 0.44, 1.0]
    }
  };

  var MODE_MAP = {
    auto: 0,
    wave: 1,
    ring: 2,
    crescent: 3
  };

  // Defaults matched to user's chosen setup (Полумесяц, 2.5x, turb 0.65, 200K, bright 1.60, dark-black + Toi/Disco)
  var state = {
    mode: 'crescent',
    groove: 'toi',
    palette: 'obsidian',
    speed: 2.5,
    turbulence: 0.65,
    particleCount: DEFAULT_PARTICLES,
    brightness: 1.6,
    paused: false,
    simTime: 1.4,
    beatTime: 0.0,
    rotX: 0.0,
    rotY: 0.0,
    targetRotX: 0.0,
    targetRotY: 0.0,
    fps: 60
  };

  var canvas = document.getElementById('scene');
  var hudToggle = document.getElementById('hudToggle');
  var hudPanel = document.getElementById('hudPanel');
  var hudClose = document.getElementById('hudClose');
  var hudStats = document.getElementById('hudStats');
  var modeGroup = document.getElementById('modeGroup');
  var grooveGroup = document.getElementById('grooveGroup');
  var paletteGroup = document.getElementById('paletteGroup');
  var speedSlider = document.getElementById('speedSlider');
  var speedVal = document.getElementById('speedVal');
  var turbSlider = document.getElementById('turbSlider');
  var turbVal = document.getElementById('turbVal');
  var densitySlider = document.getElementById('densitySlider');
  var densityVal = document.getElementById('densityVal');
  var brightSlider = document.getElementById('brightSlider');
  var brightVal = document.getElementById('brightVal');
  var playPauseBtn = document.getElementById('playPauseBtn');
  var shotBtn = document.getElementById('shotBtn');
  var resetBtn = document.getElementById('resetBtn');

  // Silent 128 BPM Central Asian Toi / Disco visual beat engine (zero audio!)
  function computeGroove(tSec, active) {
    if (!active) {
      return { kick: 0, toiSync: 0, offBeat: 0, drop: 0, phase: 0, swayX: 0, swayY: 0 };
    }
    var bpm = 128.0;
    var beatPos = tSec * (bpm / 60.0);
    var beatFrac = beatPos - Math.floor(beatPos);

    // 1. Punchy 4-on-the-floor disco kick drum
    var kick = Math.exp(-beatFrac * 7.2);

    // 2. Classic upbeat Toi 3+3+2 syncopated percussion bounce ("ta-da-dam! ta-da-dam!")
    var bar16 = (beatPos * 4.0) % 16.0;
    var toiHits = [0.0, 1.5, 3.0, 4.0, 6.0, 7.5, 8.0, 9.5, 11.0, 12.0, 13.5, 14.5];
    var toiSync = 0.0;
    for (var i = 0; i < toiHits.length; i++) {
      var d = bar16 - toiHits[i];
      if (d < 0) d += 16.0;
      if (d < 1.6) {
        var pulse = Math.exp(-d * 3.4);
        if (pulse > toiSync) toiSync = pulse;
      }
    }

    // 3. Crisp disco off-beat clap / hi-hat
    var offPos = (beatPos + 0.5) % 1.0;
    var offBeat = Math.exp(-offPos * 9.5);

    // 4. 8-beat phrase drop & build-up shimmer
    var phrasePos = (beatPos / 8.0) % 1.0;
    var dropBoom = Math.exp(-phrasePos * 16.0);
    var buildUp = phrasePos > 0.82 ? ((phrasePos - 0.82) / 0.18) * (0.5 + 0.5 * Math.sin(beatPos * 25.13)) : 0.0;
    var drop = Math.min(1.0, dropBoom * 1.15 + buildUp * 0.65);

    // 5. Rhythmic 3D disco groove sway
    var swayY = Math.sin(beatPos * Math.PI * 0.5) * 0.16;
    var swayX = Math.cos(beatPos * Math.PI) * 0.08 + kick * 0.05;

    return {
      kick: kick,
      toiSync: toiSync,
      offBeat: offBeat,
      drop: drop,
      phase: beatPos,
      swayX: swayX,
      swayY: swayY
    };
  }

  var VERTEX_SHADER = [
    'precision highp float;',
    '',
    'attribute vec4 aParam;',   // x: theta [0..2PI], y: cosPhi [-1..1], z: layer (0=shell, 1=volume), w: seed [0..1]
    'attribute vec4 aDetail;',  // x: randR, y: randZ, z: sizeRand, w: shellId [0..1]
    '',
    'uniform float uTime;',
    'uniform float uBeatPhase;',
    'uniform vec4 uBeat;',      // x: kick, y: toiSync, z: offBeat, w: drop
    'uniform float uGroove;',   // 1.0 = Toi/Disco dance, 0.0 = calm
    'uniform float uAspect;',
    'uniform float uDpr;',
    'uniform float uScale;',
    'uniform float uTurbulence;',
    'uniform float uBrightness;',
    'uniform float uMode;',
    'uniform float uLightBg;',
    'uniform vec2 uRot;',
    'uniform vec3 uColorCore;',
    'uniform vec3 uColorMist;',
    '',
    'varying vec3 vColor;',
    'varying float vAlpha;',
    '',
    'const float PI = 3.14159265359;',
    '',
    '// 3D Simplex Noise with Analytical Gradient',
    'vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }',
    'vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }',
    'vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }',
    'vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }',
    '',
    'vec4 snoiseGrad(vec3 v) {',
    '  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);',
    '  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);',
    '',
    '  vec3 i  = floor(v + dot(v, C.yyy));',
    '  vec3 x0 = v - i + dot(i, C.xxx);',
    '',
    '  vec3 g = step(x0.yzx, x0.xyz);',
    '  vec3 l = 1.0 - g;',
    '  vec3 i1 = min(g.xyz, l.zxy);',
    '  vec3 i2 = max(g.xyz, l.zxy);',
    '',
    '  vec3 x1 = x0 - i1 + C.xxx;',
    '  vec3 x2 = x0 - i2 + C.yyy;',
    '  vec3 x3 = x0 - D.yyy;',
    '',
    '  i = mod289(i);',
    '  vec4 p = permute(permute(permute(',
    '             i.z + vec4(0.0, i1.z, i2.z, 1.0))',
    '           + i.y + vec4(0.0, i1.y, i2.y, 1.0))',
    '           + i.x + vec4(0.0, i1.x, i2.x, 1.0));',
    '',
    '  float n_ = 0.142857142857;',
    '  vec3 ns = n_ * D.wyz - D.xzx;',
    '',
    '  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);',
    '',
    '  vec4 x_ = floor(j * ns.z);',
    '  vec4 y_ = floor(j - 7.0 * x_);',
    '',
    '  vec4 x = x_ * ns.x + ns.yyyy;',
    '  vec4 y = y_ * ns.x + ns.yyyy;',
    '  vec4 h = 1.0 - abs(x) - abs(y);',
    '',
    '  vec4 b0 = vec4(x.xy, y.xy);',
    '  vec4 b1 = vec4(x.zw, y.zw);',
    '',
    '  vec4 s0 = floor(b0) * 2.0 + 1.0;',
    '  vec4 s1 = floor(b1) * 2.0 + 1.0;',
    '  vec4 sh = -step(h, vec4(0.0));',
    '',
    '  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;',
    '  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;',
    '',
    '  vec3 p0 = vec3(a0.xy, h.x);',
    '  vec3 p1 = vec3(a0.zw, h.y);',
    '  vec3 p2 = vec3(a1.xy, h.z);',
    '  vec3 p3 = vec3(a1.zw, h.w);',
    '',
    '  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));',
    '  p0 *= norm.x;',
    '  p1 *= norm.y;',
    '  p2 *= norm.z;',
    '  p3 *= norm.w;',
    '',
    '  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);',
    '  vec4 m2 = m * m;',
    '  vec4 m3 = m2 * m;',
    '  vec4 m4 = m2 * m2;',
    '',
    '  vec4 px = vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3));',
    '',
    '  vec3 grad = -8.0 * (m3.x * px.x * x0 + m3.y * px.y * x1 + m3.z * px.z * x2 + m3.w * px.w * x3)',
    '            + (m4.x * p0 + m4.y * p1 + m4.z * p2 + m4.w * p3);',
    '',
    '  return 42.0 * vec4(dot(m4, px), grad);',
    '}',
    '',
    '// Smoothly bounded divergence-free 3D curl field',
    'vec3 fastCurl(vec3 p, vec3 offset) {',
    '  vec3 g1 = snoiseGrad(p).yzw;',
    '  vec3 g2 = snoiseGrad(p + offset).yzw;',
    '  vec3 c = cross(g1, g2) * 0.22;',
    '  float len = length(c);',
    '  return c / (1.0 + len * 0.42);',
    '}',
    '',
    'mat2 rot2(float a) {',
    '  float c = cos(a);',
    '  float s = sin(a);',
    '  return mat2(c, -s, s, c);',
    '}',
    '',
    'void main() {',
    '  float baseTheta = aParam.x;',
    '  float cosPhi = aParam.y;',
    '  float layer = aParam.z;',
    '  float seed = aParam.w;',
    '',
    '  float randR = aDetail.x;',
    '  float randZ = aDetail.y;',
    '  float sizeRand = aDetail.z;',
    '  float shellId = aDetail.w;',
    '',
    '  float t = uTime;',
    '  float kick = uBeat.x * uGroove;',
    '  float toiSync = uBeat.y * uGroove;',
    '  float offBeat = uBeat.z * uGroove;',
    '  float drop = uBeat.w * uGroove;',
    '  float bPhase = uBeatPhase;',
    '',
    '  // Unit 3D sphere normal (true spherical orb / circle, no hollow ring hole!)',
    '  float sinPhi = sqrt(max(1.0 - cosPhi * cosPhi, 0.0001));',
    '  float spinTheta = baseTheta + t * (0.11 + 0.04 * shellId) * (shellId > 0.5 ? 1.0 : -0.75)',
    '                  + uGroove * (0.055 * sin(bPhase * 1.5708) + 0.03 * toiSync);',
    '  vec3 dir = vec3(sinPhi * cos(spinTheta), cosPhi, sinPhi * sin(spinTheta));',
    '',
    '  // Sweeping spherical energy axis (rotates smoothly over the 3D sphere)',
    '  float waveAng = t * 0.34 + sin(t * 0.23) * 0.95 + uGroove * sin(bPhase * 0.7854) * 0.28;',
    '  vec3 waveDir = normalize(vec3(cos(waveAng), sin(waveAng) * 0.85, sin(t * 0.29) * 0.55));',
    '  float hemi = 0.5 + 0.5 * dot(dir, waveDir);',
    '  float polarSplit = abs(dot(dir, waveDir));',
    '',
    '  float cycleFull = smoothstep(0.35, 0.85, sin(t * 0.34 - 0.6));',
    '  float cycleCrescent = smoothstep(0.45, 0.92, sin(t * 0.29 + 1.9));',
    '',
    '  float fullWeight = (uMode > 1.5 && uMode < 2.5) ? 1.0 : ((uMode < 0.5) ? cycleFull : 0.0);',
    '  float crescentWeight = (uMode > 2.5) ? 1.0 : ((uMode < 0.5) ? cycleCrescent * (1.0 - fullWeight) : 0.0);',
    '',
    '  // Energy distribution across the 3D sphere:',
    '  // - Crescent: dramatic glowing hemisphere / dual-cap crescent on the orb (like ref image 1!)',
    '  // - Ring (Круг): full 360 shimmering 3D dot sphere (like ref image 2!)',
    '  // - Wave: traveling luminous wave sweeping over the globe',
    '  float shapedHemi = hemi * hemi * (3.0 - 2.0 * hemi);',
    '  float waveEnergy = mix(0.14 + 0.86 * shapedHemi, 0.68 + 0.32 * polarSplit, fullWeight);',
    '  float crescentCap = smoothstep(0.22, 0.70, hemi);',
    '  // Subtle secondary opposite-pole glow so the full round sphere outline always reads cleanly!',
    '  float oppRim = smoothstep(0.55, 0.96, 1.0 - hemi) * 0.42;',
    '  float crescentEnergy = max(crescentCap * (0.34 + 0.66 * shapedHemi), oppRim);',
    '  float energy = mix(waveEnergy, crescentEnergy, crescentWeight);',
    '',
    '  // Disco / Toi equalizer ripples dancing over the 3D sphere surface!',
    '  float eqBass = kick * (0.068 + 0.032 * hemi);',
    '  float eqMid  = toiSync * 0.044 * sin(cosPhi * 7.0 - bPhase * 2.5 + spinTheta * 2.0);',
    '  float eqHigh = offBeat * 0.028 * cos(spinTheta * 9.0 + bPhase * 5.0 + seed * 3.14);',
    '  float eqDrop = drop * 0.048 * sin(cosPhi * 4.0 + bPhase * 3.14);',
    '  float danceRadial = (eqBass + eqMid + eqHigh + eqDrop) * (0.45 + 0.55 * energy);',
    '  float danceJumpY = uGroove * (kick * 0.026 - offBeat * 0.014 + drop * 0.020);',
    '',
    '  // Spherical radius: 3 coherent outer silk shells + volumetric inner/outer stardust',
    '  float baseR;',
    '  float baseAlpha;',
    '  float baseSize;',
    '  if (layer < 0.5) {',
    '    // Layer 0: Multi-shell silky 3D spherical membranes (dense crisp limb + swirling surface folds)',
    '    baseR = 0.74 + (shellId - 0.5) * 0.055 + randR * mix(0.045, 0.008, energy) + danceRadial;',
    '    baseAlpha = 0.045 + 0.145 * energy;',
    '    baseSize = 1.0 + sizeRand * 0.80 + energy * 0.20 + kick * 0.34 + drop * 0.22;',
    '  } else {',
    '    // Layer 1: Inner volumetric stardust & airy outer spherical halo',
    '    float volR = 0.28 + sqrt(max(seed, 0.0001)) * 0.52;',
    '    baseR = volR + randR * 0.04 + danceRadial * 1.12;',
    '    baseAlpha = (0.032 + 0.090 * energy) * (0.45 + 0.55 * seed);',
    '    baseSize = 0.90 + sizeRand * 0.72 + offBeat * 0.28;',
    '  }',
    '',
    '  vec3 pos = dir * baseR;',
    '  pos.y += danceJumpY;',
    '',
    '  // 3-step Cascading 3D Curl Advection wrapping tangentially & organically across the sphere!',
    '  float turb = uTurbulence * (1.0 + kick * 0.28 + toiSync * 0.22 + drop * 0.32);',
    '  float driftT = t * 0.22 + uGroove * (kick * 0.08 + drop * 0.14);',
    '',
    '  vec3 pFlow1 = pos * 1.95 + vec3(driftT * 0.48, -driftT * 0.38, driftT * 0.62);',
    '  vec3 c1 = fastCurl(pFlow1, vec3(19.3, 47.1, 11.7));',
    '  pos += c1 * ((layer < 0.5 ? 0.056 : 0.068) * turb);',
    '',
    '  vec3 pFlow2 = pos * 3.75 + vec3(-driftT * 0.76, driftT * 0.60, driftT * 0.84);',
    '  vec3 c2 = fastCurl(pFlow2, vec3(31.7, 13.4, 59.2));',
    '  pos += c2 * ((layer < 0.5 ? (0.026 + 0.020 * energy) : 0.032) * turb);',
    '',
    '  vec3 pFlow3 = pos * 6.6 + vec3(driftT * 1.02, driftT * 0.86, -driftT * 0.94);',
    '  vec3 c3 = fastCurl(pFlow3, vec3(71.1, 23.9, 41.3));',
    '  pos += c3 * ((layer < 0.5 ? 0.013 : 0.016) * turb);',
    '',
    '  float curlMag = length(c2) * 0.65 + length(c3) * 0.45;',
    '  float foldBoost = smoothstep(0.75, 1.85, curlMag) * energy;',
    '',
    '  // Soft spherical outer containment so the silhouette ALWAYS stays a crisp iconic circle/orb!',
    '  float r3D = length(pos);',
    '  float maxSphereR = (layer < 0.5 ? 0.84 : 0.88) + kick * 0.055 + drop * 0.045;',
    '  if (r3D > maxSphereR && r3D > 0.001) {',
    '    float pulled = mix(r3D, maxSphereR, 0.78);',
    '    pos *= (pulled / r3D);',
    '  }',
    '',
    '  // Autonomous smooth 3D orbital rotation + disco groove sway + optional user drag orbit',
    '  float autoTiltX = 0.16 + sin(t * 0.24) * 0.15;',
    '  float autoTiltY = t * 0.28;',
    '  float autoTiltZ = sin(t * 0.17) * 0.10;',
    '  pos.xy = rot2(autoTiltZ) * pos.xy;',
    '  pos.yz = rot2(uRot.x + autoTiltX) * pos.yz;',
    '  pos.xz = rot2(uRot.y + autoTiltY) * pos.xz;',
    '',
    '  // Spherical limb-emphasis (makes the 3D roundness pop crisply like ref image 1 & 2!)',
    '  float rAfter = max(length(pos), 0.001);',
    '  float normZ = pos.z / rAfter;',
    '  float limb = 1.0 - abs(normZ);',
    '  float limbBoost = 0.62 + 0.68 * limb * limb;',
    '',
    '  float camZ = 2.65;',
    '  float zDepth = camZ - pos.z;',
    '  float persp = 2.02 / max(zDepth, 0.6);',
    '',
    '  vec2 screenPos = pos.xy * persp * uScale;',
    '  if (uAspect >= 1.0) {',
    '    screenPos.x /= uAspect;',
    '  } else {',
    '    screenPos.y *= uAspect;',
    '  }',
    '',
    '  float depthFade = clamp(0.68 + normZ * 0.42, 0.34, 1.16);',
    '  float microTwinkle = 0.84 + 0.16 * sin(t * 2.2 + seed * 62.83 + offBeat * 3.14);',
    '  float beatFlash = 1.0 + kick * 0.34 + toiSync * 0.16 + drop * 0.28;',
    '',
    '  // In crescent mode, carve the dim equatorial waist softly while keeping the round orb readable',
    '  float crescentMask = mix(1.0, smoothstep(0.08, 0.46, energy), crescentWeight);',
    '',
    '  float bgDensityComp = mix(1.0, 2.15, uLightBg);',
    '  float finalAlpha = baseAlpha * (1.0 + foldBoost * 0.92) * limbBoost * depthFade * microTwinkle * beatFlash * crescentMask * uBrightness * bgDensityComp;',
    '',
    '  float coreMix = clamp(energy * 0.60 + foldBoost * 0.60 + limb * 0.28 + kick * 0.22, 0.0, 1.0);',
    '  vColor = mix(uColorMist, uColorCore, coreMix);',
    '  vAlpha = clamp(finalAlpha, 0.0, 0.94);',
    '',
    '  gl_Position = vec4(screenPos, 0.0, 1.0);',
    '  gl_PointSize = clamp(baseSize * persp * 0.64 * uDpr, 1.0, 4.2);',
    '}'
  ].join('\n');

  var FRAGMENT_SHADER = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH',
    'precision highp float;',
    '#else',
    'precision mediump float;',
    '#endif',
    '',
    'uniform float uPremul;',
    'varying vec3 vColor;',
    'varying float vAlpha;',
    '',
    'void main() {',
    '  if (vAlpha <= 0.002) discard;',
    '  vec2 d = gl_PointCoord - vec2(0.5);',
    '  float distSq = dot(d, d);',
    '  if (distSq > 0.25) discard;',
    '  float soft = 1.0 - smoothstep(0.03, 0.25, distSq);',
    '  float core = 1.0 - smoothstep(0.0, 0.09, distSq);',
    '  float shape = soft * 0.72 + core * 0.28;',
    '  float a = vAlpha * shape;',
    '  vec3 outRgb = mix(vColor, vColor * a, uPremul);',
    '  gl_FragColor = vec4(outRgb, a);',
    '}'
  ].join('\n');

  function createRng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function gaussianish(rng) {
    return (rng() + rng() + rng() - 1.5) * 0.85;
  }

  function generateParticleBuffers(count) {
    var rng = createRng(20261203);
    var params = new Float32Array(count * 4);
    var details = new Float32Array(count * 4);

    // Shuffle indices so reducing particleCount uniformly thins the entire sphere
    var order = new Uint32Array(count);
    for (var i = 0; i < count; i++) order[i] = i;
    for (var j = count - 1; j > 0; j--) {
      var k = Math.floor(rng() * (j + 1));
      var tmp = order[j];
      order[j] = order[k];
      order[k] = tmp;
    }

    var shellCount = Math.floor(count * 0.84);
    // Golden-angle Fibonacci sphere distribution -> zero polar pinching, ultra-smooth silk shells!
    var goldenAngle = Math.PI * (3.0 - Math.sqrt(5.0));

    for (var n = 0; n < count; n++) {
      var dst = order[n] * 4;
      var theta, cosPhi, layer, seed, randR, randZ, sizeRand, shellId;

      if (n < shellCount) {
        layer = 0.0;
        shellId = (n % 3) / 2.0; // 3 concentric silky shells
        var idxInShell = Math.floor(n / 3);
        var perShell = Math.ceil(shellCount / 3);
        var u = (idxInShell + 0.5) / perShell;
        cosPhi = 1.0 - 2.0 * u;
        theta = (idxInShell * goldenAngle) % (Math.PI * 2.0);
        randR = gaussianish(rng);
        randZ = gaussianish(rng);
        sizeRand = rng();
        seed = rng();
      } else {
        layer = 1.0;
        cosPhi = rng() * 2.0 - 1.0;
        theta = rng() * Math.PI * 2.0;
        randR = gaussianish(rng);
        randZ = gaussianish(rng);
        sizeRand = rng();
        seed = rng();
        shellId = rng();
      }

      params[dst] = theta;
      params[dst + 1] = cosPhi;
      params[dst + 2] = layer;
      params[dst + 3] = seed;

      details[dst] = randR;
      details[dst + 1] = randZ;
      details[dst + 2] = sizeRand;
      details[dst + 3] = shellId;
    }

    return { params: params, details: details };
  }

  function compileShader(gl, type, source) {
    var shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      var info = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error('Shader compile failed: ' + info);
    }
    return shader;
  }

  function createProgram(gl, vsSrc, fsSrc) {
    var vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
    var fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      var info = gl.getProgramInfoLog(prog);
      gl.deleteProgram(prog);
      throw new Error('Program link failed: ' + info);
    }
    return prog;
  }

  var gl = null;
  var ctx2d = null;
  var program = null;
  var uniforms = {};
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var width = window.innerWidth;
  var height = window.innerHeight;
  var fallbackParticles = null;

  function initWebGL() {
    var opts = {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false
    };
    gl = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts);
    if (!gl) return false;

    try {
      program = createProgram(gl, VERTEX_SHADER, FRAGMENT_SHADER);
    } catch (err) {
      console.error(err);
      gl = null;
      return false;
    }

    gl.useProgram(program);

    var buffers = generateParticleBuffers(MAX_PARTICLES);

    var paramBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, paramBuf);
    gl.bufferData(gl.ARRAY_BUFFER, buffers.params, gl.STATIC_DRAW);
    var aParamLoc = gl.getAttribLocation(program, 'aParam');
    gl.enableVertexAttribArray(aParamLoc);
    gl.vertexAttribPointer(aParamLoc, 4, gl.FLOAT, false, 0, 0);

    var detailBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, detailBuf);
    gl.bufferData(gl.ARRAY_BUFFER, buffers.details, gl.STATIC_DRAW);
    var aDetailLoc = gl.getAttribLocation(program, 'aDetail');
    gl.enableVertexAttribArray(aDetailLoc);
    gl.vertexAttribPointer(aDetailLoc, 4, gl.FLOAT, false, 0, 0);

    uniforms = {
      uTime: gl.getUniformLocation(program, 'uTime'),
      uBeatPhase: gl.getUniformLocation(program, 'uBeatPhase'),
      uBeat: gl.getUniformLocation(program, 'uBeat'),
      uGroove: gl.getUniformLocation(program, 'uGroove'),
      uAspect: gl.getUniformLocation(program, 'uAspect'),
      uDpr: gl.getUniformLocation(program, 'uDpr'),
      uScale: gl.getUniformLocation(program, 'uScale'),
      uTurbulence: gl.getUniformLocation(program, 'uTurbulence'),
      uBrightness: gl.getUniformLocation(program, 'uBrightness'),
      uMode: gl.getUniformLocation(program, 'uMode'),
      uLightBg: gl.getUniformLocation(program, 'uLightBg'),
      uRot: gl.getUniformLocation(program, 'uRot'),
      uColorCore: gl.getUniformLocation(program, 'uColorCore'),
      uColorMist: gl.getUniformLocation(program, 'uColorMist'),
      uPremul: gl.getUniformLocation(program, 'uPremul')
    };

    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    return true;
  }

  function initFallback2D() {
    ctx2d = canvas.getContext('2d');
    var rng = createRng(9911);
    var count = 9000;
    fallbackParticles = new Float32Array(count * 4);
    for (var i = 0; i < count; i++) {
      fallbackParticles[i * 4] = rng() * Math.PI * 2;
      fallbackParticles[i * 4 + 1] = rng() * 2 - 1;
      fallbackParticles[i * 4 + 2] = rng();
      fallbackParticles[i * 4 + 3] = rng();
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    if (gl) {
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
  }

  function renderWebGL() {
    var aspect = width / Math.max(height, 1);
    var orbScale = aspect < 0.85 ? 1.02 : 0.92;
    var pal = PALETTES[state.palette] || PALETTES.obsidian;
    var groove = computeGroove(state.beatTime, state.groove === 'toi');

    if (pal.lightBg) {
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    } else {
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    }

    gl.clearColor(pal.bg[0], pal.bg[1], pal.bg[2], 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);

    gl.uniform1f(uniforms.uTime, state.simTime);
    gl.uniform1f(uniforms.uBeatPhase, groove.phase);
    gl.uniform4f(uniforms.uBeat, groove.kick, groove.toiSync, groove.offBeat, groove.drop);
    gl.uniform1f(uniforms.uGroove, state.groove === 'toi' ? 1.0 : 0.0);
    gl.uniform1f(uniforms.uAspect, aspect);
    gl.uniform1f(uniforms.uDpr, dpr);
    gl.uniform1f(uniforms.uScale, orbScale);
    gl.uniform1f(uniforms.uTurbulence, state.turbulence);
    gl.uniform1f(uniforms.uBrightness, state.brightness);
    gl.uniform1f(uniforms.uMode, MODE_MAP[state.mode] || 0);
    gl.uniform1f(uniforms.uLightBg, pal.lightBg ? 1.0 : 0.0);
    gl.uniform2f(uniforms.uRot, state.rotX + groove.swayX, state.rotY + groove.swayY);
    gl.uniform3fv(uniforms.uColorCore, pal.core);
    gl.uniform3fv(uniforms.uColorMist, pal.mist);
    gl.uniform1f(uniforms.uPremul, pal.lightBg ? 1.0 : 0.0);

    var drawCount = Math.min(MAX_PARTICLES, Math.max(10000, state.particleCount));
    gl.drawArrays(gl.POINTS, 0, drawCount);
  }

  function renderFallback2D() {
    if (!ctx2d || !fallbackParticles) return;
    var pal = PALETTES[state.palette] || PALETTES.obsidian;
    var groove = computeGroove(state.beatTime, state.groove === 'toi');
    var w = canvas.width;
    var h = canvas.height;
    var cx = w * 0.5;
    var cy = h * 0.5;
    var baseR = Math.min(w, h) * (0.33 + groove.kick * 0.025);
    var t = state.simTime;

    ctx2d.globalCompositeOperation = 'source-over';
    ctx2d.fillStyle = pal.lightBg ? '#f7f6f2' : '#000000';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.globalCompositeOperation = pal.lightBg ? 'source-over' : 'lighter';
    var count = fallbackParticles.length / 4;
    for (var i = 0; i < count; i++) {
      var th = fallbackParticles[i * 4] + t * 0.14;
      var cosP = fallbackParticles[i * 4 + 1];
      var sinP = Math.sqrt(Math.max(0.0001, 1 - cosP * cosP));
      var x3 = sinP * Math.cos(th);
      var y3 = cosP;
      var z3 = sinP * Math.sin(th);
      var x = cx + x3 * baseR;
      var y = cy - y3 * baseR;
      var a = (0.15 + 0.45 * (1 - Math.abs(z3))) * state.brightness;
      var rgb = pal.lightBg ? '12, 14, 20' : '255, 224, 152';
      ctx2d.fillStyle = 'rgba(' + rgb + ', ' + Math.min(0.85, a).toFixed(3) + ')';
      ctx2d.fillRect(x, y, 1.4 * dpr, 1.4 * dpr);
    }
  }

  function renderFrame() {
    if (gl) {
      renderWebGL();
    } else {
      renderFallback2D();
    }
  }

  // Optional drag-to-orbit 3D camera
  var isDragging = false;
  var lastX = 0;
  var lastY = 0;

  canvas.addEventListener('pointerdown', function (e) {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.classList.add('dragging');
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', function (e) {
    if (!isDragging) return;
    var dx = e.clientX - lastX;
    var dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    state.targetRotY += dx * 0.006;
    state.targetRotX = Math.max(-1.25, Math.min(1.25, state.targetRotX + dy * 0.006));
  });

  function stopDrag() {
    if (!isDragging) return;
    isDragging = false;
    canvas.classList.remove('dragging');
  }

  canvas.addEventListener('pointerup', stopDrag);
  canvas.addEventListener('pointercancel', stopDrag);

  canvas.addEventListener('dblclick', function () {
    state.targetRotX = 0;
    state.targetRotY = 0;
  });

  // HUD Controls
  var panelOpen = false;
  var idleTimer = null;

  function bumpHudVisibility() {
    hudToggle.classList.remove('idle');
    clearTimeout(idleTimer);
    if (!panelOpen) {
      idleTimer = setTimeout(function () {
        hudToggle.classList.add('idle');
      }, 2400);
    }
  }

  function setPanelOpen(open) {
    panelOpen = open;
    hudPanel.classList.toggle('open', open);
    hudPanel.setAttribute('aria-hidden', open ? 'false' : 'true');
    hudToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      hudToggle.classList.remove('idle');
      clearTimeout(idleTimer);
    } else {
      bumpHudVisibility();
    }
  }

  function formatCount(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function updateStatsText() {
    var label = gl ? formatCount(state.particleCount) + ' точек' : '2D режим';
    hudStats.textContent = label + ' · ' + state.fps + ' FPS';
  }

  function syncUi() {
    var pal = PALETTES[state.palette] || PALETTES.obsidian;
    document.body.classList.toggle('light-canvas', Boolean(pal.lightBg));

    speedSlider.value = String(state.speed);
    speedVal.textContent = state.speed.toFixed(2).replace(/0$/, '') + '×';

    turbSlider.value = String(state.turbulence);
    turbVal.textContent = state.turbulence.toFixed(2);

    densitySlider.value = String(state.particleCount);
    densityVal.textContent = Math.round(state.particleCount / 1000) + 'K';

    brightSlider.value = String(state.brightness);
    brightVal.textContent = state.brightness.toFixed(2);

    playPauseBtn.textContent = state.paused ? 'Продолжить' : 'Пауза';

    var modeBtns = modeGroup.querySelectorAll('.pill');
    for (var i = 0; i < modeBtns.length; i++) {
      modeBtns[i].classList.toggle('active', modeBtns[i].dataset.mode === state.mode);
    }

    var grooveBtns = grooveGroup.querySelectorAll('.pill');
    for (var g = 0; g < grooveBtns.length; g++) {
      grooveBtns[g].classList.toggle('active', grooveBtns[g].dataset.groove === state.groove);
    }

    var palBtns = paletteGroup.querySelectorAll('.swatch');
    for (var j = 0; j < palBtns.length; j++) {
      palBtns[j].classList.toggle('active', palBtns[j].dataset.palette === state.palette);
    }

    updateStatsText();
  }

  hudToggle.addEventListener('click', function () {
    setPanelOpen(!panelOpen);
  });

  hudClose.addEventListener('click', function () {
    setPanelOpen(false);
  });

  modeGroup.addEventListener('click', function (e) {
    var btn = e.target.closest('.pill');
    if (!btn) return;
    state.mode = btn.dataset.mode;
    syncUi();
  });

  grooveGroup.addEventListener('click', function (e) {
    var btn = e.target.closest('.pill');
    if (!btn) return;
    state.groove = btn.dataset.groove;
    syncUi();
  });

  paletteGroup.addEventListener('click', function (e) {
    var btn = e.target.closest('.swatch');
    if (!btn) return;
    state.palette = btn.dataset.palette;
    syncUi();
  });

  speedSlider.addEventListener('input', function () {
    state.speed = parseFloat(speedSlider.value);
    syncUi();
  });

  turbSlider.addEventListener('input', function () {
    state.turbulence = parseFloat(turbSlider.value);
    syncUi();
  });

  densitySlider.addEventListener('input', function () {
    state.particleCount = parseInt(densitySlider.value, 10);
    syncUi();
  });

  brightSlider.addEventListener('input', function () {
    state.brightness = parseFloat(brightSlider.value);
    syncUi();
  });

  playPauseBtn.addEventListener('click', function () {
    state.paused = !state.paused;
    syncUi();
  });

  shotBtn.addEventListener('click', function () {
    renderFrame();
    try {
      var url = canvas.toDataURL('image/png');
      var link = document.createElement('a');
      link.download = 'particle-sphere-' + Date.now() + '.png';
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Snapshot failed:', err);
    }
  });

  resetBtn.addEventListener('click', function () {
    state.mode = 'crescent';
    state.groove = 'toi';
    state.palette = 'obsidian';
    state.speed = 2.5;
    state.turbulence = 0.65;
    state.particleCount = DEFAULT_PARTICLES;
    state.brightness = 1.6;
    state.paused = false;
    state.targetRotX = 0;
    state.targetRotY = 0;
    syncUi();
  });

  window.addEventListener('keydown', function (e) {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.code === 'Space') {
      e.preventDefault();
      state.paused = !state.paused;
      syncUi();
    } else if (e.key === 'h' || e.key === 'H' || e.key === 'р' || e.key === 'Р') {
      document.body.classList.toggle('clean-mode');
    } else if (e.key === 'Escape' && panelOpen) {
      setPanelOpen(false);
    }
  });

  window.addEventListener('pointermove', bumpHudVisibility, { passive: true });
  window.addEventListener('resize', resize);

  var lastTime = performance.now();
  var fpsFrames = 0;
  var fpsLastSample = lastTime;

  function tick(now) {
    var dt = Math.min((now - lastTime) * 0.001, 0.05);
    lastTime = now;

    if (!state.paused) {
      state.simTime += dt * state.speed;
      state.beatTime += dt;
    }

    var ease = 1.0 - Math.exp(-dt * 8.0);
    state.rotX += (state.targetRotX - state.rotX) * ease;
    state.rotY += (state.targetRotY - state.rotY) * ease;

    renderFrame();

    fpsFrames++;
    if (now - fpsLastSample >= 500) {
      state.fps = Math.round((fpsFrames * 1000) / (now - fpsLastSample));
      fpsFrames = 0;
      fpsLastSample = now;
      if (panelOpen) updateStatsText();
    }

    requestAnimationFrame(tick);
  }

  if (!initWebGL()) {
    initFallback2D();
  }
  resize();
  syncUi();
  bumpHudVisibility();
  requestAnimationFrame(tick);
})();
