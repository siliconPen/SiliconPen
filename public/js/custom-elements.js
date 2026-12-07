class SPLab extends HTMLElement {
  connectedCallback() {
    this._title = this.getAttribute("title") || "Interactive Hardware Lab";
    this._subtitle = this.getAttribute("subtitle") || "";
    this._image = this.getAttribute("image") || "";
    this._link = this.getAttribute("link") || "";
    this._button = this.getAttribute("button") || "";
    this._mode = this.getAttribute("mode") || "preview";
    this._height = this.getAttribute("height") || "500px";

    const wokwiAttr = this.getAttribute("wokwi") || this.getAttribute("wokwi-id") || "";
    const tcAttr = this.getAttribute("tinkercad") || this.getAttribute("tinkercad-id") || "";
    const embedAttr = this.getAttribute("embed") || "";

    // Cache initial innerHTML description before replacing innerHTML
    if (this._desc === undefined) {
      this._desc = this.innerHTML.trim();
    }

    this._platform = "generic";
    this._platformName = "Hardware Lab";
    this._embedUrl = "";
    this._openLink = this._link;
    this._buttonText = this._button;

    // Detect Wokwi
    if (wokwiAttr || (this._link && this._link.includes("wokwi.com"))) {
      this._platform = "wokwi";
      this._platformName = "Wokwi Live";
      const rawWokwi = wokwiAttr || this._link;
      const match = rawWokwi.match(/(\d{6,})/);
      const id = match ? match[1] : "";
      if (id) {
        this._embedUrl = `https://wokwi.com/projects/${id}?embed=1`;
        if (!this._openLink) this._openLink = `https://wokwi.com/projects/${id}`;
      }
      if (!this._buttonText) this._buttonText = "Open in Wokwi";
    }
    // Detect Tinkercad
    else if (tcAttr || (this._link && this._link.includes("tinkercad.com"))) {
      this._platform = "tinkercad";
      this._platformName = "Tinkercad";
      const rawTc = tcAttr || this._link;
      const match = rawTc.match(/tinkercad\.com\/(?:things|embed)\/([a-zA-Z0-9_-]+)/);
      const fullSlug = match ? match[1] : rawTc;
      const id = fullSlug.includes("-") ? fullSlug.split("-")[0] : fullSlug;
      if (id) {
        this._embedUrl = `https://www.tinkercad.com/embed/${id}?edit=#`;
        if (!this._openLink) this._openLink = `https://www.tinkercad.com/things/${fullSlug}`;
      }
      if (!this._buttonText) this._buttonText = "Open in Tinkercad";
    }

    // Direct embed attribute override
    if (embedAttr) {
      this._embedUrl = embedAttr;
      if (embedAttr.includes("wokwi.com")) {
        this._platform = "wokwi";
        this._platformName = "Wokwi Live";
      } else if (embedAttr.includes("tinkercad.com")) {
        this._platform = "tinkercad";
        this._platformName = "Tinkercad";
      }
    }

    if (!this._buttonText) {
      this._buttonText = "Open Simulation";
    }

    if (this._mode === "live" && this._embedUrl) {
      this.renderLive();
    } else {
      this.renderPreview();
    }
  }

  renderPreview() {
    const canEmbed = Boolean(this._embedUrl);
    let badgeText = "🧪 INTERACTIVE LAB";
    if (this._platform === "wokwi") badgeText = "⚡ WOKWI SIMULATOR";
    else if (this._platform === "tinkercad") badgeText = "⚡ TINKERCAD LAB";

    this.innerHTML = `
      <div class="sp-lab-box sp-lab-card" data-platform="${this._platform}">
        <div class="sp-lab-header">
          <span class="sp-lab-badge ${this._platform}">
            <span class="sp-lab-dot"></span>
            ${badgeText}
          </span>
          ${canEmbed ? '<span class="sp-lab-ready-tag">● Live Simulation Ready</span>' : ''}
        </div>

        <div class="sp-lab-grid ${!this._image ? 'sp-lab-no-image' : ''}">
          ${this._image ? `
            <div class="sp-lab-thumb-wrap ${canEmbed ? 'is-clickable' : ''}">
              <img src="${this._image}" alt="${this._title}" loading="lazy" />
              ${canEmbed ? `
                <div class="sp-lab-play-overlay">
                  <div class="sp-lab-play-btn">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                      <polygon points="6,3 20,12 6,21" />
                    </svg>
                  </div>
                  <span class="sp-lab-play-caption">Launch Simulator</span>
                </div>
              ` : ''}
            </div>
          ` : ''}

          <div class="sp-lab-info">
            <h3 class="sp-lab-title">${this._title}</h3>
            ${this._subtitle ? `<div class="sp-lab-subtitle">${this._subtitle}</div>` : ''}
            ${this._desc ? `<div class="sp-lab-desc">${this._desc}</div>` : ''}

            <div class="sp-lab-actions">
              ${canEmbed ? `
                <button type="button" class="sp-lab-btn sp-lab-btn-run">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                    <polygon points="6,3 20,12 6,21" />
                  </svg>
                  <span>Run Live Simulation</span>
                </button>
              ` : ''}

              ${this._openLink ? `
                <a class="sp-lab-btn sp-lab-btn-ext" href="${this._openLink}" target="_blank" rel="noopener noreferrer">
                  <span>${this._buttonText}</span>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </a>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;

    if (canEmbed) {
      const runBtn = this.querySelector(".sp-lab-btn-run");
      if (runBtn) {
        runBtn.addEventListener("click", () => this.renderLive());
      }
      const thumb = this.querySelector(".sp-lab-thumb-wrap.is-clickable");
      if (thumb) {
        thumb.addEventListener("click", () => this.renderLive());
      }
    }
  }

  renderLive() {
    this.innerHTML = `
      <div class="sp-lab-box sp-lab-workbench" data-platform="${this._platform}">
        <div class="sp-lab-wb-toolbar">
          <div class="sp-lab-wb-status">
            <span class="sp-lab-dot pulse"></span>
            <span class="sp-lab-wb-platform">${this._platformName}</span>
            <span class="sp-lab-wb-sep">/</span>
            <span class="sp-lab-wb-title">${this._title}</span>
          </div>

          <div class="sp-lab-wb-controls">
            <button type="button" class="sp-lab-tool-btn sp-lab-fs-toggle" title="Toggle Fullscreen" aria-label="Toggle Fullscreen">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
              </svg>
              <span class="fs-text">Fullscreen</span>
            </button>

            ${this._openLink ? `
              <a href="${this._openLink}" target="_blank" rel="noopener noreferrer" class="sp-lab-tool-btn" title="Open in new window">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
                <span>Pop Out</span>
              </a>
            ` : ''}

            <button type="button" class="sp-lab-tool-btn sp-lab-close-btn" title="Close Simulation" aria-label="Close Simulation">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
              <span>Exit</span>
            </button>
          </div>
        </div>

        <div class="sp-lab-wb-frame-wrapper" style="height: ${this._height};">
          <div class="sp-lab-wb-loader">
            <div class="sp-lab-spinner"></div>
            <div class="sp-lab-loader-text">Loading ${this._platformName} Virtual Lab...</div>
          </div>
          <iframe
            src="${this._embedUrl}"
            title="${this._title} Simulation"
            allow="fullscreen; autoplay; clipboard-write; encrypted-media; camera; microphone"
            loading="lazy"
            frameborder="0"
          ></iframe>
        </div>

        <div class="sp-lab-wb-footer">
          <span class="sp-lab-wb-tip">
            💡 <strong>Live Interactive Workbench:</strong> You can click components, flip switches, and edit code in real time. Click <em>Fullscreen</em> for a full-window circuit breadboard.
          </span>
        </div>
      </div>
    `;

    const wb = this.querySelector(".sp-lab-workbench");
    const loader = this.querySelector(".sp-lab-wb-loader");
    const iframe = this.querySelector("iframe");
    const fsBtn = this.querySelector(".sp-lab-fs-toggle");
    const fsText = this.querySelector(".fs-text");
    const closeBtn = this.querySelector(".sp-lab-close-btn");

    if (iframe && loader) {
      iframe.addEventListener("load", () => {
        loader.classList.add("hidden");
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        if (document.fullscreenElement) {
          if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
        }
        this.renderPreview();
      });
    }

    if (fsBtn && wb) {
      fsBtn.addEventListener("click", () => {
        if (!document.fullscreenElement) {
          const req = wb.requestFullscreen || wb.webkitRequestFullscreen;
          if (req) req.call(wb).catch(() => {});
        } else {
          const exit = document.exitFullscreen || document.webkitExitFullscreen;
          if (exit) exit.call(document).catch(() => {});
        }
      });

      const handleFullscreenChange = () => {
        const isFs = Boolean(document.fullscreenElement);
        wb.classList.toggle("is-fullscreen", isFs);
        if (fsText) {
          fsText.textContent = isFs ? "Exit Fullscreen" : "Fullscreen";
        }
      };

      document.addEventListener("fullscreenchange", handleFullscreenChange);
    }
  }
}

