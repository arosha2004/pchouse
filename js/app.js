/* ===== PRODUCTS DATA ===== */
const products = [
  {
    id: 1, name: 'Ultra Gaming Rig X9', category: 'desktop', categoryLabel: 'Gaming Desktop',
    price: 3499.99, oldPrice: 4199.99, badge: 'hot', rating: 4.9, reviews: 214,
    img: 'images/gaming_pc.png',
    desc: 'Built for domination — RTX 4090, Intel i9-14900K, 64GB DDR5 RAM. The pinnacle of gaming performance with liquid cooling and tempered glass.',
    specs: [
      ['CPU', 'Intel i9-14900K'], ['GPU', 'RTX 4090 24GB'], ['RAM', '64GB DDR5 6000MHz'], ['Storage', '4TB NVMe SSD'] ]
  },
  {
    id: 2, name: 'ProMax Gaming Laptop 17"', category: 'laptop', categoryLabel: 'Gaming Laptop',
    price: 2199.99, oldPrice: 2599.99, badge: 'sale', rating: 4.8, reviews: 143,
    img: 'images/laptop_gaming.png',
    desc: 'Thin, light, and ferocious. RTX 4080 laptop GPU and 240Hz OLED display packed in a 17" aluminum chassis.',
    specs: [
      ['CPU', 'AMD Ryzen 9 7945HX'], ['GPU', 'RTX 4080 Laptop'], ['Display', '17.3" OLED 240Hz'], ['Weight', '2.2 kg'] ]
  },
  {
    id: 3, name: 'RTX 4090 Titan Edition', category: 'component', categoryLabel: 'Graphics Card',
    price: 1599.99, oldPrice: null, badge: 'new', rating: 5.0, reviews: 88,
    img: 'images/gpu_card.png',
    desc: 'The fastest consumer GPU ever made. 16384 CUDA cores, 24GB GDDR6X VRAM and triple fan cooling.',
    specs: [
      ['VRAM', '24GB GDDR6X'], ['CUDA Cores', '16384'], ['TDP', '450W'], ['Connector', 'PCIe 4.0 x16'] ]
  },
  {
    id: 4, name: '4K Curved Ultrawide 34"', category: 'peripheral', categoryLabel: 'Monitor',
    price: 899.99, oldPrice: 1099.99, badge: 'sale', rating: 4.7, reviews: 321,
    img: 'images/gaming_monitor.png',
    desc: 'Immersive 1800R curved display with nano IPS panel, 1ms response, 160Hz refresh rate and USB-C 100W charging.',
    specs: [
      ['Resolution', '3440×1440 QHD'], ['Refresh', '160Hz'], ['Response', '1ms (GtG)'], ['Panel', 'Nano IPS'] ]
  },
  {
    id: 5, name: 'MechStrike Pro Keyboard', category: 'peripheral', categoryLabel: 'Keyboard',
    price: 199.99, oldPrice: 249.99, badge: 'hot', rating: 4.9, reviews: 567,
    img: 'images/gaming_keyboard.png',
    desc: 'Full aluminum frame, Cherry MX Speed Silver switches, per-key RGB, and removable USB-C cable.',
    specs: [
      ['Switches', 'Cherry MX Speed Silver'], ['Layout', 'TKL / Full Size'], ['Backlighting', 'Per-Key RGB'], ['Cable', 'Detachable USB-C'] ]
  },
  {
    id: 6, name: 'VoidPhantom Pro Mouse', category: 'peripheral', categoryLabel: 'Gaming Mouse',
    price: 89.99, oldPrice: null, badge: 'new', rating: 4.8, reviews: 432,
    img: 'images/gaming_mouse.png',
    desc: 'PixArt 3395 optical sensor, 26000 DPI, honeycomb shell for 62g ultra-light feel with RGB glow.',
    specs: [
      ['Sensor', 'PixArt 3395'], ['DPI', 'Up to 26000'], ['Weight', '62g'], ['Battery', '90hrs (wireless)'] ]
  },
  {
    id: 7, name: 'NovaSound Pro Headset', category: 'peripheral', categoryLabel: 'Headset',
    price: 149.99, oldPrice: 179.99, badge: 'sale', rating: 4.7, reviews: 189,
    img: 'images/gaming_headset.png',
    desc: 'Spatial audio with DTS:X Ultra, detachable noise-cancelling mic, 50mm drivers, and 40h battery life.',
    specs: [
      ['Drivers', '50mm Neodymium'], ['Audio', 'DTS:X Ultra 7.1'], ['Mic', 'Detachable NC'], ['Battery', '40 Hours'] ]
  },
  {
    id: 8, name: 'Apex Gaming Chair Pro', category: 'peripheral', categoryLabel: 'Gaming Chair',
    price: 349.99, oldPrice: 429.99, badge: null, rating: 4.6, reviews: 256,
    img: 'images/gaming_chair.png',
    desc: '4D armrests, class 4 gas lift, lumbar support cushion, recline 90°-180°, max load 150kg.',
    specs: [
      ['Recline', '90°-180°'], ['Armrests', '4D Adjustable'], ['Material', 'Premium PU Leather'], ['Max Load', '150kg'] ]
  }
];

