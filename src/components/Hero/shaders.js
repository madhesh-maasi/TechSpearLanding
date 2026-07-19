// Shared GLSL for the hero scene. All colors are passed as uniforms so the
// scene can adapt to the light/dark theme.

const NOISE = /* glsl */ `
  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.55;
    for (int i = 0; i < 4; i++) {
      v += amp * vnoise(p);
      p = p * 2.1 + vec2(13.7, 7.3);
      amp *= 0.5;
    }
    return v;
  }
`

export const auroraVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const auroraFragment = /* glsl */ `
  uniform float uTime;
  uniform float uReveal;
  uniform float uLight;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  varying vec2 vUv;

  ${NOISE}

  void main() {
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(2.0, 1.1);
    float t = uTime * 0.03;

    // Aurora ribbons drifting across the upper region
    float band = fbm(vec2(p.x * 1.4 + t, p.y * 2.4 - t * 0.6));
    float ribbon = smoothstep(0.35, 0.9, band) * (1.0 - smoothstep(0.15, 1.15, abs(p.y - 0.28 - 0.22 * sin(p.x * 1.7 + t * 3.0))));

    float band2 = fbm(vec2(p.x * 1.1 - t * 1.3, p.y * 1.8 + t));
    float ribbon2 = smoothstep(0.4, 0.95, band2) * (1.0 - smoothstep(0.1, 1.0, abs(p.y + 0.35 + 0.18 * cos(p.x * 1.3 - t * 2.0))));

    // Soft radial glow anchored to the right where the 3D objects live
    float glowR = 1.0 - smoothstep(0.0, 1.25, length(p - vec2(0.55, 0.05)));
    float glowL = 1.0 - smoothstep(0.0, 1.5, length(p - vec2(-0.75, -0.45)));

    vec3 col = vec3(0.0);
    col += uColorA * ribbon * 0.05;
    col += uColorB * ribbon2 * 0.04;
    col += uColorB * glowR * 0.028;
    col += uColorC * glowL * 0.024;

    // Faint perspective grid sinking to the bottom of the view
    vec2 g = uv * vec2(38.0, 22.0);
    vec2 gf = abs(fract(g) - 0.5);
    float gridLine = smoothstep(0.48, 0.5, max(gf.x, gf.y));
    float gridFade = (1.0 - smoothstep(0.24, 0.42, uv.y)) * 0.02;
    col += mix(uColorB, uColorC, uv.x) * gridLine * gridFade;

    // Ambient floor so the scene never reads as pure black
    col += mix(uColorC, uColorB, uv.x) * 0.004;

    // Fine grain so gradients don't band
    col += (hash21(uv * 1234.5) - 0.5) * 0.004;

    float alpha = uReveal * mix(0.85, 0.25, uLight);
    gl_FragColor = vec4(col, alpha);
  }
`

export const screenVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

// Fake IDE: scrolling code lines, blinking cursor, drifting glow, scanlines.
export const screenFragment = /* glsl */ `
  uniform float uTime;
  uniform float uActive;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  varying vec2 vUv;

  ${NOISE}

  void main() {
    vec2 uv = vUv;
    vec3 col = vec3(0.016, 0.023, 0.045);

    // Left gutter
    float gutter = 1.0 - smoothstep(0.07, 0.075, uv.x);
    col += vec3(0.02, 0.03, 0.05) * gutter;

    // Rows of "code" scrolling slowly upward
    float rows = 16.0;
    float scroll = uTime * 0.35;
    float yy = uv.y * rows + scroll;
    float row = floor(yy);
    float fy = fract(yy);
    float lineMask = smoothstep(0.28, 0.34, fy) * (1.0 - smoothstep(0.66, 0.72, fy));

    float indent = floor(hash21(vec2(row, 3.0)) * 3.0) * 0.06;
    float lineLen = 0.22 + hash21(vec2(row, 7.0)) * 0.55;
    float xStart = 0.1 + indent;
    float inLine = step(xStart, uv.x) * step(uv.x, xStart + lineLen);

    // Break lines into tokens with tiny gaps
    float seg = floor((uv.x - xStart) * 22.0);
    float gap = step(0.18, fract((uv.x - xStart) * 22.0));
    float tokenKind = hash21(vec2(row, seg));

    vec3 tokenColor = mix(vec3(0.45, 0.52, 0.62), uColorA, step(0.62, tokenKind));
    tokenColor = mix(tokenColor, uColorB, step(0.82, tokenKind));
    tokenColor = mix(tokenColor, uColorC, step(0.93, tokenKind));

    col += tokenColor * lineMask * inLine * gap * 0.85;

    // Blinking cursor on one row
    float cursorRow = step(abs(row - floor(mod(scroll * 2.0, rows))), 0.0);
    float cursor = cursorRow * lineMask
      * step(xStart + lineLen + 0.01, uv.x) * step(uv.x, xStart + lineLen + 0.025)
      * step(0.5, fract(uTime * 1.4));
    col += uColorA * cursor * 1.4;

    // Drifting ambient glow inside the screen
    vec2 gp = uv - vec2(0.72 + 0.1 * sin(uTime * 0.4), 0.65 + 0.08 * cos(uTime * 0.3));
    col += uColorB * (1.0 - smoothstep(0.0, 0.55, length(gp))) * 0.16;
    vec2 gp2 = uv - vec2(0.25, 0.2 + 0.06 * sin(uTime * 0.5));
    col += uColorC * (1.0 - smoothstep(0.0, 0.5, length(gp2))) * 0.10;

    // Scanlines + vignette
    col *= 0.94 + 0.06 * sin(uv.y * 420.0);
    vec2 vg = uv - 0.5;
    col *= 1.0 - dot(vg, vg) * 0.55;

    // Hover: everything brightens, glow intensifies
    col *= mix(1.05, 1.85, uActive);
    col += uColorA * uActive * 0.05;

    gl_FragColor = vec4(col, 1.0);
  }
`

