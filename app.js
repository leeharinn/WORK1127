// Data & Interactive Logic for 대학 AI 활용 윤리 가이드라인 (Vanilla JS)

const PRINCIPLES_DATA = [
  {
    num: "01",
    title: "학문적 진실성",
    summary: "교육 목적과 원칙에 따라 AI를 활용하며, 학습의 전 과정에서 윤리적 기준을 준수합니다.",
    subs: [
      {
        title: "① 학문적 윤리 준수",
        desc: "소속 기관의 학문 윤리 및 AI 활용 지침을 준수하고, 교육 목적과 원칙에 따라 사용하며, AI 활용으로 인한 윤리적 문제와 잠재적 위험성을 인지하고 준수합니다."
      },
      {
        title: "② 인용 및 출처 표기",
        desc: "정해진 기준에 따라 AI 활용 방식과 범위, 인용 및 출처를 명확히 표기해야 하며, 교수자가 제시한 허용 기준과 출처 표기 요건을 준수합니다."
      }
    ]
  },
  {
    num: "02",
    title: "인간 중심성과 책임성",
    summary: "AI는 인간의 가치를 존중하는 범위 내에서 활용되어야 하며, 모든 최종 의사결정 권한과 그에 따른 책임은 사용자에게 있습니다.",
    subs: [
      {
        title: "③ 결과에 대한 책임",
        desc: "AI 활용 과정에서 의사결정권에 대한 통제권을 유지하고, 신중하게 활용하며, 결과에 대한 책임을 다합니다."
      },
      {
        title: "④ 상호합의적 활용",
        desc: "AI 활용은 교수자와 학습자가 참여하여 상호 합의를 바탕으로 합니다. 학습자는 제시된 AI 활용 지침을 숙지하고 수용합니다."
      },
      {
        title: "⑤ 인간 중심 결정",
        desc: "AI 도구는 인간의 자율성, 존엄, 시민권 및 인권 등 인간 가치의 원칙을 존중하는 방식으로 활용되며, AI 생성물 사용의 최종 판단은 인간이 내립니다."
      }
    ]
  },
  {
    num: "03",
    title: "투명성과 신뢰성",
    summary: "AI 사용 사실과 과정을 투명하게 공개하고, 결과에 대한 사실을 검증하여 정보의 정확성을 유지합니다.",
    subs: [
      {
        title: "⑥ 사용 사실 공개",
        desc: "작업 산출물에 AI를 활용한 경우에는 사용 사실과 범위, 내용을 투명하게 공개합니다."
      },
      {
        title: "⑦ 사용 과정 공개",
        desc: "AI 활용 시 활용 범위와 목적, 판단 근거 및 의사결정 과정을 제시하고, 중요한 판단과 결정의 근거·절차를 명확히 설명할 수 있어야 합니다."
      },
      {
        title: "⑧ 정보 검증 의무",
        desc: "AI 정보에는 최신성 결여, 오류, 편향, 환각(hallucination)이 존재할 수 있으므로 신뢰할 수 있는 1차 문헌이나 데이터로 정확성을 비판적으로 검증합니다."
      }
    ]
  },
  {
    num: "04",
    title: "공정성",
    summary: "개인과 집단의 특성과 배경에 따른 차별 없이 모든 사용자가 AI를 공정하게 사용할 수 있어야 합니다.",
    subs: [
      {
        title: "⑨ 형평성과 비차별 원칙",
        desc: "AI 도구 활용으로 인해 성별, 인종, 사회적 배경에 따른 차별이 초래되지 않아야 하며, 모든 개인과 집단에 대해 공정성이 확보되도록 사용합니다."
      },
      {
        title: "⑩ 포용성",
        desc: "AI는 장애를 가진 학습자를 포함한 모든 사용자가 접근 가능하며, 포용적으로 활용될 수 있어야 합니다."
      }
    ]
  },
  {
    num: "05",
    title: "정보 보호 및 보안",
    summary: "AI 활용 과정에서 입력되는 모든 정보에 대한 보안 원칙을 이해하고, 개인 및 집단의 정보 보호와 안전성을 고려합니다.",
    subs: [
      {
        title: "⑪ 개인정보 및 보안",
        desc: "AI 도구에 입력되는 정보는 공개 정보로 처리되어 제3자에 의해 수집·활용될 수 있으므로 개인정보, 기밀·민감 정보 및 지식재산권이 오남용되지 않도록 합니다."
      },
      {
        title: "⑫ 안전성",
        desc: "기술적 안전성이 검증된 AI 도구를 활용하며, 활용 과정에서 발생 가능한 잠재적 위험을 예방하고 안전이 보장되는 범위 내에서 사용합니다."
      }
    ]
  }
];