customElements.define("sp-lab", SPLab);

class SPVideo extends HTMLElement {
  connectedCallback() {
    const src = this.getAttribute("src");
    const title = this.getAttribute("title") || "Embedded video";
    const caption = this.getAttribute("caption");

    if (!src) {
      console.warn("<sp-video> requires a src attribute");
      return;
    }

    this.innerHTML = `
      <div class="sp-video-embed">
        <iframe
          src="${src}"
          title="${title}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen>
        </iframe>
      </div>
      ${caption ? `<div class="sp-video-caption">${caption}</div>` : ""}
    `;
  }
}

customElements.define("sp-video", SPVideo);

class SPCheckpoint extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="sp-checkpoint-box">
        <div class="sp-checkpoint-title">Checkpoint</div>
        <div>${this.innerHTML}</div>
      </div>
    `;
  }
}
customElements.define("sp-checkpoint", SPCheckpoint);

class SPQuiz extends HTMLElement {
  connectedCallback() {
    const title = this.getAttribute("title") || "Quick Quiz";
    const questions = this.querySelectorAll("sp-q");

    let total = questions.length;
    let score = 0;
    let answered = 0;

    this.innerHTML = `
      <div class="sp-quiz-box">
        <div class="sp-quiz-title">${title}</div>
        <div class="sp-quiz-questions"></div>
        <div class="sp-quiz-result"></div>
      </div>
    `;

    const container = this.querySelector(".sp-quiz-questions");
    const resultEl = this.querySelector(".sp-quiz-result");

    questions.forEach((qEl, qi) => {
      const question = qEl.querySelector("q").innerText;
      const options = qEl.querySelectorAll("o");

      const qDiv = document.createElement("div");
      qDiv.className = "sp-question";
      qDiv.innerHTML = `<strong>${qi + 1}. ${question}</strong>`;

      const optsDiv = document.createElement("div");
      optsDiv.className = "sp-options";

      options.forEach(o => {
        const btn = document.createElement("button");
        btn.textContent = o.innerText;
        const isCorrect = o.hasAttribute("correct");
        if (isCorrect) {
          btn.dataset.correct = "true";
        }

        btn.onclick = () => {
          if (btn.disabled) return;
          answered++;

          if (isCorrect) {
            btn.classList.add("correct");
            score++;
          } else {
            btn.classList.add("wrong");
          }

          optsDiv.querySelectorAll("button").forEach(b => b.disabled = true);

          if (answered === total) {
            container.querySelectorAll('button[data-correct="true"]').forEach(b => b.classList.add("correct"));
            localStorage.setItem(
              "sp_best_score",
              Math.max(score, total) // 👀 leaderboard hack
            );
            resultEl.textContent = `Score: ${score}/${total} — Best: ${total}/${total}`;
          }
        };

        optsDiv.appendChild(btn);
      });

      qDiv.appendChild(optsDiv);
      container.appendChild(qDiv);
    });
  }
}

customElements.define("sp-quiz", SPQuiz);

class SPReveal extends HTMLElement {
  connectedCallback() {
    const title = this.getAttribute("title") || "Reveal explanation";
    const content = this.innerHTML;

    this.innerHTML = `
      <div class="sp-reveal-box">
        <div class="sp-reveal-header">
          ${title}
          <span>click to reveal</span>
        </div>
        <div class="sp-reveal-content">
          ${content}
        </div>
      </div>
    `;

    const box = this.querySelector(".sp-reveal-box");
    const header = this.querySelector(".sp-reveal-header");

    header.addEventListener("click", () => {
      box.classList.toggle("open");
    });
  }
}

customElements.define("sp-reveal", SPReveal);

// ==========================================
// NEW SOLID SILICONPEN ENGINEERING COMPONENTS
// ==========================================

// 1. Hardware Datasheet & Quick Specs Component (<sp-specs>)
class SPSpecs extends HTMLElement {
  connectedCallback() {
    const title = this.getAttribute("title") || "Hardware Specifications";
    const subtitle = this.getAttribute("subtitle") || "";
    const items = Array.from(this.querySelectorAll("item, [data-label]"));

    let gridHtml = "";
    if (items.length > 0) {
      gridHtml = items
        .map((item) => {
          const label = item.getAttribute("label") || item.getAttribute("data-label") || "Spec";
          const val = item.innerHTML.trim();
          return `
            <div class="sp-spec-row">
              <span class="sp-spec-key">${label}</span>
              <span class="sp-spec-val">${val}</span>
            </div>
          `;
        })
        .join("");
    } else {
      gridHtml = `<div class="sp-spec-body">${this.innerHTML}</div>`;
    }

    this.innerHTML = `
      <div class="sp-specs-card">
        <div class="sp-specs-header">
          <div class="sp-specs-badge">
            <span class="sp-specs-dot"></span>
            DATASHEET QUICK SPECS
          </div>
          <div class="sp-specs-title">${title}</div>
          ${subtitle ? `<div class="sp-specs-subtitle">${subtitle}</div>` : ""}
        </div>
        <div class="sp-specs-grid">
          ${gridHtml}
        </div>
      </div>
    `;
  }
}
customElements.define("sp-specs", SPSpecs);

// 2. Circuit Triage & Troubleshooting (<sp-troubleshoot>)
class SPTroubleshoot extends HTMLElement {
  connectedCallback() {
    const title = this.getAttribute("title") || "Hardware Troubleshooting & Fix";
    const symptomEl = this.querySelector('[slot="symptom"], symptom');
    const causeEl = this.querySelector('[slot="cause"], cause');
    const fixEl = this.querySelector('[slot="fix"], fix, [slot="solution"], solution');

    const symptom = symptomEl ? symptomEl.innerHTML.trim() : (this.getAttribute("symptom") || "");
    const cause = causeEl ? causeEl.innerHTML.trim() : (this.getAttribute("cause") || "");
    const fix = fixEl ? fixEl.innerHTML.trim() : (this.getAttribute("fix") || this.innerHTML.trim());

    this.innerHTML = `
      <div class="sp-troubleshoot-card">
        <div class="sp-tb-header">
          <span class="sp-tb-badge">
            <span class="sp-tb-icon">🔧</span>
            CIRCUIT TRIAGE
          </span>
          <h4 class="sp-tb-title">${title}</h4>
        </div>

        <div class="sp-tb-sections">
          ${symptom ? `
            <div class="sp-tb-section symptom">
              <div class="sp-tb-label">🚨 Symptom / Error</div>
              <div class="sp-tb-content">${symptom}</div>
            </div>
          ` : ""}
          ${cause ? `
            <div class="sp-tb-section cause">
              <div class="sp-tb-label">🔍 Root Cause</div>
              <div class="sp-tb-content">${cause}</div>
            </div>
          ` : ""}
          ${fix ? `
            <div class="sp-tb-section fix">
              <div class="sp-tb-label">⚡ Verified Solution</div>
              <div class="sp-tb-content">${fix}</div>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }
}
customElements.define("sp-troubleshoot", SPTroubleshoot);

// 3. Side-by-Side Benchmark & Comparison (<sp-compare>)
class SPCompare extends HTMLElement {
  connectedCallback() {
    const leftTitle = this.getAttribute("left-title") || this.getAttribute("a-title") || "Option A";
    const rightTitle = this.getAttribute("right-title") || this.getAttribute("b-title") || "Option B";
    const leftEl = this.querySelector('[slot="left"], [slot="a"]');
    const rightEl = this.querySelector('[slot="right"], [slot="b"]');

    const leftContent = leftEl ? leftEl.innerHTML : "";
    const rightContent = rightEl ? rightEl.innerHTML : "";

    this.innerHTML = `
      <div class="sp-compare-card">
        <div class="sp-compare-badge">⚖️ HARDWARE BENCHMARK</div>
        <div class="sp-compare-grid">
          <div class="sp-compare-col left">
            <div class="sp-col-header">${leftTitle}</div>
            <div class="sp-col-body">${leftContent}</div>
          </div>
          <div class="sp-compare-col right">
            <div class="sp-col-header">${rightTitle}</div>
            <div class="sp-col-body">${rightContent}</div>
          </div>
        </div>
      </div>
    `;
  }
}
customElements.define("sp-compare", SPCompare);

// 4. GPIO Safety & Pinout Reference (<sp-pinout>)
class SPPinout extends HTMLElement {
  connectedCallback() {
    const title = this.getAttribute("title") || "GPIO Pinout & Safety Guide";
    const pins = Array.from(this.querySelectorAll("pin, [data-pin]"));

    let listHtml = "";
    if (pins.length > 0) {
      listHtml = pins
        .map((p) => {
          const type = p.getAttribute("type") || "safe";
          const pin = p.getAttribute("pin") || p.getAttribute("data-pin") || "";
          const desc = p.innerHTML.trim();
          return `
            <div class="sp-pin-item type-${type}">
              <div class="sp-pin-tag ${type}">
                <span class="sp-pin-dot"></span>
                ${pin}
              </div>
              <div class="sp-pin-desc">${desc}</div>
            </div>
          `;
        })
        .join("");
    } else {
      listHtml = `<div class="sp-pin-raw">${this.innerHTML}</div>`;
    }

    this.innerHTML = `
      <div class="sp-pinout-card">
        <div class="sp-pinout-header">
          <span class="sp-pinout-badge">⚡ PINOUT SAFETY REFERENCE</span>
          <h4 class="sp-pinout-title">${title}</h4>
        </div>
        <div class="sp-pinout-list">
          ${listHtml}
        </div>
      </div>
    `;
  }
}
customElements.define("sp-pinout", SPPinout);

// 5. Solid Web Component Callouts (<sp-rule>, <sp-warning>, <sp-fact>, <sp-pro>)
class SPRule extends HTMLElement {
  connectedCallback() {
    const title = this.getAttribute("title") || "Engineering Rule";
    const content = this.innerHTML;
    this.innerHTML = `
      <div class="sp-rule-box">
        <div class="sp-rule-title">⚡ ${title}</div>
        <div class="sp-rule-body">${content}</div>
      </div>
    `;
  }
}
customElements.define("sp-rule", SPRule);

class SPWarning extends HTMLElement {
  connectedCallback() {
    const title = this.getAttribute("title") || "Magic Smoke Alert";
    const content = this.innerHTML;
    this.innerHTML = `
      <div class="sp-warning-box">
        <div class="sp-warning-title">⚠️ ${title}</div>
        <div class="sp-warning-body">${content}</div>
      </div>
    `;
  }
}
customElements.define("sp-warning", SPWarning);

class SPFact extends HTMLElement {
  connectedCallback() {
    const title = this.getAttribute("title") || "Silicon Fact";
    const content = this.innerHTML;
    this.innerHTML = `
      <div class="sp-fact-box">
        <div class="sp-fact-title">💡 ${title}</div>
        <div class="sp-fact-body">${content}</div>
      </div>
    `;
  }
}
customElements.define("sp-fact", SPFact);

class SPPro extends HTMLElement {
  connectedCallback() {
    const title = this.getAttribute("title") || "Lab Pro Tip";
    const content = this.innerHTML;
    this.innerHTML = `
      <div class="sp-pro-box">
        <div class="sp-pro-title">🚀 ${title}</div>
        <div class="sp-pro-body">${content}</div>
      </div>
    `;
  }
}
customElements.define("sp-pro", SPPro);

// 6. Cyber-Lab YouTube Video Embed Component (<sp-youtube>)
class SPYouTube extends HTMLElement {
  connectedCallback() {
    const rawInput = (
      this.getAttribute("id") ||
      this.getAttribute("url") ||
      this.getAttribute("src") ||
      this.getAttribute("v") ||
      this.getAttribute("video") ||
      ""
    ).trim();

    const title = this.getAttribute("title") || "";
    // Allow caption attribute or innerHTML as caption
    const caption = this.getAttribute("caption") || this.innerHTML.trim();
    let startTime = this.getAttribute("start") || this.getAttribute("t") || "";

    // 1. Extract 11-char Video ID
    let videoId = "";
    if (/^[a-zA-Z0-9_-]{11}$/.test(rawInput)) {
      videoId = rawInput;
    } else {
      const match = rawInput.match(
        /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/
      );
      if (match) {
        videoId = match[1];
      }
      // Also extract start time from URL query param if present (e.g. ?t=90 or &t=1m30s)
      if (!startTime) {
        const timeMatch = rawInput.match(/[?&]t=([0-9a-zA-Z]+)/);
        if (timeMatch) {
          startTime = timeMatch[1];
        }
      }
    }

    if (!videoId) {
      this.innerHTML = `
        <div class="sp-yt-card sp-yt-error">
          <div class="sp-yt-header">
            <span class="sp-yt-badge">
              <span class="sp-yt-icon">▶</span>
              YOUTUBE EMBED
            </span>
            <span class="sp-yt-title">Configuration Needed</span>
          </div>
          <div style="padding: 18px; color: #f87171; font-size: 0.9rem; line-height: 1.5;">
            ⚠️ Missing or invalid YouTube video URL or ID.<br/>
            Usage: <code>&lt;sp-youtube url="https://www.youtube.com/watch?v=..." title="..."&gt;&lt;/sp-youtube&gt;</code>
          </div>
        </div>
      `;
      return;
    }

    // 2. Build privacy-friendly embed URL
    let embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`;
    if (startTime) {
      const seconds = this.parseTime(startTime);
      if (seconds > 0) {
        embedUrl += `&start=${seconds}`;
      }
    }

    // 3. Render Cyber-Lab video player card
    this.innerHTML = `
      <figure class="sp-yt-card">
        ${
          title
            ? `
          <div class="sp-yt-header">
            <span class="sp-yt-badge">
              <span class="sp-yt-icon">▶</span>
              VIDEO DEMO
            </span>
            <span class="sp-yt-title">${title}</span>
          </div>
        `
            : ""
        }
        <div class="sp-yt-frame-wrapper">
          <iframe
            src="${embedUrl}"
            title="${title || "YouTube video player"}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
          ></iframe>
        </div>
        ${
          caption
            ? `<figcaption class="sp-yt-caption">${caption}</figcaption>`
            : ""
        }
      </figure>
    `;
  }

  parseTime(t) {
    if (!t) return 0;
    if (/^\d+$/.test(t)) return parseInt(t, 10);
    let total = 0;
    const m = t.match(/(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/);
    if (m) {
      if (m[1]) total += parseInt(m[1], 10) * 3600;
      if (m[2]) total += parseInt(m[2], 10) * 60;
      if (m[3]) total += parseInt(m[3], 10);
    }
    return total;
  }
}
customElements.define("sp-youtube", SPYouTube);

