'use client';

import { useRef, useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D uTexture;
  uniform float uHoverState;
  uniform vec2 uResolution;
  uniform vec2 uImageResolution;
  varying vec2 vUv;

  void main() {
    // Math logic mimicking object-fit: cover 
    vec2 rs = uResolution;
    vec2 ri = uImageResolution;
    vec2 new_res = rs.x / rs.y < ri.x / ri.y ? vec2(ri.x * rs.y / ri.y, rs.y) : vec2(rs.x, ri.y * rs.x / ri.x);
    vec2 offset = (rs.x / rs.y < ri.x / ri.y ? vec2((new_res.x - rs.x) / 2.0, 0.0) : vec2(0.0, (new_res.y - rs.y) / 2.0)) / new_res;
    vec2 uv = vUv * rs / new_res + offset;
    
    // Smooth structural scale on hover
    vec2 center = vec2(0.5, 0.5);
    vec2 centeredUv = uv - center;
    // Scale inward slightly on hover
    vec2 scaledUv = centeredUv * (1.0 - uHoverState * 0.05) + center;
    
    vec4 texture = texture2D(uTexture, scaledUv);
    
    // Apply grayscale filter that lifts on hover
    float gray = dot(texture.rgb, vec3(0.299, 0.587, 0.114));
    vec3 grayscale = vec3(gray) * 0.6; // Dim it slightly for base state
    vec3 finalColor = mix(grayscale, texture.rgb, uHoverState);

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

function ShaderPlane({ src, isHovered }: { src: string, isHovered: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const texture = useTexture(src);
  const { viewport, size } = useThree();

  // Disable mipmaps and use linear filter for performance
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  texture.needsUpdate = true;

  const uniforms = useMemo(() => {
    const imgData = texture.image as HTMLImageElement;
    return {
      uTexture: { value: texture },
      uHoverState: { value: 0.0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uImageResolution: { value: new THREE.Vector2(imgData.width, imgData.height) }
    };
  }, [texture, size.width, size.height]);

  useFrame(() => {
    if (materialRef.current) {
      const targetHover = isHovered ? 1.0 : 0.0;
      materialRef.current.uniforms.uHoverState.value = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uHoverState.value,
        targetHover,
        0.08
      );
    }
  });

  return (
    <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1, 16, 16]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent={true}
      />
    </mesh>
  );
}

export default function WebGLImageEffect({ src, className }: { src: string, className?: string }) {
  const [isHovered, setIsHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
    }, { rootMargin: '200% 200%' }); // Render when within 2 screens horizontally or vertically

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden bg-charcoal/10 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {inView && (
        <Canvas
          camera={{ position: [0, 0, 0.5], fov: 50 }}
          dpr={[1, 1.5]} // Clamp pixel ratio for heavy scroll performance
          gl={{ antialias: false, powerPreference: "high-performance" }} // Avoid expensive anti-aliasing
        >
          <group scale={[1, 1, 1]}>
            <ShaderPlane src={src} isHovered={isHovered} />
          </group>
        </Canvas>
      )}
    </div>
  );
}