const CHECKLIST_ITEMS = [
  { phase: "준비", text: "강의계획서 및 공지 사항 등에 명시된 AI 활용 방침을 확인했는가?" },
  { phase: "활동", text: "학문의 목적과 진실성을 위해 교수자의 지침에 따라 AI 도구를 윤리적으로 활용했는가?" },
  { phase: "활동", text: "AI를 학습 목표 달성을 위한 보조도구로, 학습 목적에 부합하는 범위 내에서 신중하게 활용했는가?" },
  { phase: "활동", text: "AI를 활용한 산출물에 대하여, 교수자가 지정한 인용 및 출처 표기 방법에 따라 출처를 표기했는가?" },
  { phase: "활동", text: "AI 생성물을 가공하지 않고 그대로 사용하는 경우 표절에 해당할 수 있음을 인지했는가?" },
  { phase: "활동", text: "AI 생성물의 출처를 밝히지 않고 사용하는 경우 표절에 해당할 수 있음을 인지했는가?" },
  { phase: "활동", text: "AI 생성물에 대해 사실 여부를 검증하는 절차를 거쳤는가?" },
  { phase: "활동", text: "AI를 활용함으로써 발생하는 모든 문제에 대한 책임은 사용자 본인에게 있음을 인지했는가?" },
  { phase: "활동", text: "AI 생성물이 성별, 인종, 사회적 배경 등에 따른 차별적인 표현을 사용하지 않는지 검토했는가?" },
  { phase: "활동", text: "개인정보 및 민감·기밀 정보 입력에 관한 유의사항을 인지했는가?" },
  { phase: "활동", text: "대학에서 공식적으로 사용을 승인하고 교수자가 허용한 AI 도구를 활용했는가?" },
  { phase: "활동", text: "AI에 대한 과도한 의존 및 오남용에 유의했는가?" },
  { phase: "활동", text: "AI를 학습에 활용했을 때의 장점 및 한계에 대해 인지했는가?" },
  { phase: "평가", text: "평가에서 AI 활용이 허용된 경우, AI 활용 관련 부정행위 기준을 확인하였는가?" }
];

const STORAGE_KEY = "uni_ai_ethics_checklist_v1";
const checkStates = new Array(CHECKLIST_ITEMS.length).fill(""); // "", "yes", "na"

// Toast Helper
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// 1. Scroll Progress & Active Nav Spy
function initScrollUI() {
  const bar = document.getElementById("scrollProgress");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = ["video-guide", "purpose", "principles", "practice", "assessment", "checklist"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  window.addEventListener("scroll", () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;

    let currentId = sections[0]?.id;
    for (const sec of sections) {
      if (window.scrollY >= sec.offsetTop - 140) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((lnk) => {
      lnk.classList.toggle("active", lnk.dataset.section === currentId);
    });
  }, { passive: true });
}

// 2. Attitude Segmented Control
function initAttitudeToggle() {
  const btns = document.querySelectorAll(".seg-btn");
  const panelGood = document.getElementById("attitudeGood");
  const panelBad = document.getElementById("attitudeBad");

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const isGood = btn.dataset.attitude === "good";
      panelGood.classList.toggle("active", isGood);
      panelBad.classList.toggle("active", !isGood);
    });
  });
}

// 3. 5 Core Principles Explorer
function renderPrincipleDetail(idx) {
  const data = PRINCIPLES_DATA[idx];
  const container = document.getElementById("principleDetail");
  const subCardsHtml = data.subs
    .map(
      (s) => `
      <div class="sub-box">
        <strong>${s.title}</strong>
        <p>${s.desc}</p>
      </div>`
    )
    .join("");

  container.innerHTML = `
    <div class="detail-header">
      <div>
        <span class="card-kicker">CORE PRINCIPLE ${data.num}</span>
        <h3>${data.title}</h3>
        <p class="muted-sub">${data.summary}</p>
      </div>
    </div>
    <div class="detail-subgrid">${subCardsHtml}</div>
  `;
}

