import { GUI } from "lil-gui";
import { useEffect, useRef } from "react";
import * as THREE from "three";

const SombrasEscena = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    // Escena
    const scene = new THREE.Scene();

    // Cámara
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 5, 10);

    // Renderizador
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true; // Activar sombras
    mountRef.current.appendChild(renderer.domElement);

    // Plano
    const planeGeometry = new THREE.PlaneGeometry(20, 20);
    const planeMaterial = new THREE.MeshStandardMaterial({ color: "gray" });
    const plane = new THREE.Mesh(planeGeometry, planeMaterial);
    plane.rotation.x = -Math.PI / 2;
    plane.receiveShadow = true; // Recibe sombras
    scene.add(plane);

    // Cubo
    const cubeGeometry = new THREE.BoxGeometry(2, 2, 2);
    const cubeMaterial = new THREE.MeshStandardMaterial({ color: "red" });
    const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
    cube.position.set(0, 2, 0);
    cube.castShadow = true; // Proyecta sombras
    scene.add(cube);

    // Luces
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5); // Luz ambiental
    // scene.add(ambientLight); // Comentada

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1); // Luz direccional
    directionalLight.position.set(5, 10, 5);
    directionalLight.castShadow = true; // Proyecta sombras
    scene.add(directionalLight);

    // GUI para controlar las luces
    const gui = new GUI();
    const ambientFolder = gui.addFolder("Ambient Light");
    ambientFolder.add(ambientLight, "intensity", 0, 2, 0.1); // Ajustar intensidad
    ambientFolder.open();

    const directionalFolder = gui.addFolder("Directional Light");
    directionalFolder.add(directionalLight, "intensity", 0, 2, 0.1); // Ajustar intensidad
    directionalFolder.add(directionalLight.position, "x", -10, 10, 0.1); // Ajustar posición X
    directionalFolder.add(directionalLight.position, "y", -10, 10, 0.1); // Ajustar posición Y
    directionalFolder.add(directionalLight.position, "z", -10, 10, 0.1); // Ajustar posición Z
    directionalFolder.open();

    // Animación
    const animate = () => {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    // Cleanup
    return () => {
      mountRef.current.removeChild(renderer.domElement);
      gui.destroy();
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

export default SombrasEscena;
