// Mini 3D canvases for project cards
// Renders simple neon rotating shapes (cube, sphere, pyramid) using Three.js
(function () {
  if (!window.THREE) return;

  const canvases = document.querySelectorAll("canvas.mini-3d");
  if (!canvases.length) return;

  const createScene = (canvas, shape) => {
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setPixelRatio(window.devicePixelRatio || 1);
    const size = canvas.getBoundingClientRect();
    renderer.setSize(size.width, size.height, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      size.width / size.height,
      0.1,
      100
    );
    camera.position.z = 3;

    const color = new THREE.Color("#3af8ff");
    const geo = (function () {
      switch (shape) {
        case "sphere":
          return new THREE.SphereGeometry(1, 32, 32);
        case "pyramid":
          return new THREE.ConeGeometry(1, 1.4, 4);
        default:
          return new THREE.BoxGeometry(1, 1, 1);
      }
    })();
    const mat = new THREE.MeshStandardMaterial({
      color,
      metalness: 0.4,
      roughness: 0.2,
      emissive: "#0a1f3a",
      emissiveIntensity: 0.8,
    });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    const glowMat = new THREE.MeshBasicMaterial({
      color: "#62ffe6",
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const glow = new THREE.Mesh(geo.clone(), glowMat);
    glow.scale.multiplyScalar(1.15);
    scene.add(glow);

    const keyLight = new THREE.PointLight("#35e3ff", 1.2, 10);
    keyLight.position.set(2, 2, 3);
    scene.add(keyLight);
    const fillLight = new THREE.PointLight("#14ffc4", 0.8, 10);
    fillLight.position.set(-2, -1, -2);
    scene.add(fillLight);

    const animate = () => {
      mesh.rotation.x += 0.01;
      mesh.rotation.y += 0.012;
      glow.rotation.copy(mesh.rotation);
      renderer.render(scene, camera);
      canvas._raf = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      const r = canvas.getBoundingClientRect();
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", handleResize);
  };

  canvases.forEach((cv) => {
    const shape = cv.dataset.shape || "cube";
    createScene(cv, shape);
  });
})();