const accessories = [
  { id: 9, name: 'RGB Mouse Pad XL', category: 'Accessory', price: '$39.99', img: 'images/gaming_keyboard.png' },
  { id: 10, name: 'USB Hub 10-Port', category: 'Accessory', price: '$59.99', img: 'images/gaming_pc.png' },
  { id: 11, name: 'Monitor Arm Dual', category: 'Accessory', price: '$79.99', img: 'images/gaming_monitor.png' },
  { id: 12, name: 'Cable Management Kit', category: 'Accessory', price: '$19.99', img: 'images/gaming_mouse.png' }
];

const showcaseModels = [
  {
    label: 'Gaming PC',
    title: 'Ultra Gaming Rig X9',
    desc: 'Built for domination — RTX 4090, Intel i9-14900K, 64GB DDR5 RAM. The pinnacle of gaming performance with liquid cooling and tempered glass.',
    price: '$3,499.99',
    specs: [
      ['CPU', 'Intel i9-14900K'], ['GPU', 'RTX 4090 24GB'], ['RAM', '64GB DDR5'], ['Storage', '4TB NVMe']
    ],
    color: 0x7c3aed, shape: 'tower'
  },
  {
    label: 'RTX 4090',
    title: 'RTX 4090 Titan Edition',
    desc: 'The fastest consumer GPU ever made. 16384 CUDA cores and 24GB GDDR6X VRAM. Ready for 8K gaming and AI workloads.',
    price: '$1,599.99',
    specs: [
      ['VRAM', '24GB GDDR6X'], ['Cores', '16384 CUDA'], ['TDP', '450W'], ['Bus', 'PCIe 4.0 x16']
    ],
    color: 0x06b6d4, shape: 'gpu'
  },
  {
    label: 'Gaming Laptop',
    title: 'ProMax Gaming Laptop 17"',
    desc: 'Thin, light, and ferocious. RTX 4080 laptop GPU and 240Hz OLED display packed in a 17" aluminum chassis.',
    price: '$2,199.99',
    specs: [
      ['CPU', 'Ryzen 9 7945HX'], ['GPU', 'RTX 4080 Laptop'], ['Display', '17.3" OLED 240Hz'], ['Weight', '2.2 kg']
    ],
    color: 0x10b981, shape: 'laptop'
  }
];

/* ===== CART STATE ===== */
let cart = JSON.parse(localStorage.getItem('pchouse_cart') || '[]');
let currentShowcaseIndex = 0;
let currentTestimonialIndex = 0;

/* ===== DOM READY ===== */
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initCursorGlow();
  initNavbar();
  initHero3D();
  renderProducts('all');
  initProductFilters();
  renderAccessories();
  initShowcase3D();
  initTestimonials();
  initCountdown();
  initContactForm();
  initCart();
  initModal();
  initReveal();
  updateCartUI();
  animateStats();
});

/* ===== PARTICLE BACKGROUND ===== */
function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.size = Math.random() * 1.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = -(Math.random() * 0.3 + 0.1);
      this.opacity = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.5 ? '124,58,237' : '6,182,212';
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.y < -5) this.reset();
      if (this.x < -5 || this.x > W + 5) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 80; i++) particles.push(new Particle());

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    // Draw connections
    particles.forEach((a, i) => {
      particles.slice(i + 1).forEach(b => {
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(124,58,237,${0.08 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });
    });
    requestAnimationFrame(animate);
  }
  animate();
}

