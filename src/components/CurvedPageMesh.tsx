import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CurvedPageMeshProps {
  width: number;
  height: number;
  frontTexture: THREE.Texture;
  backTexture: THREE.Texture;
  /** Mutable ref holding normalized progress 0.0 (right) -> 1.0 (left) */
  progressRef: React.MutableRefObject<number>;
  zOffset?: number;
  curlStrength?: number;
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uProgress;
  uniform float uPageWidth;
  uniform float uPageHeight;
  uniform float uCurlStrength;

  varying vec2 vUv;
  varying float vU;
  varying vec3 vNormal;

  const float PI = 3.141592653589793;

  vec3 deformPoint(vec3 p) {
    float u = clamp(p.x / uPageWidth, 0.0, 1.0);
    // 0 at top edge, 1 at bottom edge so bottom-right corner peels ahead of top-right
    float vBottom = clamp((uPageHeight * 0.5 - p.y) / uPageHeight, 0.0, 1.0);

    float bell = sin(uProgress * PI);

    // Spine-to-edge air drag + top-to-bottom corner twist (0.08 phase offset)
    float lag = (u * 0.14 + (1.0 - vBottom) * 0.08) * bell;
    float localP = clamp(uProgress - lag * 0.65, 0.0, 1.0);

    // Slight corner peel boost near outer bottom corner during hover/early turn
    float cornerBoost = u * vBottom * bell * 0.12;
    float angle = -(localP + cornerBoost * (1.0 - uProgress)) * PI;

    // Spine-to-edge arch: inner spine (u=0) stays tight, middle bows forward
    float arch = sin(u * PI) * bell * uCurlStrength;

    // Rotate around Y-axis at spine (x = 0) and apply arch along local normal
    float cosA = cos(angle);
    float sinA = sin(angle);

    float rx = p.x * cosA - arch * sinA;
    float rz = -p.x * sinA + arch * cosA;

    return vec3(rx, p.y, rz);
  }

  void main() {
    vUv = uv;
    vU = clamp(position.x / uPageWidth, 0.0, 1.0);

    vec3 deformed = deformPoint(position);

    // Finite-difference normal for accurate overhead desk highlight across the arched belly
    float eps = 0.02;
    vec3 px = deformPoint(position + vec3(eps, 0.0, 0.0));
    vec3 py = deformPoint(position + vec3(0.0, eps, 0.0));
    vNormal = normalize(cross(px - deformed, py - deformed));

    gl_Position = projectionMatrix * modelViewMatrix * vec4(deformed, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uFrontMap;
  uniform sampler2D uBackMap;
  uniform float uProgress;

  varying vec2 vUv;
  varying float vU;
  varying vec3 vNormal;

  const float PI = 3.141592653589793;

  void main() {
    vec2 sampleUv = gl_FrontFacing ? vUv : vec2(1.0 - vUv.x, vUv.y);
    vec4 texColor = gl_FrontFacing
      ? texture2D(uFrontMap, sampleUv)
      : texture2D(uBackMap, sampleUv);

    // Darken inner spine crease (u < 0.12)
    texColor.rgb = mix(texColor.rgb, texColor.rgb * 0.72, smoothstep(0.12, 0.0, vU));

    // Soft overhead desk highlight gliding across arched paper belly
    vec3 N = normalize(gl_FrontFacing ? vNormal : -vNormal);
    vec3 L = normalize(vec3(0.22, 0.62, 1.0));
    float diff = max(dot(N, L), 0.0);
    vec3 R = reflect(-L, N);
    float spec = pow(max(dot(R, vec3(0.0, 0.0, 1.0)), 0.0), 18.0) * 0.15 * sin(uProgress * PI);

    texColor.rgb = texColor.rgb * (0.86 + 0.16 * diff) + vec3(1.0, 0.98, 0.92) * spec;

    gl_FragColor = texColor;
  }
`;

export const CurvedPageMesh: React.FC<CurvedPageMeshProps> = ({
  width,
  height,
  frontTexture,
  backTexture,
  progressRef,
  zOffset = 0,
  curlStrength = 0.42,
}) => {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(width, height, 64, 32);
    // Pivot left edge at x = 0 (book spine)
    geo.translate(width / 2, 0, 0);
    return geo;
  }, [width, height]);

  const uniforms = useMemo(
    () => ({
      uProgress: { value: progressRef.current },
      uPageWidth: { value: width },
      uPageHeight: { value: height },
      uCurlStrength: { value: curlStrength },
      uFrontMap: { value: frontTexture },
      uBackMap: { value: backTexture },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [width, height, curlStrength]
  );

  useFrame(() => {
    if (!materialRef.current) return;
    materialRef.current.uniforms.uProgress.value = progressRef.current;
    materialRef.current.uniforms.uFrontMap.value = frontTexture;
    materialRef.current.uniforms.uBackMap.value = backTexture;
  });

  return (
    <mesh geometry={geometry} position={[0, 0, zOffset]}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
};
