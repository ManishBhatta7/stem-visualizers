// orbital.js — Kepler orbital mechanics simulation
function startOrbital() {
  const planets = [
    { name: 'Mercury', radius: 0.35, color: 0xb0b0b0, orbitRadius: 5,  speed: 4.74, tilt: 0.03 },
    { name: 'Venus',   radius: 0.55, color: 0xe8cda0, orbitRadius: 8,  speed: 3.50, tilt: 0.01 },
    { name: 'Earth',   radius: 0.6,  color: 0x4a90d9, orbitRadius: 11, speed: 2.98, tilt: 0.41 },
    { name: 'Mars',    radius: 0.45, color: 0xc1440e, orbitRadius: 14, speed: 2.41, tilt: 0.44 },
    { name: 'Jupiter', radius: 1.3,  color: 0xc88b3a, orbitRadius: 19, speed: 1.31, tilt: 0.05 },
  ];

  // Sun
  const sunGeo = new THREE.SphereGeometry(2, 32, 32);
  const sunMat = new THREE.MeshStandardMaterial({ color: 0xffd700, emissive: 0xffa500, emissiveIntensity: 1.2 });
  const sun = new THREE.Mesh(sunGeo, sunMat);
  scene.add(sun);

  // Sun glow (point light)
  const sunLight = new THREE.PointLight(0xffd700, 2, 80, 1.5);
  scene.add(sunLight);

  const planetMeshes = [];

  planets.forEach(p => {
    // Orbit ring
    const orbitGeo = new THREE.RingGeometry(p.orbitRadius - 0.02, p.orbitRadius + 0.02, 128);
    const orbitMat = new THREE.MeshBasicMaterial({ color: 0x334155, side: THREE.DoubleSide, transparent: true, opacity: 0.5 });
    const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
    orbitRing.rotation.x = Math.PI / 2;
    scene.add(orbitRing);

    // Planet
    const geo = new THREE.SphereGeometry(p.radius, 32, 32);
    const mat = new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.6, metalness: 0.1 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    scene.add(mesh);

    // Earth: add a moon
    let moon = null;
    if (p.name === 'Earth') {
      const moonGeo = new THREE.SphereGeometry(0.18, 16, 16);
      const moonMat = new THREE.MeshStandardMaterial({ color: 0xcccccc, roughness: 0.9 });
      moon = new THREE.Mesh(moonGeo, moonMat);
      scene.add(moon);
    }

    planetMeshes.push({ mesh, moon, ...p, angle: Math.random() * Math.PI * 2, moonAngle: 0 });
  });

  let t = 0;
  animate(speed => {
    t += 0.005 * speed;
    sun.rotation.y += 0.002 * speed;

    planetMeshes.forEach(p => {
      p.angle += (p.speed * 0.002) * speed;
      p.mesh.position.x = Math.cos(p.angle) * p.orbitRadius;
      p.mesh.position.z = Math.sin(p.angle) * p.orbitRadius;
      p.mesh.rotation.y += 0.02 * speed;

      if (p.moon) {
        p.moonAngle += 0.04 * speed;
        p.moon.position.x = p.mesh.position.x + Math.cos(p.moonAngle) * 1.4;
        p.moon.position.z = p.mesh.position.z + Math.sin(p.moonAngle) * 1.4;
        p.moon.position.y = Math.sin(p.moonAngle) * 0.3;
      }
    });
  });
}