function initPrinciples() {
  const tabs = document.querySelectorAll(".principle-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderPrincipleDetail(Number(tab.dataset.principle));
    });
  });
  renderPrincipleDetail(0);
}

// 4. Practice Hub Tabs & Scope Checker
function initPracticeHub() {
  const tabs = document.querySelectorAll(".hub-tab");
  const panels = document.querySelectorAll(".hub-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      const target = document.querySelector(`.hub-panel[data-panel="${tab.dataset.tab}"]`);
      if (target) target.classList.add("active");
    });
  });

  // Scope Judge
  const btn = document.getElementById("scopeCheckBtn");
  const out = document.getElementById("scopeResult");
  btn.addEventListener("click", () => {
    const policy = document.getElementById("simCoursePolicy").value;
    const action = document.getElementById("simAction").value;
    out.className = "result-banner";

    if (policy === "ban") {
      out.classList.add("status-danger");
      out.innerHTML = "<strong>부정행위 해당:</strong> '사용 금지' 수업에서는 학습의 전 과정에서 AI 사용이 전면 금지됩니다.";
      return;
    }
    if (policy === "unclear") {
      out.classList.add("status-warn");
      out.innerHTML = "<strong>사전 확인 필수:</strong> 허용 여부가 불분명한 경우, 반드시 과제·수업 전에 교수자에게 확인하고 동의를 받아야 합니다.";
      return;
    }
    if (action === "copy") {
      out.classList.add("status-danger");
      out.innerHTML = "<strong>표절 및 부정행위 위험:</strong> '사용 허용' 수업이라도 AI 생성물을 검토·수정 없이 그대로 붙여 제출하면 표절·부정행위에 해당할 수 있습니다.";
      return;
    }
    if (action === "hide") {
      out.classList.add("status-danger");
      out.innerHTML = "<strong>사용 사실 명시 의무 위반:</strong> AI 사용 사실을 공개하지 않고 제출하면 출처 미인용과 동일한 문제로 판단될 수 있습니다.";
      return;
    }
    out.classList.add("status-ok");
    out.innerHTML = "<strong>적절한 활용:</strong> 허용된 범위 내에서 참고 후 본인의 사고로 재구성하고, AI 사용 부분과 출처를 명확히 표기하세요.";
  });
}

