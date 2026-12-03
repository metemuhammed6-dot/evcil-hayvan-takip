// Tüm sayfalarda çalışır: mobil menü, aktif menü bağlantısı, footer yılı

document.addEventListener("DOMContentLoaded", () => {
  const menuButon = document.querySelector(".menu-buton");
  const menu = document.querySelector(".menu");

  menuButon.addEventListener("click", () => {
    menu.classList.toggle("acik");
    const acikMi = menu.classList.contains("acik");
    menuButon.setAttribute("aria-expanded", acikMi);
  });

  const sayfa = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".menu a").forEach((link) => {
    if (link.getAttribute("href") === sayfa) {
      link.classList.add("aktif");
    }
  });

  document.getElementById("yil").textContent = new Date().getFullYear();
});