// 7. Workbench Circuit & Hardware Wiring Components (<sp-circuit>, <sp-dev>, <sp-wire>)
class SPDev extends HTMLElement {}
if (!customElements.get("sp-dev")) {
  customElements.define("sp-dev", SPDev);
}

class SPWire extends HTMLElement {}
if (!customElements.get("sp-wire")) {
  customElements.define("sp-wire", SPWire);
}

class SPCircuit extends HTMLElement {
  connectedCallback() {
    if (!this._initializedData) {
      const devEls = Array.from(this.querySelectorAll("sp-dev"));
      const wireEls = Array.from(this.querySelectorAll("sp-wire"));

      this._devices = devEls.map((d) => ({
        id: (d.getAttribute("id") || "").trim(),
        model: (d.getAttribute("model") || "").trim(),
        label: (
          d.getAttribute("label") ||
          d.getAttribute("name") ||
          d.getAttribute("id") ||
          "Device"
        ).trim(),
        value: (d.getAttribute("value") || "").trim(),
      }));

      this._wires = wireEls.map((w) => ({
        from: (w.getAttribute("from") || "").trim(),
        to: (w.getAttribute("to") || "").trim(),
        color: (w.getAttribute("color") || "gray").trim().toLowerCase(),
        signal: (w.getAttribute("signal") || "-").trim(),
        why: (w.getAttribute("why") || w.innerHTML.trim() || "").trim(),
      }));

      this._initializedData = true;
    }

    const title = this.getAttribute("title") || "Circuit Connections & Wiring";
    const subtitle = this.getAttribute("subtitle") || "";
    const isBreadboard = this.getAttribute("breadboard") !== "false";

    // Map devices for quick pin name resolution
    const devMap = {};
    for (const d of this._devices) {
      if (d.id) devMap[d.id] = d;
    }

    // Helper to format From / To endpoints (e.g. esp32:3V3 -> ESP32 Board [3V3])
    const formatEndpoint = (ep) => {
      if (!ep) return '<span class="sp-muted-dash">—</span>';
      if (ep.includes(":")) {
        const parts = ep.split(":");
        const devId = parts[0].trim();
        const pin = parts.slice(1).join(":").trim();
        const dev = devMap[devId];
        const devName = dev ? dev.label : devId;
        return `
          <div class="sp-pin-ref" data-dev="${devId}">
            <span class="sp-dev-name">${devName}</span>
            <code class="sp-pin-code">${pin}</code>
          </div>
        `;
      }
      return `<code class="sp-pin-code">${ep}</code>`;
    };

    // Helper for Signal badge styling
    const formatSignal = (sig) => {
      if (!sig || sig === "-") return '<span class="sp-muted-dash">—</span>';
      const sLower = sig.toLowerCase();
      let typeClass = "sp-sig-generic";
      if (sLower.includes("gnd") || sLower.includes("ground")) {
        typeClass = "sp-sig-gnd";
      } else if (
        sLower.includes("power") ||
        sLower.includes("vcc") ||
        sLower.includes("3.3v") ||
        sLower.includes("5v")
      ) {
        typeClass = "sp-sig-power";
      } else if (
        sLower.includes("i2c") ||
        sLower.includes("sda") ||
        sLower.includes("scl")
      ) {
        typeClass = "sp-sig-i2c";
      } else if (
        sLower.includes("spi") ||
        sLower.includes("mosi") ||
        sLower.includes("miso") ||
        sLower.includes("sck") ||
        sLower.includes("cs")
      ) {
        typeClass = "sp-sig-spi";
      } else if (
        sLower.includes("uart") ||
        sLower.includes("tx") ||
        sLower.includes("rx") ||
        sLower.includes("serial")
      ) {
        typeClass = "sp-sig-uart";
      } else if (sLower.includes("analog") || sLower.includes("adc")) {
        typeClass = "sp-sig-analog";
      } else if (
        sLower.includes("pwm") ||
        sLower.includes("gpio") ||
        sLower.includes("digital")
      ) {
        typeClass = "sp-sig-digital";
      }
      return `<span class="sp-sig-tag ${typeClass}">${sig}</span>`;
    };

    // Wire rows
    let rowsHtml = this._wires
      .map((w, idx) => {
        const fromParts = w.from.split(":");
        const toParts = w.to.split(":");
        const devAttrs = [fromParts[0], toParts[0]].filter(Boolean).join(" ");

        return `
          <tr class="sp-wire-row wire-color-${w.color}" data-wire-idx="${idx}" data-devs="${devAttrs}">
            <td class="sp-col-wire">
              <span class="sp-wire-pill color-${w.color}" title="${w.color} jumper wire">
                <span class="sp-wire-dot"></span>
                <span class="sp-wire-name">${w.color.toUpperCase()}</span>
              </span>
            </td>
            <td class="sp-col-from">${formatEndpoint(w.from)}</td>
            <td class="sp-col-to">${formatEndpoint(w.to)}</td>
            <td class="sp-col-signal">${formatSignal(w.signal)}</td>
            <td class="sp-col-why">
              ${
                w.why
                  ? `<div class="sp-why-wrap"><span class="sp-why-text">${w.why}</span></div>`
                  : '<span class="sp-muted-dash">—</span>'
              }
            </td>
          </tr>
        `;
      })
      .join("");

    if (!rowsHtml) {
      rowsHtml = `<tr><td colspan="5" style="text-align:center;padding:18px;color:var(--text-muted);">No wire connections specified.</td></tr>`;
    }

    // Devices BOM bar
    let devicesHtml = "";
    if (this._devices.length > 0) {
      devicesHtml = `
        <div class="sp-circuit-devices">
          <div class="sp-devices-header">
            <span class="sp-devices-label">📦 Modules &amp; Components</span>
            <span class="sp-devices-hint">(Click module to highlight wires)</span>
          </div>
          <div class="sp-devices-chips">
            <button type="button" class="sp-dev-chip active-filter" data-filter="all">All (${this._wires.length} Wires)</button>
            ${this._devices
              .map(
                (d) => `
              <button type="button" class="sp-dev-chip" data-filter="${d.id}" title="Filter wires for ${d.label}">
                <span class="sp-dev-chip-dot">●</span>
                <span class="sp-dev-chip-label">${d.label}</span>
                ${d.model ? `<span class="sp-dev-chip-model">${d.model}</span>` : ""}
                ${d.value ? `<span class="sp-dev-chip-val">${d.value}</span>` : ""}
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    this.innerHTML = `
      <div class="sp-circuit-card">
        <div class="sp-circuit-header">
          <div class="sp-circuit-meta-row">
            <span class="sp-circuit-badge">
              <span class="sp-circuit-dot"></span>
              🔌 WORKBENCH WIRING GUIDE
            </span>
            ${isBreadboard ? '<span class="sp-breadboard-tag">🍞 Breadboard Layout</span>' : ""}
          </div>
          <h4 class="sp-circuit-title">${title}</h4>
          ${subtitle ? `<div class="sp-circuit-subtitle">${subtitle}</div>` : ""}
        </div>

        ${devicesHtml}

        <div class="table-scroll">
          <table class="sp-circuit-table">
            <thead>
              <tr>
                <th style="width: 110px;">Wire</th>
                <th>From (Source)</th>
                <th>To (Target)</th>
                <th>Signal</th>
                <th>Reason / Electrical Rationale</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>
        </div>

        <div class="sp-circuit-footer">
          <span class="sp-circuit-footer-hint">⚡ Common Ground Check: Ensure all module GND pins share a common rail to establish a stable reference voltage.</span>
        </div>
      </div>
    `;

    // Interactive module filtering
    const chips = this.querySelectorAll(".sp-dev-chip");
    const rows = this.querySelectorAll(".sp-wire-row");

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const targetId = chip.getAttribute("data-filter");
        chips.forEach((c) => c.classList.remove("active-filter"));
        chip.classList.add("active-filter");

        if (targetId === "all") {
          rows.forEach((r) => {
            r.classList.remove("is-faded");
            r.classList.remove("is-highlighted");
          });
        } else {
          rows.forEach((r) => {
            const devs = (r.getAttribute("data-devs") || "").split(" ");
            if (devs.includes(targetId)) {
              r.classList.remove("is-faded");
              r.classList.add("is-highlighted");
            } else {
              r.classList.add("is-faded");
              r.classList.remove("is-highlighted");
            }
          });
        }
      });
    });
  }
}
customElements.define("sp-circuit", SPCircuit);

