const screens = document.querySelectorAll(".screen");

let sender = "";
let receiver = "";
let matchAlreadyLit = false;
let rocketAlreadyLaunched = false;
let messageIndex = 0;


const letter = {
  paragraphs: [
    "setelah 2026 berakhir aku cuma mau bilang, bahwa kamu bagian terbaikku di tahun ini, jutaan terimakasih untukmu yang selalu memberiku semangat, meskipun hidupmu juga terasa berat, tolong tetap sehat sampai bahagia itu terlihat....",

    "For My Love.",

    "Di kehidupan yang cuma sekali ini, terima kasih karena sudah hadir di hidupku. Terima kasih karena telingamu selalu bersedia mendengarkan setiap keluh kesahku. Terima kasih untuk setiap rangkulan yang selalu ada saat aku sedang terpuruk, untuk waktu yang selalu kamu luangkan ketika aku membutuhkanmu, dan untuk ego yang rela kamu turunkan agar kita tetap baik-baik saja.",

    "Aku tahu, mencintai seseorang bukan hanya tentang mengucapkan aku sayang kamu, tapi juga tentang memilih untuk tetap bertahan dan saling mengusahakan setiap harinya. Semoga kita selalu punya banyak cara untuk tetap bersama, tetap saling menggenggam, dan tetap memilih satu sama lain, di atas semua tantangan yang akan kita lewati.",

    "Thank you for loving me the way you do ●⁠♡♡"
  ],
  signoff: "Happy new year, with love."
};

const memories = [
 {year:"2024",caption:"Where it began ♡",footer:"the beginning of something beautiful",photos:[{src:"images/2024-1.jpeg",alt:"Memory from 2024",caption:"Our first memory"},{src:"images/2024-2.jpeg",alt:"Memory from 2024",caption:"A moment to remember"}]},
 {year:"2025",caption:"Growing together ♡",footer:"little moments, endless meaning",photos:[{src:"images/2025-1.jpeg",alt:"Memory from 2025",caption:"Another beautiful day"},{src:"images/2025-2.jpeg",alt:"Memory from 2025",caption:"Little moments, big feelings"}]},
 {year:"2026",caption:"My favorite chapter ♡",footer:"my favorite memories are with you",photos:[{src:"images/2026-1.jpeg",alt:"Memory from 2026",caption:"My favorite memory"},{src:"images/2026-2.jpeg",alt:"Memory from 2026",caption:"To many more memories"}]},
 {year:"2027",caption:"Our story isn't over yet... ♡",footer:"the best is yet to come — with you",photos:[{src:"images/2027-1.jpeg",alt:"A new chapter",caption:"A new beginning"},{src:"images/2027-2.jpeg",alt:"A new chapter",caption:"More memories to make"}]}
];
let currentPage = 0, touchStartX = null, letterTimers = [];

function showScreen(id) {
  screens.forEach(screen => {
    screen.classList.remove("active");
    screen.style.display = "";
  });

  const target = document.getElementById(id);

  if (target) {
    target.classList.remove("active");

    // Memulai ulang animasi bunga setiap kali halaman dibuka
    if (id === "flowerScreen") {
      void target.offsetWidth;
    }

    target.classList.add("active");
  }

}

function startStory() {
  sender = "Ridwan";
  receiver = document.getElementById("receiverName").value.trim();

  const secretCode = "My Dearest Nindy";

  if (!receiver) {
    alert("Masukkan kode rahasianya terlebih dahulu ya!");
    return;
  }

  if (receiver.toLowerCase() !== secretCode.toLowerCase()) {
    alert("Ups! Sepertinya kode rahasianya belum tepat 🤭");
    document.getElementById("receiverName").value = "";
    return;
  }

  receiver = "My Dearest Nindy";

  document.getElementById("finalMessage").textContent =
    "Dari " + sender + ", seseorang yang ingin melihatmu bahagia.";

  showScreen("matchScreen");
}

function lightMatch() {
  if (matchAlreadyLit) return;
  matchAlreadyLit = true;

  const stick = document.getElementById("matchStick");
  const glow = document.getElementById("matchGlow");
  const button = document.getElementById("matchButton");
  const caption = document.getElementById("matchCaption");

  stick.classList.add("lit");
  glow.classList.add("lit");
  button.disabled = true;
  button.textContent = "Cahaya Menyala ✨";
  caption.textContent = "Cahaya kecil ini akan membawa kita ke kejutan berikutnya...";

  setTimeout(() => {
    showScreen("rocketScreen");
  }, 2200);
}

// COUNTDOWN MENUJU TAHUN BARU 2027 WIB
const newYearTarget = new Date("2026-12-31T13:55:00+07:00").getTime();

