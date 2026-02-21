document.addEventListener("DOMContentLoaded", function () {

  const canvas = document.getElementById("bg");
  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;   // ← ВАЖНО
    canvas.height = window.innerHeight; // ← ВАЖНО
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  

  // ================= PARTICLES =================

  let particles = [];
  let particlesActive = true;

  for (let i = 0; i < 200; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 1,
      speedX: -(Math.random() * 1.5 + 0.5),
      speedY: Math.random() * 2 + 1
    });
  }

  function animate() {
    if (!particlesActive) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(0,255,255,0.9)";

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();

      p.x += p.speedX;
      p.y += p.speedY;

      if (p.y > canvas.height || p.x < 0) {
        p.y = -5;
        p.x = Math.random() * canvas.width;
      }
    });

    requestAnimationFrame(animate);
  }

  animate();

  // ================= CONFETTI =================

  let confettiInterval;

  function startInfiniteConfetti() {
    confetti({
      particleCount: 120,
      spread: 360,
      startVelocity: 50,
      origin: { x: 0.5, y: 0.5 },
      scalar: 2
    });

    confettiInterval = setInterval(() => {
      confetti({
        particleCount: 40,
        spread: 360,
        startVelocity: 45,
        origin: { x: Math.random(), y: Math.random() },
        scalar: 1.8
      });
    }, 40);
  }

  function stopInfiniteConfetti() {
    clearInterval(confettiInterval);
  }

  function explosion(power = 600) {
    confetti({
      particleCount: power,
      spread: 360,
      startVelocity: 60,
      origin: { x: 0.5, y: 0.5 }
    });
  }

  // ================= LOADER =================

  const loader = document.getElementById("loader");
  const main = document.getElementById("main");
  const btn = document.getElementById("btn");
  const warning = document.getElementById("warning");
  const title = document.getElementById("title");
  const bar = document.getElementById("bar");
  const percentEl = document.getElementById("percent");

  let percent = 0;

  function load() {
    percent++;
    bar.style.width = percent + "%";
    percentEl.innerText = percent + "%";

    if (percent < 100) {
      setTimeout(load, 40);
    } else {
      particlesActive = false;
      loader.style.display = "none";
      main.style.opacity = 1;

      setTimeout(() => {
        title.style.opacity = 1;

        setTimeout(() => {
          warning.style.opacity = 1;

          setTimeout(() => {
            btn.style.opacity = 1;
            startInfiniteConfetti();
          }, 2000);

        }, 1500);

      }, 500);
    }
  }

  load();

  // ================= BUTTON =================

  let clicked = false;

  btn.addEventListener("click", () => {
    if (clicked) return;
    clicked = true;

    explosion(800);
    stopInfiniteConfetti();

    title.style.opacity = 0;
    warning.style.opacity = 0;
    btn.style.opacity = 0;
    main.style.opacity = 0;

    const flash = document.createElement("div");
    flash.style.position = "fixed";
    flash.style.inset = "0";
    flash.style.background = "white";
    flash.style.zIndex = "9999";
    flash.style.opacity = "1";
    flash.style.transition = "opacity 0.8s";

    document.body.appendChild(flash);

    setTimeout(() => flash.style.opacity = "0", 50);

    setTimeout(() => {
      flash.remove();
      main.style.display = "none";
      showVideoSection();
    }, 900);
  });

  // ================= FINAL SCREEN =================

  function showVideoSection() {

    const box = document.getElementById("videoBox");
    box.style.opacity = 1;

    const mainWrap = document.createElement("div");
    mainWrap.className = "mainWrap";
    box.appendChild(mainWrap);

    const mainVideo = document.createElement("video");
    mainVideo.src = "hd.mp4";
    mainVideo.autoplay = true;
    mainVideo.loop = true;
    mainVideo.muted = false;
    mainVideo.className = "mainVideo";

    const textBox = document.createElement("div");
    textBox.className = "textBox";

    mainWrap.appendChild(mainVideo);
    mainWrap.appendChild(textBox);

    startCredits(textBox);

    setTimeout(() => {
      mainWrap.classList.add("show");
    }, 100);

    const extras = [

      // основной hd видео блок (центр)
      { type: "video", src: "video__hd.mp4", rotate: -90,
        desktop: { left: 15, top: -10, width: 180 },
        mobile:  { left: 55, top: 80, width: 80 },
        mobile390:{ left: 90, top: 63, width: 70 }
      },

      // верхняя фотка
      { type: "img", src: "photo__hb.jpg", rotate: 0,
        desktop: { left: 85, top: 9, width: 180 },
        mobile:  { left: 50, top: 25, width: 120 },
        mobile390:{ left: 50, top: 10, width: 90 }
      },

      // нижняя фотка
      { type: "img", src: "photo__hhb.jpg", rotate: 0,
        desktop: { left: 85, top: 83.5, width: 180 },
        mobile:  { left: 50, top: 70, width: 120 },
        mobile390:{ left: 50, top: 90, width: 90, height: 90 }
      },

      // верх 3 видео
      { type: "video", src: "video1.mp4", rotate: -90,
        desktop: { left: 15, top: 65, width: 180 },
        mobile:  { left: 24, top: 5, width: 80 },
        mobile390:{ left: 24, top: 15, width: 70 }
      },
      { type: "video", src: "video2.mp4", rotate: -90,
        desktop: { left: 40, top: 65, width: 180 },
        mobile:  { left: 55, top: 5, width: 80 },
        mobile390:{ left: 57, top: 15, width: 70 }
      },
      { type: "video", src: "video3.mp4", rotate: -90,
        desktop: { left: 65, top: 65, width: 180 },
        mobile:  { left: 85, top: 5, width: 80 },
        mobile390:{ left: 90, top: 15, width: 70 }
      },

      // нижние 3 видео
      { type: "video", src: "video4.mp4", rotate: -90,
        desktop: { left: 40, top: -10, width: 180 },
        mobile:  { left: 24, top: 70, width: 80 },
        mobile390:{ left: 24, top: 63, width: 70 }
      },
      { type: "video", src: "video5.mp4", rotate: -90,
        desktop: { left: 65, top: -10, width: 180 },
        mobile:  { left: 55, top: 80, width: 80 },
        mobile390:{ left: 57, top: 63, width: 70 }
      }

    ];

    extras.forEach((item, index) => {

      const el = item.type === "video"
        ? document.createElement("video")
        : document.createElement("img");

      if (item.type === "video") {
        el.autoplay = true;
        el.loop = true;
        el.muted = true;
      }

      el.src = item.src;
      el.className = "sideMedia";
      el.style.position = "absolute";

      el.dataset.rotate = item.rotate;
      el.dataset.desktop = JSON.stringify(item.desktop);
      el.dataset.mobile = JSON.stringify(item.mobile);
      el.dataset.mobile390 = JSON.stringify(item.mobile390);

      box.appendChild(el);

      setTimeout(() => {
        el.classList.add("show");
      }, 300 + index * 120);
    });

    function applyAdaptive() {

      const w = window.innerWidth;

      const elements = document.querySelectorAll(".sideMedia");

      elements.forEach(el => {

        let settings;

        if (w <= 420) {
          settings = JSON.parse(el.dataset.mobile390);
        }
        else if (w <= 700) {
          settings = JSON.parse(el.dataset.mobile);
        }
        else {
          settings = JSON.parse(el.dataset.desktop);
        }

        el.style.left = settings.left + "%";
        el.style.top = settings.top + "%";
        el.style.width = settings.width + "px";
        el.style.transform = `rotate(${el.dataset.rotate}deg) translate(-50%, -50%)`;
      });

      if (w <= 420) {
        mainVideo.style.width = "200px";
        textBox.style.width = "70%";
        textBox.style.fontSize = "9px";
      }
      else if (w <= 700) {
        mainVideo.style.width = "300px";
        textBox.style.width = "95%";
        textBox.style.fontSize = "16px";
      }
      else {
        mainVideo.style.width = "600px";
        textBox.style.width = "500px";
        textBox.style.fontSize = "20px";
      }
    }

    applyAdaptive();
    window.addEventListener("resize", applyAdaptive);
  }

  // ================= TYPEWRITER =================

  function startCredits(container) {

  const lines = [
    "Во вселенной миллиарды звёзд...",
    "Но сегодня сияет одна.",
    "Твоя.",
    "Продолжай светить ярче всех.",
    "С ДНЁМ РОЖДЕНИЯ ✨"
  ];

  let index = 0;

  // создаём ВСЕ строки заранее (фиксируем структуру)
  const paragraphs = lines.map(() => {
    const p = document.createElement("p");
    p.className = "typeLine";
    container.appendChild(p);
    return p;
  });

  function typeLine() {
    if (index >= lines.length) return;

    let p = paragraphs[index];
    let text = lines[index];
    let char = 0;

    function typeChar() {
      if (char < text.length) {
        p.textContent += text.charAt(char);
        char++;
        const speed = 20 + Math.random() * 40;
        setTimeout(typeChar, speed);
      } else {
        index++;
        setTimeout(typeLine, 800);
      }
    }

    typeChar();
  }

  typeLine();
}

});
