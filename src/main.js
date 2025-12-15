const intro = document.getElementById("intro");
const content = document.getElementById("content");
const gallery = document.getElementById("gallery");
const wrap = document.querySelector(".wrap")

intro.addEventListener("click", () => {
    intro.classList.add("open");
    startSnow(10000);


    // 인트로 끝나고 스크롤 시작되게(원래 네 흐름 유지)
    setTimeout(() => {
        intro.style.display = "none";
        document.querySelector(".wrap")?.classList.remove("hidden");
        window.scrollTo({ top: 0, behavior: "instant" });
    }, 850);
});

/**
 * 필름 프레임 2장씩 한 스프레드에 배치.
 * 마지막은 1장으로 마무리.
 * x,y,w,h,r(회전)는 퍼센트/deg
 */
const SPREADS = [
    {
        headL: "WINTER", headC: "COLLECTION", headR: "01",
        tags: [
            { text: "12.19", x: 8, y: 22 },
            { text: "01", x: 86, y: 58 },
        ],
        films: [
            { src: "./images/01_bouquet.jpg", metaL: "12.19", metaR: "01", x: 52, y: 28, w: 42, h: 54, r: 8 },
            { src: "./images/02_snowbear.jpg", metaL: "01.XX", metaR: "02", x: 10, y: 40, w: 38, h: 50, r: -6 },
        ]
    },
    {
        headL: "WINTER", headC: "COLLECTION", headR: "02",
        tags: [
            { text: "02.XX", x: 10, y: 58 },
            { text: "03", x: 84, y: 18 },
        ],
        films: [
            { src: "./images/03_friedrice.jpg", metaL: "02.XX", metaR: "03", x: 10, y: 30, w: 40, h: 50, r: -7 },
            { src: "./images/04_tteokbokki.jpg", metaL: "02.XX", metaR: "04", x: 54, y: 38, w: 42, h: 54, r: 6 },
        ]
    },
    {
        headL: "WINTER", headC: "COLLECTION", headR: "03",
        tags: [
            { text: "12:19", x: 12, y: 64 },
            { text: "05", x: 84, y: 22 },
        ],
        films: [
            { src: "./images/05_saranghae.jpg", metaL: "12:19", metaR: "05", x: 26, y: 30, w: 46, h: 56, r: -4 },
        ]




    },
    {
        headL: "WINTER", headC: "COLLECTION", headR: "04",
        tags: [
            { text: "01:28", x: 14, y: 20 },
            { text: "06", x: 82, y: 62 },
        ],
        films: [
            { src: "./images/06.jpg", metaL: "01:28", metaR: "06", x: 50, y: 26, w: 42, h: 54, r: 6 },
            { src: "./images/07.jpg", metaL: "DINNER", metaR: "07", x: 8, y: 38, w: 40, h: 52, r: -7 },
        ]
    },
    {
        headL: "WINTER", headC: "COLLECTION", headR: "05",
        tags: [
            { text: "NIGHT", x: 12, y: 64 },
            { text: "08", x: 86, y: 24 },
        ],
        films: [
            { src: "./images/08.jpg", metaL: "NIGHT", metaR: "08", x: 12, y: 28, w: 42, h: 56, r: -5 },
            { src: "./images/09.jpg", metaL: "DINNER", metaR: "09", x: 54, y: 36, w: 42, h: 54, r: 6 },
        ]
    },
    {
        headL: "WINTER", headC: "COLLECTION", headR: "06",
        tags: [
            { text: "LUCKY", x: 18, y: 60 },
            { text: "10", x: 80, y: 22 },
        ],
        films: [
            { src: "./images/10.jpg", metaL: "LUCKY", metaR: "10", x: 26, y: 30, w: 46, h: 56, r: -4 }
        ]
    }
    ,
    {
        headL: "WINTER", headC: "COLLECTION", headR: "07",
        tags: [
            { text: "DINNER", x: 12, y: 22 },
            { text: "11", x: 86, y: 58 },
        ],
        films: [
            { src: "./images/11.jpg", metaL: "DINNER", metaR: "11", x: 52, y: 28, w: 42, h: 54, r: 7 },
            { src: "./images/12.jpg", metaL: "DINNER", metaR: "12", x: 10, y: 40, w: 38, h: 50, r: -6 },
        ]
    }
];

