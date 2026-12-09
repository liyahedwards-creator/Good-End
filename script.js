var uwin = new Audio("sounds/shift.mp3");

function winner() {
  uwin.play();

  uwin.addEventListener("ended", function () {
    home();
  }, { once: true });
}

function home() {
  console.log("Home function started!");

  document.body.innerHTML = `
    <iframe
      src="https://www.youtube.com/embed/MJs_ThXa8Go?autoplay=1&start=24&controls=0"
      allow="autoplay; encrypted-media; fullscreen"
      allowfullscreen
      style="
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        border: none;
      ">
    </iframe>
  `;
}
