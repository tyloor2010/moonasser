import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, ContactShadows, Environment } from "@react-three/drei";
import * as THREE from "three";

/**
 * Avatar3D — interactive cartoon character built from primitives.
 * - Eyes follow the mouse
 * - Head tilts toward the cursor
 * - Body floats gently
 * - Drag to spin
 */

interface CharacterProps {
  pointer: { x: number; y: number };
  spin: number;
}

const SKIN = "#f4b894";
const HOODIE = "#1a1d2e";
const HOODIE_ACCENT = "#ff2d95";
const HAIR = "#1a1228";
const EYE_WHITE = "#ffffff";
const PUPIL = "#0a0418";
const MOUTH = "#7a1f3d";
const NEON = "#22d3ee";

const Character = ({ pointer, spin }: CharacterProps) => {
  const group = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const leftPupil = useRef<THREE.Mesh>(null);
  const rightPupil = useRef<THREE.Mesh>(null);
  const mouth = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!group.current || !head.current) return;
    const t = state.clock.getElapsedTime();

    // Body gentle sway + spin from drag
    group.current.rotation.y = spin + Math.sin(t * 0.6) * 0.08;

    // Head tilt toward pointer
    const targetY = pointer.x * 0.5;
    const targetX = -pointer.y * 0.3;
    head.current.rotation.y += (targetY - head.current.rotation.y) * 0.1;
    head.current.rotation.x += (targetX - head.current.rotation.x) * 0.1;

    // Eyes follow pointer
    const eyeRangeX = 0.05;
    const eyeRangeY = 0.04;
    if (leftPupil.current && rightPupil.current) {
      const px = pointer.x * eyeRangeX;
      const py = pointer.y * eyeRangeY;
      leftPupil.current.position.x = -0.16 + px;
      leftPupil.current.position.y = 0.08 + py;
      rightPupil.current.position.x = 0.16 + px;
      rightPupil.current.position.y = 0.08 + py;
    }

    // Subtle mouth breathe
    if (mouth.current) {
      mouth.current.scale.y = 1 + Math.sin(t * 2) * 0.1;
    }
  });

  return (
    <group ref={group} position={[0, -0.6, 0]}>
      {/* Body / hoodie */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <capsuleGeometry args={[0.55, 0.6, 8, 16]} />
        <meshStandardMaterial color={HOODIE} roughness={0.7} metalness={0.1} />
      </mesh>

      {/* Hoodie neon stripe */}
      <mesh position={[0, 0.45, 0.45]}>
        <boxGeometry args={[0.4, 0.04, 0.02]} />
        <meshStandardMaterial
          color={HOODIE_ACCENT}
          emissive={HOODIE_ACCENT}
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Hoodie collar */}
      <mesh position={[0, 0.7, 0]}>
        <torusGeometry args={[0.32, 0.08, 8, 24]} />
        <meshStandardMaterial color={HOODIE} roughness={0.6} />
      </mesh>

      {/* Head group */}
      <group ref={head} position={[0, 1.05, 0]}>
        {/* Head */}
        <mesh castShadow>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshStandardMaterial color={SKIN} roughness={0.55} />
        </mesh>

        {/* Hair cap */}
        <mesh position={[0, 0.18, -0.02]} rotation={[-0.15, 0, 0]}>
          <sphereGeometry args={[0.51, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2.2]} />
          <meshStandardMaterial color={HAIR} roughness={0.8} />
        </mesh>

        {/* Hair neon highlight */}
        <mesh position={[0.25, 0.32, 0.1]} rotation={[0, 0.3, 0.3]}>
          <boxGeometry args={[0.08, 0.18, 0.02]} />
          <meshStandardMaterial
            color={NEON}
            emissive={NEON}
            emissiveIntensity={1.2}
          />
        </mesh>

        {/* Eyes whites */}
        <mesh position={[-0.16, 0.08, 0.42]}>
          <sphereGeometry args={[0.1, 24, 24]} />
          <meshStandardMaterial color={EYE_WHITE} />
        </mesh>
        <mesh position={[0.16, 0.08, 0.42]}>
          <sphereGeometry args={[0.1, 24, 24]} />
          <meshStandardMaterial color={EYE_WHITE} />
        </mesh>

        {/* Pupils */}
        <mesh ref={leftPupil} position={[-0.16, 0.08, 0.5]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshStandardMaterial color={PUPIL} />
        </mesh>
        <mesh ref={rightPupil} position={[0.16, 0.08, 0.5]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshStandardMaterial color={PUPIL} />
        </mesh>

        {/* Eyebrows */}
        <mesh position={[-0.16, 0.22, 0.46]} rotation={[0, 0, 0.15]}>
          <boxGeometry args={[0.12, 0.025, 0.02]} />
          <meshStandardMaterial color={HAIR} />
        </mesh>
        <mesh position={[0.16, 0.22, 0.46]} rotation={[0, 0, -0.15]}>
          <boxGeometry args={[0.12, 0.025, 0.02]} />
          <meshStandardMaterial color={HAIR} />
        </mesh>

        {/* Cheeks blush */}
        <mesh position={[-0.27, -0.05, 0.38]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color="#ff6b9d" transparent opacity={0.45} />
        </mesh>
        <mesh position={[0.27, -0.05, 0.38]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color="#ff6b9d" transparent opacity={0.45} />
        </mesh>

        {/* Smile */}
        <mesh ref={mouth} position={[0, -0.15, 0.45]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.08, 0.018, 8, 16, Math.PI]} />
          <meshStandardMaterial color={MOUTH} />
        </mesh>

        {/* Ears */}
        <mesh position={[-0.48, 0, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color={SKIN} />
        </mesh>
        <mesh position={[0.48, 0, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color={SKIN} />
        </mesh>
      </group>

      {/* Floating code particles */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <mesh position={[0.9, 1.4, 0.3]}>
          <octahedronGeometry args={[0.08, 0]} />
          <meshStandardMaterial
            color={NEON}
            emissive={NEON}
            emissiveIntensity={1}
          />
        </mesh>
      </Float>
      <Float speed={1.6} rotationIntensity={1.4} floatIntensity={1.2}>
        <mesh position={[-0.95, 1.2, 0.4]}>
          <tetrahedronGeometry args={[0.09, 0]} />
          <meshStandardMaterial
            color={HOODIE_ACCENT}
            emissive={HOODIE_ACCENT}
            emissiveIntensity={0.9}
          />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={1} floatIntensity={1}>
        <mesh position={[0.7, 0.4, 0.6]}>
          <icosahedronGeometry args={[0.06, 0]} />
          <meshStandardMaterial
            color={NEON}
            emissive={NEON}
            emissiveIntensity={0.8}
          />
        </mesh>
      </Float>
    </group>
  );
};

const Scene = () => {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [spin, setSpin] = useState(0);
  const dragging = useRef(false);
  const lastX = useRef(0);
  const { size } = useThree();

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 5, 4]} intensity={1.1} castShadow />
      <pointLight position={[-3, 2, -2]} intensity={0.6} color="#22d3ee" />
      <pointLight position={[3, -1, 2]} intensity={0.5} color="#ff2d95" />

      <group
        onPointerMove={(e) => {
          // Normalize to -1..1 across canvas
          const nx = (e.clientX / size.width) * 2 - 1;
          const ny = (e.clientY / size.height) * 2 - 1;
          setPointer({ x: nx, y: ny });
          if (dragging.current) {
            const dx = e.clientX - lastX.current;
            lastX.current = e.clientX;
            setSpin((s) => s + dx * 0.01);
          }
        }}
        onPointerDown={(e) => {
          dragging.current = true;
          lastX.current = e.clientX;
        }}
        onPointerUp={() => {
          dragging.current = false;
        }}
        onPointerLeave={() => {
          dragging.current = false;
        }}
      >
        {/* Invisible plane to capture pointer everywhere */}
        <mesh position={[0, 0, -2]} visible={false}>
          <planeGeometry args={[20, 20]} />
          <meshBasicMaterial />
        </mesh>

        <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.5}>
          <Character pointer={pointer} spin={spin} />
        </Float>
      </group>

      <ContactShadows
        position={[0, -1.4, 0]}
        opacity={0.4}
        scale={6}
        blur={2.4}
        far={3}
      />
      <Environment preset="city" />
    </>
  );
};

interface Avatar3DProps {
  className?: string;
  cameraPosition?: [number, number, number];
}

const Avatar3D = ({
  className = "",
  cameraPosition = [0, 0.4, 3.2],
}: Avatar3DProps) => {
  return (
    <div className={`relative ${className}`}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: cameraPosition, fov: 35 }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
      {/* Hint label */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 font-mono-tech text-[9px] tracking-[0.3em] text-muted-foreground/60 pointer-events-none uppercase">
        drag to spin · move to look
      </div>
    </div>
  );
};

export default Avatar3D;