const CAP_KEY = "film_captions_v1";

function loadCaps() {
    try { return JSON.parse(localStorage.getItem(CAP_KEY) || "{}"); }
    catch { return {}; }
}
function saveCaps(obj) {
    localStorage.setItem(CAP_KEY, JSON.stringify(obj));
}
function filmId(src) {
    // src로 고유키 만들기 (파일명만 뽑음)
    return (src || "").split("/").pop(); // 예: "06.jpg"
}

function el(tag, className) {
    const n = document.createElement(tag);
    if (className) n.className = className;
    return n;
}

function makeSpread(sp) {
    const spread = el("section", "spread");

    // 상단 헤더
    const head = el("div", "headline");
    const L = el("span"); L.textContent = sp.headL;
    const C = el("span"); C.textContent = sp.headC;
    const R = el("span"); R.textContent = sp.headR;
    head.append(L, C, R);
    spread.appendChild(head);

    // 태그
    sp.tags.forEach(t => {
        const tag = el("div", "tag");
        tag.textContent = t.text;
        tag.style.left = t.x + "%";
        tag.style.top = t.y + "%";
        spread.appendChild(tag);
    });

    // 필름들
    sp.films.forEach(f => {
        const film = el("div", "film");
        film.style.left = f.x + "%";
        film.style.top = f.y + "%";
        film.style.width = f.w + "%";
        film.style.height = f.h + "%";
        film.style.transform = `rotate(${f.r}deg) translateY(14px)`;

        const mat = el("div", "mat");

        const img = document.createElement("img");
        img.src = f.src;
        img.alt = "";
        img.loading = "lazy";
        img.decoding = "async";
        img.addEventListener("error", () => console.error("이미지 로드 실패:", f.src));

        mat.appendChild(img);
        film.appendChild(mat);

        const stamp = el("div", "stamp");
        const a = el("span"); a.textContent = f.metaL ?? "";
        const b = el("span"); b.textContent = f.metaR ?? "";
        stamp.append(a, b);
        film.appendChild(stamp);

        spread.appendChild(film);
    });

    return spread;
}

// ---- caption overlay (once) ----
const capOverlay = document.createElement("div");
capOverlay.className = "capOverlay";
capOverlay.innerHTML = `
  <div class="capCard" role="dialog" aria-modal="true">
    <div class="capHead">
      <span>WINTER</span><span>SONG NOTE</span><span>EDIT</span>
    </div>
    <div class="capBody">
      <div style="font-size:13px; line-height:1.5; opacity:.82;">
        사진을 눌러 노래로 마음을 남겨.
      </div>
      <label>SONG / LINE</label>
      <input id="capInput" placeholder="예: 백예린 - Square (2017) / ‘…’" />
      <label>LINK (선택)</label>
      <input id="capLink" placeholder="예: https://..." />
    </div>
    <div class="capBtns">
      <button class="secondary" id="capCancel" type="button">CLOSE</button>
      <button id="capSave" type="button">SAVE</button>
    </div>
  </div>
`;
document.body.appendChild(capOverlay);

const capInput = capOverlay.querySelector("#capInput");
const capLink = capOverlay.querySelector("#capLink");
const capCancel = capOverlay.querySelector("#capCancel");
const capSave = capOverlay.querySelector("#capSave");

capCancel.addEventListener("click", () => capOverlay.classList.remove("open"));
capOverlay.addEventListener("click", (e) => { if (e.target === capOverlay) capOverlay.classList.remove("open"); });

let activeFilmKey = null;
let activeCaptionEl = null;


function renderGallery() {
    gallery.innerHTML = ""
    SPREADS.forEach(s => gallery.appendChild(makeSpread(s)));

    // 등장 애니메이션
    const spreads = [...document.querySelectorAll(".spread")];
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) e.target.classList.add("is-visible");
        });
    }, { threshold: 0.18 });
    spreads.forEach(s => io.observe(s));
}

