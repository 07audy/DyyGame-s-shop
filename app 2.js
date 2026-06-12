/* ======================================
   GAMEVAULT — app.js
   Pure Vanilla JavaScript
====================================== */

// ===== DATA PRODUK =====
const PRODUCTS = [
  // === PC GAMES — Action RPG ===
  { id:1,  name:'Audy: Elden Ring',              genre:'Action RPG', platform:'PC',      emoji:'🧙',  price:599000, oldPrice:799000, sale:true  },
  { id:2,  name:'Audy: Cyberpunk 2077',          genre:'RPG',        platform:'PC',      emoji:'🤖',  price:399000, oldPrice:599000, sale:true  },
  { id:3,  name:'Audy: Baldur\'s Gate 3',        genre:'RPG',        platform:'PC',      emoji:'🐉',  price:599000, oldPrice:null,   sale:false },
  { id:4,  name:'Audy: Hades II',                genre:'Roguelite',  platform:'PC',      emoji:'🔥',  price:249000, oldPrice:null,   sale:false },
  { id:5,  name:'Audy: Starfield',               genre:'RPG',        platform:'PC',      emoji:'🌌',  price:499000, oldPrice:699000, sale:true  },
  { id:6,  name:'Audy: Dark Souls Remastered',   genre:'Action RPG', platform:'PC',      emoji:'⚔️',  price:349000, oldPrice:499000, sale:true  },
  { id:7,  name:'Audy: The Witcher 3',           genre:'RPG',        platform:'PC',      emoji:'🗡️',  price:249000, oldPrice:399000, sale:true  },
  { id:8,  name:'Audy: Sekiro Shadows Die',      genre:'Action RPG', platform:'PC',      emoji:'🥷',  price:449000, oldPrice:null,   sale:false },
  { id:9,  name:'Audy: Dragon Age Veilguard',    genre:'RPG',        platform:'PC',      emoji:'🏰',  price:549000, oldPrice:null,   sale:false },
  { id:10, name:'Audy: Hollow Knight Silksong',  genre:'Action RPG', platform:'PC',      emoji:'🦋',  price:199000, oldPrice:null,   sale:false },
  // === PC GAMES — FPS & Shooter ===
  { id:11, name:'Audy: Call of Duty MW3',        genre:'FPS',        platform:'PC',      emoji:'🔫',  price:449000, oldPrice:null,   sale:false },
  { id:12, name:'Audy: Apex Legends',            genre:'FPS',        platform:'PC',      emoji:'🎯',  price:0,      oldPrice:null,   sale:false },
  { id:13, name:'Audy: Counter Strike 2',        genre:'FPS',        platform:'PC',      emoji:'💣',  price:0,      oldPrice:null,   sale:false },
  { id:14, name:'Audy: Valorant',                genre:'FPS',        platform:'PC',      emoji:'🔵',  price:0,      oldPrice:null,   sale:false },
  { id:15, name:'Audy: Overwatch 2',             genre:'FPS',        platform:'PC',      emoji:'🦸',  price:0,      oldPrice:null,   sale:false },
  { id:16, name:'Audy: Battlefield 2042',        genre:'FPS',        platform:'PC',      emoji:'🪖',  price:299000, oldPrice:499000, sale:true  },
  // === PC GAMES — Strategy & Sandbox ===
  { id:17, name:'Audy: Minecraft',               genre:'Sandbox',    platform:'PC',      emoji:'⛏️',  price:199000, oldPrice:null,   sale:false },
  { id:18, name:'Audy: Dota 2',                  genre:'MOBA',       platform:'PC',      emoji:'🏹',  price:0,      oldPrice:null,   sale:false },
  { id:19, name:'Audy: Civilization VII',        genre:'Strategy',   platform:'PC',      emoji:'🗺️',  price:499000, oldPrice:null,   sale:false },
  { id:20, name:'Audy: Age of Empires IV',       genre:'Strategy',   platform:'PC',      emoji:'🏯',  price:349000, oldPrice:499000, sale:true  },
  { id:21, name:'Audy: Total War Warhammer III', genre:'Strategy',   platform:'PC',      emoji:'⚙️',  price:449000, oldPrice:599000, sale:true  },
  { id:22, name:'Audy: Stardew Valley',          genre:'Simulation', platform:'PC',      emoji:'🌾',  price:89000,  oldPrice:null,   sale:false },
  { id:23, name:'Audy: Cities Skylines II',      genre:'Simulation', platform:'PC',      emoji:'🏙️',  price:399000, oldPrice:null,   sale:false },
  { id:24, name:'Audy: Palworld',                genre:'Sandbox',    platform:'PC',      emoji:'🐾',  price:249000, oldPrice:null,   sale:false },
  // === CONSOLE GAMES — Action ===
  { id:25, name:'Audy: God of War Ragnarök',     genre:'Action RPG', platform:'Console', emoji:'⚡',  price:549000, oldPrice:699000, sale:true  },
  { id:26, name:'Audy: Spider-Man 2',            genre:'Action',     platform:'Console', emoji:'🕷️',  price:649000, oldPrice:799000, sale:true  },
  { id:27, name:'Audy: The Last of Us Part II',  genre:'Action',     platform:'Console', emoji:'🌿',  price:499000, oldPrice:null,   sale:false },
  { id:28, name:'Audy: Ghost of Tsushima',       genre:'Action RPG', platform:'Console', emoji:'⛩️',  price:449000, oldPrice:599000, sale:true  },
  { id:29, name:'Audy: Demon\'s Souls Remake',   genre:'Action RPG', platform:'Console', emoji:'💀',  price:549000, oldPrice:null,   sale:false },
  { id:30, name:'Audy: Horizon Forbidden West',  genre:'Action RPG', platform:'Console', emoji:'🦕',  price:499000, oldPrice:699000, sale:true  },
  { id:31, name:'Audy: Final Fantasy XVI',       genre:'Action RPG', platform:'Console', emoji:'🔮',  price:599000, oldPrice:null,   sale:false },
  { id:32, name:'Audy: Mortal Kombat 1',         genre:'Fighting',   platform:'Console', emoji:'🥊',  price:499000, oldPrice:699000, sale:true  },
  { id:33, name:'Audy: Street Fighter 6',        genre:'Fighting',   platform:'Console', emoji:'👊',  price:449000, oldPrice:null,   sale:false },
  { id:34, name:'Audy: Tekken 8',                genre:'Fighting',   platform:'Console', emoji:'🤜',  price:499000, oldPrice:null,   sale:false },
  // === CONSOLE GAMES — Sport & Racing ===
  { id:35, name:'Audy: FIFA 25',                 genre:'Sport',      platform:'Console', emoji:'⚽',  price:699000, oldPrice:799000, sale:true  },
  { id:36, name:'Audy: Gran Turismo 7',          genre:'Racing',     platform:'Console', emoji:'🏎️',  price:649000, oldPrice:799000, sale:true  },
  { id:37, name:'Audy: NBA 2K25',                genre:'Sport',      platform:'Console', emoji:'🏀',  price:649000, oldPrice:null,   sale:false },
  { id:38, name:'Audy: WWE 2K24',                genre:'Sport',      platform:'Console', emoji:'🏟️',  price:549000, oldPrice:699000, sale:true  },
  { id:39, name:'Audy: F1 2025',                 genre:'Racing',     platform:'Console', emoji:'🏁',  price:599000, oldPrice:null,   sale:false },
  { id:40, name:'Audy: Forza Motorsport',        genre:'Racing',     platform:'Console', emoji:'🚗',  price:549000, oldPrice:699000, sale:true  },
  { id:41, name:'Audy: Madden NFL 25',           genre:'Sport',      platform:'Console', emoji:'🏈',  price:599000, oldPrice:null,   sale:false },
  { id:42, name:'Audy: EA Sports FC 25',         genre:'Sport',      platform:'Console', emoji:'🥅',  price:649000, oldPrice:799000, sale:true  },
  // === CONSOLE GAMES — Adventure ===
  { id:43, name:'Audy: Zelda Tears of Kingdom',  genre:'Adventure',  platform:'Console', emoji:'🗝️',  price:699000, oldPrice:null,   sale:false },
  { id:44, name:'Audy: Super Mario Odyssey',     genre:'Adventure',  platform:'Console', emoji:'🍄',  price:549000, oldPrice:null,   sale:false },
  { id:45, name:'Audy: Metroid Prime Remaster',  genre:'Action',     platform:'Console', emoji:'🚀',  price:449000, oldPrice:null,   sale:false },
  { id:46, name:'Audy: Astro Bot',               genre:'Adventure',  platform:'Console', emoji:'🤖',  price:549000, oldPrice:null,   sale:false },
  // === MOBILE GAMES ===
  { id:47, name:'Audy: Mobile Legends',          genre:'MOBA',       platform:'Mobile',  emoji:'⚔️',  price:49000,  oldPrice:null,   sale:false },
  { id:48, name:'Audy: Genshin Impact',          genre:'RPG',        platform:'Mobile',  emoji:'🌸',  price:99000,  oldPrice:null,   sale:false },
  { id:49, name:'Audy: PUBG Mobile',             genre:'FPS',        platform:'Mobile',  emoji:'🪂',  price:79000,  oldPrice:null,   sale:false },
  { id:50, name:'Audy: Free Fire MAX',           genre:'FPS',        platform:'Mobile',  emoji:'🔥',  price:59000,  oldPrice:null,   sale:false },
  { id:51, name:'Audy: Arena of Valor',          genre:'MOBA',       platform:'Mobile',  emoji:'🏆',  price:49000,  oldPrice:null,   sale:false },
  { id:52, name:'Audy: Stardew Valley Mobile',   genre:'Simulation', platform:'Mobile',  emoji:'🌻',  price:89000,  oldPrice:null,   sale:false },
  { id:53, name:'Audy: Clash of Clans',          genre:'Strategy',   platform:'Mobile',  emoji:'🏰',  price:0,      oldPrice:null,   sale:false },
  { id:54, name:'Audy: Brawl Stars',             genre:'Action',     platform:'Mobile',  emoji:'⭐',  price:0,      oldPrice:null,   sale:false },
  { id:55, name:'Audy: Honkai Star Rail',        genre:'RPG',        platform:'Mobile',  emoji:'🌟',  price:99000,  oldPrice:149000, sale:true  },
  { id:56, name:'Audy: Wuthering Waves',         genre:'Action RPG', platform:'Mobile',  emoji:'🌊',  price:99000,  oldPrice:null,   sale:false },
  { id:57, name:'Audy: Diablo Immortal',         genre:'Action RPG', platform:'Mobile',  emoji:'😈',  price:79000,  oldPrice:null,   sale:false },
  { id:58, name:'Audy: Call of Duty Mobile',     genre:'FPS',        platform:'Mobile',  emoji:'🎖️',  price:69000,  oldPrice:99000,  sale:true  },
  { id:59, name:'Audy: Among Us',                genre:'Strategy',   platform:'Mobile',  emoji:'👾',  price:29000,  oldPrice:null,   sale:false },
  { id:60, name:'Audy: Minecraft Pocket Ed.',    genre:'Sandbox',    platform:'Mobile',  emoji:'📱',  price:119000, oldPrice:149000, sale:true  },
];

