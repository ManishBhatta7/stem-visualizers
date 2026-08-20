// bst.js — Binary Search Tree 3D visualizer
function startBST() {
  const values = [50, 30, 70, 20, 40, 60, 80, 10, 35, 65, 90];
  
  class BSTNode {
    constructor(val) { this.val = val; this.left = null; this.right = null; }
  }

  function insert(root, val) {
    if (!root) return new BSTNode(val);
    if (val < root.val) root.left = insert(root.left, val);
    else root.right = insert(root.right, val);
    return root;
  }

  let root = null;
  values.forEach(v => root = insert(root, v));

  const nodeGroup = new THREE.Group();
  scene.add(nodeGroup);

  const edgeMaterial = new THREE.LineBasicMaterial({ color: 0x4f46e5, opacity: 0.6, transparent: true });
  const nodePositions = {};

  // Assign 2D positions via in-order traversal
  let idx = 0;
  function assignPos(node, depth) {
    if (!node) return;
    assignPos(node.left, depth + 1);
    nodePositions[node.val] = { x: (idx - (values.length - 1) / 2) * 2.8, y: -depth * 3.5, z: 0 };
    idx++;
    assignPos(node.right, depth + 1);
  }
  assignPos(root, 0);

  const colors = [0x6366f1, 0x8b5cf6, 0xec4899, 0xf59e0b, 0x22c55e, 0x06b6d4];

  function renderNode(node, depth) {
    if (!node) return;
    const pos = nodePositions[node.val];
    const color = colors[depth % colors.length];

    // Sphere
    const geo = new THREE.SphereGeometry(0.7, 24, 24);
    const mat = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.15, roughness: 0.3, metalness: 0.2 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos.x, pos.y, pos.z);
    nodeGroup.add(mesh);

    // Text label via sprite
    const canvas = document.createElement('canvas');
    canvas.width = 128; canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'rgba(0,0,0,0)';
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 52px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(node.val, 64, 64);
    const tex = new THREE.CanvasTexture(canvas);
    const spriteMat = new THREE.SpriteMaterial({ map: tex, transparent: true });
    const sprite = new THREE.Sprite(spriteMat);
    sprite.scale.set(1.2, 1.2, 1.2);
    sprite.position.set(pos.x, pos.y, 0.72);
    nodeGroup.add(sprite);

    // Edge to children
    [node.left, node.right].forEach(child => {
      if (!child) return;
      const childPos = nodePositions[child.val];
      const points = [
        new THREE.Vector3(pos.x, pos.y, pos.z),
        new THREE.Vector3(childPos.x, childPos.y, childPos.z),
      ];
      const geo2 = new THREE.BufferGeometry().setFromPoints(points);
      nodeGroup.add(new THREE.Line(geo2, edgeMaterial));
    });

    renderNode(node.left, depth + 1);
    renderNode(node.right, depth + 1);
  }

  renderNode(root, 0);
  nodeGroup.position.y = 6;

  let time = 0;
  animate(speed => {
    time += 0.008 * speed;
    nodeGroup.rotation.y = Math.sin(time * 0.3) * 0.25;
    nodeGroup.children.forEach((child, i) => {
      if (child.isMesh) {
        child.position.z = Math.sin(time + i * 0.5) * 0.3;
      }
    });
  });
}
