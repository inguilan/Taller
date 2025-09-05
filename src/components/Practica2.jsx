import { useEffect, useRef } from "react";
import * as THREE from "three";

const Practica2 = () => {
  const mountRef = useRef(null); // Referencia al contenedor del canvas

  useEffect(() => {
    // Escena
    const scene = new THREE.Scene();

    // Cámara
    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    // Renderizador
    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    mountRef.current.appendChild(renderer.domElement); // Añadir el canvas al contenedor

    // Grupo
    const group = new THREE.Group();

    // Cubos
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshBasicMaterial({ color: "red" });
    const cube1 = new THREE.Mesh(geometry, material);
    const cube2 = new THREE.Mesh(geometry, material);
    const cube3 = new THREE.Mesh(geometry, material);

    // Posiciones de los cubos dentro del grupo
    cube1.position.set(-2, 0, 0);
    cube2.position.set(0, 0, 0);
    cube3.position.set(2, 0, 0);

    // Agregar cubos al grupo
    group.add(cube1);
    group.add(cube2);
    group.add(cube3);

    // Transformaciones del grupo
    group.rotation.y = Math.PI / 4; // Rotación en Y
    group.scale.set(1.5, 1.5, 1.5); // Escala uniforme
    group.position.set(0, 2, 0); // Posición del grupo

    // Agregar grupo a la escena
    scene.add(group);

    // Animación
    const animate = () => {
      requestAnimationFrame(animate);
      group.rotation.y += 0.01; // Rotación continua
      renderer.render(scene, camera);
    };
    animate();

    // Cleanup para evitar múltiples renderizadores
    return () => {
      mountRef.current.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        width: "100%",
        height: "100vh",
        overflow: "hidden",
      }}
    ></div>
  );
};

export default Practica2;