/* ===== 봉투 클릭 → 열림 → 메인 진입 ===== */
intro.addEventListener("click", () => {
    intro.classList.add("open");

    setTimeout(() => {
        intro.style.display = "none";
        content.classList.remove("hidden");
        window.scrollTo({ top: 0, behavior: "instant" }); // 스크롤 시작점
        renderGallery();
    }, 900);
});
const ending = document.getElementById("ending");

if (ending) {
    const endIO = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) ending.classList.add("is-visible");
            const giftEl = document.querySelector(".gift");

            if (giftEl) {
                const hint = document.createElement("div");
                hint.className = "scarf-hint";
                hint.textContent = "TAP";
                ending.appendChild(hint);
            }
        });
    }, { threshold: 0.25 });

    endIO.observe(ending);
}




// ===== SCARF CLICK: 말이 아닌 사랑 오버레이 =====

// 1) 오버레이 DOM (한 번만)
const overlay = document.createElement("div");
overlay.className = "overlay";
overlay.innerHTML = `
  <div class="overlay-card" role="dialog" aria-modal="true">
    <div class="overlay-head">
      <span>WINTER</span>
     
      <span>LOVE</span>
    </div>

    <div class="overlay-body">
    <img class="overlay-img" src="./images/song.jpg" alt="song" loading="lazy" /> <div style="font-size:14px; letter-spacing:.02em; line-height:1.55; opacity:.92; margin-top:10px;"> 기리보이 - 써니데이 (feat. nafla) </div> <div class="pulse" aria-hidden="true"></div> <div style="font-size:12px; letter-spacing:.10em; opacity:.62; margin-bottom:8px;"> </div> <button class="overlay-play" type="button">PLAY</button>
    </div>
  </div>
`;
document.body.appendChild(overlay);

// 2) 오버레이 열고 닫기
function openOverlay() {
    overlay.classList.add("open");
}
function closeOverlay() {
    overlay.classList.remove("open");
}

// 배경 클릭 시 닫기
overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeOverlay();
});

// ESC 닫기
window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeOverlay();
});

// 3) PLAY 버튼 → 유튜브 20:49부터
const playBtn = overlay.querySelector(".overlay-play");
const SONG_URL = "https://www.youtube.com/watch?v=YFXSNFdogok&t=20m49s";

if (playBtn) {
    playBtn.addEventListener("click", () => {
        window.open(SONG_URL, "_blank", "noopener,noreferrer");
    });
}

// 4) 스카프 / 기프트 클릭 (이벤트 위임 — 렌더 타이밍 안전)
document.addEventListener("click", (e) => {
    if (e.target.closest(".scarf") || e.target.closest(".gift")) {
        openOverlay();
    }
});

function startSnow(duration = 3500) {
    // 이미 있으면 다시 만들지 않기
    if (document.querySelector(".snow")) return;

    const snow = document.createElement("div");
    snow.className = "snow";

    const COUNT = 36; // 눈 개수 (적당히)
    for (let i = 0; i < COUNT; i++) {
        const flake = document.createElement("span");
        const size = Math.random() * 4 + 2;
        const left = Math.random() * 100;
        const delay = Math.random() * 2;
        const time = Math.random() * 3 + 3;

        flake.style.width = size + "px";
        flake.style.height = size + "px";
        flake.style.left = left + "vw";
        flake.style.animationDuration = time + "s";
        flake.style.animationDelay = delay + "s";

        snow.appendChild(flake);
    }

    document.body.appendChild(snow);

    // 일정 시간 후 자연스럽게 제거
    setTimeout(() => {
        snow.style.opacity = "0";
        snow.style.transition = "opacity 1.2s ease";
        setTimeout(() => snow.remove(), 1200);
    }, duration);
}

// ===== SCROLL → SNOW AGAIN (상단 회귀 시) =====
let snowActive = false;

window.addEventListener("scroll", () => {
    const y = window.scrollY;

    // 상단 근처 (인트로 감정 구간)
    if (y < 160) {
        if (!snowActive) {
            startSnow(3000);
            snowActive = true;
        }
    } else {
        snowActive = false;
    }
});