const navLinks = document.querySelectorAll(".nav a");
const sections = document.querySelectorAll("main .page");

function setActiveSection() {
  let current = "home";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 160) current = section.id;
  });
  navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
}
window.addEventListener("scroll", setActiveSection, { passive: true });

document.getElementById("open-letter").addEventListener("click", event => {
  const letter = document.getElementById("letter-content");
  letter.hidden = !letter.hidden;
  event.currentTarget.textContent = letter.hidden ? "UNFOLD THE LETTER" : "FOLD THE LETTER";
});

document.getElementById("blow-candles").addEventListener("click", () => {
  document.getElementById("candles").classList.add("off");
  document.getElementById("wish-message").textContent = "May all your beautiful wishes come true. ♡";
});
document.getElementById("relight-candles").addEventListener("click", () => {
  document.getElementById("candles").classList.remove("off");
  document.getElementById("wish-message").textContent = "Close your eyes. Think of a wish.";
});

document.getElementById("reveal-secret").addEventListener("click", event => {
  const message = document.getElementById("secret-message");
  message.hidden = !message.hidden;
  event.currentTarget.textContent = message.hidden ? "LIFT THE PAPER" : "HIDE THE NOTE";
});

const audio = document.getElementById("birthday-audio");
const musicButton = document.getElementById("music-toggle");
const musicStatus = document.getElementById("music-status");
musicButton.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      musicButton.textContent = "PAUSE";
      musicStatus.textContent = "Now playing · birthday soundtrack";
    } catch {
      musicStatus.textContent = "Tambahkan file MP3 ke assets/music/birthday-song.mp3";
    }
  } else {
    audio.pause();
    musicButton.textContent = "PLAY";
    musicStatus.textContent = "Music paused";
  }
});
