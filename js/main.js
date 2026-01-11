document.getElementById("year")?.appendChild(document.createTextNode(String(new Date().getFullYear())));

// Simple client-side validation (extra marks)
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");

function setError(id, msg){
  const el = document.querySelector(`.error[data-for="${id}"]`);
  if (el) el.textContent = msg || "";
}
function isEmail(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

if (form){
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    setError("name",""); setError("email",""); setError("message","");
    if (statusEl) statusEl.textContent = "";

    let ok = true;
    if (name.length < 2){ setError("name","Enter your full name."); ok = false; }
    if (!isEmail(email)){ setError("email","Enter a valid email."); ok = false; }
    if (message.length < 10){ setError("message","Message must be at least 10 characters."); ok = false; }

    if (!ok) return;

    if (statusEl) statusEl.textContent = "Message validated successfully. (No server submission required.)";
    form.reset();
  });
}

// Image enlarge modal on Projects page
const modal = document.getElementById("imgModal");
const modalImg = document.getElementById("modalImg");

function openModal(src, alt){
  if (!modal || !modalImg) return;
  modalImg.src = src;
  modalImg.alt = alt || "Project image";
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
}
function closeModal(){
  if (!modal || !modalImg) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  modalImg.src = "";
}

document.querySelectorAll("img.clickable").forEach(img => {
  img.addEventListener("click", () => {
    const full = img.getAttribute("data-full") || img.getAttribute("src");
    openModal(full, img.getAttribute("alt"));
  });
});

modal?.addEventListener("click", (e) => {
  const t = e.target;
  if (t?.getAttribute?.("data-close") === "true") closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});
