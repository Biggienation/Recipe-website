const elmenu = document.querySelector('#menu-icon');

function navToggle() {
  let x = document.getElementById("navbar-mobile");
  if (x.style.display === "grid") {
    x.style.display = "none";
  } else {
    x.style.display = "grid";
  }

}

window.addEventListener('resize', () => {
  let x = document.getElementById("navbar-mobile");
  if (window.innerWidth >= 1024) {
    x.style.display = "none";
  }
});

elmenu.addEventListener('click', navToggle);