import React, { useRef, useMemo, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { scrollState } from '../store/scrollState';
import { ErrorBoundary } from './ErrorBoundary';

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function useAutoFit(scene) {
  return useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = 4 / maxDim;
    return { center, size, scale, maxDim };
  }, [scene]);
}

function CoffeeCup() {
  const group = useRef();
  const { scene } = useGLTF('/catoon_coffe.glb');
  const { center, scale: fitScale } = useAutoFit(scene);
  const { size } = useThree();

  useEffect(() => {
    scene.traverse((child) => {
      if (!child.isMesh) return;
      child.frustumCulled = false;
      if (child.material) {
        if (child.material.emissiveMap) {
          child.material.emissiveIntensity = 1.0;
        }
      }
    });
  }, [scene]);

  const curve = useMemo(() => {
    const isMobile = size.width < 768;
    const maxX = isMobile ? 0.6 : 2.2;
    const yShift = isMobile ? 1.2 : 0;

    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, yShift, 0),
      new THREE.Vector3(maxX, yShift - 0.5, -1),
      new THREE.Vector3(-maxX, yShift - 1, -2),
      new THREE.Vector3(maxX, yShift + 0.5, -1),
      new THREE.Vector3(-maxX, yShift + 1, 0),
      new THREE.Vector3(0, yShift - 0.5, 0),
      new THREE.Vector3(0, -2, 0)
    ]);
  }, [size.width]);

  useFrame((state) => {
    if (!group.current) return;
    const p = scrollState.globalProgress || 0;
    const t = state.clock.getElapsedTime();

    const point = curve.getPoint(p);
    group.current.position.copy(point);

    const breathe = 1 + Math.sin(t * 2.1) * 0.012;
    group.current.scale.set(breathe, breathe, breathe);

    group.current.rotation.y = t * 0.2 + p * Math.PI * 6;
    
    group.current.rotation.z = -point.x * 0.05 + Math.sin(p * Math.PI * 8) * 0.05;
    group.current.rotation.x = Math.sin(p * Math.PI * 4) * 0.1;

    state.camera.position.z = THREE.MathUtils.lerp(10, 5.5, Math.sin(p * Math.PI));
  });

  return (
    <group ref={group}>
      <group scale={fitScale} position={[-center.x * fitScale, -center.y * fitScale, -center.z * fitScale]}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

function CanvasFallback() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      pointerEvents: 'none',
    }}>
      <div style={{
        width: 120, height: 120, borderRadius: '50%',
        background: 'rgba(239,141,103,0.18)',
        animation: 'pulse 1.5s ease-in-out infinite',
      }} />
    </div>
  );
}

function WebGLFallback() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      pointerEvents: 'none',
    }}>
      <div style={{
        width: 160, height: 160, borderRadius: '50%',
        background: 'rgba(239,141,103,0.15)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', gap: 8, textAlign: 'center', padding: 24,
        fontFamily: 'monospace', fontSize: 12, color: '#2A0A08',
      }}>
        <span style={{ fontSize: 32 }}>☕</span>
        <span>3D unavailable</span>
      </div>
    </div>
  );
}

export default function MascotCanvas() {
  if (!isWebGLAvailable()) return <WebGLFallback />;

  // Cap mobile devices to 1x pixel ratio strictly to ensure smooth 60fps
  const isMobile = window.innerWidth < 768;
  const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);

  return (
    <ErrorBoundary fallback={<WebGLFallback />}>
      <Suspense fallback={<CanvasFallback />}>
        <Canvas
          dpr={dpr}
          frameloop="always"
          camera={{ position: [0, 0, 10], fov: 40 }}
          style={{ position: 'absolute', inset: 0 }}
          gl={{ powerPreference: 'high-performance', antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
        >
          <Environment preset="studio" />

          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 8, 4]} intensity={0.8} color="#FFFBF5" />
          <directionalLight position={[-4, 4, -4]} intensity={0.4} color="#D4B49D" />

          <Suspense fallback={null}>
            <CoffeeCup />
          </Suspense>
        </Canvas>
      </Suspense>
    </ErrorBoundary>
  );
}

useGLTF.preload('/catoon_coffe.glb');
