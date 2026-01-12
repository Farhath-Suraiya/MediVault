import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as THREE from "three";

export default function MediVaultHomepage() {
  const canvasRef = useRef(null);
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  /* ⏱ AUTO REDIRECT */
  useEffect(() => {
    const timer = setTimeout(() => navigate("/login"), 7000);
    return () => clearTimeout(timer);
  }, [navigate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    /* ================= SCENE ================= */
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 18;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    /* ================= LIGHTING ================= */
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));

    const light1 = new THREE.PointLight(0x7ffcff, 2, 100);
    light1.position.set(8, 6, 6);

    const light2 = new THREE.PointLight(0x4ddcff, 2, 100);
    light2.position.set(-8, -6, 6);

    scene.add(light1, light2);

    /* ================= VAULT ================= */
    const vault = new THREE.Group();

    const db = new THREE.Mesh(
      new THREE.CylinderGeometry(2.5, 2.5, 1, 32),
      new THREE.MeshPhongMaterial({
        color: 0x0b1026,
        emissive: 0x020415,
        shininess: 120,
        transparent: true,
        opacity: 0.95,
      })
    );
    vault.add(db);

    const shield = new THREE.Mesh(
      new THREE.SphereGeometry(3.5, 32, 32),
      new THREE.MeshPhongMaterial({
        color: 0x7ffcff,
        emissive: 0x7ffcff,
        transparent: true,
        opacity: 0.15,
        wireframe: true,
      })
    );
    vault.add(shield);

    scene.add(vault);

    /* ================= MULTI-LOBE CLOUDS ================= */
    const cloudGroup = new THREE.Group();

    const cloudMaterial = new THREE.MeshPhongMaterial({
      color: 0x7ffcff,
      emissive: 0x7ffcff,
      transparent: true,
      opacity: 0.22,
    });

    for (let i = 0; i < 14; i++) {
      const cloud = new THREE.Group();

      const lobes = 3 + Math.floor(Math.random() * 2); // 3–4 lobes

      for (let j = 0; j < lobes; j++) {
        const lobe = new THREE.Mesh(
          new THREE.SphereGeometry(0.35, 20, 20),
          cloudMaterial
        );

        lobe.position.set(
          (Math.random() - 0.5) * 0.7,
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.7
        );

        cloud.add(lobe);
      }

      const angle = Math.random() * Math.PI * 2;
      const radius = 9 + Math.random() * 1.5;

      cloud.position.set(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 3,
        Math.sin(angle) * radius
      );

      cloud.userData = {
        angle,
        radius,
        speed: 0.001 + Math.random() * 0.001,
      };

      cloudGroup.add(cloud);
    }

    scene.add(cloudGroup);

    /* ================= SEPARATE FLOATING CUBES ================= */
    const cubeGroup = new THREE.Group();

    for (let i = 0; i < 14; i++) {
      const cube = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.28, 0.28),
        new THREE.MeshPhongMaterial({
          color: 0x4ddcff,
          emissive: 0x4ddcff,
          transparent: true,
          opacity: 0.9,
        })
      );

      cube.position.set(
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 16
      );

      cube.userData = {
        rx: Math.random() * 0.01,
        ry: Math.random() * 0.01,
      };

      cubeGroup.add(cube);
    }

    scene.add(cubeGroup);

    /* ================= INTERACTION ================= */
    let mouseX = 0,
      mouseY = 0;

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", onMouseMove);

    /* ================= ANIMATION ================= */
    let time = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.01;

      vault.rotation.y += 0.002;
      shield.scale.setScalar(1 + Math.sin(time * 1.5) * 0.1);

      cloudGroup.children.forEach((c) => {
        c.userData.angle += c.userData.speed;
        c.position.x = Math.cos(c.userData.angle) * c.userData.radius;
        c.position.z = Math.sin(c.userData.angle) * c.userData.radius;
      });

      cubeGroup.children.forEach((cube) => {
        cube.rotation.x += cube.userData.rx;
        cube.rotation.y += cube.userData.ry;
      });

      camera.position.x += (mouseX * 4 - camera.position.x) * 0.05;
      camera.position.y += (mouseY * 4 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    /* ================= RESIZE ================= */
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "linear-gradient(135deg,#050b1e,#020617,#022c22)",
        overflow: "hidden",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100vh",
        }}
      />

      {/* LOGO */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <h1
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            fontSize: "6rem",
            fontWeight: 900,
            background:
              "linear-gradient(135deg,#7ffcff,#4ddcff,#5b6cff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            transform: hovered ? "scale(1.12)" : "scale(1)",
            transition: "all 0.5s",
            textShadow:
              "0 0 80px rgba(127,252,255,0.6), 0 0 120px rgba(77,220,255,0.4)",
          }}
        >
          MediVault
        </h1>
      </div>
    </div>
  );
}
