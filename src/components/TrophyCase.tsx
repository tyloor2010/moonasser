import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Float, Text } from "@react-three/drei";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Championship Trophy (Abu Dhabi FC 25 - 2nd Place)
const ChampionshipTrophy = () => {
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.2}>
      <group>
        {/* Base */}
        <mesh position={[0, -1.2, 0]}>
          <cylinderGeometry args={[0.6, 0.7, 0.3, 32]} />
          <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.1} />
        </mesh>
        
        {/* Stem */}
        <mesh position={[0, -0.6, 0]}>
          <cylinderGeometry args={[0.15, 0.25, 0.8, 32]} />
          <meshStandardMaterial color="#ffd700" metalness={1} roughness={0.1} />
        </mesh>
        
        {/* Cup Body */}
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.5, 0.35, 1.2, 32]} />
          <meshStandardMaterial color="#ffd700" metalness={1} roughness={0.1} />
        </mesh>
        
        {/* Cup Top Ring */}
        <mesh position={[0, 0.9, 0]}>
          <torusGeometry args={[0.5, 0.08, 16, 32]} />
          <meshStandardMaterial color="#ffed4e" metalness={1} roughness={0.05} />
        </mesh>
        
        {/* Handles */}
        <mesh position={[-0.6, 0.4, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.25, 0.05, 16, 32]} />
          <meshStandardMaterial color="#ffd700" metalness={1} roughness={0.1} />
        </mesh>
        <mesh position={[0.6, 0.4, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.25, 0.05, 16, 32]} />
          <meshStandardMaterial color="#ffd700" metalness={1} roughness={0.1} />
        </mesh>
        
        {/* Glowing accent */}
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.52, 0.37, 1.2, 32]} />
          <meshStandardMaterial 
            color="#00ffff" 
            emissive="#00ffff" 
            emissiveIntensity={0.3}
            transparent
            opacity={0.2}
          />
        </mesh>
      </group>
    </Float>
  );
};

// Silver Medal
const SilverMedal = () => {
  return (
    <Float speed={1.8} rotationIntensity={0.5} floatIntensity={0.3}>
      <group>
        {/* Medal Body */}
        <mesh rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.7, 0.7, 0.15, 32]} />
          <meshStandardMaterial color="#c0c0c0" metalness={1} roughness={0.1} />
        </mesh>
        
        {/* Inner Circle */}
        <mesh position={[0, 0, 0.08]}>
          <cylinderGeometry args={[0.5, 0.5, 0.05, 32]} />
          <meshStandardMaterial color="#e8e8e8" metalness={1} roughness={0.05} />
        </mesh>
        
        {/* Star in Center */}
        <mesh position={[0, 0, 0.12]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial 
            color="#00ffff" 
            emissive="#00ffff" 
            emissiveIntensity={1.5}
          />
        </mesh>
        
        {/* Ribbon */}
        <mesh position={[0, 1, 0]}>
          <boxGeometry args={[0.2, 0.8, 0.05]} />
          <meshStandardMaterial color="#ff00ff" metalness={0.5} roughness={0.3} />
        </mesh>
      </group>
    </Float>
  );
};

// Gold Medal
const GoldMedal = () => {
  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.25}>
      <group>
        {/* Medal Body */}
        <mesh>
          <cylinderGeometry args={[0.8, 0.8, 0.18, 32]} />
          <meshStandardMaterial color="#ffd700" metalness={1} roughness={0.05} />
        </mesh>
        
        {/* Outer Ring */}
        <mesh position={[0, 0, 0.1]}>
          <torusGeometry args={[0.7, 0.1, 16, 32]} />
          <meshStandardMaterial color="#ffed4e" metalness={1} roughness={0.05} />
        </mesh>
        
        {/* Center Star */}
        <mesh position={[0, 0, 0.15]}>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshStandardMaterial 
            color="#ff00ff" 
            emissive="#ff00ff" 
            emissiveIntensity={2}
          />
        </mesh>
        
        {/* Ribbon */}
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[0.25, 1, 0.05]} />
          <meshStandardMaterial color="#00ffff" metalness={0.6} roughness={0.2} />
        </mesh>
      </group>
    </Float>
  );
};

