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

const CLOUD_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * Resolution-independent volumetric mountain cloud shader tuned for large desktops:
 * - True 2D Simplex noise (triangular isotropic lattice — zero square grid boxes)
 * - Soft domain-warped Gaussian mist basins blended with smooth union (zero straight lines or creases)
 * - Zero sprite quads (eliminates all rectangular texture clipping edges on wide displays)
 * - 2D organic traveling weather front drifting left-to-right (low wisps -> soft medium banks -> wisps)
 * - Subtle sub-LSB dithering to prevent 8-bit gradient banding lines on wide monitors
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

  // Precision-safe hash (no sin banding artifacts on high-res GPUs)
  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  // True 2D Simplex noise (isotropic triangular grid — completely free of square box artifacts)
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(
      0.211324865405187,   // (3.0 - sqrt(3.0)) / 6.0
      0.366025403784439,   // 0.5 * (sqrt(3.0) - 1.0)
      -0.577350269189626,  // -1.0 + 2.0 * C.x
      0.024390243902439    // 1.0 / 41.0
    );
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.50;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 6; i++) {
      v += a * (snoise(p) * 0.5 + 0.5);
      p = rot * p * 2.02 + vec2(3.7, 7.1);
      a *= 0.49;
    }
    return v;
  }

  // Soft billowing cloud field with organic double domain warping
  float cloudShape(vec2 p, float t) {
    vec2 q = vec2(
      fbm(p * 0.72 + vec2(t * 0.028, t * 0.018)),
      fbm(p * 0.72 + vec2(4.3 - t * 0.022, 1.9 - t * 0.016))
    );
    vec2 r = vec2(
      fbm(p * 1.15 + q * 0.85 + vec2(1.7 + t * 0.018, 9.2)),
      fbm(p * 1.15 + q * 0.85 + vec2(8.3, 2.8 - t * 0.015))
    );
    float base = fbm(p + r * 0.92);
    float wisp = fbm(p * 2.05 - q * 0.55 + vec2(t * 0.032, -t * 0.014));
    return clamp(base * 0.74 + wisp * 0.28, 0.0, 1.0);
  }

  // Smooth screen-blend union (eliminates all sharp max() ridge creases)
  float softUnion(float a, float b) {
    return 1.0 - (1.0 - a) * (1.0 - b);
  }

  // Organic elliptical Gaussian mist pool (never produces hard straight borders)
  float mistPool(vec2 puv, vec2 center, vec2 radii, float angle, float strength) {
    vec2 d = (puv - center) * vec2(uPhotoAspect, 1.0);
    float c = cos(angle);
    float s = sin(angle);
    vec2 r = vec2(d.x * c - d.y * s, d.x * s + d.y * c) / radii;
    return exp(-dot(r, r) * 1.35) * strength;
  }

  float hgPhase(float cosTheta, float g) {
    float g2 = g * g;
    return (1.0 - g2) / (4.0 * 3.14159265 * pow(max(0.06, 1.0 + g2 - 2.0 * g * cosTheta), 1.5));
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

  void main() {
    vec2 puv = toPhotoUv(vUv);

    // Subtle organic warp on mask coordinates so no valley mist envelope ever reads as a geometric shape
    vec2 mWarp = vec2(
      snoise(puv * vec2(2.6, 2.2) + vec2(-uTime * 0.035, 1.3)),
      snoise(puv * vec2(2.4, 2.8) + vec2(3.1, uTime * 0.024))
    ) * 0.055;
    vec2 mp = puv + mWarp;

    // Soft overlapping Gaussian valley basins following Parasnath's natural terrain
    float m = 0.0;
    // Left sunlit valley rivers
    m = softUnion(m, mistPool(mp, vec2(0.16, 0.50), vec2(0.42, 0.16), -0.26, 0.78));
    m = softUnion(m, mistPool(mp, vec2(0.18, 0.24), vec2(0.40, 0.22), 0.34, 0.76));
    m = softUnion(m, mistPool(mp, vec2(0.16, 0.71), vec2(0.38, 0.14), 0.06, 0.54));

    // Right cascading cool-blue mist basins
    m = softUnion(m, mistPool(mp, vec2(0.76, 0.48), vec2(0.44, 0.19), 0.38, 0.78));
    m = softUnion(m, mistPool(mp, vec2(0.90, 0.27), vec2(0.34, 0.22), 0.30, 0.70));
    m = softUnion(m, mistPool(mp, vec2(0.84, 0.65), vec2(0.46, 0.17), -0.10, 0.66));
    m = softUnion(m, mistPool(mp, vec2(0.78, 0.76), vec2(0.38, 0.12), -0.05, 0.44));

    // Delicate airy veil drifting near the high ridge (keeps temple readable)
    m = softUnion(m, mistPool(mp, vec2(0.50, 0.62), vec2(0.48, 0.13), -0.04, 0.38));

    // Softly keep the lower stone stairway legible
    float stairClear = mistPool(puv, vec2(0.57, 0.21), vec2(0.13, 0.22), -0.14, 1.0);
    m *= mix(1.0, 0.22, clamp(stairClear, 0.0, 1.0));

    // Keep the white marble temple spire crisp with delicate wisps passing around it
    float templeClear = mistPool(puv, vec2(0.505, 0.655), vec2(0.14, 0.12), 0.0, 1.0);
    m *= mix(1.0, 0.34, clamp(templeClear, 0.0, 1.0));

    // Gentle fade toward extreme top sky edge so horizon stays natural
    float topFade = smoothstep(1.02, 0.78, puv.y);
    float mask = clamp(m * topFade, 0.0, 1.0);

    // Smooth parallax advection moving steadily left-to-right across the mountain
    float driftSpeed = mix(0.088, 0.195, uLayerDepth);
    float gentleGust = 0.024 * sin(uTime * 0.36 + uLayerDepth * 2.4);
    float scaleX = mix(2.6, 4.1, uLayerDepth);
    float scaleY = mix(3.1, 4.8, uLayerDepth);
    vec2 p = vec2(puv.x * uPhotoAspect * 0.62 * scaleX, puv.y * scaleY);
    p.x -= uTime * driftSpeed + gentleGust;
    p.y += uTime * mix(0.008, 0.018, uLayerDepth) * mix(-0.15, 0.35, smoothstep(0.2, 0.8, puv.x));
    p.y += 0.032 * snoise(vec2(puv.x * 1.4 - uTime * 0.06, uLayerDepth * 2.7));

    float n = cloudShape(p, uTime);

    // 2D organic traveling weather front (irregular cloud banks — NEVER a vertical stripe!)
    vec2 frontCoord = vec2(
      puv.x * 1.35 * uPhotoAspect - uTime * 0.085 + uLayerDepth * 0.8,
      puv.y * 1.4 + snoise(puv * 1.8 - vec2(uTime * 0.04, 0.0)) * 0.35
    );
    float travelFront = smoothstep(0.22, 0.78, fbm(frontCoord * 0.85));
    float localDensity = mix(uCycle, travelFront, 0.60);

    // Low wisps <-> soft medium billowing clouds with natural airy sky openings
    float effectiveDensity = mix(0.30, 0.88, localDensity) * (uDensity / 0.72);
    float threshold = mix(0.62, 0.29, clamp(effectiveDensity, 0.0, 1.15) / 1.15);
    float opticalDepth = smoothstep(threshold, threshold + 0.32, n) * mask;
    opticalDepth *= mix(0.95, 0.64, uLayerDepth) * mix(0.56, 1.08, localDensity);

    float extGain = mix(0.62, 1.18, localDensity);
    float alpha = 1.0 - exp(-opticalDepth * mix(extGain, extGain * 0.58, uLayerDepth));
    float maxAlpha = mix(
      mix(0.24, 0.52, localDensity),
      mix(0.14, 0.32, localDensity),
      uLayerDepth
    );
    alpha = clamp(alpha, 0.0, maxAlpha);

    // Physically inspired directional scattering from the sunrise disk
    vec2 toSun = normalize(uSunUv - puv + vec2(0.0001, 0.0001));
    float sNear = cloudShape(p + toSun * 0.08, uTime);
    float sFar = cloudShape(p + toSun * 0.24, uTime);
    float shadowMass = max(0.0, sNear - threshold) * 0.60 + max(0.0, sFar - threshold) * 0.40;

    float beer = exp(-shadowMass * 2.85);
    float powder = 1.0 - exp(-opticalDepth * 2.6);
    float sunEnergy = beer * (0.64 + 0.52 * powder);

    float sunDist = length((puv - uSunUv) * vec2(uPhotoAspect * 0.76, 1.0));
    float cosTheta = clamp(1.0 - sunDist * 0.82, -1.0, 1.0);
    float silverLining = clamp(hgPhase(cosTheta, 0.62) * 1.05, 0.0, 1.25);
    float sunProx = exp(-sunDist * 1.48);

    float sideCool = smoothstep(0.28, 0.84, puv.x);
    vec3 ambientSky = mix(vec3(0.48, 0.56, 0.66), uShadowColor, 0.72 + 0.28 * sideCool);
    vec3 sunLit = mix(uLightColor, uSunGlow, 0.40 * uWarmth * (0.45 + 0.55 * sunProx));
    vec3 cloudCol = mix(ambientSky, sunLit, clamp(sunEnergy * 1.15, 0.0, 1.0));

    float edgeMask = (1.0 - smoothstep(0.24, 0.76, opticalDepth)) * smoothstep(0.01, 0.14, opticalDepth);
    cloudCol += uSunGlow * (silverLining * 0.19 + edgeMask * sunProx * 0.42) * uWarmth;

    vec3 distantCool = mix(uShadowColor, vec3(0.84, 0.90, 0.96), clamp(sunEnergy * 0.95, 0.0, 1.0));
    cloudCol = mix(cloudCol, distantCool, sideCool * 0.36);

    // Sub-LSB dithering removes 8-bit gradient banding lines on large desktop monitors
    float dither = (hash12(gl_FragCoord.xy + vec2(uTime * 11.7, 0.0)) - 0.5) / 255.0;
    cloudCol += dither;

    gl_FragColor = vec4(clamp(cloudCol, 0.0, 1.0), alpha);
  }
`;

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
      precision: 'highp',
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

    // Three depth-separated full-viewport volumetric layers (zero sprite boxes!)
    const cloudGeo = new THREE.PlaneGeometry(1, 1);
    const layerConfigs = [
      { z: 0.0, depth: 0.14, timeOffset: 0.0 },    // Far distant ridge sea
      { z: 1.1, depth: 0.50, timeOffset: 17.6 },   // Mid valley rivers
      { z: 2.2, depth: 0.90, timeOffset: 34.9 },   // Foreground drifting wisps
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
        uTime: { value: cfg.timeOffset },
        uDensity: { value: 0.72 },
        uCycle: { value: 0.35 },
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

    const applyMood = (id: CloudMoodId) => {
      const m = getCloudMood(id);
      for (const u of cloudUniformSets) {
        u.uLightColor.value.set(m.cloudLight);
        u.uShadowColor.value.set(m.cloudShadow);
        u.uSunGlow.value.set(m.sunGlow);
        u.uWarmth.value = m.cloudWarmth;
      }
    };
    applyMoodRef.current = applyMood;

    const onResize = () => {
      const s = getSize();
      camera.aspect = s.w / Math.max(1, s.h);
      camera.updateProjectionMatrix();
      renderer.setSize(s.w, s.h);
      fitCloudMeshes(s.w, s.h);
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

      // Smooth breathing cycle: 0 = Low airy wisps, 1.0 = Soft medium valley clouds
      const cycle = 0.5 - 0.5 * Math.cos((cycleClock / CYCLE_SECONDS) * Math.PI * 2);
      const dynamicDensity = THREE.MathUtils.lerp(0.48, 0.88, cycle);

      cloudUniformSets.forEach((u, idx) => {
        u.uTime.value = elapsed + layerConfigs[idx].timeOffset;
        u.uDensity.value = dynamicDensity;
        u.uCycle.value = cycle;
      });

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
