console.log("✅ Script chargé avec succès !");

// MENU
document.querySelector(".menu-btn").onclick = () =>
  document.getElementById("side-menu").classList.add("open");
document.getElementById("close-menu").onclick = () =>
  document.getElementById("side-menu").classList.remove("open");

// RECHERCHE
document.querySelector(".search-btn").onclick = () =>
  document.getElementById("search-bar").classList.add("open");
document.getElementById("close-search").onclick = () =>
  document.getElementById("search-bar").classList.remove("open");

// PROFIL
document.querySelector(".user-btn").onclick = () =>
  document.getElementById("profile-popup").classList.add("open");
document.getElementById("close-profile").onclick = () =>
  document.getElementById("profile-popup").classList.remove("open");

// PANIER
document.querySelector(".cart-btn").onclick = () =>
  document.getElementById("cart").classList.add("open");
document.getElementById("close-cart").onclick = () =>
  document.getElementById("cart").classList.remove("open");