const TOURNAMENTS = [
  { name:'GameVault Cup 2025',     game:'Mobile Legends', prize:'Rp 5.000.000', date:'20 Des 2025', slots:'32 Tim',  status:'open' },
  { name:'PC Masters League',      game:'Dota 2',         prize:'Rp 10.000.000',date:'5 Jan 2026',  slots:'16 Tim',  status:'open' },
  { name:'Console Battle Royale',  game:'COD MW3',        prize:'Rp 3.000.000', date:'15 Des 2025', slots:'64 Pemain',status:'soon' },
];

const FORUM_DEFAULT = [
  { title:'Game RPG terbaik 2025 menurut kalian?', body:'Share rekomendasi kalian! Saya lagi cari game RPG open world yang panjang.', user:'GamerPro99', time:'2 jam lalu' },
  { title:'Tips farming gold di Elden Ring',       body:'Ada yang mau share spot terbaik untuk farming gold? Butuh buat beli upgrade.', user:'EldenLord',  time:'5 jam lalu' },
  { title:'Server COD MW3 Indonesia lag parah',    body:'Ada yang ngalamin masalah yang sama? Ping saya tiba-tiba 200ms padahal internet 100mbps.', user:'FPSKing',    time:'1 hari lalu' },
];

const REVIEWS_DEFAULT = [
  { game:'Elden Ring',       stars:5, text:'Mahakarya! Dunia yang luar biasa luas dan challenging. Worth every rupiah.', user:'SoulsFan' },
  { game:'FIFA 25',          stars:4, text:'Gameplay lebih smooth dari tahun lalu. Career mode lebih seru.', user:'BallIqbal' },
  { game:'Cyberpunk 2077',   stars:5, text:'Setelah semua patch, game ini jadi salah satu RPG terbaik ever!', user:'NightCity_V' },
];

