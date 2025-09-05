import { useLoader } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { TextureLoader } from "three";

const Objgrupo = () => {
  const cubeTexture = useLoader(TextureLoader, "/assets/texture1.jpg");
  const sphereTexture = useLoader(TextureLoader, "/assets/texture2.jpg");
  const coneTexture = useLoader(TextureLoader, "/assets/alpha.png");

  const groupRef1 = useRef();
  const groupRef2 = useRef();
  const groupRef3 = useRef();

  // Controla rotación de los grupos
  const [rotation, setRotation] = useState(0.01);
  const [selectedPractice, setSelectedPractice] = useState("Practica-1");

  useEffect(() => {
    let animationFrameId;
    const animate = () => {
      if (groupRef1.current) groupRef1.current.rotation.y += rotation * 5;
      if (groupRef2.current) groupRef2.current.rotation.x += rotation * 5;
      if (groupRef3.current) groupRef3.current.rotation.z += rotation * 5;
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(animationFrameId);
  }, [rotation]);

  const handleClick = () => {
    setRotation(rotation === 0.01 ? 0.07 : 0.01);
  };

  const handleMenuClick = (practice) => {
    setSelectedPractice(practice);
    alert(`Seleccionaste ${practice}`);
  };

  return (
    <>
      {/* Menú */}
      <nav style={{ position: "absolute", top: 10, left: 10, zIndex: 1000 }}>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          <li style={{ marginBottom: "10px" }}>
            <button
              style={{
                padding: "10px 20px",
                backgroundColor: "#007BFF",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
              onClick={() => handleMenuClick("Practica-1")}
            >
              Practica-1
            </button>
          </li>
        </ul>
      </nav>

      {/* Iluminación */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />

      {/* Base: plano que actúa como suelo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="lightgray" />
      </mesh>

      {/* Grupos visibles según la práctica seleccionada */}
      {selectedPractice === "Practica-1" && (
        <>
          <group ref={groupRef1} position={[-8, 0, 0]} castShadow>
            {/* Grupo 1: Cubo, Esfera y Cono */}
            <mesh position={[-4, 2, 0]} castShadow>
              <boxGeometry args={[2, 2, 2]} />
              <meshStandardMaterial color="blue" />
            </mesh>
            <mesh position={[0, 2, 0]} castShadow>
              <sphereGeometry args={[5, 32, 32]} />
              <meshStandardMaterial color="lime" />
            </mesh>
            <mesh position={[4, 1, 0]} castShadow>
              <coneGeometry args={[1, 3, 32]} />
              <meshStandardMaterial color="red" />
            </mesh>
          </group>

          <group
            ref={groupRef2}
            position={[0, 0, 0]}
            scale={[1.5, 1.5, 1.5]}
            castShadow
          >
            {/* Grupo 2: Cilindro, Tetraedro y Toroide */}
            <mesh position={[-4, 2, 0]} castShadow>
              <cylinderGeometry args={[1, 1, 3, 32]} />
              <meshStandardMaterial color="purple" />
            </mesh>
            <mesh position={[0, 2, 0]} castShadow>
              <tetrahedronGeometry args={[2, 0]} />
              <meshStandardMaterial color="orange" />
            </mesh>
            <mesh position={[4, 2, 0]} castShadow>
              <torusGeometry args={[1.5, 0.5, 16, 100]} />
              <meshStandardMaterial color="yellow" />
            </mesh>
          </group>

          <group
            ref={groupRef3}
            position={[8, 0, 0]}
            rotation={[Math.PI / 4, Math.PI / 4, 0]}
            castShadow
          >
            {/* Grupo 3: Octaedro, Dodecaedro y Icosaedro */}
            <mesh position={[-4, 2, 0]} castShadow>
              <octahedronGeometry args={[2, 0]} />
              <meshStandardMaterial color="cyan" />
            </mesh>
            <mesh position={[0, 2, 0]} castShadow>
              <dodecahedronGeometry args={[2, 0]} />
              <meshStandardMaterial color="pink" />
            </mesh>
            <mesh position={[4, 2, 0]} castShadow>
              <icosahedronGeometry args={[2, 0]} />
              <meshStandardMaterial color="teal" />
            </mesh>
          </group>
        </>
      )}
    </>
  );
};

export default Objgrupo;