// Bronze Trophy
const BronzeTrophy = () => {
  return (
    <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.22}>
      <group>
        {/* Base */}
        <mesh position={[0, -0.8, 0]}>
          <boxGeometry args={[0.8, 0.2, 0.8]} />
          <meshStandardMaterial color="#cd7f32" metalness={0.9} roughness={0.2} />
        </mesh>
        
        {/* Trophy Body */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshStandardMaterial color="#cd7f32" metalness={0.9} roughness={0.2} />
        </mesh>
        
        {/* Top Piece */}
        <mesh position={[0, 0.7, 0]}>
          <coneGeometry args={[0.3, 0.5, 32]} />
          <meshStandardMaterial color="#b87333" metalness={1} roughness={0.1} />
        </mesh>
        
        {/* Glow Effect */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.62, 32, 32]} />
          <meshStandardMaterial 
            color="#ff00ff" 
            emissive="#ff00ff" 
            emissiveIntensity={0.2}
            transparent
            opacity={0.15}
          />
        </mesh>
      </group>
    </Float>
  );
};

type TrophyType = "championship" | "silver-medal" | "gold-medal" | "bronze";

const TrophyCase = () => {
  const [activeTrophy, setActiveTrophy] = useState<TrophyType>("championship");

  const trophies = [
    { 
      id: "championship" as TrophyType, 
      name: "Abu Dhabi FC 25 - 2nd Place", 
      component: ChampionshipTrophy,
      description: "Championship Trophy"
    },
    { 
      id: "gold-medal" as TrophyType, 
      name: "Division 1 Elite", 
      component: GoldMedal,
      description: "Gold Medal"
    },
    { 
      id: "silver-medal" as TrophyType, 
      name: "FUT Champions", 
      component: SilverMedal,
      description: "Silver Medal"
    },
    { 
      id: "bronze" as TrophyType, 
      name: "Pro Clubs Legend", 
      component: BronzeTrophy,
      description: "Bronze Trophy"
    },
  ];

  const ActiveTrophyComponent = trophies.find(t => t.id === activeTrophy)?.component || ChampionshipTrophy;

  return (
    <Card className="p-6 bg-card border-border overflow-hidden">
      <h3 className="text-2xl font-bold mb-4 text-center">3D Trophy Case</h3>
      <p className="text-center text-sm text-muted-foreground mb-6">
        Click and drag to rotate • Scroll to zoom
      </p>
      
      <div className="w-full h-[500px] rounded-lg overflow-hidden bg-gradient-to-br from-background to-muted/50 mb-6">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <OrbitControls 
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={2}
            maxDistance={8}
            autoRotate={true}
            autoRotateSpeed={1}
          />
          
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={1} color="#ffd700" />
          <directionalLight position={[-5, 5, -5]} intensity={0.7} color="#00ffff" />
          <pointLight position={[0, 3, 0]} intensity={1} color="#ff00ff" />
          <spotLight position={[0, 5, 0]} intensity={1.5} angle={0.3} penumbra={1} color="#ffffff" />
          
          {/* Active Trophy */}
          <ActiveTrophyComponent />
          
          {/* Pedestal */}
          <mesh position={[0, -2.5, 0]}>
            <cylinderGeometry args={[1.5, 1.5, 0.3, 32]} />
            <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.2} />
          </mesh>
          
          {/* Pedestal Glow */}
          <mesh position={[0, -2.35, 0]}>
            <cylinderGeometry args={[1.55, 1.55, 0.1, 32]} />
            <meshStandardMaterial 
              color="#00ffff" 
              emissive="#00ffff" 
              emissiveIntensity={0.5}
            />
          </mesh>
        </Canvas>
      </div>

      {/* Trophy Selector */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {trophies.map((trophy) => (
          <Button
            key={trophy.id}
            variant={activeTrophy === trophy.id ? "default" : "outline"}
            className={`h-auto py-3 flex flex-col items-center gap-2 ${
              activeTrophy === trophy.id
                ? "bg-primary text-primary-foreground"
                : "border-border hover:border-primary"
            }`}
            onClick={() => setActiveTrophy(trophy.id)}
          >
            <span className="text-xs font-medium">{trophy.description}</span>
            <span className="text-[10px] text-muted-foreground text-center leading-tight">
              {trophy.name}
            </span>
          </Button>
        ))}
      </div>
    </Card>
  );
};

export default TrophyCase;
