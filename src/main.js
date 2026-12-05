
import './style.css';
import * as THREE from 'three';

// ========================================
// 1. APP & WELCOME SCREEN
// ========================================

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

// ========================================
// 2. THREE.JS SCENE & CAMERA
// ========================================

const scene = new THREE.Scene();
scene.background = new THREE.Color('#090909');
scene.fog = new THREE.Fog('#090909', 15, 65);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.set(0, 2, 8);

const renderer = new THREE.WebGLRenderer({
  antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;

app.appendChild(renderer.domElement);

// ========================================
// 3. LIGHTING
// ========================================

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

// ========================================
// 4. MATERIALS & BUILDING
// ========================================

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(100, 100),
  new THREE.MeshStandardMaterial({
    color: '#171717'
  })
);

ground.rotation.x = -Math.PI / 2;
scene.add(ground);

const building = new THREE.Mesh(
  new THREE.BoxGeometry(12, 6, 5),
  new THREE.MeshStandardMaterial({
    color: '#171717'
  })
);

building.position.set(0, 3, -8);
scene.add(building);

const gold = new THREE.MeshStandardMaterial({
  color: '#c69a43',
  metalness: 0.8,
  roughness: 0.25
});

const entrance = new THREE.Mesh(
  new THREE.BoxGeometry(3, 4.5, 0.25),
  gold
);

entrance.position.set(0, 2.3, -5.4);
scene.add(entrance);

// ========================================
// 5. GLASS DOOR ANIMATION
// ========================================

const glass = new THREE.Mesh(
  new THREE.BoxGeometry(2.5, 4, 0.12),
  new THREE.MeshPhysicalMaterial({
    color: '#6c9b9b',
    roughness: 0.1,
    transmission: 0.3,
    transparent: true,
    opacity: 0.7
  })
);

glass.position.set(0, 2.3, -5.2);
scene.add(glass);

// PREMIUM GLASS DOOR BRANDING
const brandCanvas = document.createElement('canvas');
brandCanvas.width = 1024;
brandCanvas.height = 256;

const brandContext = brandCanvas.getContext('2d');
brandContext.clearRect(0, 0, 1024, 256);

brandContext.textAlign = 'center';
brandContext.textBaseline = 'middle';
brandContext.font = 'bold 76px Georgia';
brandContext.shadowColor = '#d6a94f';
brandContext.shadowBlur = 18;
brandContext.fillStyle = '#f5d58a';

brandContext.fillText('SRI SAKTHI KITCHEN', 512, 128);

const brandTexture = new THREE.CanvasTexture(brandCanvas);
brandTexture.colorSpace = THREE.SRGBColorSpace;

const glassBrand = new THREE.Mesh(
  new THREE.PlaneGeometry(2.25, 0.56),
  new THREE.MeshBasicMaterial({
    map: brandTexture,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  })
);

glassBrand.position.set(0, 1.15, 0.08);
glass.add(glassBrand);

let doorOpen = false;

function animateDoor() {
  const target = doorOpen ? 1.5 : 0;

  glass.position.x +=
    (target - glass.position.x) * 0.08;
}

// ========================================
// 6. GOLD SIGNBOARD
// ========================================

const sign = new THREE.Mesh(
  new THREE.BoxGeometry(6, 1.2, 0.2),
  gold
);

sign.position.set(0, 5.3, -5.3);
scene.add(sign);

// ========================================
// 7. MOBILE MOVEMENT CONTROLS
// ========================================

const keys = {};

const mobileControls = document.createElement('div');

mobileControls.style.cssText = `
  position:fixed;
  bottom:65px;
  right:20px;
  z-index:10;
  display:grid;
  grid-template-columns:55px 55px 55px;
  gap:7px;
`;

const directions = [
  ['', '', 'w'],
  ['a', '', 'd'],
  ['', 's', '']
];

directions.forEach(row => {
  row.forEach(direction => {
    const button = document.createElement('button');

    button.textContent = direction.toUpperCase() || '';

    button.style.cssText = `
      width:55px;
      height:48px;
      background:#b78a36;
      color:#111;
      border:1px solid #f0d18a;
      border-radius:10px;
      font-size:20px;
      font-weight:bold;
    `;

    if (direction) {
      button.addEventListener('pointerdown', e => {
        e.preventDefault();
        keys[direction] = true;
      });

      [
        'pointerup',
        'pointerleave',
        'pointercancel'
      ].forEach(event => {
        button.addEventListener(event, () => {
          keys[direction] = false;
        });
      });
    }

    mobileControls.appendChild(button);
  });
});

// ========================================
// 8. OPEN DINING HALL
// ========================================

building.visible = false;

const wallMaterial = new THREE.MeshStandardMaterial({
  color: '#211a12',
  roughness: 0.8
});

function addBox(w, h, d, x, y, z, material) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    material
  );

  mesh.position.set(x, y, z);
  scene.add(mesh);

  return mesh;
}