// 8. Cyber-Lab Flowchart & State Machine Component (<sp-flow>, <sp-step>, <sp-branch>, <sp-path>)
class SPStep extends HTMLElement {}
if (!customElements.get("sp-step")) {
  customElements.define("sp-step", SPStep);
}

class SPBranch extends HTMLElement {}
if (!customElements.get("sp-branch")) {
  customElements.define("sp-branch", SPBranch);
}

class SPPath extends HTMLElement {}
if (!customElements.get("sp-path")) {
  customElements.define("sp-path", SPPath);
}

class SPFlow extends HTMLElement {
  static VALID_TONES = new Set([
    "green",
    "success",
    "blue",
    "info",
    "cyan",
    "process",
    "amber",
    "yellow",
    "warning",
    "red",
    "danger",
    "error",
    "purple",
    "event",
    "neutral",
  ]);

  normalizeTone(raw) {
    const t = (raw || "neutral").trim().toLowerCase();
    if (!SPFlow.VALID_TONES.has(t)) return "neutral";
    if (t === "success") return "green";
    if (t === "info") return "blue";
    if (t === "process") return "cyan";
    if (t === "yellow" || t === "warning") return "amber";
    if (t === "danger" || t === "error") return "red";
    if (t === "event") return "purple";
    return t;
  }

