/* =========================================================
 *  설정값 - 연락처와 주소가 정해지면 여기만 채우면 됩니다.
 * ========================================================= */
const CONFIG = {
  contact: {
    email: ["drgn_uk", "naver.com"],   // [보안 S-02] 아이디·도메인을 나눠 저장, 화면에서 합쳐 표시
    phone: "",      // 공개 웹이므로 비워두는 것을 권장
    github: "",     // 예: "https://github.com/아이디"
    linkedin: "",   // 예: "https://www.linkedin.com/in/아이디"
    blog: "",       // 예: "https://blog.naver.com/아이디"
  },
  location: {
    name: "경희대학교 국제캠퍼스 멀티미디어교육관",
    address: "경기 용인시 기흥구 덕영대로 1732 (서천동 1)",
    lat: 37.2441216,   // 카카오맵 기준 좌표
    lng: 127.07655002,
  },
  // 카카오 developers 에서 발급받은 JavaScript 키 (페이지 안 지도 표시용, 없으면 길찾기 버튼만 동작)
  // [보안 S-03] JavaScript 키는 공개되는 키이므로, 발급 시 카카오 콘솔에서
  //             "사이트 도메인"을 drgnwook96.github.io 로 반드시 제한할 것. REST/Admin 키는 절대 넣지 말 것.
  KAKAO_JS_KEY: "",
};

/* =========================================================
 *  프로젝트 데이터 (이력서 기반)
 * ========================================================= */
const PROJECTS = [
  { cat: "strategy", title: "EV 스마트 충전 플랫폼 혁신연구센터 중장기 전략 수립", client: "산업통상부 · 한양대학교" },
  { cat: "strategy", title: "미래자동차 부품산업 기본계획 수립", client: "산업통상부 · 한국자동차연구원" },
  { cat: "strategy", title: "전라남도 수소생산클러스터 조성계획 수립", client: "전라남도청 · (재)녹색에너지연구원" },
  { cat: "strategy", title: "에트리홀딩스 중장기 발전계획 수립", client: "과학기술정보통신부 · ETRI" },
  { cat: "strategy", title: "국립 나주 에너지 전문과학관 건립 고도화 기획", client: "중소벤처기업부 · 전남테크노파크" },
  { cat: "performance", title: "규제샌드박스융합신제품인증기술개발사업 성과 조사·분석 및 후속사업 기획", client: "산업통상부 · 한국산업기술기획평가원" },
  { cat: "performance", title: "연구산업 및 학연플랫폼 효과성·효율성 분석을 통한 개선방안 연구", client: "과학기술정보통신부 · 과학기술사업화진흥원" },
  { cat: "survey", title: "에너지인력양성사업 인력수급조사 등 정책기반 구축", client: "기후에너지환경부 · 한국에너지기술평가원" },
  { cat: "survey", title: "에너지혁신벤처 실태조사 관련 자문", client: "기후에너지환경부 · 한국에너지기술평가원" },
  { cat: "survey", title: "철도산업 분류체계 고도화 및 실태조사 방안 연구", client: "과학기술정보통신부 · 한국철도기술연구원" },
  { cat: "survey", title: "국내 시스템반도체 산업 생태계 실태조사 및 상생파운드리 구축 수요 분석", client: "산업통상부 · 한국산업기술기획평가원" },
  { cat: "survey", title: "에너지 인력양성사업 현황 조사, 에너지 클러스터 현황 조사", client: "기후에너지환경부 · 한국에너지기술평가원" },
  { cat: "survey", title: "첨단에너지 분야 기술인력 수요변화 실태조사", client: "과학기술정책연구원(STEPI)" },
  { cat: "valuation", title: "B4C 세라믹 기술 특허 분석", client: "(주)삼양컴텍" },
  { cat: "valuation", title: "페이스메이커 시스템 연구과제 기술가치평가 및 사업화 타당성 분석 (B/C 분석)", client: "(주)래도" },
];
const CAT_LABEL = {
  strategy: "전략·계획 수립",
  survey: "실태조사·분류체계",
  performance: "성과분석",
  valuation: "기술가치·특허",
};

