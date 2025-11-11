import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, PerspectiveCamera, Float } from "@react-three/drei";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Cyberpunk Character Model
const CyberpunkCharacter = () => {
  return (
    <group>
      {/* Head */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[0.6, 0.7, 0.6]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Glowing Eyes */}
      <mesh position={[-0.15, 1.6, 0.31]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={2} />
      </mesh>
      <mesh position={[0.15, 1.6, 0.31]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={2} />
      </mesh>

      {/* Body */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[0.8, 1.2, 0.5]} />
        <meshStandardMaterial color="#0a0a1a" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Arms */}
      <mesh position={[-0.5, 0.6, 0]} rotation={[0, 0, 0.3]}>
        <cylinderGeometry args={[0.12, 0.12, 0.8, 16]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.7} roughness={0.2} />
      </mesh>
      <mesh position={[0.5, 0.6, 0]} rotation={[0, 0, -0.3]}>
        <cylinderGeometry args={[0.12, 0.12, 0.8, 16]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.7} roughness={0.2} />
      </mesh>

      {/* Neon Accents */}
      <mesh position={[0, 0.8, 0.26]}>
        <boxGeometry args={[0.4, 0.1, 0.02]} />
        <meshStandardMaterial color="#ff00ff" emissive="#ff00ff" emissiveIntensity={1.5} />
      </mesh>
    </group>
  );
};

// Sci-Fi Cube
const SciFiCube = () => {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group>
        <mesh>
          <boxGeometry args={[1.5, 1.5, 1.5]} />
          <meshStandardMaterial 
            color="#0a0a1a" 
            metalness={0.9} 
            roughness={0.1}
            wireframe={false}
          />
        </mesh>
        
        {/* Glowing edges */}
        <mesh>
          <boxGeometry args={[1.52, 1.52, 1.52]} />
          <meshStandardMaterial 
            color="#00ffff" 
            emissive="#00ffff" 
            emissiveIntensity={0.5}
            wireframe={true}
          />
        </mesh>

        {/* Center sphere */}
        <mesh>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshStandardMaterial 
            color="#ff00ff" 
            emissive="#ff00ff" 
            emissiveIntensity={2}
          />
        </mesh>
      </group>
    </Float>
  );
};

// Neon Ring
const NeonRing = () => {
  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={0.3}>
      <group rotation={[Math.PI / 4, 0, 0]}>
        <mesh>
          <torusGeometry args={[1.2, 0.15, 32, 100]} />
          <meshStandardMaterial 
            color="#00ffff" 
            emissive="#00ffff" 
            emissiveIntensity={1.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[1.2, 0.08, 32, 100]} />
          <meshStandardMaterial 
            color="#ff00ff" 
            emissive="#ff00ff" 
            emissiveIntensity={1.2}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </group>
    </Float>
  );
};

type ModelType = "character" | "cube" | "ring";

const ModelViewer = () => {
  const [activeModel, setActiveModel] = useState<ModelType>("character");

  const models = [
    { id: "character" as ModelType, name: "Cyberpunk Character", component: CyberpunkCharacter },
    { id: "cube" as ModelType, name: "Sci-Fi Cube", component: SciFiCube },
    { id: "ring" as ModelType, name: "Neon Ring", component: NeonRing },
  ];

  const ActiveModelComponent = models.find(m => m.id === activeModel)?.component || CyberpunkCharacter;

  return (
    <section className="relative py-20 bg-card/30" id="3d-showcase">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">3D Showcase</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Interactive 3D models - Click and drag to rotate, scroll to zoom
          </p>
        </div>

        <Card className="p-4 bg-card border-border overflow-hidden max-w-4xl mx-auto">
          <div className="w-full h-[500px] rounded-lg overflow-hidden bg-gradient-to-br from-background to-muted">
            <Canvas>
              <PerspectiveCamera makeDefault position={[0, 0, 5]} />
              <OrbitControls 
                enablePan={true}
                enableZoom={true}
                enableRotate={true}
                minDistance={2}
                maxDistance={10}
              />
              
              {/* Lighting */}
              <ambientLight intensity={0.3} />
              <directionalLight position={[5, 5, 5]} intensity={1} color="#00ffff" />
              <directionalLight position={[-5, -5, -5]} intensity={0.5} color="#ff00ff" />
              <pointLight position={[0, 0, 5]} intensity={1} color="#00ffff" />
              
              {/* Environment */}
              <Environment preset="night" />
              
              {/* Active Model */}
              <ActiveModelComponent />
              
              {/* Grid helper for reference */}
              <gridHelper args={[10, 10, "#00ffff", "#1a1a2e"]} position={[0, -2, 0]} />
            </Canvas>
          </div>

          {/* Model Selector */}
          <div className="flex gap-3 mt-6 justify-center flex-wrap">
            {models.map((model) => (
              <Button
                key={model.id}
                variant={activeModel === model.id ? "default" : "outline"}
                className={
                  activeModel === model.id
                    ? "bg-primary text-primary-foreground"
                    : "border-border hover:border-primary"
                }
                onClick={() => setActiveModel(model.id)}
              >
                {model.name}
              </Button>
            ))}
          </div>

          <div className="mt-4 text-center text-sm text-muted-foreground">
            <p>💡 Tip: Click and drag to rotate • Scroll to zoom • Right-click to pan</p>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default ModelViewer;
