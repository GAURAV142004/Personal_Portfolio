// Enhanced 3D animations for portfolio
window.addEventListener("DOMContentLoaded", () => {
  // Load Three.js dynamically if not available
  if (!window.THREE) {
    console.log("Three.js not available, loading from CDN...");
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
    script.onload = initThreeJS;
    document.head.appendChild(script);
  } else {
    initThreeJS();
  }

  function initThreeJS() {
    // Hero 3D Canvas - Floating tech stack
    const canvas = document.getElementById("three-canvas");
    if (canvas) {
      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
      });
      renderer.setSize(canvas.clientWidth, canvas.clientHeight);
      renderer.setPixelRatio(window.devicePixelRatio);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        75,
        canvas.clientWidth / canvas.clientHeight,
        0.1,
        1000
      );
      camera.position.z = 5;

      // Create dynamic particles representing a developer ecosystem
      const particles = new THREE.Group();
      const particleCount = 100;

      // Add main torus - represents the core skills
      const torusGeometry = new THREE.TorusKnotGeometry(1, 0.3, 128, 32, 2, 3);
      const torusMaterial = new THREE.MeshBasicMaterial({
        color: 0x00eaff,
        wireframe: true,
        transparent: true,
        opacity: 0.8,
      });
      const torus = new THREE.Mesh(torusGeometry, torusMaterial);
      particles.add(torus);

      // Add small spheres - represents tech stack and skills
      const smallSphereGeo = new THREE.SphereGeometry(0.1, 16, 16);

      for (let i = 0; i < particleCount; i++) {
        const color = i % 2 === 0 ? 0x00eaff : 0x7f00ff;
        const material = new THREE.MeshBasicMaterial({ color });
        const sphere = new THREE.Mesh(smallSphereGeo, material);

        // Position randomly but within a spherical area
        const radius = 2 + Math.random() * 2;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;

        sphere.position.x = radius * Math.sin(phi) * Math.cos(theta);
        sphere.position.y = radius * Math.sin(phi) * Math.sin(theta);
        sphere.position.z = radius * Math.cos(phi);

        // Store original position for animation
        sphere.userData = {
          originalPosition: sphere.position.clone(),
          speed: 0.01 + Math.random() * 0.02,
          amplitude: 0.1 + Math.random() * 0.3,
        };

        particles.add(sphere);
      }

      scene.add(particles);

      // Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
      scene.add(ambientLight);

      // Animation
      function animate() {
        requestAnimationFrame(animate);

        // Rotate main torus
        torus.rotation.x += 0.01;
        torus.rotation.y += 0.005;

        // Move particles in a floating pattern
        particles.children.forEach((particle, i) => {
          if (i > 0) {
            // Skip the first child (torus)
            const { originalPosition, speed, amplitude } = particle.userData;
            const time = Date.now() * speed * 0.001;

            particle.position.x =
              originalPosition.x + Math.sin(time) * amplitude;
            particle.position.y =
              originalPosition.y + Math.cos(time * 1.5) * amplitude;
            particle.position.z =
              originalPosition.z + Math.sin(time * 0.5) * amplitude;
          }
        });

        // Make camera slowly rotate around the scene
        camera.position.x = Math.sin(Date.now() * 0.0005) * 5;
        camera.position.z = Math.cos(Date.now() * 0.0005) * 5;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
      }

      animate();

      // Responsive canvas
      window.addEventListener("resize", () => {
        camera.aspect = canvas.clientWidth / canvas.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(canvas.clientWidth, canvas.clientHeight);
      });
    }
  }
});
