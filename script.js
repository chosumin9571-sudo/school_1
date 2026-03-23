const STORAGE_KEY = "vanilla.bookmarks";

const opportunities = [
  {
    id: "lk-001",
    title: "2026 상반기 IT 인재 장학금",
    category: "장학금",
    organization: "ABC재단",
    source: "링커리어",
    sourceUrl: "https://linkareer.com/",
    applyFormUrl: "https://linkareer.com/",
    sourceCollectedAt: "2026-03-17T09:30:00+09:00",
    status: "모집중",
    startDate: "2026-03-10",
    endDate: "2026-04-05",
    region: "서울",
    isOnline: true,
    target: ["3학년 이상", "이공계"],
    benefits: "학기당 250만원 지원",
    tags: ["IT", "장학금"],
    posterImageUrl: "https://dummyimage.com/800x1100/e6f0ff/1d4ed8&text=링커리어+장학금",
  },
  {
    id: "cp-001",
    title: "브랜드 마케터 대학생 서포터즈 8기",
    category: "대외활동",
    organization: "브랜드랩",
    source: "캠퍼스픽",
    sourceUrl: "https://www.campuspick.com/contest",
    applyFormUrl: "https://www.campuspick.com/contest",
    sourceCollectedAt: "2026-03-18T08:10:00+09:00",
    status: "마감임박",
    startDate: "2026-03-01",
    endDate: "2026-03-21",
    region: "온라인",
    isOnline: true,
    target: ["전학년", "콘텐츠 제작 가능자"],
    benefits: "활동비 월 20만원, 수료증 발급",
    tags: ["마케팅", "대외활동"],
    posterImageUrl: "https://dummyimage.com/800x1100/ebf5ff/2563eb&text=캠퍼스픽+대외활동",
  },
  {
    id: "tg-001",
    title: "2026 친환경 아이디어 공모전",
    category: "대외활동",
    organization: "그린코리아",
    source: "씽굿",
    sourceUrl: "https://www.thinkcontest.com/mthinkgood/contest/index.do",
    applyFormUrl: "https://www.thinkcontest.com/mthinkgood/contest/index.do",
    sourceCollectedAt: "2026-03-16T17:40:00+09:00",
    status: "모집중",
    startDate: "2026-02-20",
    endDate: "2026-04-30",
    region: "전국",
    isOnline: true,
    target: ["대학생", "휴학생 포함"],
    benefits: "총 상금 1000만원",
    tags: ["아이디어", "환경", "대외활동"],
    posterImageUrl: "https://dummyimage.com/800x1100/e9fff3/15803d&text=씽굿+공모전",
  },
  {
    id: "ds-001",
    title: "지역 인재 육성 생활비 장학금",
    category: "장학금",
    organization: "드림재단",
    source: "드림스폰",
    sourceUrl: "https://www.dreamspon.com/scholarship/list.html",
    applyFormUrl: "https://www.dreamspon.com/scholarship/list.html",
    sourceCollectedAt: "2026-03-15T12:20:00+09:00",
    status: "모집중",
    startDate: "2026-03-12",
    endDate: "2026-04-12",
    region: "경기",
    isOnline: false,
    target: ["2학년 이상", "소득기준 충족"],
    benefits: "월 40만원 생활비 지원",
    tags: ["장학금", "생활비"],
    posterImageUrl: "https://dummyimage.com/800x1100/f5edff/7c3aed&text=드림스폰+장학금",
  },
  {
    id: "ss-001",
    title: "데이터 분석 동아리 연합 프로젝트",
    category: "대외활동",
    organization: "데이터허브",
    source: "슥삭",
    sourceUrl: "https://www.ssgsag.kr/activity",
    applyFormUrl: "https://www.ssgsag.kr/activity",
    sourceCollectedAt: "2026-03-18T09:00:00+09:00",
    status: "모집중",
    startDate: "2026-03-18",
    endDate: "2026-04-03",
    region: "서울",
    isOnline: false,
    target: ["전학년", "주 1회 오프라인 참석 가능"],
    benefits: "실무 멘토링, 우수팀 시상",
    tags: ["데이터", "대외활동"],
    posterImageUrl: "https://dummyimage.com/800x1100/e0f2fe/0f766e&text=슥삭+대외활동",
  },
  {
    id: "wv-001",
    title: "글로벌 청년 리더십 캠프",
    category: "대외활동",
    organization: "유스포럼",
    source: "위비티",
    sourceUrl: "https://www.wevity.com/",
    applyFormUrl: "https://www.wevity.com/",
    sourceCollectedAt: "2026-03-17T19:10:00+09:00",
    status: "마감임박",
    startDate: "2026-03-05",
    endDate: "2026-03-22",
    region: "부산",
    isOnline: false,
    target: ["대학생", "영어 의사소통 가능"],
    benefits: "참가비 전액 지원, 수료증 발급",
    tags: ["리더십", "대외활동"],
    posterImageUrl: "https://dummyimage.com/800x1100/eff6ff/1e3a8a&text=위비티+대외활동",
  },
];

