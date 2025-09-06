import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { GUI } from "lil-gui";

const Practica6 = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 5, 10);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    mountRef.current.appendChild(renderer.domElement);

    // Suelo
    const floorGeometry = new THREE.PlaneGeometry(20, 20);
    const floorMaterial = new THREE.MeshStandardMaterial({ color: "gray" });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Casa
    const houseGroup = new THREE.Group();
    const walls = new THREE.Mesh(
      new THREE.BoxGeometry(4, 4, 4),
      new THREE.MeshStandardMaterial({ color: "white" })
    );
    walls.castShadow = true;
    walls.receiveShadow = true;

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(3.5, 2, 4),
      new THREE.MeshStandardMaterial({ color: "brown" })
    );
    roof.position.y = 3;
    roof.castShadow = true;
    roof.receiveShadow = true;

    houseGroup.add(walls);
    houseGroup.add(roof);
    houseGroup.position.set(0, 2, 0);
    scene.add(houseGroup);

    // Cruces
    const crossGroup = new THREE.Group();
    const verticalBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 1, 0.2),
      new THREE.MeshStandardMaterial({ color: "brown" })
    );
    const horizontalBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.2, 0.2),
      new THREE.MeshStandardMaterial({ color: "brown" })
    );
    horizontalBox.position.y = 0.4;
    crossGroup.add(verticalBox);
    crossGroup.add(horizontalBox);

    for (let i = 0; i < 10; i++) {
      const cross = crossGroup.clone();
      cross.position.set(
        Math.random() * 10 - 5,
        0,
        Math.random() * 10 - 5
      );
      scene.add(cross);
    }

    // Luces
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    const gui = new GUI();
    gui.add(ambientLight, "intensity", 0, 2, 0.1);
    gui.add(directionalLight, "intensity", 0, 2, 0.1);

    const animate = () => {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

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

export default Practica6;