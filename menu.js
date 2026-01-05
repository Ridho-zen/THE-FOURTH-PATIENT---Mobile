const terminal = document.getElementById("terminal");

const bootText = [
  "BOOTING SYSTEM...",
  "",
  "PROJECT : THE FOURTH PATIENT",
  "STATUS  : ACTIVE",
  "",
  "WARNING:",
  "Some sessions may be inaccessible.",
  ""
];

let line = 0;
let char = 0;

function boot() {
  if (line < bootText.length) {
    if (char < bootText[line].length) {
      terminal.textContent += bootText[line][char];
      char++;
      setTimeout(boot, 25);
    } else {
      terminal.textContent += "\n";
      char = 0;
      line++;
      setTimeout(boot, 180);
    }
  }
}

boot();

// menu tap
document.querySelectorAll(".option").forEach(opt => {
  opt.addEventListener("click", () => {
    const target = opt.dataset.go;

    if (target === "about") {
      alert("WARNING:\nThis session may affect perception.");
    } else {
      window.location.href = target;
    }
  });
});