/* ===== CURSOR GLOW ===== */
function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  let mx = 0, my = 0, cx = 0, cy = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  
  // Custom cursor dot
  const dot = document.createElement('div');
  dot.style.cssText = `position:fixed;width:8px;height:8px;background:#7c3aed;border-radius:50%;pointer-events:none;z-index:9999;transform:translate(-50%,-50%);transition:transform 0.15s ease;`;
  document.body.appendChild(dot);

  const ring = document.createElement('div');
  ring.style.cssText = `position:fixed;width:30px;height:30px;border:2px solid rgba(124,58,237,0.5);border-radius:50%;pointer-events:none;z-index:9998;transform:translate(-50%,-50%);transition:all 0.12s ease;`;
  document.body.appendChild(ring);

  let rx = 0, ry = 0;
  function updateCursor() {
    rx += (mx - rx) * 0.15;
    ry += (my - ry) * 0.15;
    cx += (mx - cx) * 0.08;
    cy += (my - cy) * 0.08;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    glow.style.left = cx + 'px'; glow.style.top = cy + 'px';
    requestAnimationFrame(updateCursor);
  }
  updateCursor();

  document.querySelectorAll('a,button,.product-card,.accessory-card').forEach(el => {
    el.addEventListener('mouseenter', () => { ring.style.transform = 'translate(-50%,-50%) scale(1.8)'; ring.style.borderColor = 'rgba(124,58,237,0.8)'; });
    el.addEventListener('mouseleave', () => { ring.style.transform = 'translate(-50%,-50%) scale(1)'; ring.style.borderColor = 'rgba(124,58,237,0.5)'; });
  });
}

/* ===== NAVBAR ===== */
function initNavbar() {
  const nav = document.getElementById('navbar');
  const ham = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveNav();
  });

  ham.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    ham.classList.toggle('open');
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      ham.classList.remove('open');
    });
  });
}

function updateActiveNav() {
  const sections = ['home','products','showcase','accessories','contact'];
  let current = 'home';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top < 200) current = id;
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.section === current);
  });
}

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

/* ===== HERO 3D (Three.js) ===== */
function initHero3D() {
  const container = document.getElementById('hero-3d');
  const W = container.clientWidth, H = container.clientHeight;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(W, H);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 1000);
  camera.position.set(0, 0, 15);

  // Ambient light
  scene.add(new THREE.AmbientLight(0xffffff, 0.3));
  const pointLight1 = new THREE.PointLight(0x7c3aed, 3, 30);
  pointLight1.position.set(-10, 5, 5);
  scene.add(pointLight1);
  const pointLight2 = new THREE.PointLight(0x06b6d4, 2, 30);
  pointLight2.position.set(10, -5, 5);
  scene.add(pointLight2);

  // Floating cubes
  const cubes = [];
  const geos = [
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.OctahedronGeometry(0.8),
    new THREE.TorusGeometry(0.6, 0.2, 16, 50),
    new THREE.TetrahedronGeometry(0.9),
    new THREE.IcosahedronGeometry(0.7)
  ];

  for (let i = 0; i < 20; i++) {
    const geo = geos[Math.floor(Math.random() * geos.length)];
    const mat = new THREE.MeshPhongMaterial({
      color: Math.random() > 0.5 ? 0x7c3aed : 0x06b6d4,
      wireframe: Math.random() > 0.5,
      transparent: true,
      opacity: Math.random() * 0.4 + 0.2
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 30,
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 10 - 5
    );
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    const scale = Math.random() * 0.8 + 0.3;
    mesh.scale.set(scale, scale, scale);
    mesh.userData = {
      rotX: (Math.random() - 0.5) * 0.01,
      rotY: (Math.random() - 0.5) * 0.01,
      floatSpeed: Math.random() * 0.005 + 0.002,
      floatAmp: Math.random() * 0.5 + 0.2,
      floatOffset: Math.random() * Math.PI * 2
    };
    scene.add(mesh);
    cubes.push(mesh);
  }

  // Central hero object - PC tower wireframe
  const heroGeo = new THREE.BoxGeometry(3, 5, 2);
  const heroMat = new THREE.MeshPhongMaterial({
    color: 0x7c3aed, wireframe: false, transparent: true, opacity: 0.15
  });
  const heroMesh = new THREE.Mesh(heroGeo, heroMat);
  heroMesh.position.set(6, -0.5, 0);
  scene.add(heroMesh);

  const heroWire = new THREE.Mesh(heroGeo, new THREE.MeshPhongMaterial({ color: 0x7c3aed, wireframe: true, transparent: true, opacity: 0.4 }));
  heroWire.position.copy(heroMesh.position);
  scene.add(heroWire);

  // Monitor shape
  const monGeo = new THREE.BoxGeometry(4, 2.5, 0.15);
  const monMesh = new THREE.Mesh(monGeo, new THREE.MeshPhongMaterial({ color: 0x06b6d4, wireframe: false, transparent: true, opacity: 0.12 }));
  monMesh.position.set(6, 1, 2);
  scene.add(monMesh);
  const monWire = new THREE.Mesh(monGeo, new THREE.MeshPhongMaterial({ color: 0x06b6d4, wireframe: true, transparent: true, opacity: 0.5 }));
  monWire.position.copy(monMesh.position);
  scene.add(monWire);

  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', e => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    cubes.forEach(c => {
      c.rotation.x += c.userData.rotX;
      c.rotation.y += c.userData.rotY;
      c.position.y += Math.sin(t * c.userData.floatSpeed * 100 + c.userData.floatOffset) * c.userData.floatAmp * 0.005;
    });

    heroMesh.rotation.y = Math.sin(t * 0.3) * 0.2 + mouseX * 0.1;
    heroWire.rotation.y = heroMesh.rotation.y;
    monMesh.rotation.y = heroMesh.rotation.y * 0.5;
    monWire.rotation.y = monMesh.rotation.y;

    camera.position.x += (mouseX * 2 - camera.position.x) * 0.02;
    camera.position.y += (-mouseY * 1 - camera.position.y) * 0.02;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    const W2 = container.clientWidth, H2 = container.clientHeight;
    camera.aspect = W2 / H2;
    camera.updateProjectionMatrix();
    renderer.setSize(W2, H2);
  });
}