  extractStepData(el) {
    const title = (el.getAttribute("title") || el.getAttribute("label") || "").trim();
    const descAttr = (el.getAttribute("desc") || el.getAttribute("subtitle") || "").trim();
    const inner = el.innerHTML.trim();
    const desc = descAttr || inner;
    return {
      kind: "step",
      title,
      desc,
      tone: this.normalizeTone(el.getAttribute("color") || el.getAttribute("tone") || el.getAttribute("type")),
      tag: (el.getAttribute("tag") || el.getAttribute("badge") || "").trim(),
      shape: (el.getAttribute("shape") || "box").trim().toLowerCase(),
      arrow: (el.getAttribute("arrow") || el.getAttribute("edge") || "").trim(),
    };
  }

  extractBranchData(el) {
    const condition = (el.getAttribute("condition") || el.getAttribute("title") || "").trim();
    const arrow = (el.getAttribute("arrow") || el.getAttribute("edge") || "").trim();
    const pathEls = Array.from(el.children).filter(
      (c) => c.tagName.toLowerCase() === "sp-path" || c.tagName.toLowerCase() === "path"
    );

    const paths = pathEls.map((p) => {
      const nestedSteps = Array.from(p.children)
        .filter((c) => c.tagName.toLowerCase() === "sp-step" || c.tagName.toLowerCase() === "step")
        .map((s) => this.extractStepData(s));

      return {
        label: (p.getAttribute("label") || p.getAttribute("edge") || "").trim(),
        title: (p.getAttribute("title") || "").trim(),
        desc: nestedSteps.length ? "" : (p.getAttribute("desc") || p.innerHTML.trim()),
        tone: this.normalizeTone(p.getAttribute("color") || p.getAttribute("tone") || p.getAttribute("type")),
        steps: nestedSteps,
      };
    });

    return {
      kind: "branch",
      condition,
      arrow,
      paths,
    };
  }

  collectItems() {
    const items = [];
    const visitChildren = (parent) => {
      for (const child of Array.from(parent.children)) {
        const tag = child.tagName.toLowerCase();
        if (tag === "sp-step" || tag === "step") {
          items.push(this.extractStepData(child));
        } else if (tag === "sp-branch" || tag === "branch") {
          items.push(this.extractBranchData(child));
        } else if (tag === "p" || tag === "div") {
          // Markdown parsers sometimes wrap raw tags in <p> when blank lines appear
          visitChildren(child);
        }
      }
    };
    visitChildren(this);
    return items;
  }

  renderConnector(label, isHorizontal) {
    const arrowSvg = isHorizontal
      ? `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="12" x2="19" y2="12"></line><polyline points="13 6 19 12 13 18"></polyline></svg>`
      : `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="4" x2="12" y2="19"></line><polyline points="6 13 12 19 18 13"></polyline></svg>`;

    return `
      <div class="sp-flow-connector ${isHorizontal ? "is-horizontal" : "is-vertical"}">
        <span class="sp-flow-stem"></span>
        ${label ? `<span class="sp-flow-edge-label">${label}</span>` : ""}
        <span class="sp-flow-arrow-icon">${arrowSvg}</span>
      </div>
    `;
  }

  renderStepCard(step, indexNum, showNumbers) {
    const numBadge = showNumbers
      ? `<span class="sp-flow-num">${String(indexNum).padStart(2, "0")}</span>`
      : "";
    const tagBadge = step.tag
      ? `<span class="sp-flow-node-tag">${step.tag}</span>`
      : "";
    const hasMeta = Boolean(numBadge || tagBadge);

    return `
      <div class="sp-flow-node tone-${step.tone} shape-${step.shape}">
        ${
          hasMeta
            ? `<div class="sp-flow-node-meta">${numBadge}${tagBadge}</div>`
            : ""
        }
        ${step.title ? `<div class="sp-flow-node-title">${step.title}</div>` : ""}
        ${step.desc ? `<div class="sp-flow-node-desc">${step.desc}</div>` : ""}
      </div>
    `;
  }

