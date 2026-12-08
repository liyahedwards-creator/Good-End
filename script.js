var uwin = new Audio("sounds/shift.mp3");

window.addEventListener("load", function () {
  uwin.play().catch(function (error) {
    console.log("Shift audio error:", error);
  });
  uwin.addEventListener("ended", function () {
    console.log("Shift finished!");
    home();
  });
});

function home() {.
  "]";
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
