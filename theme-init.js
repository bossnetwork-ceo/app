/* Runs before paint: saved theme, colour pack and sidebar state, so there is no flash. */
(function () {
  var d = document.documentElement;
  try {
    var t = localStorage.getItem("bossnetwork-theme") || "dark";
    if (t === "dark" || (t === "auto" && matchMedia("(prefers-color-scheme: dark)").matches)) d.classList.add("dark");
    d.setAttribute("data-accent", localStorage.getItem("bossnetwork-accent") || "orange");
    if (localStorage.getItem("bossnetwork-sidebar") === "1") d.classList.add("sidebar-collapsed");
  } catch (e) {
    d.classList.add("dark");
  }
})();