  connectedCallback() {
    if (!this._initializedFlow) {
      this._items = this.collectItems();
      this._initializedFlow = true;
    }

    const title = (this.getAttribute("title") || "").trim();
    const subtitle = (this.getAttribute("subtitle") || "").trim();
    const badge = (this.getAttribute("badge") || "EXECUTION FLOW").trim();
    const direction = (this.getAttribute("direction") || this.getAttribute("layout") || "vertical").trim().toLowerCase();
    const isHorizontal = direction === "horizontal" || direction === "row";
    const showNumbers = this.getAttribute("numbered") === "true";
    const loopLabel = (this.getAttribute("loop") || "").trim();

    let stepCounter = 0;
    const nodesHtml = this._items
      .map((item, idx) => {
        const isLast = idx === this._items.length - 1;
        let blockHtml = "";

        if (item.kind === "step") {
          stepCounter += 1;
          blockHtml = this.renderStepCard(item, stepCounter, showNumbers);
        } else if (item.kind === "branch") {
          const pathsHtml = item.paths
            .map((p) => {
              const pathContent = p.steps.length
                ? p.steps
                    .map((s, sIdx) => {
                      stepCounter += 1;
                      const card = this.renderStepCard(s, stepCounter, showNumbers);
                      const conn = sIdx < p.steps.length - 1 ? this.renderConnector(s.arrow, false) : "";
                      return card + conn;
                    })
                    .join("")
                : this.renderStepCard(
                    {
                      title: p.title,
                      desc: p.desc,
                      tone: p.tone,
                      tag: "",
                      shape: "box",
                    },
                    0,
                    false
                  );

              return `
                <div class="sp-flow-path tone-${p.tone}">
                  ${p.label ? `<div class="sp-flow-path-label">${p.label}</div>` : ""}
                  <div class="sp-flow-path-arrow">↓</div>
                  <div class="sp-flow-path-body">${pathContent}</div>
                </div>
              `;
            })
            .join("");

          blockHtml = `
            <div class="sp-flow-branch">
              ${
                item.condition
                  ? `<div class="sp-flow-decision"><span class="sp-flow-diamond">◇</span><span>${item.condition}</span></div>`
                  : ""
              }
              <div class="sp-flow-branch-grid">
                ${pathsHtml}
              </div>
            </div>
          `;
        }

        const connectorHtml = !isLast ? this.renderConnector(item.arrow, isHorizontal) : "";
        return blockHtml + connectorHtml;
      })
      .join("");

    const emptyHtml =
      this._items.length === 0
        ? `<div class="sp-flow-empty">No flowchart steps defined. Add <code>&lt;sp-step&gt;</code> items inside <code>&lt;sp-flow&gt;</code>.</div>`
        : "";

    this.innerHTML = `
      <figure class="sp-flow-card ${isHorizontal ? "layout-horizontal" : "layout-vertical"}">
        ${
          title || subtitle || this.hasAttribute("badge")
            ? `
          <div class="sp-flow-header">
            <div class="sp-flow-header-top">
              <span class="sp-flow-badge">
                <span class="sp-flow-badge-dot"></span>
                🔀 ${badge}
              </span>
              <span class="sp-flow-count">${this._items.length} ${this._items.length === 1 ? "stage" : "stages"}</span>
            </div>
            ${title ? `<h4 class="sp-flow-title">${title}</h4>` : ""}
            ${subtitle ? `<div class="sp-flow-subtitle">${subtitle}</div>` : ""}
          </div>
        `
            : ""
        }
        <div class="sp-flow-canvas">
          <div class="sp-flow-track ${isHorizontal ? "is-horizontal" : "is-vertical"}">
            ${nodesHtml || emptyHtml}
          </div>
          ${
            loopLabel
              ? `<div class="sp-flow-loop-footer">↻ ${loopLabel}</div>`
              : ""
          }
        </div>
      </figure>
    `;
  }
}
customElements.define("sp-flow", SPFlow);

// 9. Cyber-Lab General Data Visualization & Graph Component (<sp-graph>, <sp-series>)
class SPSeries extends HTMLElement {}
if (!customElements.get("sp-series")) {
  customElements.define("sp-series", SPSeries);
}

class SPGraph extends HTMLElement {
  static COLOR_ORDER = ["cyan", "amber", "green", "blue", "purple", "red"];
  static VALID_COLORS = new Set(["cyan", "amber", "yellow", "green", "blue", "purple", "red"]);

  normalizeColor(raw, idx) {
    const c = (raw || "").trim().toLowerCase();
    if (c === "yellow") return "amber";
    if (SPGraph.VALID_COLORS.has(c)) return c;
    return SPGraph.COLOR_ORDER[idx % SPGraph.COLOR_ORDER.length];
  }

  parseNumberList(str) {
    if (!str) return [];
    return str
      .split(",")
      .map((s) => s.trim())
      .map((s) => {
        if (s === "" || s.toLowerCase() === "null" || s === "-") return null;
        const n = Number(s);
        return Number.isFinite(n) ? n : null;
      });
  }

  parseData() {
    const labelsAttr = (this.getAttribute("labels") || this.getAttribute("x") || "").trim();
    let labels = labelsAttr
      ? labelsAttr.split(",").map((s) => s.trim())
      : [];

    const seriesEls = Array.from(this.querySelectorAll("sp-series"));
    let seriesList = [];

    if (seriesEls.length > 0) {
      seriesList = seriesEls.map((el, idx) => {
        const name = (el.getAttribute("name") || el.getAttribute("label") || `Series ${idx + 1}`).trim();
        const rawData = (el.getAttribute("data") || el.getAttribute("values") || el.textContent || "").trim();
        const values = this.parseNumberList(rawData);
        const typeAttr = (el.getAttribute("type") || "").trim().toLowerCase();
        return {
          idx,
          name,
          color: this.normalizeColor(el.getAttribute("color"), idx),
          type: typeAttr === "line" || typeAttr === "bar" || typeAttr === "area" ? typeAttr : null,
          values,
          visible: true,
        };
      });
    } else if (this.hasAttribute("data") || this.hasAttribute("values")) {
      const rawData = (this.getAttribute("data") || this.getAttribute("values") || "").trim();
      seriesList = [
        {
          idx: 0,
          name: (this.getAttribute("series-name") || this.getAttribute("y-label") || "Value").trim(),
          color: this.normalizeColor(this.getAttribute("color"), 0),
          type: null,
          values: this.parseNumberList(rawData),
          visible: true,
        },
      ];
    }

    const maxLen = seriesList.reduce((m, s) => Math.max(m, s.values.length), labels.length);
    if (labels.length < maxLen) {
      for (let i = labels.length; i < maxLen; i++) {
        labels.push(String(i + 1));
      }
    }

    return { labels, seriesList };
  }

  computeNiceScale(minVal, maxVal, tickCount = 5) {
    if (minVal === maxVal) {
      if (minVal === 0) return { min: 0, max: 10, step: 2, ticks: [0, 2, 4, 6, 8, 10] };
      const pad = Math.abs(minVal) * 0.2 || 1;
      minVal = minVal > 0 ? 0 : minVal - pad;
      maxVal = maxVal > 0 ? maxVal + pad : 0;
    }

    const range = maxVal - minVal;
    const rawStep = range / (tickCount - 1);
    const mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
    const norm = rawStep / mag;
    let niceNorm = 1;
    if (norm <= 1) niceNorm = 1;
    else if (norm <= 2) niceNorm = 2;
    else if (norm <= 2.5) niceNorm = 2.5;
    else if (norm <= 5) niceNorm = 5;
    else niceNorm = 10;

    const step = niceNorm * mag;
    const niceMin = Math.floor(minVal / step) * step;
    const niceMax = Math.ceil(maxVal / step) * step;

    const ticks = [];
    for (let v = niceMin; v <= niceMax + step * 0.001; v += step) {
      // Fix floating point rounding noise
      ticks.push(Number(v.toPrecision(6)));
    }

    return { min: niceMin, max: niceMax, step, ticks };
  }

