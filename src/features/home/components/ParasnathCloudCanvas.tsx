import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  PARASNATH_FIXED_WIND_SPEED,
  PARASNATH_PHOTO_ASPECT,
  PARASNATH_SUN_UV,
  getCloudMood,
  type CloudMoodId,
} from '../parasnath/parasnathTypes';

interface ParasnathCloudCanvasProps {
  moodId: CloudMoodId;
}

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas').getContext('webgl2');
    if (!probe) return true;
    const ext = probe.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
    const gpu = String(probe.getParameter(param));
    probe.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/** Soft multi-lobed volumetric cumulus puff texture for dense real-world billowing clouds */
function createCumulusTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const lobes = [
      { x: 128, y: 126, r: 86, a: 0.44 },
      { x: 74, y: 138, r: 66, a: 0.36 },
      { x: 184, y: 138, r: 68, a: 0.38 },
      { x: 102, y: 94, r: 54, a: 0.3 },
      { x: 156, y: 96, r: 56, a: 0.31 },
      { x: 46, y: 156, r: 44, a: 0.22 },
      { x: 210, y: 156, r: 46, a: 0.22 },
      { x: 128, y: 154, r: 64, a: 0.26 },
    ];
    for (const l of lobes) {
      const grad = ctx.createRadialGradient(
        l.x - l.r * 0.14,
        l.y - l.r * 0.26,
        l.r * 0.06,
        l.x,
        l.y,
        l.r
      );
      grad.addColorStop(0, `rgba(255, 255, 255, ${l.a})`);
      grad.addColorStop(0.45, `rgba(242, 246, 250, ${l.a * 0.65})`);
      grad.addColorStop(0.78, `rgba(210, 224, 236, ${l.a * 0.24})`);
      grad.addColorStop(1, 'rgba(186, 206, 224, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/** Map a photo UV (0..1, 0=bottom) to viewport UV matching CSS `object-cover object-center` */
function photoUvToScreenUv(
  pu: number,
  pv: number,
  viewAspect: number,
  photoAspect: number
): [number, number] {
  if (viewAspect > photoAspect) {
    const sy = viewAspect / photoAspect;
    return [pu, (pv - 0.5) * sy + 0.5];
  }
  const sx = photoAspect / viewAspect;
  return [(pu - 0.5) * sx + 0.5, pv];
}

const CLOUD_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * Physically inspired volumetric cloud scattering shader (Beer-Lambert optical
 * extinction + Henyey-Greenstein forward scattering + powder bright-rim effect)
 * matched to /assets/aistudio/Misty_Sunrise_Temple_Ridge_d1e859e4.png.
 *
 * Dense clouds roll smoothly across both valleys AND drift gracefully right in
 * front of the white marble Shikharji temple spire and outlined typography.
 */
const CLOUD_FRAGMENT = `
  uniform float uTime;
  uniform float uDensity;
  uniform float uCycle;
  uniform vec3 uLightColor;
  uniform vec3 uShadowColor;
  uniform vec3 uSunGlow;
  uniform vec2 uSunUv;
  uniform float uLayerDepth;
  uniform float uWarmth;
  uniform float uViewAspect;
  uniform float uPhotoAspect;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 6; i++) {
      v += a * noise(p);
      p = rot * p * 2.03 + vec2(1.7, 9.2);
      a *= 0.49;
    }
    return v;
  }

  float cloudShape(vec2 p, float t) {
    vec2 warp = vec2(
      fbm(p * 0.80 + vec2(t * 0.042, t * 0.028)),
      fbm(p * 0.80 + vec2(5.2 - t * 0.032, 1.3 - t * 0.024))
    );
    float base = fbm(p + warp * 1.02);
    float detail = fbm(p * 2.10 - warp * 0.58 + vec2(t * 0.048, -t * 0.022));
    return clamp(base * 0.74 + detail * 0.28, 0.0, 1.0);
  }

  float hgPhase(float cosTheta, float g) {
    float g2 = g * g;
    return (1.0 - g2) / (4.0 * 3.14159265 * pow(max(0.05, 1.0 + g2 - 2.0 * g * cosTheta), 1.5));
  }

  vec2 toPhotoUv(vec2 suv) {
    vec2 c = suv - 0.5;
    if (uViewAspect > uPhotoAspect) {
      c.y *= uPhotoAspect / uViewAspect;
    } else {
      c.x *= uViewAspect / uPhotoAspect;
    }
    return c + 0.5;
  }

  float segDist(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
    vec2 d = (pa - ba * h) * vec2(uPhotoAspect, 1.0);
    return length(d);
  }

  void main() {
    vec2 puv = toPhotoUv(vUv);

    // Dense valley mist rivers + soft sweeping temple-front veil
    float dLeftUpper = min(
      segDist(puv, vec2(0.46, 0.62), vec2(0.24, 0.51)),
      segDist(puv, vec2(0.24, 0.51), vec2(0.02, 0.45))
    );
    float leftUpperMist = smoothstep(0.25, 0.03, dLeftUpper);

    float dLeftBack = segDist(puv, vec2(0.01, 0.68), vec2(0.28, 0.72));
    float leftBackMist = smoothstep(0.24, 0.04, dLeftBack) * 0.72;

    float dLeftLow = min(
      segDist(puv, vec2(0.02, 0.05), vec2(0.20, 0.25)),
      segDist(puv, vec2(0.20, 0.25), vec2(0.36, 0.44))
    );
    float leftLowMist = smoothstep(0.30, 0.04, dLeftLow) * 0.96;

    float dRightRiver = min(
      min(
        segDist(puv, vec2(0.54, 0.62), vec2(0.73, 0.50)),
        segDist(puv, vec2(0.73, 0.50), vec2(0.89, 0.36))
      ),
      segDist(puv, vec2(0.89, 0.36), vec2(1.02, 0.20))
    );
    float rightRiverMist = smoothstep(0.26, 0.03, dRightRiver);

    float dRightSeaA = segDist(puv, vec2(0.69, 0.65), vec2(1.00, 0.55));
    float rightSeaA = smoothstep(0.28, 0.04, dRightSeaA) * 0.9;
    float dRightSeaB = segDist(puv, vec2(0.62, 0.76), vec2(0.99, 0.71));
    float rightSeaB = smoothstep(0.20, 0.03, dRightSeaB) * 0.64;

    // Delicate cloud band drifting across the ridge without obscuring the temple spire
    float dTempleFront = segDist(puv, vec2(0.18, 0.61), vec2(0.82, 0.56));
    float templeFrontBand = smoothstep(0.20, 0.02, dTempleFront) * 0.34;

    // Subtle upper horizon cloud wisps across sky
    float horizonVeil = smoothstep(0.70, 0.86, puv.y) * smoothstep(0.99, 0.85, puv.y) * 0.24;

    float mask = clamp(
      max(
        max(max(leftUpperMist, leftLowMist), max(leftBackMist, templeFrontBand)),
        max(max(rightRiverMist, max(rightSeaA, rightSeaB)), horizonVeil)
      ),
      0.0,
      1.0
    );

    // Keep lower stone stairway clearly readable while mist drifts around the valleys
    float dStairsLow = min(
      segDist(puv, vec2(0.585, 0.38), vec2(0.545, 0.25)),
      segDist(puv, vec2(0.545, 0.25), vec2(0.612, 0.06))
    );
    float clearStairs = smoothstep(0.032, 0.125, dStairsLow);
    mask *= mix(0.14, 1.0, clearStairs);

    // Keep the temple spire crisp while gossamer wisps glide gently past
    float dTemple = length((puv - vec2(0.505, 0.655)) * vec2(uPhotoAspect * 1.4, 1.15));
    float templeVeil = smoothstep(0.055, 0.175, dTemple);
    mask *= mix(0.30, 1.0, templeVeil);

    if (mask < 0.008) discard;

    // Clearly visible parallax mountain breeze — far ridge drifts slower than foreground wisps
    float gentleGust = 0.03 * sin(uTime * 0.42 + uLayerDepth * 2.1);
    vec2 p = vec2(
      puv.x * mix(3.4, 5.2, uLayerDepth),
      puv.y * mix(4.1, 6.0, uLayerDepth)
    );
    p.x -= uTime * mix(0.115, 0.215, uLayerDepth) + gentleGust;
    p.y += uTime * mix(0.012, 0.024, uLayerDepth) * mix(-0.18, 0.42, smoothstep(0.2, 0.8, puv.x));
    p.y += 0.022 * sin(puv.x * 4.2 - uTime * 0.28);

    float n = cloudShape(p, uTime);

    // Traveling density wave moving left-to-right so clouds visibly thicken from low -> medium as they glide
    float travelFront = 0.5 + 0.5 * sin(puv.x * 3.8 - uTime * 0.52 + uLayerDepth * 1.4);
    float localDensityFactor = mix(uCycle, travelFront, 0.58);

    // Distinct rolling cloud banks with airy gaps so movement stays unmistakable
    float threshold = mix(0.60, 0.24, clamp(mix(0.32, 0.92, localDensityFactor) * (uDensity / 0.72), 0.0, 1.15) / 1.15);
    float opticalDepth = smoothstep(threshold, threshold + 0.27, n) * mask;
    opticalDepth *= mix(1.0, 0.72, uLayerDepth) * mix(0.54, 1.12, localDensityFactor);

    float extGain = mix(0.68, 1.32, localDensityFactor);
    float alpha = 1.0 - exp(-opticalDepth * mix(extGain, extGain * 0.62, uLayerDepth));
    float maxAlpha = mix(mix(0.24, 0.58, localDensityFactor), mix(0.16, 0.38, localDensityFactor), uLayerDepth);
    alpha = clamp(alpha, 0.0, maxAlpha);
    if (alpha < 0.008) discard;

    vec2 toSun = normalize(uSunUv - puv + 0.0001);
    float sNear = cloudShape(p + toSun * 0.09, uTime);
    float sFar = cloudShape(p + toSun * 0.25, uTime);
    float shadowMass = max(0.0, sNear - threshold) * 0.62 + max(0.0, sFar - threshold) * 0.38;

    float beer = exp(-shadowMass * 3.15);
    float powder = 1.0 - exp(-opticalDepth * 2.9);
    float sunEnergy = beer * (0.62 + 0.58 * powder);

    float sunDist = length((puv - uSunUv) * vec2(uPhotoAspect * 0.78, 1.0));
    float cosTheta = clamp(1.0 - sunDist * 0.85, -1.0, 1.0);
    float silverLining = clamp(hgPhase(cosTheta, 0.64) * 1.15, 0.0, 1.45);
    float sunProx = exp(-sunDist * 1.55);

    float sideCool = smoothstep(0.32, 0.82, puv.x);
    vec3 ambientSky = mix(vec3(0.46, 0.52, 0.62), uShadowColor, 0.72 + 0.28 * sideCool);
    vec3 sunLit = mix(uLightColor, uSunGlow, 0.42 * uWarmth * (0.45 + 0.55 * sunProx));
    vec3 cloudCol = mix(ambientSky, sunLit, clamp(sunEnergy * 1.18, 0.0, 1.0));

    float edgeMask = (1.0 - smoothstep(0.28, 0.78, opticalDepth)) * smoothstep(0.01, 0.16, opticalDepth);
    cloudCol += uSunGlow * (silverLining * 0.22 + edgeMask * sunProx * 0.46) * uWarmth;

    vec3 distantCool = mix(uShadowColor, vec3(0.84, 0.90, 0.96), clamp(sunEnergy * 0.95, 0.0, 1.0));
    cloudCol = mix(cloudCol, distantCool, sideCool * 0.34);

    gl_FragColor = vec4(cloudCol, alpha);
  }
`;

/** Exact 16:9 valley + temple-front cloud anchors in photo UV (0..1, 0=bottom) */
const BILLOW_ANCHORS: ReadonlyArray<{
  pu: number;
  pv: number;
  width: number;
  heightRatio: number;
  side: 'left' | 'right' | 'center';
  driftAmpX: number;
  driftAmpY: number;
  speed: number;
  baseOpacity: number;
  z: number;
}> = [
  // Left upper golden sunrise valley ribbon
  { pu: 0.08, pv: 0.48, width: 4.1, heightRatio: 0.38, side: 'left', driftAmpX: 0.78, driftAmpY: 0.08, speed: 0.48, baseOpacity: 0.3, z: 1.0 },
  { pu: 0.2, pv: 0.52, width: 3.8, heightRatio: 0.36, side: 'left', driftAmpX: 0.72, driftAmpY: 0.07, speed: 0.52, baseOpacity: 0.28, z: 1.3 },
  { pu: 0.31, pv: 0.56, width: 3.5, heightRatio: 0.34, side: 'left', driftAmpX: 0.65, driftAmpY: 0.06, speed: 0.45, baseOpacity: 0.26, z: 1.7 },
  { pu: 0.4, pv: 0.6, width: 3.2, heightRatio: 0.32, side: 'left', driftAmpX: 0.6, driftAmpY: 0.05, speed: 0.5, baseOpacity: 0.24, z: 2.1 },
  { pu: 0.1, pv: 0.69, width: 4.5, heightRatio: 0.36, side: 'left', driftAmpX: 0.84, driftAmpY: 0.06, speed: 0.38, baseOpacity: 0.22, z: 0.4 },
  { pu: 0.26, pv: 0.72, width: 3.9, heightRatio: 0.34, side: 'left', driftAmpX: 0.74, driftAmpY: 0.05, speed: 0.36, baseOpacity: 0.18, z: 0.2 },
  // Lush foreground lower-left golden cloud sea
  { pu: 0.08, pv: 0.15, width: 4.1, heightRatio: 0.48, side: 'left', driftAmpX: 0.7, driftAmpY: 0.12, speed: 0.42, baseOpacity: 0.32, z: 1.5 },
  { pu: 0.2, pv: 0.26, width: 3.8, heightRatio: 0.44, side: 'left', driftAmpX: 0.66, driftAmpY: 0.11, speed: 0.46, baseOpacity: 0.31, z: 1.8 },
  { pu: 0.32, pv: 0.38, width: 3.4, heightRatio: 0.4, side: 'left', driftAmpX: 0.6, driftAmpY: 0.1, speed: 0.49, baseOpacity: 0.26, z: 2.0 },
  { pu: 0.14, pv: 0.36, width: 3.7, heightRatio: 0.42, side: 'left', driftAmpX: 0.64, driftAmpY: 0.1, speed: 0.44, baseOpacity: 0.28, z: 1.3 },
  // Drifting translucent wisps passing RIGHT IN FRONT of the Shikharji temple spire
  { pu: 0.46, pv: 0.61, width: 3.1, heightRatio: 0.28, side: 'center', driftAmpX: 1.15, driftAmpY: 0.06, speed: 0.38, baseOpacity: 0.22, z: 2.5 },
  { pu: 0.54, pv: 0.59, width: 3.2, heightRatio: 0.28, side: 'center', driftAmpX: 1.22, driftAmpY: 0.06, speed: 0.34, baseOpacity: 0.2, z: 2.6 },
  { pu: 0.5, pv: 0.68, width: 3.4, heightRatio: 0.24, side: 'center', driftAmpX: 1.3, driftAmpY: 0.04, speed: 0.3, baseOpacity: 0.16, z: 2.7 },
  // Right cascading cool-blue mist river
  { pu: 0.63, pv: 0.58, width: 3.4, heightRatio: 0.34, side: 'right', driftAmpX: 0.68, driftAmpY: -0.08, speed: 0.46, baseOpacity: 0.28, z: 1.8 },
  { pu: 0.72, pv: 0.5, width: 3.8, heightRatio: 0.36, side: 'right', driftAmpX: 0.75, driftAmpY: -0.1, speed: 0.42, baseOpacity: 0.3, z: 1.5 },
  { pu: 0.82, pv: 0.43, width: 4.1, heightRatio: 0.38, side: 'right', driftAmpX: 0.8, driftAmpY: -0.11, speed: 0.45, baseOpacity: 0.3, z: 1.2 },
  { pu: 0.91, pv: 0.34, width: 4.3, heightRatio: 0.4, side: 'right', driftAmpX: 0.84, driftAmpY: -0.12, speed: 0.4, baseOpacity: 0.28, z: 1.0 },
  { pu: 0.97, pv: 0.24, width: 4.2, heightRatio: 0.4, side: 'right', driftAmpX: 0.82, driftAmpY: -0.12, speed: 0.43, baseOpacity: 0.26, z: 0.8 },
  // Far-right distant cool-blue cloud seas
  { pu: 0.77, pv: 0.64, width: 4.2, heightRatio: 0.36, side: 'right', driftAmpX: 0.76, driftAmpY: -0.04, speed: 0.36, baseOpacity: 0.24, z: 0.3 },
  { pu: 0.88, pv: 0.61, width: 4.4, heightRatio: 0.36, side: 'right', driftAmpX: 0.8, driftAmpY: -0.05, speed: 0.38, baseOpacity: 0.26, z: 0.4 },
  { pu: 0.96, pv: 0.56, width: 4.1, heightRatio: 0.36, side: 'right', driftAmpX: 0.78, driftAmpY: -0.05, speed: 0.37, baseOpacity: 0.24, z: 0.5 },
  { pu: 0.73, pv: 0.75, width: 3.7, heightRatio: 0.32, side: 'right', driftAmpX: 0.68, driftAmpY: -0.03, speed: 0.32, baseOpacity: 0.17, z: 0.1 },
  { pu: 0.9, pv: 0.73, width: 3.9, heightRatio: 0.32, side: 'right', driftAmpX: 0.72, driftAmpY: -0.03, speed: 0.34, baseOpacity: 0.18, z: 0.2 },
  // High gossamer sunrise veil drift across sky
  { pu: 0.36, pv: 0.83, width: 4.4, heightRatio: 0.24, side: 'left', driftAmpX: 0.98, driftAmpY: 0.02, speed: 0.28, baseOpacity: 0.14, z: -0.2 },
  { pu: 0.64, pv: 0.82, width: 4.4, heightRatio: 0.24, side: 'right', driftAmpX: 0.98, driftAmpY: 0.02, speed: 0.27, baseOpacity: 0.14, z: -0.2 },
];

export default function ParasnathCloudCanvas({ moodId }: ParasnathCloudCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const moodIdRef = useRef(moodId);
  moodIdRef.current = moodId;
  const applyMoodRef = useRef<((id: CloudMoodId) => void) | null>(null);

  useEffect(() => {
    applyMoodRef.current?.(moodId);
  }, [moodId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const initialMood = getCloudMood(moodIdRef.current);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: true,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));

    const getSize = () => ({
      w: container.clientWidth || window.innerWidth,
      h: container.clientHeight || window.innerHeight,
    });
    const initSize = getSize();
    const initAspect = initSize.w / Math.max(1, initSize.h);
    renderer.setSize(initSize.w, initSize.h);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, initAspect, 0.1, 80);
    camera.position.set(0, 0, 12);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // Two depth-separated physically scattered 3D volumetric cloud layers
    const cloudGeo = new THREE.PlaneGeometry(1, 1);
    const layerConfigs = [
      { z: 0.0, depth: 0.22 },
      { z: 2.1, depth: 0.82 },
    ];

    const cloudUniformSets: Array<Record<string, THREE.IUniform>> = [];
    const cloudMaterials: THREE.ShaderMaterial[] = [];
    const cloudMeshes: THREE.Mesh[] = [];

    const fitCloudMeshes = (viewW: number, viewH: number) => {
      const aspect = viewW / Math.max(1, viewH);
      const vFov = THREE.MathUtils.degToRad(camera.fov);
      cloudMeshes.forEach((mesh, idx) => {
        const dist = camera.position.z - layerConfigs[idx].z;
        const h = 2 * Math.tan(vFov / 2) * dist;
        const w = h * aspect;
        mesh.scale.set(w * 1.01, h * 1.01, 1);
      });
      cloudUniformSets.forEach((u) => {
        u.uViewAspect.value = aspect;
      });
    };

    layerConfigs.forEach((cfg, idx) => {
      const uniforms: Record<string, THREE.IUniform> = {
        uTime: { value: idx * 14.3 },
        uDensity: { value: 0.72 },
        uCycle: { value: 0.0 },
        uLightColor: { value: new THREE.Color(initialMood.cloudLight) },
        uShadowColor: { value: new THREE.Color(initialMood.cloudShadow) },
        uSunGlow: { value: new THREE.Color(initialMood.sunGlow) },
        uSunUv: { value: new THREE.Vector2(...PARASNATH_SUN_UV) },
        uLayerDepth: { value: cfg.depth },
        uWarmth: { value: initialMood.cloudWarmth },
        uViewAspect: { value: initAspect },
        uPhotoAspect: { value: PARASNATH_PHOTO_ASPECT },
      };
      cloudUniformSets.push(uniforms);

      const mat = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: CLOUD_VERTEX,
        fragmentShader: CLOUD_FRAGMENT,
        transparent: true,
        depthWrite: false,
      });
      cloudMaterials.push(mat);

      const mesh = new THREE.Mesh(cloudGeo, mat);
      mesh.position.set(0, 0, cfg.z);
      mesh.renderOrder = idx + 1;
      cloudMeshes.push(mesh);
      scene.add(mesh);
    });
    fitCloudMeshes(initSize.w, initSize.h);

    // Layered dense 3D cumulus billows drifting serenely across valleys and temple
    const cumulusTex = createCumulusTexture(maxAnisotropy);
    const cLight = new THREE.Color(initialMood.cloudLight);
    const cShadow = new THREE.Color(initialMood.cloudShadow);
    const cSun = new THREE.Color(initialMood.sunGlow);

    interface BillowInstance {
      sprite: THREE.Sprite;
      anchor: (typeof BILLOW_ANCHORS)[number];
      baseX: number;
      baseY: number;
      phase: number;
    }

    const billows: BillowInstance[] = [];
    const billowMats: THREE.SpriteMaterial[] = [];

    const placeBillows = (viewW: number, viewH: number) => {
      const aspect = viewW / Math.max(1, viewH);
      const vFov = THREE.MathUtils.degToRad(camera.fov);
      for (const b of billows) {
        const [su, sv] = photoUvToScreenUv(
          b.anchor.pu,
          b.anchor.pv,
          aspect,
          PARASNATH_PHOTO_ASPECT
        );
        const dist = camera.position.z - b.anchor.z;
        const frustumH = 2 * Math.tan(vFov / 2) * dist;
        const frustumW = frustumH * aspect;
        b.baseX = (su - 0.5) * frustumW;
        b.baseY = (sv - 0.5) * frustumH;
        b.sprite.position.set(b.baseX, b.baseY, b.anchor.z);
      }
    };

    const getBillowTint = (side: 'left' | 'right' | 'center', idx: number): THREE.Color => {
      const t = 0.45 + ((idx * 23) % 100) / 220;
      if (side === 'left') {
        return cLight.clone().lerp(cSun, 0.34 + t * 0.28);
      }
      if (side === 'center') {
        return cLight.clone().lerp(cSun, 0.16).lerp(cShadow, 0.14);
      }
      return cShadow.clone().lerp(cLight, 0.58 + t * 0.3);
    };

    BILLOW_ANCHORS.forEach((anchor, i) => {
      const mat = new THREE.SpriteMaterial({
        map: cumulusTex,
        color: getBillowTint(anchor.side, i),
        transparent: true,
        opacity: anchor.baseOpacity * 0.6,
        depthWrite: false,
      });
      billowMats.push(mat);

      const sprite = new THREE.Sprite(mat);
      sprite.scale.set(anchor.width, anchor.width * anchor.heightRatio, 1);
      sprite.renderOrder = 3;
      scene.add(sprite);

      billows.push({
        sprite,
        anchor,
        baseX: 0,
        baseY: 0,
        phase: (i * 1.73) % (Math.PI * 2),
      });
    });
    placeBillows(initSize.w, initSize.h);

    const applyMood = (id: CloudMoodId) => {
      const m = getCloudMood(id);
      for (const u of cloudUniformSets) {
        u.uLightColor.value.set(m.cloudLight);
        u.uShadowColor.value.set(m.cloudShadow);
        u.uSunGlow.value.set(m.sunGlow);
        u.uWarmth.value = m.cloudWarmth;
      }
      cLight.set(m.cloudLight);
      cShadow.set(m.cloudShadow);
      cSun.set(m.sunGlow);
      billows.forEach((b, idx) => {
        b.sprite.material.color.copy(getBillowTint(b.anchor.side, idx));
      });
    };
    applyMoodRef.current = applyMood;

    const onResize = () => {
      const s = getSize();
      camera.aspect = s.w / Math.max(1, s.h);
      camera.updateProjectionMatrix();
      renderer.setSize(s.w, s.h);
      fitCloudMeshes(s.w, s.h);
      placeBillows(s.w, s.h);
    };

    window.addEventListener('resize', onResize, { passive: true });

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;
    let cycleClock = 0;
    const CYCLE_SECONDS = 36; // Serene, clearly visible Low -> Medium -> Low evolution
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!reducedMotion) {
        elapsed += dt * PARASNATH_FIXED_WIND_SPEED;
        cycleClock += dt;
      }

      // Visible breathing cycle: 0 = Low airy wisps, 1.0 = Soft medium valley clouds
      const cycle = 0.5 - 0.5 * Math.cos((cycleClock / CYCLE_SECONDS) * Math.PI * 2);
      const dynamicDensity = THREE.MathUtils.lerp(0.46, 0.90, cycle);
      const billowScale = THREE.MathUtils.lerp(0.58, 1.12, cycle);

      cloudUniformSets.forEach((u, idx) => {
        u.uTime.value = elapsed + idx * 14.3;
        u.uDensity.value = dynamicDensity;
        u.uCycle.value = cycle;
      });

      // Continuous one-way left-to-right drift where puffs visibly build from low -> medium across the valley
      for (const b of billows) {
        const span = Math.max(2.6, b.anchor.driftAmpX * 3.1);
        const speedNorm = (b.anchor.speed * 0.24) / (span / 2.6);
        const u = ((elapsed * speedNorm + b.phase / (Math.PI * 2)) % 1 + 1) % 1;
        // Soft asymmetric swell: airy wisps enter low, thicken to medium mid-flight, gently dissolve at exit
        const edgeFade = Math.pow(Math.sin(u * Math.PI), 0.78);
        const travelBuild = 0.58 + 0.62 * Math.sin(u * Math.PI);
        const thermalLift =
          Math.sin(elapsed * b.anchor.speed * 0.85 + b.phase) * b.anchor.driftAmpY * 0.95 +
          Math.cos(elapsed * b.anchor.speed * 0.42 + b.phase * 1.7) * 0.04;
        b.sprite.position.x = b.baseX + (u - 0.5) * span;
        b.sprite.position.y = b.baseY + thermalLift;
        const sizePulse = 0.9 + 0.22 * travelBuild * (0.7 + 0.3 * cycle);
        b.sprite.scale.set(
          b.anchor.width * sizePulse,
          b.anchor.width * b.anchor.heightRatio * sizePulse,
          1
        );
        b.sprite.material.opacity = Math.min(
          0.42,
          b.anchor.baseOpacity * billowScale * edgeFade * travelBuild
        );
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = window.requestAnimationFrame(tick);
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      cloudGeo.dispose();
      for (const m of cloudMaterials) m.dispose();
      cumulusTex.dispose();
      for (const m of billowMats) m.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      applyMoodRef.current = null;
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="pointer-events-none h-full w-full"
      aria-hidden="true"
    />
  );
}
