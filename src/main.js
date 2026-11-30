import './style.css';
import * as THREE from 'three';

const app = document.querySelector('#app');

const welcome = document.createElement('div');
welcome.className = 'welcome';
welcome.innerHTML = `
  <h1 class="logo">SRI SAKTHI</h1>
  <p>PREMIUM SOUTH INDIAN CATERING</p>
  <button class="enter-btn">ENTER EXPERIENCE</button>
`;

app.appendChild(welcome);

const hint = document.createElement('div');
hint.className = 'hint';
hint.textContent = 'W A S D  /  ARROW KEYS TO WALK';
app.appendChild(hint);

welcome.querySelector('button').addEventListener('click', () => {
  welcome.classList.add('hidden');
});

const scene = new THREE.Scene();
scene.background = new THREE.Color('#090909');
scene.fog = new THREE.Fog('#090909', 15, 65);

const camera = new THREE.PerspectiveCamera(
  75, window.innerWidth / window.innerHeight, 0.1, 1000
);
camera.position.set(0, 2, 8);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
app.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffffff, 0x222222, 2));

const light = new THREE.PointLight(0xffc766, 50, 30);
light.position.set(0, 6, 4);
scene.add(light);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(100, 100),
  new THREE.MeshStandardMaterial({ color: '#171717' })
);
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

const building = new THREE.Mesh(
  new THREE.BoxGeometry(12, 6, 5),
  new THREE.MeshStandardMaterial({ color: '#171717' })
);
building.position.set(0, 3, -8);
scene.add(building);

const gold = new THREE.MeshStandardMaterial({
  color: '#c69a43', metalness: 0.8, roughness: 0.25
});

const entrance = new THREE.Mesh(
  new THREE.BoxGeometry(3, 4.5, 0.25), gold
);
entrance.position.set(0, 2.3, -5.4);
scene.add(entrance);

const glass = new THREE.Mesh(
  new THREE.BoxGeometry(2.5, 4, 0.12),
  new THREE.MeshPhysicalMaterial({
    color: '#6c9b9b', roughness: 0.1,
    transmission: 0.3, transparent: true, opacity: 0.7
  })
);
glass.position.set(0, 2.2, -5.25);
scene.add(glass);

const sign = new THREE.Mesh(
  new THREE.BoxGeometry(6, 1.2, 0.2), gold
);
sign.position.set(0, 5.3, -5.3);
scene.add(sign);

const keys = {};
window.addEventListener('keydown', e => keys[e.key.toLowerCase()] = true);
window.addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);

function animate() {
  requestAnimationFrame(animate);

  const speed = 0.08;
  if (keys.w || keys.arrowup) camera.position.z -= speed;
  if (keys.s || keys.arrowdown) camera.position.z += speed;
  if (keys.a || keys.arrowleft) camera.position.x -= speed;
  if (keys.d || keys.arrowright) camera.position.x += speed;

  camera.position.x = THREE.MathUtils.clamp(camera.position.x, -10, 10);
  camera.position.z = THREE.MathUtils.clamp(camera.position.z, -18, 15);

  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
