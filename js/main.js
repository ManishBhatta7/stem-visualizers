// main.js — Shared Three.js scene setup & utilities
let scene, camera, renderer, controls, animationId;
let currentModule = null;
let speedMultiplier = 1;

function initScene() {
  const canvas = document.getElementById('canvas');
  const W = canvas.clientWidth;
  const H = canvas.clientHeight;

  // Scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x18181b);
  scene.fog = new THREE.FogExp2(0x18181b, 0.02);

  // Camera
  camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 1000);
  camera.position.set(0, 8, 20);

  // Renderer
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(W, H);
  renderer.shadowMap.enabled = true;

  // OrbitControls
  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.minDistance = 3;
  controls.maxDistance = 80;

  // Ambient + directional light
  scene.add(new THREE.AmbientLight(0xffffff, 0.3));
  const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
  dirLight.position.set(10, 20, 10);
  scene.add(dirLight);

  // Stars background
  addStarfield();

  // Resize handler
  window.addEventListener('resize', onResize);
}

function addStarfield() {
  const geo = new THREE.BufferGeometry();
  const count = 1500;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 200;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.12, sizeAttenuation: true });
  scene.add(new THREE.Points(geo, mat));
}

function onResize() {
  const canvas = document.getElementById('canvas');
  const W = canvas.clientWidth;
  const H = canvas.clientHeight;
  camera.aspect = W / H;
  camera.updateProjectionMatrix();
  renderer.setSize(W, H);
}

function clearScene() {
  if (animationId) cancelAnimationFrame(animationId);
  // Remove all non-light, non-points objects
  const toRemove = [];
  scene.traverse(obj => {
    if (obj.isMesh) toRemove.push(obj);
  });
  toRemove.forEach(obj => scene.remove(obj));
}

function loadModule(name) {
  if (!scene) initScene();
  clearScene();
  currentModule = name;

  if (name === 'orbital') {
    document.getElementById('demo-title').textContent = '🔴 Orbital Mechanics';
    document.getElementById('hint').textContent = '🖱️ Drag to rotate • Scroll to zoom • Watch Kepler\'s laws in action';
    camera.position.set(0, 15, 35);
    controls.reset();
    startOrbital();
  } else if (name === 'bst') {
    document.getElementById('demo-title').textContent = '🌳 Binary Search Tree';
    document.getElementById('hint').textContent = '🖱️ Drag to rotate • Click nodes to highlight • Scroll to zoom';
    camera.position.set(0, 5, 25);
    controls.reset();
    startBST();
  }
}

function setSpeed(val) {
  speedMultiplier = parseFloat(val);
}

function resetScene() {
  if (currentModule) loadModule(currentModule);
}

function animate(updateFn) {
  function loop() {
    animationId = requestAnimationFrame(loop);
    updateFn(speedMultiplier);
    controls.update();
    renderer.render(scene, camera);
  }
  loop();
}
