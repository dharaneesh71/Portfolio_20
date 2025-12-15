import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import { useTheme } from '../../context/ThemeContext'; // Import your theme context

function Stars({ theme }) {
  const ref = useRef();
  // Increased particle count to 8000 and radius for more depth
  const sphere = useMemo(() => {
    const count = 8000;
    const radius = 2;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = Math.cbrt(Math.random()) * radius;
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 15;
    ref.current.rotation.y -= delta / 20;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          // Dark Mode: Cyan/Blue stars | Light Mode: Dark Gray stars
          color={theme === 'dark' ? "#4da8da" : "#333333"}
          size={0.003} // Made particles slightly bigger
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

export default function ParticleBackground() {
  // Access the theme safely. Default to 'dark' if context is missing.
  let theme = 'dark';
  try {
    const context = useTheme();
    if (context) theme = context.theme;
  } catch (e) {
    console.warn("ThemeContext not found, defaulting to dark");
  }

  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 transition-colors duration-300 bg-white dark:bg-black">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Stars theme={theme} />
      </Canvas>
    </div>
  );
}