// Dining hall walls and roof

addBox(0.3, 6, 5, -5.8, 3, -8, wallMaterial);
addBox(0.3, 6, 5, 5.8, 3, -8, wallMaterial);
addBox(12, 0.3, 5, 0, 6, -8, gold);
addBox(12, 6, 0.3, 0, 3, -10.5, wallMaterial);

// ========================================
// 9. DINING FURNITURE
// ========================================

const wood = new THREE.MeshStandardMaterial({
  color: '#633b20',
  roughness: 0.4
});

const chairGold = new THREE.MeshStandardMaterial({
  color: '#c69a43',
  metalness: 0.7,
  roughness: 0.3
});

// Dining table

function createTable(x, z) {
  addBox(2, 0.15, 1.3, x, 1.6, z, wood);

  for (const dx of [-0.8, 0.8]) {
    for (const dz of [-0.5, 0.5]) {
      addBox(
        0.12, 1.5, 0.12,
        x + dx, 0.8, z + dz,
        chairGold
      );
    }
  }
}

// Dining chairs

function createChair(x, z) {
  addBox(0.8, 0.15, 0.8, x, 0.9, z, wood);

  addBox(
    0.8, 0.9, 0.12,
    x, 1.35, z + 0.35,
    chairGold
  );

  for (const dx of [-0.3, 0.3]) {
    addBox(
      0.1, 0.9, 0.1,
      x + dx, 0.45, z,
      chairGold
    );
  }
}

// Four dining tables

const tablePositions = [
  [-3, -7],
  [3, -7],
  [-3, -9],
  [3, -9]
];

tablePositions.forEach(([x, z]) => {
  createTable(x, z);
  createChair(x, z + 1.4);
  createChair(x, z - 1.4);
});

// Ceiling lights

for (const x of [-3, 0, 3]) {
  const lamp = new THREE.PointLight(
    0xffc66b,
    18,
    9
  );

  lamp.position.set(x, 5.3, -8);
  scene.add(lamp);

  addBox(
    0.6, 0.12, 0.6,
    x, 5.7, -8,
    chairGold
  );
}

app.appendChild(mobileControls);

// ========================================
// 10. SOUTH INDIAN FOOD DISPLAY
// ========================================

const foodGold = new THREE.MeshStandardMaterial({
  color: '#d6a94f',
  metalness: 0.65,
  roughness: 0.3
});

const foodWhite = new THREE.MeshStandardMaterial({
  color: '#f4e8cf',
  roughness: 0.7
});

const foodGreen = new THREE.MeshStandardMaterial({
  color: '#286b35'
});

const foodRed = new THREE.MeshStandardMaterial({
  color: '#a52d18'
});

// Buffet counter

addBox(8, 1.3, 1.5, 0, 1, -4, wood);
addBox(8.2, 0.12, 1.7, 0, 1.72, -4, foodGold);

// Food plate helper

function createFood(x, z, color, radius) {
  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(
      radius,
      radius,
      0.08,
      32
    ),
    foodWhite
  );

  plate.position.set(x, 1.85, z);
  scene.add(plate);

  const food = new THREE.Mesh(
    new THREE.SphereGeometry(
      radius * 0.55,
      20,
      20
    ),
    new THREE.MeshStandardMaterial({
      color
    })
  );

  food.position.set(x, 1.98, z);
  food.scale.y = 0.35;
  scene.add(food);
}

// South Indian food plates

createFood(-3, -4, '#e9d6a5', 0.55);
createFood(-1.5, -4, '#d8a13c', 0.55);
createFood(0, -4, '#a94b25', 0.55);
createFood(1.5, -4, '#f0e3c3', 0.55);
createFood(3, -4, '#39833c', 0.55);

// Banana leaf

const leaf = new THREE.Mesh(
  new THREE.BoxGeometry(1.5, 0.04, 0.8),
  foodGreen
);

leaf.position.set(0, 0.08, 2);
scene.add(leaf);

// Premium serving lights

const buffetLight = new THREE.PointLight(
  0xffbd62,
  25,
  12
);

buffetLight.position.set(0, 4, -4);
scene.add(buffetLight);

// ========================================
// 11. DAY / SUNSET / NIGHT MODES
// ========================================

const lightingPanel = document.createElement('div');