/* ===== PRODUCT RENDER ===== */
function renderProducts(filter) {
  const grid = document.getElementById('products-grid');
  grid.innerHTML = '';
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
  filtered.forEach((p, i) => {
    const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 ? '½' : '');
    const badge = p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge}</span>` : '';
    const oldPrice = p.oldPrice ? `<span class="product-old-price">$${p.oldPrice}</span>` : '';
    const card = document.createElement('div');
    card.className = 'product-card reveal';
    card.dataset.id = p.id;
    card.style.animationDelay = (i * 0.06) + 's';
    card.innerHTML = `
      ${badge}
      <div class="product-img-wrap">
        <img class="product-img" src="${p.img}" alt="${p.name}" loading="lazy" />
        <div class="product-actions">
          <button class="action-btn" title="Quick View" onclick="event.stopPropagation(); openModal(${p.id})">🔍</button>
          <button class="action-btn" title="Wishlist" onclick="event.stopPropagation(); showToast('Added to wishlist ♡', 'success')">♡</button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${p.categoryLabel}</div>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-rating">${stars} <span>(${p.reviews})</span></div>
        <div class="product-price-row">
          <div>
            <span class="product-price">$${p.price}</span>
            ${oldPrice}
          </div>
          <button class="product-add-btn" onclick="event.stopPropagation(); addToCart(${p.id})">+ Cart</button>
        </div>
      </div>
    `;
    card.addEventListener('click', () => openModal(p.id));
    grid.appendChild(card);
  });
  initReveal();
}

function initProductFilters() {
  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.filter);
    });
  });
}

/* ===== ACCESSORIES ===== */
function renderAccessories() {
  const grid = document.getElementById('accessories-grid');
  accessories.forEach((a, i) => {
    const card = document.createElement('div');
    card.className = 'accessory-card reveal';
    card.style.animationDelay = (i * 0.08) + 's';
    card.innerHTML = `
      <div class="accessory-img-wrap">
        <img class="accessory-img" src="${a.img}" alt="${a.name}" loading="lazy" />
      </div>
      <div class="accessory-name">${a.name}</div>
      <div class="accessory-price">${a.price}</div>
      <button class="btn-primary" style="font-size:0.8rem;padding:0.5rem 1.25rem" onclick="showToast('${a.name} added to cart! 🛒', 'success')">Add to Cart</button>
    `;
    grid.appendChild(card);
  });
}

/* ===== 3D SHOWCASE ===== */
let showcaseScene, showcaseRenderer, showcaseCamera, showcaseMeshGroup;
let isDragging = false, prevMouseX = 0, prevMouseY = 0;
let autoRotate = true;

function initShowcase3D() {
  const canvas = document.getElementById('showcase-canvas');
  const container = canvas.parentElement;
  const W = container.clientWidth, H = container.clientHeight;

  showcaseRenderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  showcaseRenderer.setSize(W, H);
  showcaseRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  showcaseRenderer.shadowMap.enabled = true;

  showcaseScene = new THREE.Scene();
  showcaseCamera = new THREE.PerspectiveCamera(50, W / H, 0.1, 100);
  showcaseCamera.position.set(0, 0, 8);

  // Lights
  showcaseScene.add(new THREE.AmbientLight(0xffffff, 0.4));
  const lights = [
    { color: 0x7c3aed, intensity: 4, pos: [-5, 5, 5] },
    { color: 0x06b6d4, intensity: 3, pos: [5, -3, 5] },
    { color: 0xffffff, intensity: 2, pos: [0, 8, 2] }
  ];
  lights.forEach(l => {
    const light = new THREE.PointLight(l.color, l.intensity, 30);
    light.position.set(...l.pos);
    showcaseScene.add(light);
  });

  // Grid floor
  const gridHelper = new THREE.GridHelper(10, 20, 0x7c3aed, 0x1a1a2e);
  gridHelper.position.y = -3.5;
  gridHelper.material.opacity = 0.3;
  gridHelper.material.transparent = true;
  showcaseScene.add(gridHelper);

  buildShowcaseModel(currentShowcaseIndex);
  updateShowcaseInfo(currentShowcaseIndex);

  // Drag controls
  canvas.addEventListener('mousedown', e => { isDragging = true; autoRotate = false; prevMouseX = e.clientX; prevMouseY = e.clientY; });
  canvas.addEventListener('mousemove', e => {
    if (!isDragging || !showcaseMeshGroup) return;
    const dx = e.clientX - prevMouseX;
    const dy = e.clientY - prevMouseY;
    showcaseMeshGroup.rotation.y += dx * 0.01;
    showcaseMeshGroup.rotation.x += dy * 0.005;
    prevMouseX = e.clientX;
    prevMouseY = e.clientY;
  });
  canvas.addEventListener('mouseup', () => { isDragging = false; setTimeout(() => autoRotate = true, 2000); });
  canvas.addEventListener('mouseleave', () => isDragging = false);

  // Touch
  canvas.addEventListener('touchstart', e => { isDragging = true; autoRotate = false; prevMouseX = e.touches[0].clientX; prevMouseY = e.touches[0].clientY; });
  canvas.addEventListener('touchmove', e => {
    if (!isDragging || !showcaseMeshGroup) return;
    const dx = e.touches[0].clientX - prevMouseX;
    const dy = e.touches[0].clientY - prevMouseY;
    showcaseMeshGroup.rotation.y += dx * 0.01;
    showcaseMeshGroup.rotation.x += dy * 0.005;
    prevMouseX = e.touches[0].clientX;
    prevMouseY = e.touches[0].clientY;
  });
  canvas.addEventListener('touchend', () => { isDragging = false; setTimeout(() => autoRotate = true, 2000); });

  // Zoom
  canvas.addEventListener('wheel', e => {
    showcaseCamera.position.z = Math.max(3, Math.min(15, showcaseCamera.position.z + e.deltaY * 0.01));
  });

  // Nav buttons
  document.getElementById('prev-model').addEventListener('click', () => switchModel(-1));
  document.getElementById('next-model').addEventListener('click', () => switchModel(1));

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    if (showcaseMeshGroup) {
      if (autoRotate) showcaseMeshGroup.rotation.y += 0.005;
      showcaseMeshGroup.position.y = Math.sin(t * 0.8) * 0.15;
    }
    showcaseRenderer.render(showcaseScene, showcaseCamera);
  }
  animate();

  window.addEventListener('resize', () => {
    const W2 = container.clientWidth, H2 = container.clientHeight;
    showcaseCamera.aspect = W2 / H2;
    showcaseCamera.updateProjectionMatrix();
    showcaseRenderer.setSize(W2, H2);
  });
}

function buildShowcaseModel(index) {
  // Remove old model
  if (showcaseMeshGroup) {
    showcaseScene.remove(showcaseMeshGroup);
  }

  const model = showcaseModels[index];
  showcaseMeshGroup = new THREE.Group();

  const mat = new THREE.MeshPhongMaterial({ color: model.color, shininess: 100, transparent: true, opacity: 0.85 });
  const wireMat = new THREE.MeshPhongMaterial({ color: model.color, wireframe: true, transparent: true, opacity: 0.3 });

  if (model.shape === 'tower') {
    // PC Tower
    const body = new THREE.BoxGeometry(2, 4, 1.5);
    showcaseMeshGroup.add(new THREE.Mesh(body, mat));
    showcaseMeshGroup.add(new THREE.Mesh(body, wireMat));
    // Panel
    const panel = new THREE.BoxGeometry(0.05, 3.5, 1.3);
    const panelMat = new THREE.MeshPhongMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.5 });
    const panelM = new THREE.Mesh(panel, panelMat);
    panelM.position.set(1, 0, 0);
    showcaseMeshGroup.add(panelM);
    // Fans
    for (let i = 0; i < 3; i++) {
      const fan = new THREE.TorusGeometry(0.3, 0.05, 8, 20);
      const fanM = new THREE.Mesh(fan, new THREE.MeshPhongMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 }));
      fanM.position.set(-1.03, 1 - i, 0);
      fanM.rotation.y = Math.PI / 2;
      showcaseMeshGroup.add(fanM);
    }
    // RGB strip
    for (let i = 0; i < 8; i++) {
      const strip = new THREE.BoxGeometry(0.08, 0.08, 0.08);
      const h = (i / 8) * 360;
      const rgb = HSLtoHex(h, 100, 60);
      const stripM = new THREE.Mesh(strip, new THREE.MeshPhongMaterial({ color: rgb, emissive: rgb, emissiveIntensity: 0.8 }));
      stripM.position.set(-0.95, -1.5 + i * 0.4, 0.76);
      showcaseMeshGroup.add(stripM);
    }
  } else if (model.shape === 'gpu') {
    // GPU
    const pcb = new THREE.BoxGeometry(5, 1.8, 0.3);
    showcaseMeshGroup.add(new THREE.Mesh(pcb, mat));
    showcaseMeshGroup.add(new THREE.Mesh(pcb, wireMat));
    // Fans
    for (let i = 0; i < 3; i++) {
      const fan = new THREE.CylinderGeometry(0.6, 0.6, 0.15, 16);
      const fanM = new THREE.Mesh(fan, new THREE.MeshPhongMaterial({ color: 0x111111, transparent: true, opacity: 0.9 }));
      fanM.rotation.x = Math.PI / 2;
      fanM.position.set(-1.5 + i * 1.5, 0.2, 0.22);
      showcaseMeshGroup.add(fanM);
      // Inner fan
      const inner = new THREE.TorusGeometry(0.4, 0.05, 8, 8);
      const innerM = new THREE.Mesh(inner, new THREE.MeshPhongMaterial({ color: model.color, transparent: true, opacity: 0.7 }));
      innerM.position.copy(fanM.position);
      innerM.rotation.x = Math.PI / 2;
      showcaseMeshGroup.add(innerM);
    }
    // Bracket
    const bracket = new THREE.BoxGeometry(0.2, 1.8, 0.1);
    const brackM = new THREE.Mesh(bracket, new THREE.MeshPhongMaterial({ color: 0x888888 }));
    brackM.position.set(2.6, 0, 0.2);
    showcaseMeshGroup.add(brackM);
  } else if (model.shape === 'laptop') {
    // Laptop base
    const base = new THREE.BoxGeometry(5, 0.3, 3.5);
    showcaseMeshGroup.add(new THREE.Mesh(base, mat));
    showcaseMeshGroup.add(new THREE.Mesh(base, wireMat));
    // Screen
    const screen = new THREE.BoxGeometry(4.8, 0.15, 3);
    const screenM = new THREE.Mesh(screen, mat.clone());
    screenM.rotation.x = -Math.PI * 0.4;
    screenM.position.set(0, 1.5, -1.2);
    showcaseMeshGroup.add(screenM);
    const screenWire = new THREE.Mesh(screen, wireMat.clone());
    screenWire.rotation.copy(screenM.rotation);
    screenWire.position.copy(screenM.position);
    showcaseMeshGroup.add(screenWire);
    // Display panel
    const display = new THREE.BoxGeometry(4.4, 0.05, 2.8);
    const displayMat = new THREE.MeshPhongMaterial({ color: 0x001122, emissive: 0x001133, emissiveIntensity: 0.5, transparent: true, opacity: 0.9 });
    const displayM = new THREE.Mesh(display, displayMat);
    displayM.rotation.copy(screenM.rotation);
    displayM.position.set(0, 1.65, -1.25);
    showcaseMeshGroup.add(displayM);
    // Keyboard area
    const keys = new THREE.BoxGeometry(4, 0.05, 2.2);
    const keysM = new THREE.Mesh(keys, new THREE.MeshPhongMaterial({ color: 0x111111 }));
    keysM.position.set(0, 0.18, 0.3);
    showcaseMeshGroup.add(keysM);
  }

  showcaseMeshGroup.position.y = 0;
  showcaseScene.add(showcaseMeshGroup);
}

function switchModel(dir) {
  currentShowcaseIndex = (currentShowcaseIndex + dir + showcaseModels.length) % showcaseModels.length;
  buildShowcaseModel(currentShowcaseIndex);
  updateShowcaseInfo(currentShowcaseIndex);
  autoRotate = true;
}

function updateShowcaseInfo(index) {
  const m = showcaseModels[index];
  document.getElementById('model-label').textContent = m.label;
  document.getElementById('showcase-title').textContent = m.title;
  document.getElementById('showcase-desc').textContent = m.desc;
  document.getElementById('showcase-price').textContent = m.price;
  const specsEl = document.getElementById('showcase-specs');
  specsEl.innerHTML = m.specs.map(([k, v]) => `<div class="spec-row"><span class="spec-key">${k}</span><span class="spec-val">${v}</span></div>`).join('');
}

function addShowcaseToCart() {
  const m = showcaseModels[currentShowcaseIndex];
  const id = currentShowcaseIndex + 100;
  const existing = cart.find(i => i.id === id);
  if (!existing) {
    cart.push({ id, name: m.title, price: parseFloat(m.price.replace('$', '').replace(',', '')), img: products[currentShowcaseIndex]?.img || 'images/gaming_pc.png', qty: 1 });
    saveCart();
    updateCartUI();
    showToast(`${m.title} added to cart! 🛒`, 'success');
  } else {
    showToast('Already in cart!', 'error');
  }
}

function HSLtoHex(h, s, l) {
  s /= 100; l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = n => { const k = (n + h / 30) % 12; const c = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return Math.round(255 * c); };
  return (f(0) << 16) | (f(8) << 8) | f(4);
}

/* ===== CART ===== */
function initCart() {
  document.getElementById('cart-btn').addEventListener('click', openCart);
  document.getElementById('cart-close').addEventListener('click', closeCart);
  document.getElementById('cart-overlay').addEventListener('click', closeCart);
}

function openCart() {
  document.getElementById('cart-sidebar').classList.add('open');
  document.getElementById('cart-overlay').classList.add('active');
}

function closeCart() {
  document.getElementById('cart-sidebar').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('active');
}

function addToCart(productId) {
  const p = products.find(x => x.id === productId);
  if (!p) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    cart.push({ id: p.id, name: p.name, price: p.price, img: p.img, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`${p.name} added to cart! 🛒`, 'success');
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('pchouse_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const count = cart.reduce((sum, i) => sum + (i.qty || 1), 0);
  document.getElementById('cart-count').textContent = count;

  const itemsEl = document.getElementById('cart-items');
  const footerEl = document.getElementById('cart-footer');

  if (cart.length === 0) {
    itemsEl.innerHTML = '<div class="cart-empty"><div class="cart-empty-icon">🛒</div><p>Your cart is empty</p></div>';
    footerEl.style.display = 'none';
  } else {
    itemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.img}" alt="${item.name}" />
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${(item.price * (item.qty || 1)).toFixed(2)} ${item.qty > 1 ? `<small style="color:var(--text-muted)">×${item.qty}</small>` : ''}</div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">×</button>
      </div>
    `).join('');
    const total = cart.reduce((sum, i) => sum + i.price * (i.qty || 1), 0);
    document.getElementById('cart-total').textContent = '$' + total.toFixed(2);
    footerEl.style.display = 'block';
  }
}