// Additive radial halo (rim glow behind the laptop, cloud core flare)
export const glowVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const glowFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float a = pow(max(1.0 - d, 0.0), 2.6) * uIntensity;
    gl_FragColor = vec4(uColor * a, a);
  }
`

// Ambient floating dust across the whole scene
export const dustVertex = /* glsl */ `
  uniform float uTime;
  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  varying float vTwinkle;
  varying float vMix;
  void main() {
    vec3 p = position;
    p.x += sin(uTime * aSpeed + aPhase) * 0.35;
    p.y += cos(uTime * aSpeed * 0.8 + aPhase * 1.7) * 0.3;
    p.z += sin(uTime * aSpeed * 0.6 + aPhase * 2.3) * 0.25;
    vTwinkle = 0.55 + 0.45 * sin(uTime * (0.6 + aSpeed) + aPhase * 5.0);
    vMix = fract(aPhase * 0.3183);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aSize * (140.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`

export const dustFragment = /* glsl */ `
  uniform float uOpacity;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vTwinkle;
  varying float vMix;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float a = pow(max(1.0 - d, 0.0), 2.0) * vTwinkle * uOpacity;
    if (a < 0.01) discard;
    vec3 col = mix(uColorA, uColorB, vMix);
    gl_FragColor = vec4(col * a, a);
  }
`

// Cloud halo particles — volumetric puff that wakes up on activation
export const cloudVertex = /* glsl */ `
  uniform float uTime;
  uniform float uActivation;
  attribute float aSize;
  attribute float aPhase;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float breathe = 1.0 + 0.05 * sin(uTime * 0.7 + aPhase) + uActivation * 0.08 * sin(uTime * 2.2 + aPhase * 3.0);
    p *= breathe;
    p.y += sin(uTime * 0.5 + aPhase * 2.0) * 0.025;
    float twinkle = 0.5 + 0.5 * sin(uTime * (1.0 + fract(aPhase) * 2.0) + aPhase * 7.0);
    vAlpha = mix(0.22, 0.75, uActivation) * mix(0.55, 1.0, twinkle);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aSize * (1.0 + uActivation * 0.25) * (150.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`

export const cloudFragment = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float a = pow(max(1.0 - d, 0.0), 2.2) * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(mix(uColorA, uColorB, d) * a, a);
  }
`

// Network edges inside the cloud, with light pulses traveling along them
export const edgeVertex = /* glsl */ `
  attribute float aT;
  attribute float aPhase;
  varying float vT;
  varying float vPhase;
  void main() {
    vT = aT;
    vPhase = aPhase;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const edgeFragment = /* glsl */ `
  uniform float uTime;
  uniform float uActivation;
  uniform vec3 uColor;
  uniform vec3 uPulseColor;
  varying float vT;
  varying float vPhase;
  void main() {
    float base = 0.05 + uActivation * 0.22;
    float travel = fract(uTime * 0.45 + vPhase);
    float pulse = (1.0 - smoothstep(0.0, 0.18, abs(vT - travel))) * uActivation;
    vec3 col = uColor * base + uPulseColor * pulse * 1.6;
    float a = base + pulse;
    gl_FragColor = vec4(col, a);
  }
`

// Data beam tube between laptop and cloud
export const beamVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const beamFragment = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  uniform float uDirection;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;
  void main() {
    float t = vUv.x;
    // Draw-on reveal from the start of the curve (visible where t < progress)
    float front = uProgress * 1.12;
    float reveal = 1.0 - smoothstep(front - 0.12, front, t);
    // Flowing energy dashes
    float flow = fract(t * 5.0 - uTime * 1.6 * uDirection);
    float dash = smoothstep(0.0, 0.25, flow) * (1.0 - smoothstep(0.45, 0.75, flow));
    float core = 0.25 + dash * 0.85;
    vec3 col = mix(uColorA, uColorB, t);
    float a = core * reveal * uProgress;
    gl_FragColor = vec4(col * a * 1.6, a);
  }
`

// Data packets traveling along a cubic bezier, computed on the GPU
export const packetVertex = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  uniform float uSpeed;
  uniform vec3 uP0;
  uniform vec3 uP1;
  uniform vec3 uP2;
  uniform vec3 uP3;
  attribute float aOffset;
  attribute float aSize;
  varying float vAlpha;

  vec3 bezier(float t) {
    float u = 1.0 - t;
    return u*u*u*uP0 + 3.0*u*u*t*uP1 + 3.0*u*t*t*uP2 + t*t*t*uP3;
  }

  void main() {
    float t = fract(uTime * uSpeed + aOffset);
    // Packets only exist along the revealed portion of the beam
    float front = uProgress * 1.1;
    float visible = 1.0 - smoothstep(front - 0.08, front, t);
    vec3 p = bezier(t);
    vAlpha = sin(t * 3.14159) * visible * uProgress;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aSize * (160.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`

export const packetFragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float a = pow(max(1.0 - d, 0.0), 1.8) * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(uColor * a * 1.8, a);
  }
`

// Soft fake contact shadow under the laptop
export const shadowFragment = /* glsl */ `
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0, 3.2);
    float a = pow(max(1.0 - length(p), 0.0), 1.8) * uOpacity;
    gl_FragColor = vec4(0.0, 0.0, 0.0, a);
  }
`