function updateCountdown() {
  const now = Date.now();
  const remaining = newYearTarget - now;

  const clock = document.getElementById("countdownClock");
  const status = document.getElementById("countdownStatus");
  const button = document.getElementById("launchButton");

  if (!clock || !status || !button) return;

  if (remaining <= 0) {
    clock.textContent = "00 : 00 : 00";
    status.textContent = "Waktunya telah tiba! ✨";
    button.disabled = false;
    return;
  }

  const hours = Math.floor(remaining / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  clock.textContent =
    String(hours).padStart(2, "0") + " : " +
    String(minutes).padStart(2, "0") + " : " +
    String(seconds).padStart(2, "0");

  status.textContent = "Tunggu sampai pukul 00:00 WIB...";
  button.disabled = true;
}

updateCountdown();
setInterval(updateCountdown, 250);

function launchRocket() {
  if (Date.now() < newYearTarget) {
    updateCountdown();
    return;
  }

  if (rocketAlreadyLaunched) return;
  rocketAlreadyLaunched = true;

  const rocket = document.getElementById("rocket");
  const button = document.getElementById("launchButton");
  const caption = document.getElementById("rocketCaption");

  rocket.classList.add("flying");
  button.disabled = true;
  button.style.opacity = "0";
  caption.textContent = "Lihatlah ke langit...";

  setTimeout(() => {
    showScreen("newYearScreen");
    playFireworks();
  }, 1900);
}

function playFireworks() {
  const layer = document.getElementById("fireworkLayer");
  const colors = [
    "#ffdf91",
    "#ff83b5",
    "#8ee6ff",
    "#c6a5ff",
    "#a7f5bc"
  ];

  let burstCount = 0;

  const interval = setInterval(() => {
    createBurst(layer, colors);
    burstCount++;

    if (burstCount >= 8) {
      clearInterval(interval);
    }
  }, 450);

  setTimeout(() => {
    document.getElementById("oldYear").classList.add("fade-out");
    document.getElementById("newYear").classList.add("fade-in");
    document.getElementById("yearGreeting").textContent =
      "Happy New Year, " + receiver + "!";
    document.getElementById("newYearMessage").textContent =
      "Selamat datang, 2027! Semoga tahun ini menjadi awal dari banyak cerita indah.";

    document.getElementById("flowerButton").classList.remove("hidden");
  }, 2600);
}

function createBurst(layer, colors) {
  const centerX = 10 + Math.random() * 80;
  const centerY = 10 + Math.random() * 50;

  for (let i = 0; i < 24; i++) {
    const particle = document.createElement("span");
    const angle = (Math.PI * 2 * i) / 24;
    const distance = 60 + Math.random() * 70;

    particle.className = "firework-particle";
    particle.style.left = centerX + "%";
    particle.style.top = centerY + "%";
    particle.style.setProperty(
      "--particle-color",
      colors[Math.floor(Math.random() * colors.length)]
    );
    particle.style.setProperty(
      "--move-x",
      Math.cos(angle) * distance + "px"
    );
    particle.style.setProperty(
      "--move-y",
      Math.sin(angle) * distance + "px"
    );

    layer.appendChild(particle);

    setTimeout(() => particle.remove(), 1700);
  }
}

// LETTER FOR YOU: nama penerima/pengirim diambil dari halaman awal.
const $ = id => document.getElementById(id);
const letterIntro = $("letterIntroScreen"), letterScene = $("letterScene"), albumScene = $("albumScene");
const albumBook = $("albumBook");

function clearLetterTimers() {
    letterTimers.forEach(timer => {
        clearTimeout(timer);
    });
    letterTimers = [];
}

function showLetterOnly(section) {
    clearLetterTimers();

    [letterIntro, letterScene, albumScene].forEach(el => {
        el.classList.remove("active");
        el.style.display = el === section ? "flex" : "none";
    });

    void section.offsetWidth;
    section.classList.add("active");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function animateLetterText(element, text, delay = 0) {
    element.textContent = "";

    let index = 0;
    let timer;

    function typeNext() {
        if (index >= text.length) return;

        element.textContent += text.charAt(index);
        index++;

        timer = setTimeout(typeNext, 35);
        letterTimers.push(timer);
    }

    timer = setTimeout(typeNext, delay);
    letterTimers.push(timer);
}

function renderLetter() {
    clearLetterTimers();

    const recipientElement = $("letterRecipient");
    const contentElement = $("letterContent");
    const signoffElement = $("letterSignoff");

    if (!contentElement) {
        console.error("Elemen letterContent tidak ditemukan.");
        return;
    }

    if (recipientElement) {
        recipientElement.textContent = receiver
            ? "Dear " + receiver + ","
            : "Dear You,";
    }

    contentElement.replaceChildren();

    letter.paragraphs.forEach((sentence, index) => {
        const paragraph = document.createElement("p");

        contentElement.appendChild(paragraph);

        animateLetterText(
            paragraph,
            sentence,
            index * 2500
        );
    });

    if (signoffElement) {
        signoffElement.textContent = letter.signoff;
    }
}

function openLetter() {
    showLetterOnly(letterScene);
    renderLetter();
}

function readAgain() {
    showLetterOnly(letterScene);
    renderLetter();

}

function renderAlbum() {
 const data=memories[currentPage]; $("pageNumber").textContent=`${String(currentPage+1).padStart(2,"0")} / ${String(memories.length).padStart(2,"0")}`;
 $("yearTitle").textContent=data.year; $("yearCaption").textContent=data.caption; $("pageFooter").textContent=data.footer;
 const grid=$("photoGrid"); grid.replaceChildren();
 data.photos.forEach(photo=>{const figure=document.createElement("figure");figure.className="memory-card";const img=document.createElement("img");img.src=photo.src;img.alt=photo.alt;img.loading="lazy";img.onerror=()=>{img.removeAttribute("src");img.alt="Tambahkan foto kenangan pada folder images";};const cap=document.createElement("figcaption");cap.textContent=photo.caption;figure.append(img,cap);grid.appendChild(figure);});
 $("prevPage").disabled=currentPage===0; $("nextPage").textContent=currentPage===memories.length-1?"Finish ♡":"Next →";
 const dots=$("pageDots");dots.replaceChildren();memories.forEach((_,i)=>{const dot=document.createElement("span");dot.className="page-dot"+(i===currentPage?" active":"");dots.appendChild(dot);});
}
function openAlbum(){currentPage=0;renderAlbum();showLetterOnly(albumScene);}
function turnPage(direction){if(direction>0&&currentPage===memories.length-1){const toast=$("toast");toast.textContent="The best is yet to come — with you. ♡";toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2400);return;}const next=currentPage+direction;if(next<0||next>=memories.length)return;albumBook.classList.remove("turn-next","turn-prev");void albumBook.offsetWidth;albumBook.classList.add(direction>0?"turn-next":"turn-prev");setTimeout(()=>{currentPage=next;renderAlbum();albumBook.classList.remove("turn-next","turn-prev");},260);}
$("openButton").addEventListener("click",openLetter); $("againButton").addEventListener("click",readAgain); $("toAlbumButton").addEventListener("click",openAlbum);
$("prevPage").addEventListener("click",()=>turnPage(-1)); $("nextPage").addEventListener("click",()=>turnPage(1));
$("backToLetter").addEventListener("click",()=>showLetterOnly(letterScene));
albumBook.addEventListener("touchstart",e=>{touchStartX=e.changedTouches[0].clientX;},{passive:true});
albumBook.addEventListener("touchend",e=>{if(touchStartX===null)return;const delta=e.changedTouches[0].clientX-touchStartX;if(Math.abs(delta)>45)turnPage(delta<0?1:-1);touchStartX=null;},{passive:true});

function restartStory() {
  matchAlreadyLit = false;
  rocketAlreadyLaunched = false;
  messageIndex = 0;

  document.getElementById("matchStick").classList.remove("lit");
  document.getElementById("matchGlow").classList.remove("lit");
  document.getElementById("matchButton").disabled = false;
  document.getElementById("matchButton").textContent = "Nyalakan Korek ✨";
  document.getElementById("matchButton").style.display = "inline-block";
  document.getElementById("matchCaption").textContent =
    "Sentuh tombol untuk memulai.";

  document.getElementById("rocket").classList.remove("flying");
  document.getElementById("rocket").style.opacity = "1";
  document.getElementById("launchButton").disabled = false;
  document.getElementById("launchButton").style.opacity = "1";
  document.getElementById("rocketCaption").textContent =
    "Siap melihat kejutan berikutnya?";

  document.getElementById("oldYear").classList.remove("fade-out");
  document.getElementById("newYear").classList.remove("fade-in");
  document.getElementById("flowerButton").classList.add("hidden");
  document.getElementById("fireworkLayer").innerHTML = "";

  showScreen("loginScreen");
}

/* MUSIK LATAR */
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
let musicPlaying = false;

function toggleMusic() {
  if (!musicPlaying) {
    music.play().then(() => {
      musicPlaying = true;
      musicButton.textContent = "♫ Musik: ON";
    }).catch(() => {
      alert("Pastikan file music.mp3 sudah tersedia di folder website.");
    });
  } else {
    music.pause();
    musicPlaying = false;
    musicButton.textContent = "♫ Musik: OFF";
  }
}

const letterMotionStyle=document.createElement("style");
letterMotionStyle.textContent="@keyframes letterWriteIn{from{opacity:0;transform:translateY(7px);filter:blur(2px)}to{opacity:1;transform:translateY(0);filter:blur(0)}}";
document.head.appendChild(letterMotionStyle);

