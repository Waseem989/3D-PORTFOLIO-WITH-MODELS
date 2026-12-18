import React, { Suspense, useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF, useTexture } from "@react-three/drei";
import * as THREE from "three";

import CanvasLoader from "../Loader";

// Files go in your /public folder
const MODEL_PATH = "./developer/scene.glb";
const SCREEN_PATH = "./developer/vscode.png"; // screenshot of your VS Code

// Set to true if the AI-made screen looks blurry, then adjust the values
const SHOW_SCREEN = false;
const SCREEN = {
  position: [0, 0.45, 0.6],
  rotation: [-0.15, 0, 0],
  size: [0.8, 0.5],
};

const MODEL_HEIGHT = 4;

const LaptopScreen = () => {
  const texture = useTexture(SCREEN_PATH);
  texture.colorSpace = THREE.SRGBColorSpace; // older three.js: texture.encoding = THREE.sRGBEncoding

  return (
    <mesh position={SCREEN.position} rotation={SCREEN.rotation}>
      <planeGeometry args={SCREEN.size} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
};

const Developer = ({ isMobile }) => {
  const { scene } = useGLTF(MODEL_PATH);

  // Auto-size and center the model, whatever size the AI tool exported
  const { scale, offset } = useMemo(() => {
    scene.position.set(0, 0, 0);
    scene.scale.set(1, 1, 1);
    scene.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const s = MODEL_HEIGHT / size.y;

    return { scale: s, offset: center.multiplyScalar(-s).toArray() };
  }, [scene]);

  return (
    <group scale={isMobile ? 0.9 : 1}>
      <primitive object={scene} scale={scale} position={offset} />
      {SHOW_SCREEN && <LaptopScreen />}
    </group>
  );
};

const DeveloperCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 500px)");
    setIsMobile(mediaQuery.matches);

    const handleChange = (event) => setIsMobile(event.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return (
    <Canvas
      frameloop='demand'
      dpr={[1, 2]}
      camera={{ position: [0, 0, 10], fov: 30 }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        {/* A black suit needs strong light to show its details */}
        <hemisphereLight intensity={1.2} groundColor='#444444' />
        <directionalLight position={[3, 5, 6]} intensity={1.8} />
        <directionalLight position={[-4, 3, -5]} intensity={1.5} />
        <Developer isMobile={isMobile} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default DeveloperCanvas;
