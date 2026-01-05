const textEl = document.getElementById("gameText");
const hintEl = document.getElementById("hint");

let sessionIndex = 0;
let charIndex = 0;
let isTyping = false;

// ketik perlahan
function typeText() {
  if (charIndex < sessions[sessionIndex].text.length) {
    isTyping = true;
    textEl.textContent += sessions[sessionIndex].text[charIndex];
    charIndex++;
    setTimeout(typeText, 18);
  } else {
    isTyping = false;
    hintEl.style.display = "block"; // munculin petunjuk tap
  }
}

// mulai sesi
function startSession() {
  textEl.textContent = "";
  charIndex = 0;
  hintEl.style.display = "none";
  typeText();
}

// tap layar = lanjut
document.addEventListener("click", () => {
  if (isTyping) return;

  sessionIndex++;
  if (sessionIndex < sessions.length) {
    startSession();
  }
});

// awal game
startSession();
