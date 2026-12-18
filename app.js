/* ==========================================================================
   Allen & Josh — Saturday Noon-to-Night Taipei Guide Controller
   Clean, zero-homework visual menu (Chinese toggle + YouTube 49:30 player)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.SAT_TRIP_DATA;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderNingxiaAnchor(item) {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.mapQuery)}`;
    const sentencesHtml = item.sentences
      .map(
        (s) => `
      <p class="bi-sent">
        <span class="en">${esc(s.en)}</span>
        <span class="zh">${esc(s.zh)}</span>
      </p>`
      )
      .join("");

    return `
      <article class="feature-card anchor-feature-card">
        <div class="feature-media">
          <img src="${esc(item.image)}" alt="${esc(item.name)} (${esc(item.nameZh)})" />
          <div class="media-badges">
            <span class="media-pill ${esc(item.badgeStyle)}">${esc(item.badgeTop)}</span>
            <span class="media-pill pill-area">📍 ${esc(item.area)}</span>
          </div>
        </div>

        <div class="feature-body">
          <div class="badge-row">
            <span class="badge badge-anchor">${esc(item.categoryLabel)} · ${esc(item.categoryLabelZh)}</span>
          </div>

          <h3>
            ${esc(item.name)}
            <span class="zh">${esc(item.nameZh)}</span>
          </h3>

          <div class="card-desc">${sentencesHtml}</div>

          <div class="card-meta">
            <div class="meta-item">
              <span class="meta-icon" aria-hidden="true">🕒</span>
              <div class="meta-text">
                <span class="en">${esc(item.hours.en)}</span>
                <span class="zh">${esc(item.hours.zh)}</span>
              </div>
            </div>
            <div class="meta-item">
              <span class="meta-icon" aria-hidden="true">📍</span>
              <div class="meta-text">
                <span class="en">${esc(item.address.en)}</span>
                <span class="zh">${esc(item.address.zh)}</span>
              </div>
            </div>
            <div class="meta-item">
              <span class="meta-icon" aria-hidden="true">💵</span>
              <div class="meta-text">
                <span class="en">${esc(item.budget.en)}</span>
                <span class="zh">${esc(item.budget.zh)}</span>
              </div>
            </div>
            <div class="meta-item meta-tip">
              <span class="meta-icon" aria-hidden="true">💡</span>
              <div class="meta-text">
                <span class="en">${esc(item.tip.en)}</span>
                <span class="zh">${esc(item.tip.zh)}</span>
              </div>
            </div>
          </div>

          <div class="card-actions">
            <a class="map-link map-link-full" href="${mapsUrl}" target="_blank" rel="noopener noreferrer" title="Open Google Maps & Photos">
              <span>📸 Open in Google Maps &amp; Photos<span class="zh">開啟 Google 地圖與實景照片</span></span>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function renderCardHTML(item) {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.mapQuery)}`;

    const sentencesHtml = item.sentences
      .map(
        (s) => `
      <p class="bi-sent">
        <span class="en">${esc(s.en)}</span>
        <span class="zh">${esc(s.zh)}</span>
      </p>`
      )
      .join("");

    return `
      <article class="card ${item.anchor ? "is-anchor" : ""}" data-id="${esc(item.id)}">
        <div class="card-media">
          <img src="${esc(item.image)}" alt="${esc(item.name)} (${esc(item.nameZh)})" loading="lazy" decoding="async" />
          <div class="media-badges">
            <span class="media-pill ${esc(item.badgeStyle || "pill-area")}">${esc(item.badgeTop)}</span>
            <span class="media-pill pill-area">📍 ${esc(item.area)}</span>
          </div>
        </div>

        <div class="card-body">
          <div class="badge-row">
            <span class="badge ${item.group === "stinkyTofu" ? "badge-indoor-clean" : "badge-cat"}">${esc(item.categoryLabel)} · ${esc(item.categoryLabelZh)}</span>
          </div>

          <div class="card-title-block">
            <h3>
              ${esc(item.name)}
              <span class="zh">${esc(item.nameZh)}</span>
            </h3>
          </div>

          <div class="card-desc">${sentencesHtml}</div>

          <div class="card-meta">
            <div class="meta-item">
              <span class="meta-icon" aria-hidden="true">🕒</span>
              <div class="meta-text">
                <span class="en">${esc(item.hours.en)}</span>
                <span class="zh">${esc(item.hours.zh)}</span>
              </div>
            </div>
            <div class="meta-item">
              <span class="meta-icon" aria-hidden="true">⏳</span>
              <div class="meta-text">
                <span class="en">${esc(item.wait.en)}</span>
                <span class="zh">${esc(item.wait.zh)}</span>
              </div>
            </div>
            <div class="meta-item">
              <span class="meta-icon" aria-hidden="true">📍</span>
              <div class="meta-text">
                <span class="en">${esc(item.address.en)}</span>
                <span class="zh">${esc(item.address.zh)}</span>
              </div>
            </div>
            <div class="meta-item">
              <span class="meta-icon" aria-hidden="true">💵</span>
              <div class="meta-text">
                <span class="en">${esc(item.budget.en)}</span>
                <span class="zh">${esc(item.budget.zh)}</span>
              </div>
            </div>
            <div class="meta-item meta-tip">
              <span class="meta-icon" aria-hidden="true">💡</span>
              <div class="meta-text">
                <span class="en">${esc(item.tip.en)}</span>
                <span class="zh">${esc(item.tip.zh)}</span>
              </div>
            </div>
          </div>

          <div class="card-actions">
            <a class="map-link map-link-full" href="${mapsUrl}" target="_blank" rel="noopener noreferrer" title="Open Google Maps & Photos">
              <span>📸 Open in Google Maps &amp; Photos<span class="zh">開啟 Google 地圖與實景照片</span></span>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function renderAll() {
    const ningxiaEl = document.getElementById("ningxia-anchor");
    if (ningxiaEl && DATA.ningxiaAnchor) {
      ningxiaEl.innerHTML = renderNingxiaAnchor(DATA.ningxiaAnchor);
    }

    const lists = [
      ["icecream-container", DATA.iceCreamList],
      ["pancake-container", DATA.pancakeList],
      ["tofu-container", DATA.stinkyTofuList],
      ["footsoak-container", DATA.footSoakList]
    ];

    lists.forEach(([elId, list]) => {
      const el = document.getElementById(elId);
      if (el) el.innerHTML = list.map(renderCardHTML).join("");
    });
  }

  function bindEvents() {
    // Chinese contrast toggle
    const zhBtn = document.getElementById("zh-toggle-btn");
    const zhLabel = document.getElementById("zh-toggle-label");
    if (zhBtn && zhLabel) {
      zhBtn.addEventListener("click", () => {
        const isSubtle = document.body.classList.toggle("zh-subtle");
        zhBtn.setAttribute("aria-pressed", isSubtle ? "true" : "false");
        zhLabel.textContent = isSubtle ? "Chinese: Subtle" : "Chinese: Clear";
      });
    }

    // YouTube 49:30 Inline Player Toggle
    const ytToggleBtn = document.getElementById("toggle-yt-embed-btn");
    const ytWrap = document.getElementById("yt-embed-wrap");
    if (ytToggleBtn && ytWrap) {
      ytToggleBtn.addEventListener("click", () => {
        const willOpen = !ytWrap.classList.contains("open");
        if (willOpen) {
          ytWrap.innerHTML =
            '<iframe src="https://www.youtube.com/embed/lfiGIXJHxSc?start=2970&autoplay=1&rel=0" title="Taipei Foot Soak Reference Video at 49:30" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
          ytWrap.classList.add("open");
          ytToggleBtn.textContent = "✕ Close Player";
        } else {
          ytWrap.classList.remove("open");
          ytWrap.innerHTML = "";
          ytToggleBtn.textContent = "📺 Play Here (49:30)";
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderAll();
    bindEvents();
  });
})();