/* ===== MODAL ===== */
let currentModalProduct = null;

function initModal() {
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  });
  document.getElementById('modal-add-cart').addEventListener('click', () => {
    if (currentModalProduct) { addToCart(currentModalProduct.id); closeModal(); }
  });
  document.getElementById('modal-wishlist').addEventListener('click', () => showToast('Added to wishlist ♡', 'success'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  currentModalProduct = p;
  document.getElementById('modal-img').src = p.img;
  document.getElementById('modal-img').alt = p.name;
  document.getElementById('modal-category').textContent = p.categoryLabel;
  document.getElementById('modal-title').textContent = p.name;
  document.getElementById('modal-desc').textContent = p.desc;
  document.getElementById('modal-price').textContent = '$' + p.price;
  document.getElementById('modal-old-price').textContent = p.oldPrice ? '$' + p.oldPrice : '';
  const specsEl = document.getElementById('modal-specs');
  specsEl.innerHTML = p.specs.map(([k, v]) => `<div class="spec-row"><span class="spec-key">${k}</span><span class="spec-val">${v}</span></div>`).join('');
  document.getElementById('modal-overlay').classList.add('active');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('active');
  currentModalProduct = null;
}

/* ===== TESTIMONIALS ===== */
function initTestimonials() {
  const track = document.getElementById('testimonials-track');
  const cards = track.querySelectorAll('.testimonial-card');
  const dotsEl = document.getElementById('t-dots');
  let perPage = getPerPage();
  let maxIndex = Math.max(0, cards.length - perPage);

  function getPerPage() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  }

  function buildDots() {
    dotsEl.innerHTML = '';
    const pages = Math.ceil(cards.length / perPage);
    for (let i = 0; i < pages; i++) {
      const d = document.createElement('div');
      d.className = 't-dot' + (i === 0 ? ' active' : '');
      d.addEventListener('click', () => goTo(i * perPage));
      dotsEl.appendChild(d);
    }
  }

  function goTo(index) {
    currentTestimonialIndex = Math.min(Math.max(0, index), maxIndex);
    const cardWidth = cards[0].offsetWidth + 24;
    track.style.transform = `translateX(-${currentTestimonialIndex * cardWidth}px)`;
    dotsEl.querySelectorAll('.t-dot').forEach((d, i) => {
      d.classList.toggle('active', i === Math.floor(currentTestimonialIndex / perPage));
    });
  }

  document.getElementById('t-next').addEventListener('click', () => goTo(currentTestimonialIndex + perPage));
  document.getElementById('t-prev').addEventListener('click', () => goTo(currentTestimonialIndex - perPage));

  window.addEventListener('resize', () => {
    perPage = getPerPage();
    maxIndex = Math.max(0, cards.length - perPage);
    buildDots();
    goTo(0);
  });

  buildDots();
  // Auto-slide
  setInterval(() => goTo(currentTestimonialIndex + perPage > maxIndex ? 0 : currentTestimonialIndex + perPage), 5000);
}

