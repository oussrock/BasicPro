/* ---------------------------------------------------------------- background
 * A slow, domain-warped "liquid" field in the brand colours (navy, deep blue,
 * a touch of aqua and a gold sheen). Mouse and scroll speed stir it.        */
export const bgVertex = /* glsl */ `
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

export const bgFragment = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uScroll;
uniform float uVelocity;
uniform vec2 uRes;
uniform vec2 uMouse;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  float aspect = uRes.x / uRes.y;
  vec2 uv = vUv;
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 1.7;
  p.y -= uScroll * 0.00035;

  float t = uTime * 0.045;
  vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);
  float md = length((uv - 0.5) * vec2(aspect, 1.0) - m);

  vec2 q = vec2(fbm(p + t), fbm(p + vec2(5.2, 1.3) - t));
  vec2 r = vec2(
    fbm(p + 3.0 * q + vec2(1.7, 9.2) + 0.15 * t + uVelocity * 0.004),
    fbm(p + 3.0 * q + vec2(8.3, 2.8) - 0.12 * t)
  );
  r += 0.22 * exp(-md * 3.5);
  float f = fbm(p + 3.4 * r);

  // Light "clean water" palette: white, pale sky blue, a hint of aqua and gold
  vec3 white = vec3(0.985, 0.99, 1.0);
  vec3 sky = vec3(0.89, 0.935, 0.985);
  vec3 aqua = vec3(0.80, 0.90, 0.96);
  vec3 gold = vec3(0.97, 0.91, 0.76);

  vec3 col = mix(white, sky, clamp(f * f * 2.0, 0.0, 1.0));
  col = mix(col, aqua, clamp(length(q) * 0.3, 0.0, 1.0) * 0.35);
  col = mix(col, gold, pow(clamp(r.x * f * 1.1, 0.0, 1.0), 3.0) * 0.35);
  col += (hash(uv * uRes + fract(uTime)) - 0.5) * 0.008;

  gl_FragColor = vec4(col, 1.0);
}`;

/* ---------------------------------------------------------------- images
 * Each photo is a plane laid exactly over its DOM box. Scroll speed bends it
 * like a sheet of water and splits its colours; the pointer sends ripples. */
export const planeVertex = /* glsl */ `
attribute vec3 position;
attribute vec2 uv;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec2 uViewport;
uniform float uVelocity;
uniform float uTime;
varying vec2 vUv;

void main() {
  vUv = uv;
  vec4 world = modelMatrix * vec4(position, 1.0);
  float sx = world.x / uViewport.x;
  world.y -= cos(sx * 3.14159) * uVelocity * 0.45;
  world.x += sin(world.y * 0.012 + uTime * 2.0) * uVelocity * 0.05;
  gl_Position = projectionMatrix * viewMatrix * world;
}`;

export const planeFragment = /* glsl */ `
precision highp float;
uniform sampler2D tMap;
uniform vec2 uImageSize;
uniform vec2 uPlaneSize;
uniform vec2 uMouse;
uniform float uHover;
uniform float uVelocity;
uniform float uTime;
uniform float uAlpha;
uniform float uRadius;
uniform float uReveal;
varying vec2 vUv;

vec2 cover(vec2 uv) {
  float pa = uPlaneSize.x / uPlaneSize.y;
  float ia = uImageSize.x / uImageSize.y;
  vec2 ratio = vec2(min(pa / ia, 1.0), min(ia / pa, 1.0));
  return uv * ratio + (1.0 - ratio) * 0.5;
}

float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 uv = vUv;
  float aspect = uPlaneSize.x / uPlaneSize.y;

  vec2 toMouse = (uv - uMouse) * vec2(aspect, 1.0);
  float d = length(toMouse);
  float ripple = sin(d * 30.0 - uTime * 5.0) * exp(-d * 4.5) * 0.008 * uHover;
  uv += normalize(toMouse + 1e-5) * ripple / vec2(aspect, 1.0);

  float v = clamp(abs(uVelocity) * 0.03, 0.0, 1.0);
  uv.x += sin(uv.y * 9.0 + uTime * 1.6) * 0.012 * v;

  vec2 c = cover(uv);
  float hidden = 1.0 - uReveal;
  c = (c - 0.5) * (1.0 - 0.06 * uHover - 0.18 * hidden) + 0.5;

  float shift = clamp(uVelocity * 0.0003, -0.01, 0.01);
  vec3 col = vec3(
    texture2D(tMap, c + vec2(0.0, shift)).r,
    texture2D(tMap, c).g,
    texture2D(tMap, c - vec2(0.0, shift)).b
  );

  vec2 halfSize = uPlaneSize * 0.5 * (1.0 - vec2(0.1, 0.32) * hidden);
  float sd = roundedBox((vUv - 0.5) * uPlaneSize, halfSize, uRadius + 24.0 * hidden);
  float a = 1.0 - smoothstep(-1.0, 0.5, sd);
  gl_FragColor = vec4(col, a * uAlpha);
}`;