lightingPanel.style.cssText = `
  position:fixed;
  top:20px;
  right:15px;
  z-index:15;
  display:flex;
  flex-direction:column;
  gap:8px;
`;

const modes = [
  {
    name: '☀️ DAY',
    bg: '#87b9d9',
    fog: '#87b9d9',
    intensity: 2
  },
  {
    name: '🌅 SUNSET',
    bg: '#572c38',
    fog: '#572c38',
    intensity: 1.5
  },
  {
    name: '🌙 NIGHT',
    bg: '#090914',
    fog: '#090914',
    intensity: 0.7
  }
];

modes.forEach(mode => {
  const button = document.createElement('button');

  button.textContent = mode.name;

  button.style.cssText = `
    padding:10px 15px;
    background:#b78a36;
    color:#100d08;
    border:1px solid #f0d18a;
    border-radius:6px;
    font-weight:bold;
    cursor:pointer;
  `;

  button.addEventListener('click', () => {
    scene.background.set(mode.bg);
    scene.fog.color.set(mode.fog);

    ambient.intensity = mode.intensity;
    goldLight.intensity = mode.intensity * 30;
  });

  lightingPanel.appendChild(button);
});

app.appendChild(lightingPanel);

// ========================================
// 12. FIRST PERSON CAMERA LOOK
// ========================================

let cameraYaw = 0;
let cameraPitch = 0;

let isDragging = false;
let previousX = 0;
let previousY = 0;

renderer.domElement.style.touchAction = 'none';

renderer.domElement.addEventListener('pointerdown', e => {
  isDragging = true;

  previousX = e.clientX;
  previousY = e.clientY;

  renderer.domElement.setPointerCapture(e.pointerId);
});

renderer.domElement.addEventListener('pointerup', () => {
  isDragging = false;
});

renderer.domElement.addEventListener('pointercancel', () => {
  isDragging = false;
});

renderer.domElement.addEventListener('pointermove', e => {
  if (!isDragging) return;

  const dx = e.clientX - previousX;
  const dy = e.clientY - previousY;

  cameraYaw -= dx * 0.004;
  cameraPitch -= dy * 0.004;

  cameraPitch = THREE.MathUtils.clamp(
    cameraPitch,
    -1.1,
    1.1
  );

  previousX = e.clientX;
  previousY = e.clientY;
});

// Update camera direction

function updateCameraLook() {
  camera.rotation.order = 'YXZ';
  camera.rotation.y = cameraYaw;
  camera.rotation.x = cameraPitch;
}

// ========================================
// 13. WHATSAPP CATERING BOOKING
// ========================================

const bookingButton = document.createElement('button');

bookingButton.textContent = '💬 BOOK CATERING';

bookingButton.style.cssText = `
  position:fixed;
  bottom:20px;
  left:20px;
  z-index:20;
  padding:15px 22px;
  background:linear-gradient(135deg,#d9b45d,#a77b2e);
  color:#080808;
  border:1px solid #ffe0a0;
  border-radius:8px;
  font-weight:bold;
  cursor:pointer;
`;

bookingButton.onclick = () => {
  const message = encodeURIComponent(
    'Hello Sri Sakthi Kitchen, I would like to get a catering quotation.'
  );

  window.open(
    'https://wa.me/916369243501?text=' + message,
    '_blank'
  );
};

app.appendChild(bookingButton);

// ========================================
// 14. PREMIUM FOOD MENU
// ========================================

const menuPanel = document.createElement('div');

menuPanel.style.cssText = `
  position:fixed;
  top:20px;
  left:15px;
  z-index:20;
  background:rgba(10,10,10,.92);
  border:1px solid #c69a43;
  border-radius:10px;
  padding:15px;
  color:#f4d28b;
  max-width:220px;
  font-size:13px;
  line-height:2;
`;

menuPanel.innerHTML = `
  <h3 style="color:#e5bd69">SRI SAKTHI MENU</h3>
  <p>🍚 South Indian Meals</p>
  <p>🥞 Dosa & Idli</p>
  <p>🍛 Traditional Veg Meals</p>
  <p>🍗 Catering Specials</p>
  <p>🎉 Wedding Catering</p>
  <p>🏢 Corporate Catering</p>
`;

app.appendChild(menuPanel);

// DISH DETAILS POPUP
const dishDetails = {
  'South Indian Meals': 'A delicious South Indian meal experience with traditional flavours and fresh accompaniments.',
  'Dosa & Idli': 'A selection of South Indian breakfast favourites.',
  'Traditional Veg Meals': 'Traditional vegetarian dishes prepared with fresh ingredients.',
  'Catering Specials': 'Special food arrangements for family functions and celebrations.',
  'Wedding Catering': 'Catering arrangements for weddings and special occasions.',
  'Corporate Catering': 'Professional food service for office meetings and corporate events.'
};