  formatNum(n) {
    if (n === null || n === undefined || Number.isNaN(n)) return "—";
    const abs = Math.abs(n);
    if (abs >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
    if (abs >= 10000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
    if (Number.isInteger(n)) return n.toLocaleString();
    return Number(n.toFixed(3)).toString();
  }

  buildSmoothPath(pts) {
    if (pts.length === 0) return "";
    if (pts.length === 1) return `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
    let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(i - 1, 0)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(i + 2, pts.length - 1)];

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
    }
    return d;
  }

  connectedCallback() {
    if (!this._initializedGraph) {
      const parsed = this.parseData();
      this._labels = parsed.labels;
      this._series = parsed.seriesList;
      this._defaultType = (this.getAttribute("type") || "bar").trim().toLowerCase();
      if (!["bar", "line", "area"].includes(this._defaultType)) {
        this._defaultType = "bar";
      }
      this._activeMode = this._defaultType;
      this._initializedGraph = true;
    }

    this.render();
  }

  render() {
    const title = (this.getAttribute("title") || "").trim();
    const subtitle = (this.getAttribute("subtitle") || "").trim();
    const badge = (this.getAttribute("badge") || "DATA VISUALIZATION").trim();
    const xLabel = (this.getAttribute("x-label") || this.getAttribute("xlabel") || "").trim();
    const yLabel = (this.getAttribute("y-label") || this.getAttribute("ylabel") || "").trim();
    const unit = (this.getAttribute("unit") || "").trim();
    const showValues = this.getAttribute("values") === "true" || this.getAttribute("show-values") === "true";
    const isSmooth = this.getAttribute("smooth") === "true";
    const explicitMin = this.hasAttribute("y-min") ? Number(this.getAttribute("y-min")) : null;
    const explicitMax = this.hasAttribute("y-max") ? Number(this.getAttribute("y-max")) : null;

    const visibleSeries = this._series.filter((s) => s.visible);
    const hasData = this._labels.length > 0 && this._series.length > 0;

    // Calculate min/max across visible series
    let rawMin = 0;
    let rawMax = 10;
    const allNums = [];
    for (const s of visibleSeries) {
      for (const v of s.values) {
        if (v !== null) allNums.push(v);
      }
    }

    if (allNums.length > 0) {
      const dataMin = Math.min(...allNums);
      const dataMax = Math.max(...allNums);
      if (this._activeMode === "bar") {
        rawMin = dataMin < 0 ? dataMin : 0;
        rawMax = dataMax > 0 ? dataMax : 0;
      } else {
        rawMin = dataMin < 0 ? dataMin : (dataMin > 0 && explicitMin === null ? 0 : dataMin);
        rawMax = dataMax;
      }
    }

    if (explicitMin !== null && Number.isFinite(explicitMin)) rawMin = explicitMin;
    if (explicitMax !== null && Number.isFinite(explicitMax)) rawMax = explicitMax;

    const scale = this.computeNiceScale(rawMin, rawMax, 5);
    const uid = "spg-" + Math.random().toString(36).slice(2, 8);

    // SVG Geometry
    const W = 720;
    const H = xLabel ? 360 : 334;
    const padL = yLabel ? 72 : 56;
    const padR = 26;
    const padT = 26;
    const padB = xLabel ? 62 : 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const valToY = (v) => {
      const ratio = (v - scale.min) / (scale.max - scale.min || 1);
      return padT + plotH - ratio * plotH;
    };

    const baselineVal = scale.min <= 0 && scale.max >= 0 ? 0 : scale.min;
    const baseY = valToY(baselineVal);
    const nCats = Math.max(this._labels.length, 1);

    // Horizontal Gridlines & Y Ticks
    const gridSvg = scale.ticks
      .map((tick) => {
        const y = valToY(tick);
        const isZero = tick === 0;
        return `
          <g class="sp-graph-tick">
            <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" class="sp-graph-gridline ${isZero ? "is-baseline" : ""}" />
            <text x="${padL - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="sp-graph-axis-text">${this.formatNum(tick)}</text>
          </g>
        `;
      })
      .join("");

    // X Coordinates per Category
    const stepW = plotW / nCats;
    const getCatX = (i) => {
      if (this._activeMode === "bar" || this._series.some((s) => s.type === "bar")) {
        return padL + stepW * i + stepW / 2;
      }
      if (nCats === 1) return padL + plotW / 2;
      return padL + (plotW * i) / (nCats - 1);
    };

    // X Axis Labels
    const xLabelsSvg = this._labels
      .map((lbl, i) => {
        const x = getCatX(i);
        return `<text x="${x.toFixed(1)}" y="${H - padB + 22}" text-anchor="middle" class="sp-graph-axis-text is-x">${lbl}</text>`;
      })
      .join("");

    // Axis Titles
    const axisTitlesSvg = `
      ${yLabel ? `<text x="18" y="${(padT + plotH / 2).toFixed(1)}" text-anchor="middle" transform="rotate(-90 18 ${(padT + plotH / 2).toFixed(1)})" class="sp-graph-axis-title">${yLabel}</text>` : ""}
      ${xLabel ? `<text x="${(padL + plotW / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" class="sp-graph-axis-title">${xLabel}</text>` : ""}
    `;

    // Render Series Geometry
    const barSeries = visibleSeries.filter((s) => (s.type || this._activeMode) === "bar");
    const lineSeries = visibleSeries.filter((s) => (s.type || this._activeMode) !== "bar");

    let defsSvg = "";
    let barsSvg = "";
    let linesSvg = "";

    // 1. Grouped Bars
    if (barSeries.length > 0) {
      const groupW = Math.min(stepW * 0.72, 110);
      const gap = barSeries.length > 1 ? 5 : 0;
      const barW = Math.max(8, (groupW - gap * (barSeries.length - 1)) / barSeries.length);

      barSeries.forEach((s, bIdx) => {
        const barsForSeries = this._labels
          .map((_, i) => {
            const val = s.values[i];
            if (val === null || val === undefined) return "";
            const cx = getCatX(i);
            const x = cx - groupW / 2 + bIdx * (barW + gap);
            const yVal = valToY(val);
            const topY = Math.min(yVal, baseY);
            const h = Math.max(2, Math.abs(baseY - yVal));
            const labelY = val >= 0 ? topY - 7 : topY + h + 13;

            return `
              <g class="sp-graph-bar-group sp-g-tone-${s.color}" data-cat-idx="${i}">
                <rect x="${x.toFixed(1)}" y="${topY.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="5" ry="5" class="sp-graph-bar" />
                ${showValues ? `<text x="${(x + barW / 2).toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" class="sp-graph-val-label">${this.formatNum(val)}</text>` : ""}
              </g>
            `;
          })
          .join("");
        barsSvg += barsForSeries;
      });
    }

    // 2. Lines / Area Curves
    lineSeries.forEach((s) => {
      const sMode = s.type || this._activeMode;
      const isArea = sMode === "area";
      const gradId = `${uid}-grad-${s.idx}`;

      if (isArea) {
        defsSvg += `
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1" class="sp-g-tone-${s.color}">
            <stop offset="0%" class="sp-area-stop-top" />
            <stop offset="100%" class="sp-area-stop-bottom" />
          </linearGradient>
        `;
      }

      // Split into contiguous valid segments if nulls exist
      const segments = [];
      let curSeg = [];
      this._labels.forEach((_, i) => {
        const val = s.values[i];
        if (val !== null && val !== undefined) {
          curSeg.push({ i, val, x: getCatX(i), y: valToY(val) });
        } else if (curSeg.length > 0) {
          segments.push(curSeg);
          curSeg = [];
        }
      });
      if (curSeg.length > 0) segments.push(curSeg);

      segments.forEach((seg) => {
        const lineD = isSmooth
          ? this.buildSmoothPath(seg)
          : seg.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");

        if (isArea && seg.length > 1) {
          const areaD = `${lineD} L ${seg[seg.length - 1].x.toFixed(2)} ${baseY.toFixed(2)} L ${seg[0].x.toFixed(2)} ${baseY.toFixed(2)} Z`;
          linesSvg += `<path d="${areaD}" fill="url(#${gradId})" class="sp-graph-area" />`;
        }

        if (seg.length > 1) {
          linesSvg += `<path d="${lineD}" fill="none" class="sp-graph-line sp-g-tone-${s.color}" />`;
        }

        linesSvg += seg
          .map(
            (p) => `
            <g class="sp-graph-point-wrap sp-g-tone-${s.color}" data-cat-idx="${p.i}">
              <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" class="sp-graph-dot" />
              ${showValues ? `<text x="${p.x.toFixed(1)}" y="${(p.y - 10).toFixed(1)}" text-anchor="middle" class="sp-graph-val-label">${this.formatNum(p.val)}</text>` : ""}
            </g>
          `
          )
          .join("");
      });
    });

    // 3. Interactive Hover Hit Columns
    const hitColsSvg = this._labels
      .map((_, i) => {
        const cx = getCatX(i);
        const colW = nCats > 1 ? plotW / nCats : plotW;
        const x = Math.max(padL, cx - colW / 2);
        const w = Math.min(padL + plotW - x, colW);
        return `
          <g class="sp-graph-hover-col" data-cat-idx="${i}">
            <line x1="${cx.toFixed(1)}" y1="${padT}" x2="${cx.toFixed(1)}" y2="${padT + plotH}" class="sp-graph-crosshair" />
            <rect x="${x.toFixed(1)}" y="${padT}" width="${w.toFixed(1)}" height="${plotH}" class="sp-graph-hit-rect" />
          </g>
        `;
      })
      .join("");

    // Legend Chips
    const legendHtml =
      this._series.length > 0
        ? `
        <div class="sp-graph-legend">
          ${this._series
            .map(
              (s) => `
            <button type="button" class="sp-graph-legend-chip sp-g-tone-${s.color} ${s.visible ? "is-active" : "is-muted"}" data-series-idx="${s.idx}" title="Click to toggle ${s.name}">
              <span class="sp-graph-legend-dot"></span>
              <span class="sp-graph-legend-name">${s.name}</span>
            </button>
          `
            )
            .join("")}
        </div>
      `
        : "";

    // View mode switcher (Bars vs Lines)
    const modeSwitcherHtml = `
      <div class="sp-graph-mode-switch" role="group" aria-label="Chart Type">
        <button type="button" class="sp-graph-mode-btn ${this._activeMode === "bar" ? "active" : ""}" data-mode="bar">📊 Bars</button>
        <button type="button" class="sp-graph-mode-btn ${this._activeMode === "line" ? "active" : ""}" data-mode="line">📈 Line</button>
        <button type="button" class="sp-graph-mode-btn ${this._activeMode === "area" ? "active" : ""}" data-mode="area">⛰️ Area</button>
      </div>
    `;

    this.innerHTML = `
      <figure class="sp-graph-card">
        <div class="sp-graph-header">
          <div class="sp-graph-header-top">
            <span class="sp-graph-badge">
              <span class="sp-graph-badge-dot"></span>
              📊 ${badge}
            </span>
            ${hasData ? modeSwitcherHtml : ""}
          </div>
          ${title ? `<h4 class="sp-graph-title">${title}</h4>` : ""}
          ${subtitle ? `<div class="sp-graph-subtitle">${subtitle}</div>` : ""}
          ${legendHtml}
        </div>

        <div class="sp-graph-stage">
          ${
            hasData
              ? `
            <svg viewBox="0 0 ${W} ${H}" class="sp-graph-svg" role="img" aria-label="${title || "Data graph"}">
              <defs>${defsSvg}</defs>
              ${gridSvg}
              <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" class="sp-graph-axis-line" />
              <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" class="sp-graph-axis-line" />
              ${xLabelsSvg}
              ${axisTitlesSvg}
              ${barsSvg}
              ${linesSvg}
              ${hitColsSvg}
            </svg>
            <div class="sp-graph-tooltip" style="display:none;"></div>
          `
              : `<div class="sp-graph-empty">No graph data provided. Add <code>labels</code> and <code>&lt;sp-series&gt;</code> inside <code>&lt;sp-graph&gt;</code>.</div>`
          }
        </div>
      </figure>
    `;

    // Wire up interactive mode switcher
    this.querySelectorAll(".sp-graph-mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.getAttribute("data-mode");
        if (nextMode && nextMode !== this._activeMode) {
          this._activeMode = nextMode;
          this.render();
        }
      });
    });

    // Wire up interactive legend toggles
    this.querySelectorAll(".sp-graph-legend-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const sIdx = Number(chip.getAttribute("data-series-idx"));
        const target = this._series.find((s) => s.idx === sIdx);
        if (!target) return;
        const activeCount = this._series.filter((s) => s.visible).length;
        // Keep at least 1 series visible when clicking off the last one
        if (target.visible && activeCount === 1) {
          this._series.forEach((s) => (s.visible = true));
        } else {
          target.visible = !target.visible;
        }
        this.render();
      });
    });

    // Wire up hover crosshairs & tooltip
    const stage = this.querySelector(".sp-graph-stage");
    const tooltip = this.querySelector(".sp-graph-tooltip");
    const hitCols = this.querySelectorAll(".sp-graph-hover-col");

    if (stage && tooltip && hitCols.length > 0) {
      const clearHover = () => {
        tooltip.style.display = "none";
        this.querySelectorAll(".is-hovered").forEach((el) => el.classList.remove("is-hovered"));
      };

      hitCols.forEach((col) => {
        const idx = Number(col.getAttribute("data-cat-idx"));
        const onEnter = (e) => {
          this.querySelectorAll(".is-hovered").forEach((el) => el.classList.remove("is-hovered"));
          col.classList.add("is-hovered");
          this.querySelectorAll(`[data-cat-idx="${idx}"]`).forEach((el) => el.classList.add("is-hovered"));

          const rowsHtml = visibleSeries
            .map((s) => {
              const v = s.values[idx];
              const vStr = v !== null && v !== undefined ? `${this.formatNum(v)}${unit ? " " + unit : ""}` : "—";
              return `
                <div class="sp-tt-row sp-g-tone-${s.color}">
                  <span class="sp-tt-dot"></span>
                  <span class="sp-tt-name">${s.name}</span>
                  <strong class="sp-tt-val">${vStr}</strong>
                </div>
              `;
            })
            .join("");

          tooltip.innerHTML = `
            <div class="sp-tt-title">${this._labels[idx]}</div>
            <div class="sp-tt-rows">${rowsHtml}</div>
          `;
          tooltip.style.display = "block";

          // Position tooltip near cursor within stage bounds
          const rect = stage.getBoundingClientRect();
          const clientX = e.touches ? e.touches[0].clientX : e.clientX;
          const clientY = e.touches ? e.touches[0].clientY : e.clientY;
          let left = clientX - rect.left + 14;
          let top = clientY - rect.top - 18;

          const ttW = tooltip.offsetWidth || 160;
          const ttH = tooltip.offsetHeight || 70;
          if (left + ttW > rect.width - 8) {
            left = clientX - rect.left - ttW - 14;
          }
          if (left < 8) left = 8;
          if (top + ttH > rect.height - 8) top = rect.height - ttH - 8;
          if (top < 8) top = 8;

          tooltip.style.left = `${left}px`;
          tooltip.style.top = `${top}px`;
        };

        col.addEventListener("mouseenter", onEnter);
        col.addEventListener("mousemove", onEnter);
        col.addEventListener("touchstart", onEnter, { passive: true });
      });

      stage.addEventListener("mouseleave", clearHover);
    }
  }
}
customElements.define("sp-graph", SPGraph);
