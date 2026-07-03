var botaoMenu = document.getElementById("botaoMenu");
var menu = document.getElementById("menu");

if (botaoMenu && menu) {
  botaoMenu.addEventListener("click", function () {
    var aberto = menu.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", aberto ? "true" : "false");
  });
}

var voltarTopo = document.getElementById("voltarTopo");

if (voltarTopo) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 500) {
      voltarTopo.classList.add("aparecer");
    } else {
      voltarTopo.classList.remove("aparecer");
    }
  });

  voltarTopo.addEventListener("click", function () {
    window.scrollTo(0, 0);
  });
}