// ===== STATE =====
let cart        = JSON.parse(localStorage.getItem('gv_cart') || '[]');
let users       = JSON.parse(localStorage.getItem('gv_users') || '[]');
let currentUser = JSON.parse(localStorage.getItem('gv_user') || 'null');
let forums      = JSON.parse(localStorage.getItem('gv_forums') || JSON.stringify(FORUM_DEFAULT));
let reviews     = JSON.parse(localStorage.getItem('gv_reviews') || JSON.stringify(REVIEWS_DEFAULT));
let storeFilter = 'all';
let storeSorted = PRODUCTS.slice();
let userRating  = 0;

// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('fade-out');
    setTimeout(() => loader.remove(), 700);
  }, 2400);
  initParticles();
  initCountdown();
  renderFlashSale();
  renderStore();
  renderForums();
  renderReviews();
  renderTournaments();
  updateCartUI();
  showPage('home');
});

// ===== PARTICLES =====
function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx    = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  const dots = Array.from({ length: 60 }, () => ({
    x:  Math.random() * W,
    y:  Math.random() * H,
    r:  Math.random() * 1.5 + 0.3,
    dx: (Math.random() - 0.5) * 0.35,
    dy: (Math.random() - 0.5) * 0.35,
    a:  Math.random() * 0.6 + 0.2,
  }));

  function draw() {
    ctx.clearRect(0, 0, W, H);
    dots.forEach(d => {
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(124,58,255,${d.a})`;
      ctx.fill();
      d.x += d.dx; d.y += d.dy;
      if (d.x < 0 || d.x > W) d.dx *= -1;
      if (d.y < 0 || d.y > H) d.dy *= -1;
    });

    // Lines
    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const dx = dots[i].x - dots[j].x;
        const dy = dots[i].y - dots[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          ctx.strokeStyle = `rgba(124,58,255,${0.12 * (1 - dist/120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
  window.addEventListener('resize', () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });
}

// ===== COUNTDOWN =====
function initCountdown() {
  const end = new Date();
  end.setHours(end.getHours() + 3, 45, 0);
  function tick() {
    const diff = end - new Date();
    if (diff <= 0) { document.getElementById('countdown').textContent = 'SELESAI'; return; }
    const h = String(Math.floor(diff/3600000)).padStart(2,'0');
    const m = String(Math.floor((diff%3600000)/60000)).padStart(2,'0');
    const s = String(Math.floor((diff%60000)/1000)).padStart(2,'0');
    document.getElementById('countdown').textContent = `${h}:${m}:${s}`;
  }
  tick();
  setInterval(tick, 1000);
}

// ===== RENDER FLASH SALE =====
function renderFlashSale() {
  const sale = PRODUCTS.filter(p => p.sale).slice(0, 4);
  document.getElementById('flashSaleGrid').innerHTML = sale.map(p => productCard(p)).join('');
}

// ===== PRODUCT CARD HTML =====
function productCard(p) {
  const priceLabel = p.price === 0 ? 'GRATIS' : 'Rp ' + p.price.toLocaleString('id');
  const oldLabel   = p.oldPrice ? `<span class="product-price-old">Rp ${p.oldPrice.toLocaleString('id')}</span>` : '';
  const saleBadge  = p.sale ? `<div class="badge-sale">SALE</div>` : '';
  return `
    <div class="product-card" onclick="void(0)">
      <div class="product-img">
        <span>${p.emoji}</span>
        ${saleBadge}
        <div class="badge-platform">${p.platform}</div>
        <div class="scanline"></div>
      </div>
      <div class="product-body">
        <div class="product-genre">${p.genre}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-footer">
          <div>
            <div class="product-price">${priceLabel}</div>
            ${oldLabel}
          </div>
          <button class="btn-add" onclick="addToCart(${p.id}); event.stopPropagation()">+ Beli</button>
        </div>
      </div>
    </div>`;
}

// ===== RENDER STORE =====
function renderStore() {
  let list = storeFilter === 'all'
    ? storeSorted
    : storeSorted.filter(p => p.platform === storeFilter);
  const q = (document.getElementById('searchInput') || {}).value || '';
  if (q) list = list.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));
  document.getElementById('storeGrid').innerHTML = list.map(p => productCard(p)).join('');
}

function filterStore(platform, btn) {
  storeFilter = platform;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderStore();
}

function searchGames() { renderStore(); }

function sortGames(val) {
  if (val === 'price-asc')  storeSorted = [...PRODUCTS].sort((a,b) => a.price - b.price);
  else if (val === 'price-desc') storeSorted = [...PRODUCTS].sort((a,b) => b.price - a.price);
  else if (val === 'name')  storeSorted = [...PRODUCTS].sort((a,b) => a.name.localeCompare(b.name));
  else storeSorted = PRODUCTS.slice();
  renderStore();
}

// ===== GENRE FILTER =====
function filterGenre(type) {
  const map = { action: ['Action RPG','RPG'], strategy: ['MOBA','Roguelite','Sandbox','Simulation'], sport: ['Sport','Racing','FPS'] };
  const genres = map[type] || [];
  const list = PRODUCTS.filter(p => genres.includes(p.genre));
  const titles = { action:'⚔️ Action & RPG', strategy:'🧠 Strategy', sport:'⚽ Sport & Racing' };
  document.getElementById('genreTitle').textContent = titles[type] || 'Games';
  document.getElementById('genreGrid').innerHTML = list.map(p => productCard(p)).join('');
  document.getElementById('genreProducts').style.display = 'block';
}

// ===== CART =====
function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(x => x.id === id);
  if (existing) {
    showToast('Game sudah ada di keranjang!');
    return;
  }
  cart.push({ id: p.id, name: p.name, price: p.price, emoji: p.emoji });
  saveCart();
  updateCartUI();
  showToast(`✅ "${p.name}" ditambahkan!`);
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function saveCart() {
  localStorage.setItem('gv_cart', JSON.stringify(cart));
}

function updateCartUI() {
  document.getElementById('cartCount').textContent = cart.length;
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  const isOpen  = sidebar.classList.contains('open');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('show');
  if (!isOpen) renderCartItems();
}

function renderCartItems() {
  const el = document.getElementById('cartItems');
  if (cart.length === 0) {
    el.innerHTML = '<p class="cart-empty">Keranjang masih kosong.<br>Yuk tambahkan game!</p>';
    document.getElementById('cartTotal').textContent = 'Rp 0';
    return;
  }
  el.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-icon">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price === 0 ? 'GRATIS' : 'Rp ' + item.price.toLocaleString('id')}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})">🗑</button>
    </div>`).join('');
  const total = cart.reduce((s, x) => s + x.price, 0);
  document.getElementById('cartTotal').textContent = 'Rp ' + total.toLocaleString('id');
}

function checkout() {
  if (cart.length === 0) return;
  if (!currentUser) {
    toggleCart();
    showPage('register','login');
    showToast('⚠️ Login dulu untuk checkout!');
    return;
  }
  const total = cart.reduce((s,x) => s + x.price, 0);
  cart = [];
  saveCart();
  updateCartUI();
  renderCartItems();
  toggleCart();
  showToast(`🎉 Checkout berhasil! Total: Rp ${total.toLocaleString('id')}`);
}

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ===== PAGE NAVIGATION =====
function showPage(page, sub) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  // Handle sub-sections
  if (page === 'register') {
    document.querySelectorAll('.auth-box').forEach(b => b.classList.remove('active'));
    const subTarget = sub || (currentUser ? 'profile' : 'signup');
    const box = document.getElementById('sub-' + subTarget);
    if (box) box.classList.add('active');
    if (subTarget === 'profile') renderProfile();
  }

  if (page === 'community') {
    document.querySelectorAll('.community-sub').forEach(b => b.classList.remove('active'));
    const subTarget = sub || 'forum';
    const box = document.getElementById('sub-' + subTarget);
    if (box) box.classList.add('active');
  }

  if (page === 'genre' && sub) {
    filterGenre(sub);
  }

  if (page === 'store' && sub) {
    const mapBtn = { pc: 'tab-pc', console: 'tab-console', mobile: 'tab-mobile' };
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    const btn = document.getElementById(mapBtn[sub]);
    if (btn) { btn.classList.add('active'); filterStore(sub.charAt(0).toUpperCase() + sub.slice(1), btn); }
  }

  if (page === 'home' && sub) {
    setTimeout(() => {
      const el = document.getElementById(sub);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeMobileMenu();
}

// ===== MOBILE MENU =====
function toggleMobile() {
  document.getElementById('mainNav').classList.toggle('mobile-open');
}
function closeMobileMenu() {
  document.getElementById('mainNav').classList.remove('mobile-open');
}

// ===== REGISTER / AUTH =====
function registerUser() {
  const username = document.getElementById('regUsername').value.trim();
  const email    = document.getElementById('regEmail').value.trim();
  const pass     = document.getElementById('regPass').value;
  const passC    = document.getElementById('regPassConfirm').value;
  const agree    = document.getElementById('regAgree').checked;
  const msg      = document.getElementById('regMsg');

  msg.className = 'auth-msg';
  if (!username || !email || !pass) { showMsg(msg, 'error', '⚠️ Semua field wajib diisi.'); return; }
  if (pass.length < 8)              { showMsg(msg, 'error', '⚠️ Password minimal 8 karakter.'); return; }
  if (pass !== passC)               { showMsg(msg, 'error', '⚠️ Password tidak cocok.'); return; }
  if (!agree)                       { showMsg(msg, 'error', '⚠️ Setujui syarat & ketentuan.'); return; }
  if (users.find(u => u.email === email)) { showMsg(msg, 'error', '⚠️ Email sudah terdaftar.'); return; }

  const user = { username, email, pass, joined: new Date().toLocaleDateString('id-ID'), purchases: 0 };
  users.push(user);
  localStorage.setItem('gv_users', JSON.stringify(users));
  currentUser = user;
  localStorage.setItem('gv_user', JSON.stringify(currentUser));

  showMsg(msg, 'success', '✅ Berhasil! Selamat datang, ' + username + '!');
  setTimeout(() => showPage('register', 'profile'), 1200);
}

function loginUser() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass  = document.getElementById('loginPass').value;
  const msg   = document.getElementById('loginMsg');

  const user = users.find(u => u.email === email && u.pass === pass);
  if (!user) { showMsg(msg, 'error', '⚠️ Email atau password salah.'); return; }

  currentUser = user;
  localStorage.setItem('gv_user', JSON.stringify(currentUser));
  showMsg(msg, 'success', '✅ Login berhasil! Halo, ' + user.username + '!');
  setTimeout(() => showPage('register', 'profile'), 1000);
}

function logoutUser() {
  currentUser = null;
  localStorage.removeItem('gv_user');
  showToast('👋 Sampai jumpa!');
  showPage('home');
}

function showMsg(el, type, text) {
  el.className = 'auth-msg ' + type;
  el.textContent = text;
}

function renderProfile() {
  const box = document.getElementById('profileContent');
  if (!currentUser) {
    box.innerHTML = '<p style="text-align:center;color:var(--text-muted)">Silakan login terlebih dahulu.</p>';
    return;
  }
  box.innerHTML = `
    <div class="profile-card">
      <div class="profile-avatar">🎮</div>
      <div class="profile-name">${currentUser.username}</div>
      <div class="profile-email">${currentUser.email}</div>
      <div class="profile-stats">
        <div class="stat-item">
          <div class="stat-value">${cart.length}</div>
          <div class="stat-label">Keranjang</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">${reviews.filter(r => r.user === currentUser.username).length}</div>
          <div class="stat-label">Review</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">${forums.filter(f => f.user === currentUser.username).length}</div>
          <div class="stat-label">Postingan</div>
        </div>
      </div>
      <p style="font-size:0.8rem;color:var(--text-muted);margin-bottom:1.25rem">Member sejak ${currentUser.joined}</p>
      <button class="btn-logout" onclick="logoutUser()">🚪 Logout</button>
    </div>`;
}

// ===== COMMUNITY =====
function renderForums() {
  document.getElementById('forumList').innerHTML = forums.map(f => `
    <div class="forum-item">
      <div class="forum-item-title">${f.title}</div>
      <div class="forum-item-body">${f.body}</div>
      <div class="forum-item-meta">👤 ${f.user} · ${f.time}</div>
    </div>`).join('');
}

function postForum() {
  if (!currentUser) { showToast('⚠️ Login untuk posting!'); showPage('register','login'); return; }
  const title = document.getElementById('forumTitle').value.trim();
  const body  = document.getElementById('forumBody').value.trim();
  if (!title || !body) { showToast('⚠️ Judul dan isi harus diisi!'); return; }
  forums.unshift({ title, body, user: currentUser.username, time: 'Baru saja' });
  localStorage.setItem('gv_forums', JSON.stringify(forums));
  document.getElementById('forumTitle').value = '';
  document.getElementById('forumBody').value = '';
  renderForums();
  showToast('✅ Postingan berhasil dikirim!');
}

function renderReviews() {
  document.getElementById('reviewList').innerHTML = reviews.map(r => `
    <div class="review-item">
      <div class="review-item-game">${r.game}</div>
      <div class="review-stars">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</div>
      <div class="review-item-text">${r.text}</div>
      <div class="forum-item-meta" style="margin-top:0.35rem">👤 ${r.user}</div>
    </div>`).join('');
}

function setRating(n) {
  userRating = n;
  document.querySelectorAll('#starRating span').forEach((s, i) => {
    s.classList.toggle('active', i < n);
  });
}

function postReview() {
  if (!currentUser) { showToast('⚠️ Login untuk memberi review!'); showPage('register','login'); return; }
  const game = document.getElementById('reviewGame').value.trim();
  const text = document.getElementById('reviewText').value.trim();
  if (!game || !text || userRating === 0) { showToast('⚠️ Lengkapi semua field dan beri bintang!'); return; }
  reviews.unshift({ game, stars: userRating, text, user: currentUser.username });
  localStorage.setItem('gv_reviews', JSON.stringify(reviews));
  document.getElementById('reviewGame').value = '';
  document.getElementById('reviewText').value = '';
  userRating = 0;
  document.querySelectorAll('#starRating span').forEach(s => s.classList.remove('active'));
  renderReviews();
  showToast('✅ Review berhasil dikirim!');
}

function renderTournaments() {
  document.getElementById('tournamentGrid').innerHTML = TOURNAMENTS.map(t => `
    <div class="tournament-card">
      <div class="tournament-status status-${t.status}">${t.status === 'open' ? '🟢 Pendaftaran Buka' : '🔴 Segera Buka'}</div>
      <h3>${t.name}</h3>
      <div class="tournament-info">
        <span>🎮 ${t.game}</span>
        <span>🏆 Hadiah: ${t.prize}</span>
        <span>👥 Slot: ${t.slots}</span>
        <span>📅 ${t.date}</span>
      </div>
      <button class="btn-primary" onclick="joinTournament('${t.name}')">Daftar Sekarang →</button>
    </div>`).join('');
}

function joinTournament(name) {
  if (!currentUser) {
    showToast('⚠️ Login dulu untuk daftar tournament!');
    showPage('register', 'login');
    return;
  }
  showToast(`🏆 Kamu berhasil mendaftar: ${name}!`);
}