/* ---------- [보안 S-05] HTML 이스케이프: 화면에 넣는 데이터는 모두 이 함수를 거침 ---------- */
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]
  ));
}

/* ---------- 아이콘 (코드에 고정된 SVG, 외부 입력 아님) ---------- */
const SVG = (paths) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths}</svg>`;
const CAT_ICON = {
  strategy: SVG('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/><path d="M12 3V1M21 12h2"/>'),
  survey: SVG('<rect x="4" y="3" width="13" height="18" rx="2"/><path d="M8 8h5M8 12h3"/><circle cx="16" cy="15" r="3.5"/><path d="M18.5 17.5 21 20"/>'),
  performance: SVG('<path d="M3 20h18"/><path d="M4 16l5-5 4 3 7-8"/><path d="M15 6h5v5"/>'),
  valuation: SVG('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'),
};
const CONTACT_ICON = {
  email: SVG('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  phone: SVG('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
  github: SVG('<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>'),
  linkedin: SVG('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>'),
  blog: SVG('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'),
};

/* ---------- 프로젝트 렌더링 + 필터 ---------- */
const grid = document.getElementById("projectGrid");
function renderProjects(filter = "all") {
  grid.innerHTML = PROJECTS.filter(p => filter === "all" || p.cat === filter)
    .map(p => `
      <article class="project" data-cat="${esc(p.cat)}">
        <div class="project-head">
          <span class="project-ic">${CAT_ICON[p.cat] || ""}</span>
          <span class="cat">${esc(CAT_LABEL[p.cat])}</span>
        </div>
        <h3>${esc(p.title)}</h3>
        <p class="client">${esc(p.client)}</p>
      </article>`).join("");
}
renderProjects();
document.getElementById("filters").addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  document.querySelectorAll("#filters button").forEach(b => b.classList.toggle("active", b === btn));
  renderProjects(btn.dataset.filter);
});

/* ---------- 연락처 ---------- */
const c = CONFIG.contact;
// [보안 S-02] 이메일은 HTML 원문에 통째로 두지 않고 화면에서 조립 (단순 수집 봇 대응)
const email = Array.isArray(c.email) ? c.email.join("@") : c.email;
// [보안 S-04] 외부 링크는 https 만 허용
const safeUrl = (u) => (/^https:\/\//i.test(u || "") ? u : "");
const contacts = [
  { key: "email", label: "Email", value: email, href: email && `mailto:${email}` },
  { key: "phone", label: "Phone", value: c.phone, href: c.phone && `tel:${c.phone.replace(/[^0-9+]/g, "")}` },
  { key: "github", label: "GitHub", value: safeUrl(c.github), href: safeUrl(c.github), external: true },
  { key: "linkedin", label: "LinkedIn", value: safeUrl(c.linkedin), href: safeUrl(c.linkedin), external: true },
  { key: "blog", label: "Blog", value: safeUrl(c.blog), href: safeUrl(c.blog), external: true },
];
const filled = contacts.filter(x => x.value);
const shown = filled.length ? filled : contacts.slice(0, 3);
document.getElementById("contactGrid").innerHTML = shown.map(x => {
  const attrs = !x.value ? "" :
    `href="${esc(x.href)}"` + (x.external ? ' target="_blank" rel="noopener noreferrer"' : "");
  return `
  <a class="contact-item ${x.value ? "" : "pending"}" ${attrs}>
    <span class="ic">${CONTACT_ICON[x.key]}</span>
    <span><small>${esc(x.label)}</small><b>${esc(x.value || "추후 공개 예정")}</b></span>
  </a>`;
}).join("");

/* ---------- 찾아오는 길 (카카오 / 네이버 길찾기) ---------- */
const loc = CONFIG.location;
if (loc.name) {
  document.getElementById("placeName").textContent = loc.name;
  if (loc.address) document.getElementById("placeAddr").textContent = loc.address;

  const kakao = document.getElementById("kakaoRoute");
  const naver = document.getElementById("naverRoute");
  const name = encodeURIComponent(loc.name);

  if (loc.lat && loc.lng) {
    // 카카오맵: 목적지 지정 길찾기
    kakao.href = `https://map.kakao.com/link/to/${name},${loc.lat},${loc.lng}`;
    // 네이버 지도: 목적지 지정 길찾기 (대중교통). 새 네이버 지도는 웹 메르카토르(EPSG:3857) 좌표를 사용
    const R = 20037508.34;
    const x = (loc.lng * R / 180).toFixed(2);
    const y = (Math.log(Math.tan((90 + loc.lat) * Math.PI / 360)) / (Math.PI / 180) * R / 180).toFixed(2);
    naver.href = `https://map.naver.com/p/directions/-/${x},${y},${name},,ADDRESS_POI/-/transit`;
  } else {
    // 좌표가 없으면 장소명 검색으로 대체
    kakao.href = `https://map.kakao.com/link/search/${name}`;
    naver.href = `https://map.naver.com/p/search/${name}`;
  }
  kakao.classList.remove("disabled");
  naver.classList.remove("disabled");

  // 카카오 지도 임베드 (키 + 좌표가 있을 때). 키가 없으면 지도 칸을 숨기고 길찾기 카드만 보여줌
  if (!CONFIG.KAKAO_JS_KEY) {
    document.getElementById("map").remove();
    document.querySelector(".location-wrap").classList.add("no-map");
  } else if (loc.lat && loc.lng) {
    const s = document.createElement("script");
    s.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${CONFIG.KAKAO_JS_KEY}&autoload=false`;
    s.onload = () => kakao_maps_init();
    document.head.appendChild(s);
  }
}
function kakao_maps_init() {
  window.kakao.maps.load(() => {
    const el = document.getElementById("map");
    el.innerHTML = "";
    const pos = new kakao.maps.LatLng(loc.lat, loc.lng);
    const map = new kakao.maps.Map(el, { center: pos, level: 3 });
    const marker = new kakao.maps.Marker({ position: pos, map });
    new kakao.maps.InfoWindow({ content: `<div style="padding:6px 10px;font-size:13px;color:#111">${esc(loc.name)}</div>` }).open(map, marker);
  });
}

/* ---------- 밝게 / 어둡게 전환 ---------- */
const themeBtn = document.getElementById("themeToggle");
function applyTheme(mode) {
  document.documentElement.setAttribute("data-theme", mode);
  themeBtn.setAttribute("aria-label", mode === "dark" ? "밝은 화면으로 전환" : "어두운 화면으로 전환");
}
applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
themeBtn.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) { /* 저장 불가 시 이번 방문에만 적용 */ }
});

/* ---------- 내비게이션 ---------- */
const nav = document.getElementById("nav");
const navLinks = document.getElementById("navLinks");
document.getElementById("navToggle").addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.addEventListener("click", e => { if (e.target.tagName === "A") navLinks.classList.remove("open"); });
window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 10));

// 현재 섹션 하이라이트
const sections = [...document.querySelectorAll("section[id]")];
const linkMap = Object.fromEntries([...navLinks.querySelectorAll("a")].map(a => [a.getAttribute("href").slice(1), a]));
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    Object.values(linkMap).forEach(a => a.classList.remove("active"));
    if (linkMap[en.target.id]) linkMap[en.target.id].classList.add("active");
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => sectionObserver.observe(s));

/* ---------- 스크롤 등장 애니메이션 + 숫자 카운트 ---------- */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("visible");
    revealObs.unobserve(en.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));

document.querySelectorAll("[data-count]").forEach(el => {
  const target = +el.dataset.count;
  let n = 0;
  const step = () => { n++; el.textContent = n; if (n < target) setTimeout(step, 1000 / target); };
  setTimeout(step, 400);
});
