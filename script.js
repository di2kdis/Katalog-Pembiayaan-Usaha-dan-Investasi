// Ganti nomor WhatsApp di bawah dengan nomor petugas, gunakan format 62 tanpa tanda + atau 0 di depan.
const WHATSAPP_NUMBER = "6289687180686";

// Ganti nama file brosur sesuai file yang Anda masukkan ke folder assets/brosur/.
// Contoh: "brosur-kreasi.pdf" atau "brosur-kur.jpg".
// Jika belum ada file, biarkan brochure kosong.
const products = [
  { id:"kreasi", name:"Kreasi", category:"Pembiayaan Usaha", description:"Pembiayaan untuk membantu kebutuhan pengembangan usaha produktif.", brochure:"brosur-kreasi.png", fileType:"png" },
  { id:"kur-syariah", name:"KUR Syariah", category:"Pembiayaan Usaha", description:"Pilihan pembiayaan untuk mendukung kebutuhan modal usaha mikro.", brochure:"", fileType:"pdf" },
  { id:"kreasi-multi-guna", name:"Kreasi Multi Guna", category:"Pembiayaan Multiguna", description:"Pembiayaan multiguna dengan ketentuan sesuai produk yang berlaku.", brochure:"brosur-kreasi-multiguna.png", fileType:"png" },
  { id:"kupedes", name:"kupedes", category:"Pembiayaan Usaha", description:"Solusi pembiayaan untuk kebutuhan usaha.", brochure:"brosur-kupedes.png", fileType:"png" },
  { id:"amanah", name:"Amanah", category:"Lainnya", description:"Produk pembiayaan kendaraan dengan ketentuan yang berlaku.", brochure:"", fileType:"pdf" },
  { id:"kreasi-ultramikro", name:"Produk Kreasi Ultra Mikro", category:"Usaha Mikro", description:"Untuk modal usaha UMKM", brochure:"brosur-kreasi-ultramikro.png", fileType:"png" }
];

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const modal = document.getElementById("brochureModal");
const modalTitle = document.getElementById("modalTitle");
const modalContent = document.getElementById("modalContent");
const downloadLink = document.getElementById("downloadLink");
const modalWhatsapp = document.getElementById("modalWhatsapp");
let activeCategory = "Semua";

function waLink(productName="produk Mikro Pegadaian") {
  const message = encodeURIComponent(`Halo, saya ingin mendapatkan informasi mengenai ${productName}.`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}
document.getElementById("headerWhatsapp").href = waLink();
document.getElementById("bottomWhatsapp").href = waLink();

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = products.filter(p =>
    (activeCategory === "Semua" || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query))
  );
  grid.innerHTML = filtered.map(p => `
    <article class="product-card">
      <div class="product-visual"><div class="visual-doc"><span>PEGADAIAN</span><b>MIKRO</b><i></i><i></i><i></i></div></div>
      <div class="product-info">
        <span class="category">${p.category}</span>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="card-actions">
          <button class="outline-btn" data-view="${p.id}">Lihat Brosur</button>
          <a class="primary-btn" href="${waLink(p.name)}" target="_blank" rel="noreferrer">Tanya Petugas ↗</a>
        </div>
      </div>
    </article>`).join("");
  emptyState.hidden = filtered.length !== 0;
  grid.querySelectorAll("[data-view]").forEach(btn => btn.addEventListener("click", () => openBrochure(btn.dataset.view)));
}
function openBrochure(id) {
  const p = products.find(x => x.id === id);
  modalTitle.textContent = p.name;
  modalWhatsapp.href = waLink(p.name);
  modalContent.innerHTML = "";
  if (p.brochure) {
    const src = `assets/brosur/${p.brochure}`;
    const isImage = /\.(png|jpe?g|webp|gif)$/i.test(p.brochure);
    if (isImage) {
      const img = document.createElement("img"); img.src = src; img.alt = `Brosur ${p.name}`; modalContent.appendChild(img);
    } else {
      const frame = document.createElement("iframe"); frame.src = src; frame.title = `Brosur ${p.name}`; modalContent.appendChild(frame);
    }
    downloadLink.href = src; downloadLink.download = p.brochure; downloadLink.style.display = "inline-flex";
  } else {
    modalContent.innerHTML = `<div class="modal-placeholder"><strong>Brosur ${p.name} belum ditambahkan.</strong><br><br>Masukkan file PDF/JPG ke folder <b>assets/brosur</b>, lalu isi nama file pada data produk di script.js.</div>`;
    downloadLink.style.display = "none";
  }
  modal.classList.add("open"); modal.setAttribute("aria-hidden","false"); document.body.style.overflow = "hidden";
}
function closeModal() { modal.classList.remove("open"); modal.setAttribute("aria-hidden","true"); document.body.style.overflow = ""; }
document.getElementById("closeModal").addEventListener("click", closeModal);
modal.querySelector("[data-close]").addEventListener("click", closeModal);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
searchInput.addEventListener("input", renderProducts);
document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
  activeCategory = btn.dataset.category;
  document.querySelectorAll(".filter").forEach(x => x.classList.toggle("active", x === btn));
  renderProducts();
}));
renderProducts();