let page = "all";
let bookmarks = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));

const cardsEl = document.getElementById("cards");
const countEl = document.getElementById("count");
const keywordEl = document.getElementById("keyword");
const statusEl = document.getElementById("status");
const modalEl = document.getElementById("modal");
const closeModalEl = document.getElementById("closeModal");

function dday(dateStr) {
  const t = new Date();
  const d = new Date(dateStr);
  t.setHours(0, 0, 0, 0);
  d.setHours(0, 0, 0, 0);
  return Math.ceil((d.getTime() - t.getTime()) / 86400000);
}

function dLabel(v) {
  if (v < 0) return "마감";
  if (v === 0) return "D-Day";
  return `D-${v}`;
}

function getFiltered() {
  const keyword = keywordEl.value.trim().toLowerCase();
  const status = statusEl.value;

  return opportunities
    .filter((item) => {
      if (page === "scholarships" && item.category !== "장학금") return false;
      if (page === "activities" && item.category !== "대외활동") return false;
      if (page === "bookmarks" && !bookmarks.has(item.id)) return false;
      return true;
    })
    .filter((item) => {
      if (!keyword) return true;
      return (
        item.title.toLowerCase().includes(keyword) ||
        item.organization.toLowerCase().includes(keyword) ||
        item.tags.some((v) => v.toLowerCase().includes(keyword))
      );
    })
    .filter((item) => status === "전체" || item.status === status)
    .sort((a, b) => dday(a.endDate) - dday(b.endDate));
}

function render() {
  const items = getFiltered();
  countEl.textContent = `결과 ${items.length}건`;

  cardsEl.innerHTML = items
    .map((item) => {
      const isBookmarked = bookmarks.has(item.id);
      return `
      <article class="card glass-soft" data-id="${item.id}">
        <div class="card-top">
          <span class="badge category">${item.category}</span>
          <div style="display:flex;gap:8px;align-items:center">
            <span class="badge dday">${dLabel(dday(item.endDate))}</span>
            <button class="bookmark ${isBookmarked ? "active" : ""}" data-bookmark="${item.id}">
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"
                  fill="${isBookmarked ? "currentColor" : "none"}"
                  stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
        <h3 class="title">${item.title}</h3>
        <p class="org">${item.organization}</p>
        <p class="desc">마감: ${item.endDate}</p>
        <p class="desc">지역/형태: ${item.region}${item.isOnline ? " · 온라인 가능" : ""}</p>
        <p class="desc">혜택: ${item.benefits}</p>
        <div class="card-bottom">
          <span class="badge source">${item.source}</span>
        </div>
      </article>`;
    })
    .join("");
}

function openModal(item) {
  document.getElementById("mSource").textContent = item.source;
  document.getElementById("mTitle").textContent = item.title;
  const poster = document.getElementById("mPoster");
  poster.src = item.posterImageUrl || "";
  poster.style.display = item.posterImageUrl ? "block" : "none";
  document.getElementById("mInfo").innerHTML = `
    <p><b>기관:</b> ${item.organization}</p>
    <p><b>카테고리:</b> ${item.category}</p>
    <p><b>모집기간:</b> ${item.startDate} ~ ${item.endDate} (${dLabel(dday(item.endDate))})</p>
    <p><b>지원대상:</b> ${item.target.join(", ")}</p>
    <p><b>혜택:</b> ${item.benefits}</p>
  `;
  document.getElementById("mApply").href = item.applyFormUrl || item.sourceUrl;
  document.getElementById("mSourceLink").href = item.sourceUrl;
  modalEl.classList.remove("hidden");
}

function bindEvents() {
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      page = tab.dataset.page;
      document.querySelectorAll(".tab").forEach((v) => v.classList.remove("active"));
      tab.classList.add("active");
      render();
    });
  });

  keywordEl.addEventListener("input", render);
  statusEl.addEventListener("change", render);

  cardsEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-bookmark]");
    if (b) {
      const id = b.dataset.bookmark;
      if (bookmarks.has(id)) bookmarks.delete(id);
      else bookmarks.add(id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(bookmarks)));
      render();
      return;
    }
    const card = e.target.closest(".card");
    if (!card) return;
    const item = opportunities.find((v) => v.id === card.dataset.id);
    if (item) openModal(item);
  });

  closeModalEl.addEventListener("click", () => modalEl.classList.add("hidden"));
  modalEl.addEventListener("click", (e) => {
    if (e.target.dataset.close) modalEl.classList.add("hidden");
  });
}

bindEvents();
render();