// 5. APA / MLA Citation Generator
function initCitationGenerator() {
  const inputs = ["citeCompany", "citeYear", "citeModel", "citeDesc", "citeUrl"].map((id) => document.getElementById(id));
  const refOut = document.getElementById("apaRefOut");
  const inlineOut = document.getElementById("apaInlineOut");

  function update() {
    const company = inputs[0].value.trim() || "AI Company Name";
    const year = inputs[1].value.trim() || "year";
    const model = inputs[2].value.trim() || "Tool Name/Model";
    const desc = inputs[3].value.trim() || "Large language model";
    const url = inputs[4].value.trim() || "URL of the tool";

    refOut.textContent = `${company}. (${year}). ${model} [${desc}]. ${url}`;
    inlineOut.textContent = `괄호 인용: (${company}, ${year})   |   서술 인용: ${company} (${year})`;
  }

  inputs.forEach((inp) => inp.addEventListener("input", update));
  update();

  document.getElementById("copyApaBtn").addEventListener("click", async () => {
    const text = `${refOut.textContent}\n${inlineOut.textContent}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast("APA 인용 표기를 클립보드에 복사했습니다.");
    } catch {
      showToast("복사에 실패했습니다. 직접 선택해 복사해 주세요.");
    }
  });
}

// 6. Security Chip Checker
function initSecurityChecker() {
  const chips = document.querySelectorAll(".sec-chip");
  const feedback = document.getElementById("secFeedback");

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const safe = chip.dataset.safe;
      const reason = chip.dataset.reason;
      feedback.className = "result-banner";

      if (safe === "no") {
        feedback.classList.add("status-danger");
        feedback.innerHTML = `<strong>입력 절대 금지:</strong> ${reason}`;
      } else if (safe === "caution") {
        feedback.classList.add("status-warn");
        feedback.innerHTML = `<strong>보안·검증 주의:</strong> ${reason}`;
      } else {
        feedback.classList.add("status-ok");
        feedback.innerHTML = `<strong>활용 가능 (지침 준수 시):</strong> ${reason}`;
      }
    });
  });
}

// 7. Severity Table Filter
function initSeverityFilter() {
  const btns = document.querySelectorAll(".sev-btn");
  const rows = document.querySelectorAll(".sev-row");

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const sev = btn.dataset.sev;
      rows.forEach((r) => {
        const show = sev === "all" || r.dataset.sev === sev;
        r.classList.toggle("hidden-row", !show);
      });
    });
  });
}

// 8. Assignment Record & 14-item Checklist
function saveToStorage() {
  try {
    const payload = {
      course: document.getElementById("recCourse").value,
      student: document.getElementById("recStudent").value,
      title: document.getElementById("recTitle").value,
      aiUsed: document.querySelector('input[name="aiUsed"]:checked')?.value || "partial",
      tool: document.getElementById("recTool").value,
      stage: document.getElementById("recStage").value,
      aiPct: document.getElementById("recAiPct").value,
      desc: document.getElementById("recDesc").value,
      checks: checkStates
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

function updateChecklistStats() {
  const doneCount = checkStates.filter((s) => s !== "").length;
  const total = CHECKLIST_ITEMS.length;
  const pct = Math.round((doneCount / total) * 100);

  document.getElementById("chkStatusBadge").textContent = `점검 ${doneCount} / ${total}`;
  document.getElementById("chkProgressBar").style.width = `${pct}%`;

  const textEl = document.getElementById("chkProgressText");
  if (doneCount === total) {
    textEl.textContent = "모든 14개 항목 점검을 완료했습니다. 이제 기록표를 복사하거나 PDF로 저장해 제출할 수 있습니다.";
  } else {
    textEl.textContent = `남은 항목 ${total - doneCount}개 — 준비(1) · 활동(12) · 평가(1) 항목을 확인하세요.`;
  }
}

function renderChecklistRows() {
  const container = document.getElementById("checklistRows");
  container.innerHTML = CHECKLIST_ITEMS.map((item, idx) => {
    const st = checkStates[idx];
    const rowCls = st === "yes" ? "state-yes" : st === "na" ? "state-na" : "";
    return `
      <div class="chk-row ${rowCls}" data-idx="${idx}">
        <div class="chk-q"><span class="chk-phase">[${item.phase}]</span>${item.text}</div>
        <div class="chk-btns">
          <button type="button" class="chk-btn ${st === "yes" ? "active-yes" : ""}" data-act="yes">확인</button>
          <button type="button" class="chk-btn ${st === "na" ? "active-na" : ""}" data-act="na">해당없음</button>
        </div>
      </div>
    `;
  }).join("");

  container.querySelectorAll(".chk-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const row = btn.closest(".chk-row");
      const idx = Number(row.dataset.idx);
      const act = btn.dataset.act;
      checkStates[idx] = checkStates[idx] === act ? "" : act;
      renderChecklistRows();
      updateChecklistStats();
      saveToStorage();
    });
  });
}

function initRecordAndChecklist() {
  // Load saved state
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      document.getElementById("recCourse").value = saved.course || "";
      document.getElementById("recStudent").value = saved.student || "";
      document.getElementById("recTitle").value = saved.title || "";
      const radio = document.querySelector(`input[name="aiUsed"][value="${saved.aiUsed || "partial"}"]`);
      if (radio) radio.checked = true;
      document.getElementById("recTool").value = saved.tool || "";
      document.getElementById("recStage").value = saved.stage || "";
      document.getElementById("recAiPct").value = saved.aiPct ?? 20;
      document.getElementById("recDesc").value = saved.desc || "";
      if (Array.isArray(saved.checks) && saved.checks.length === CHECKLIST_ITEMS.length) {
        saved.checks.forEach((v, i) => { checkStates[i] = v; });
      }
    }
  } catch {
    // Ignore malformed storage
  }

  const slider = document.getElementById("recAiPct");
  const aiLbl = document.getElementById("recAiPctLabel");
  const selfLbl = document.getElementById("recSelfPctLabel");
  const detailWrap = document.getElementById("aiDetailWrap");

  function syncSlider() {
    const val = Number(slider.value);
    aiLbl.textContent = `AI ${val}%`;
    selfLbl.textContent = `본인 ${100 - val}%`;
  }

  function syncAiUsedVisibility() {
    const used = document.querySelector('input[name="aiUsed"]:checked')?.value === "partial";
    detailWrap.style.opacity = used ? "1" : "0.45";
    detailWrap.querySelectorAll("input, textarea").forEach((el) => {
      el.disabled = !used;
    });
  }

  slider.addEventListener("input", () => {
    syncSlider();
    saveToStorage();
  });

  document.querySelectorAll('input[name="aiUsed"]').forEach((r) => {
    r.addEventListener("change", () => {
      syncAiUsedVisibility();
      saveToStorage();
    });
  });

  ["recCourse", "recStudent", "recTitle", "recTool", "recStage", "recDesc"].forEach((id) => {
    document.getElementById(id).addEventListener("input", saveToStorage);
  });

  document.getElementById("copyRecordBtn").addEventListener("click", async () => {
    const course = document.getElementById("recCourse").value.trim() || "(미입력)";
    const student = document.getElementById("recStudent").value.trim() || "(미입력)";
    const title = document.getElementById("recTitle").value.trim() || "(미입력)";
    const used = document.querySelector('input[name="aiUsed"]:checked')?.value === "partial";
    const aiPct = slider.value;

    const lines = [
      "[과제 제출용 AI 활용 기록표]",
      `- 과목명: ${course}`,
      `- 학번/성명: ${student}`,
      `- 과제(프로젝트)명: ${title}`,
      `- AI 활용 여부: ${used ? "일부 활용함" : "활용하지 않음"}`
    ];

    if (used) {
      lines.push(
        `- 사용한 AI 도구: ${document.getElementById("recTool").value.trim() || "(미입력)"}`,
        `- 주로 활용한 단계: ${document.getElementById("recStage").value.trim() || "(미입력)"}`,
        `- 기여도 평가: AI ${aiPct}% / 본인 ${100 - Number(aiPct)}%`,
        `- 활용 내용 기술: ${document.getElementById("recDesc").value.trim() || "(미입력)"}`
      );
    }

    lines.push("", "[AI 활용 윤리 자가 체크리스트]");
    CHECKLIST_ITEMS.forEach((item, i) => {
      const mark = checkStates[i] === "yes" ? "확인" : checkStates[i] === "na" ? "해당없음" : "미점검";
      lines.push(`${i + 1}. [${item.phase}] ${item.text} -> [${mark}]`);
    });

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("AI 활용 기록표와 체크리스트를 복사했습니다.");
    } catch {
      showToast("클립보드 복사에 실패했습니다.");
    }
  });

  document.getElementById("printRecordBtn").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("resetRecordBtn").addEventListener("click", () => {
    ["recCourse", "recStudent", "recTitle", "recTool", "recStage", "recDesc"].forEach((id) => {
      document.getElementById(id).value = "";
    });
    document.querySelector('input[name="aiUsed"][value="partial"]').checked = true;
    slider.value = 20;
    checkStates.fill("");
    localStorage.removeItem(STORAGE_KEY);
    syncSlider();
    syncAiUsedVisibility();
    renderChecklistRows();
    updateChecklistStats();
    showToast("작성 내용을 초기화했습니다.");
  });

  syncSlider();
  syncAiUsedVisibility();
  renderChecklistRows();
  updateChecklistStats();
}

// 0. Video Player Chapter & Speed Controls
function initVideoPlayer() {
  const video = document.getElementById("guideVideo");
  const chapterBtns = Array.from(document.querySelectorAll(".chapter-btn"));
  const speedBtns = Array.from(document.querySelectorAll(".speed-btn"));
  if (!video) return;

  chapterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTime = Number(btn.dataset.time) || 0;
      video.currentTime = targetTime;
      video.play().catch(() => {});
    });
  });

  speedBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      speedBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      video.playbackRate = Number(btn.dataset.speed) || 1;
    });
  });

  video.addEventListener("timeupdate", () => {
    const t = video.currentTime;
    let activeIdx = 0;
    chapterBtns.forEach((btn, idx) => {
      if (t >= Number(btn.dataset.time) - 0.3) {
        activeIdx = idx;
      }
    });
    chapterBtns.forEach((btn, idx) => {
      btn.classList.toggle("active", idx === activeIdx);
    });
  });
}

// Initialize All Modules
document.addEventListener("DOMContentLoaded", () => {
  initVideoPlayer();
  initScrollUI();
  initAttitudeToggle();
  initPrinciples();
  initPracticeHub();
  initCitationGenerator();
  initSecurityChecker();
  initSeverityFilter();
  initRecordAndChecklist();
});