const dishPopup = document.createElement('div');

dishPopup.style.cssText = `
  display:none;
  position:fixed;
  inset:0;
  z-index:100;
  background:rgba(0,0,0,0.85);
  align-items:center;
  justify-content:center;
  padding:20px;
`;

dishPopup.innerHTML = `
  <div style="
    width:100%;
    max-width:380px;
    padding:28px;
    background:#1b1009;
    border:2px solid #c69a43;
    border-radius:15px;
    color:#f5dfb0;
    text-align:center;
    box-shadow:0 0 35px rgba(198,154,67,.3);
  ">
    <div id="dish-title" style="
      font-size:23px;
      font-weight:bold;
      color:#e8c477;
      margin-bottom:18px;
    "></div>

    <div id="dish-description" style="
      font-size:15px;
      line-height:1.8;
      margin-bottom:24px;
    "></div>

    <button id="dish-close" style="
      padding:12px 28px;
      background:#c69a43;
      border:0;
      border-radius:7px;
      font-weight:bold;
      cursor:pointer;
    ">CLOSE</button>
  </div>
`;

app.appendChild(dishPopup);

menuPanel.addEventListener('click', (event) => {
  const button = event.target.closest('.dish-option');
  if (!button) return;

  const dish = button.dataset.dish;

  dishPopup.querySelector('#dish-title').textContent = dish;
  dishPopup.querySelector('#dish-description').textContent =
    dishDetails[dish] || 'Contact us for more details.';

  dishPopup.style.display = 'flex';
});

dishPopup.querySelector('#dish-close').addEventListener('click', () => {
  dishPopup.style.display = 'none';
});

dishPopup.addEventListener('click', (event) => {
  if (event.target === dishPopup) {
    dishPopup.style.display = 'none';
  }
});

// ========================================
// 15. CONTACT EMAIL
// ========================================

const contactButton = document.createElement('button');

contactButton.textContent = '✉ CONTACT US';

contactButton.style.cssText = `
  position:fixed;
  bottom:20px;
  right:15px;
  z-index:20;
  padding:14px 18px;
  background:#b78a36;
  color:#080808;
  border:1px solid #f0d18a;
  border-radius:8px;
  font-weight:bold;
`;

contactButton.onclick = () => {
  window.location.href =
    'mailto:srisakthikitchen@gmail.com';
};

app.appendChild(contactButton);

// ========================================
// 16. ABOUT US SECTION
// ========================================

const aboutPanel = document.createElement('div');

aboutPanel.style.cssText = `
  position:fixed;
  bottom:85px;
  left:15px;
  z-index:20;
  max-width:280px;
  padding:16px;
  background:rgba(10,10,10,.94);
  border:1px solid #c69a43;
  border-radius:10px;
  color:#fff;
  font-size:13px;
  line-height:1.7;
`;

aboutPanel.innerHTML = `
  <h2 style="color:#e2bd6c">SRI SAKTHI KITCHEN</h2>
  <p>Authentic South Indian Catering</p>
  <p>Homemade Taste • Best Quality</p>
  <p>Wedding & Corporate Catering</p>
  <p>Serving Perundurai, Erode</p>
  <p>Fresh Food | Quality Service</p>
`;

app.appendChild(aboutPanel);

// ========================================
// 17. KEYBOARD MOVEMENT
// ========================================

window.addEventListener('keydown', e => {
  keys[e.key.toLowerCase()] = true;
});

window.addEventListener('keyup', e => {
  keys[e.key.toLowerCase()] = false;
});

// ========================================
// 18. MAIN ANIMATION LOOP
// ========================================

function animate() {
  requestAnimationFrame(animate);

  const speed = 0.08;

  if (keys.w || keys.arrowup) {
    camera.position.z -= speed;
  }

  if (keys.s || keys.arrowdown) {
    camera.position.z += speed;
  }

  if (keys.a || keys.arrowleft) {
    camera.position.x -= speed;
  }

  if (keys.d || keys.arrowright) {
    camera.position.x += speed;
  }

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

  if (Math.abs(camera.position.z + 5) < 3) {
    doorOpen = true;
  } else {
    doorOpen = false;
  }

  animateDoor();
  updateCameraLook();

  renderer.render(scene, camera);
}

animate();

// ========================================
// 19. RESPONSIVE WINDOW RESIZE
// ========================================

window.addEventListener('resize', () => {
  camera.aspect =
    window.innerWidth / window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );
});
