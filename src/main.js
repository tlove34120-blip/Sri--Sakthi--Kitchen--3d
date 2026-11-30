import * as THREE from 'three';

const app = document.querySelector('#app');

// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color('#090909');
scene.fog = new THREE.Fog('#090909', 15, 65);

// Camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 2, 8);

// Renderer
const renderer = new THREE.WebGLRenderer({
  antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;

app.appendChild(renderer.domElement);

// Lights
const ambient = new THREE.HemisphereLight(
  0xffffff,
  0x222222,
  2
);
scene.add(ambient);

const goldLight = new THREE.PointLight(
  0xffc766,
  50,
  30
);
goldLight.position.set(0, 6, 4);
scene.add(goldLight);

// Ground
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(100, 100),
  new THREE.MeshStandardMaterial({
    color: '#171717',
    roughness: 0.8
  })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// Restaurant building
const building = new THREE.Mesh(
  new THREE.BoxGeometry(12, 6, 5),
  new THREE.MeshStandardMaterial({
    color: '#171717',
    roughness: 0.35
  })
);
building.position.set(0, 3, -8);
building.castShadow = true;
scene.add(building);

// Golden entrance frame
const entrance = new THREE.Mesh(
  new THREE.BoxGeometry(3, 4.5, 0.25),
  new THREE.MeshStandardMaterial({
    color: '#c69a43',
    metalness: 0.8,
    roughness: 0.25
  })
);
entrance.position.set(0, 2.3, -5.4);
scene.add(entrance);

// Glass door
const glass = new THREE.Mesh(
  new THREE.BoxGeometry(2.5, 4, 0.12),
  new THREE.MeshPhysicalMaterial({
    color: '#6c9b9b',
    metalness: 0.2,
    roughness: 0.1,
    transmission: 0.3,
    transparent: true,
    opacity: 0.7
  })
);
glass.position.set(0, 2.2, -5.25);
scene.add(glass);

// Gold floor path
const path = new THREE.Mesh(
  new THREE.PlaneGeometry(3, 20),
  new THREE.MeshStandardMaterial({
    color: '#a17a34',
    metalness: 0.4,
    roughness: 0.5
  })
);
path.rotation.x = -Math.PI / 2;
path.position.set(0, 0.02, 2);
scene.add(path);

// Brand sign
const sign = new THREE.Mesh(
  new THREE.BoxGeometry(6, 1.2, 0.2),
  new THREE.MeshStandardMaterial({
    color: '#b28a40',
    metalness: 0.7
  })
);
sign.position.set(0, 5.3, -5.3);
scene.add(sign);

// Keyboard walking
const keys = {};

window.addEventListener('keydown', (e) => {
  keys[e.key.toLowerCase()] = true;
});

window.addEventListener('keyup', (e) => {
  keys[e.key.toLowerCase()] = false;
});

function walk() {
  const speed = 0.08;

  if (keys['w'] || keys['arrowup']) camera.position.z -= speed;
  if (keys['s'] || keys['arrowdown']) camera.position.z += speed;
  if (keys['a'] || keys['arrowleft']) camera.position.x -= speed;
  if (keys['d'] || keys['arrowright']) camera.position.x += speed;

  camera.position.x = THREE.MathUtils.clamp(
    camera.position.x,
    -10,
    10
  );

  camera.position.z = THREE.MathUtils.clamp(
    camera.position.z,
    -18,
    15
  );
}

// Animation
function animate() {
  requestAnimationFrame(animate);
  walk();
  renderer.render(scene, camera);
}

animate();

// Resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