/* ===== COUNTDOWN ===== */
function initCountdown() {
  const end = new Date(Date.now() + 12 * 3600 * 1000 + 34 * 60 * 1000 + 56 * 1000);
  function update() {
    const diff = Math.max(0, end - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById('cd-hours').textContent = String(h).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(m).padStart(2, '0');
    document.getElementById('cd-secs').textContent = String(s).padStart(2, '0');
  }
  update();
  setInterval(update, 1000);
}

/* ===== CONTACT FORM ===== */
function initContactForm() {
  document.getElementById('contact-form').addEventListener('submit', e => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type=submit]');
    btn.textContent = 'Sending...';
    btn.disabled = true;
    setTimeout(() => {
      document.getElementById('form-success').style.display = 'block';
      e.target.reset();
      btn.textContent = 'Send Message';
      btn.disabled = false;
    }, 1500);
  });
}

/* ===== REVEAL ON SCROLL ===== */
function initReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ===== STAT COUNTER ===== */
function animateStats() {
  const statEls = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = parseInt(e.target.dataset.target);
        let current = 0;
        const step = target / 60;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          e.target.textContent = Math.floor(current);
        }, 16);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  statEls.forEach(el => observer.observe(el));
}

/* ===== TOAST ===== */
function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = `toast ${type} show`;
  setTimeout(() => { toast.classList.remove('show'); }, 3000);
}
