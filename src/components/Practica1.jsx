import { Canvas } from "@react-three/fiber";

const Practica1 = () => {
  return (
    <Canvas style={{ height: "100vh", backgroundColor: "black" }}>
      {/* Iluminación */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[1, 1, 10]} intensity={1} castShadow />

      {/* Base: plano que actúa como suelo */}
      <mesh rotation={[-Math.PI / 2, 2, 2]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="gray" />
      </mesh>

      {/* Grupo 1 */}
      <group position={[-6, 2, 0]} rotation={[8, 0, 0]}>
        {/* Esfera */}
        <mesh position={[-2, 0, 0]} castShadow>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshStandardMaterial color="red" />
        </mesh>
        {/* Cubo */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial color="green" />
        </mesh>
        {/* Cono */}
        <mesh position={[2, 0, 0]} castShadow>
          <coneGeometry args={[0.5, 1, 32]} />
          <meshStandardMaterial color="blue" />
        </mesh>
      </group>

      {/* Grupo 2 */}
      <group position={[0, 2, 0]} rotation={[10, 0, 0]}>
        {/* Cilindro */}
        <mesh position={[-2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 1, 32]} />
          <meshStandardMaterial color="yellow" />
        </mesh>
        {/* Toroide */}
        <mesh position={[0, 0, 0]} castShadow>
          <torusGeometry args={[0.5, 0.2, 16, 100]} />
          <meshStandardMaterial color="purple" />
        </mesh>
        {/* Tetraedro */}
        <mesh position={[2, 0, 0]} castShadow>
          <tetrahedronGeometry args={[0.7, 0]} />
          <meshStandardMaterial color="orange" />
        </mesh>
      </group>

      {/* Grupo 3 */}
      <group position={[6, 2, 0]} rotation={[15, 0, 0]}>
        {/* Octaedro */}
        <mesh position={[-2, 0, 0]} castShadow>
          <octahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial color="cyan" />
        </mesh>
        {/* Dodecaedro */}
        <mesh position={[0, 0, 0]} castShadow>
          <dodecahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial color="pink" />
        </mesh>
        {/* Icosaedro */}
        <mesh position={[2, 0, 0]} castShadow>
          <icosahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial color="teal" />
        </mesh>
      </group>
    </Canvas>
  );
};

export default Practica1;