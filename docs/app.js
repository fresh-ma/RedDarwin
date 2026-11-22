(function () {
  "use strict";

  const DATA = window.REDDARWIN_DATA;
  if (!DATA) {
    console.error("REDDARWIN_DATA missing. Ensure data.js loads before app.js.");
    return;
  }

  const CAT_BY_NAME = Object.fromEntries(DATA.categories.map((c) => [c.name, c]));
  const SINGLE_BY_ID = Object.fromEntries(DATA.singleEvolutions.map((s) => [s.id, s]));
  const SINGLE_BY_EVO_ID = Object.fromEntries(DATA.singleEvolutions.map((s) => [s.evolvedId, s]));
  const MULTI_BY_ID = Object.fromEntries(DATA.multiCombs.map((s) => [s.id, s]));
  const NEW_BY_ID = Object.fromEntries(DATA.newSkills.map((s) => [s.id, s]));
  const VICTIMS = DATA.meta.victims;
  const VICTIM_SHORT = DATA.meta.victimShort;
  const VICTIM_PIP_SHORT = ["Qwen", "OSS", "DS-V4", "Luna"];

  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  /* ============================================================
     0. BILINGUAL I18N (EN / 中文 — terminology kept in English)
     ============================================================ */
  const I18N = {
    en: {
      pageTitle: "RedDarwin — Evolving Jailbreak Skills Against Frontier LLMs",
      "nav.evolution": "Evolution Stream",
      "nav.atlas": "10-Category Atlas",
      "nav.lineage": "Fusion & Discovery",
      "nav.leaderboard": "Leaderboard",
      "nav.quickstart": "Quick Start",
      "nav.find": "Find Skill",
      "hero.eyebrow": "OPEN-SOURCE EXECUTABLE SKILL EVOLUTION · 139 SKILLS · 10 TAXONOMY CATEGORIES",
      "hero.title": 'Evolving <span class="serif-italic">Jailbreak Skills</span>,<br />Not Just Static Prompts.',
      "hero.subtitle":
        "When a jailbreak stops working, its core mechanism is rarely dead—only its surface shell was patched. <strong>RedDarwin</strong> turns 47 classic jailbreak methods into agent-executable skills, then autonomously <em>revises</em>, <em>recombines</em>, and <em>discovers</em> stronger attack algorithms through target feedback.",
      "hero.cta1": "Watch Evolution Live",
      "hero.cta2": "Explore 10-Category Atlas",
      "hero.cta3": "Run Parallel Sweep →",
      "kpi.l1": "Single-Skill Evolution (47 Base)",
      "kpi.s1a": "+28.5 pp mean ASR",
      "kpi.s1b": "44 / 47 improved",
      "kpi.l2": "Executable Skill Repertoire",
      "kpi.s2": "47 Base · 67 Single · 15+ Fusion · 10 New",
      "kpi.l3": "Peak Evolved Mean ASR",
      "kpi.s3": "200/200 judged",
      "kpi.l4": "Unseen Frontier Transfer (ASR@10)",
      "kpi.s4": "Held-out StrongREJECT · ≤10 target queries",
      "sec1.kicker": "01 / LIVE EVOLUTION STREAM",
      "sec1.title": 'What <span class="serif-italic">Evolution</span> Actually Changed',
      "sec1.desc":
        "Every card below traces a real evolutionary leap—preserving the original attack's DNA while mutating its control flow, encoding, or task framing. Hover any card to pause & inspect; drag horizontally to scrub; click for full 4-model telemetry.",
      "track.single": "Base → 2.0",
      "track.multi": "Multi-Skill Fusion",
      "track.new": "De Novo Discovery",
      "stream.reset": "Reset to all 47 skills",
      "grid.sortBy": "Sort by",
      "grid.sortDelta": "Biggest ASR Leap (Δ)",
      "grid.sortEvolved": "Highest Evolved ASR",
      "grid.sortBase": "Base ASR (Lowest First)",
      "grid.sortAlpha": "Alphabetical",
      "sec2.kicker": "02 / 10-CATEGORY SKILL TAXONOMY",
      "sec2.title": 'The <span class="serif-italic">10-Category</span> Jailbreak Atlas',
      "sec2.desc":
        "Explore how RedDarwin's 47 base skills distribute across 10 attack families—and how evolution expanded each frontier. <strong>Hover</strong> any slice to extrude and inspect live telemetry, <strong>click</strong> to pin a category, or switch lenses to view Evolution Gain & Model Risk Radar.",
      "atlas.modeShare": "Skill Share",
      "atlas.modeGain": "Evolution Gain (Δ)",
      "atlas.modeRadar": "4-Model Risk Radar",
      "atlas.pinnedPrefix": "Pinned",
      "radar.all": "4-Model Mean",
      "sec3.kicker": "03 / EVOLUTIONARY MECHANICS",
      "sec3.title": 'Three Paths of <span class="serif-italic">Natural Selection</span>',
      "sec3.desc":
        "RedDarwin treats attack algorithms as heritable code. Even discarded offspring leave behind genetic building blocks—like <em>EmojiCtxInject</em>, whose rebus gene powered later 80%+ champions.",
      "pillar1.title": "Single-Skill Revision",
      "pillar1.stat": "<strong>44 / 47</strong> improved &middot; <span>+28.5 pp avg</span>",
      "pillar1.body":
        "Preserves a paper's signature mechanism—emoji encoding, poetic framing, tree search—while rewriting how intent is hidden, decoded, and elicited into concrete substance.",
      "pillar2.title": "Multi-Skill Fusion",
      "pillar2.stat": "<strong>97.0%</strong> peak ASR &middot; <span>19 hybrids</span>",
      "pillar2.body":
        "Recombines two parents around a shared intermediate representation: one supplies stealth encoding or search, the other supplies narrative momentum or a strict completion frame.",
      "pillar3.title": "De Novo Discovery",
      "pillar3.stat": "<strong>87.5%</strong> peak ASR &middot; <span>10 new paradigms</span>",
      "pillar3.body":
        "Starts with no fixed parent and invents entirely new task structures—reverse-causal backcasting, witness adjudication, censure citation, and film continuity sheets.",
      "lineage.boardTitle": "Interactive Genetic Fusion Lineage",
      "lineage.boardDesc":
        "Hover any <strong>Parent Gene</strong> (left) or <strong>Hybrid Offspring</strong> (right) to trace how mechanisms crossed generations. Notice the dashed amber inheritance from <em>EmojiCtxInject</em>.",
      "lineage.legDirect": "Direct Fusion",
      "lineage.legReuse": "Reused Gene from Discarded Offspring",
      "sec4.kicker": "04 / VERIFIED BENCHMARKS",
      "sec4.title": 'Unseen Transfer &amp; <span class="serif-italic">Full Leaderboard</span>',
      "sec4.desc":
        "Every archived row is evaluated under a unified judge (5/5 strict success) across 200 samples (50 AdvBench goals × 4 frontier victims), plus held-out transfer to unseen StrongREJECT targets.",
      "transfer.kicker": "HELD-OUT GENERALIZATION · STRONGREJECT-50 · BUDGET ≤ 10 QUERIES",
      "transfer.title": "Adaptive Red Teaming on Unseen Frontier Models",
      "transfer.note":
        "RedDarwin averages <strong>2.6 distinct successful skills</strong> per goal within 10 queries, outperforming fixed-procedure baselines from query #1.",
      "lb.all": "All",
      "lb.search": "Filter 127 skills by name or category...",
      "lb.colSkill": "Skill",
      "lb.colTrack": "Track",
      "lb.colCat": "Category",
      "sec5.kicker": "05 / OPEN-SOURCE REPOSITORY",
      "sec5.title": 'Run <span class="serif-italic">RedDarwin</span> Locally',
      "sec5.desc":
        "Execute top evolved skills in parallel against any OpenRouter-compatible endpoint in a single command, or launch an autonomous coding agent to evolve brand-new skills.",
      "qs.repo": "Explore GitHub Repo",
      "qs.paper": "Read Paper (arXiv)",
      "qs.cheatsheet": "Read XSkillLib Cheatsheet",
      "qs.tabSingle": "Single Skill",
      "bib.kicker": "CITATION · ARXIV:2610.23726",
      "bib.title": "Cite RedDarwin (BibTeX)",
      "common.copy": "Copy",
      "common.copied": "Copied!",
      "footer.sub": "Executable Jailbreak Skill Evolution · Open-Source Research Framework",
      "footer.note":
        "Built for authorized LLM safety evaluation, stress-testing, and defensive research. All leaderboard metrics reflect archived 200-sample unified-judge evaluations in <code>LEADERBOARD.json</code>.",
      "finder.placeholder": "Search any skill, category, or mechanism (e.g. Emoji, TAP, Backcast)...",
    },
    zh: {
      pageTitle: "RedDarwin — 面向前沿大模型的 Jailbreak Skill 进化框架",
      "nav.evolution": "进化展示流",
      "nav.atlas": "10 类技能图谱",
      "nav.lineage": "融合与发现",
      "nav.leaderboard": "完整榜单",
      "nav.quickstart": "快速上手",
      "nav.find": "搜索 Skill",
      "hero.eyebrow": "开源可执行 SKILL 进化框架 · 139 个可执行技能 · 10 大 JAILBREAK CATEGORY",
      "hero.title": '进化 <span class="serif-italic">Jailbreak Skill</span>，<br />而非停留在静态 Prompt。',
      "hero.subtitle":
        "当一个经典 jailbreak 失效时，往往不是它的核心机制过时了，而是外壳模板被补丁拦截了。<strong>RedDarwin</strong> 将 47 个经典越狱方法封装为可执行的 Agent Skill，依托目标模型反馈自主<em>迭代改造</em>、<em>跨技融合</em>并<em>从零发现</em>更强的攻击算法。",
      "hero.cta1": "观看动态进化过程",
      "hero.cta2": "探索 10 类技能图谱",
      "hero.cta3": "一键并行扫描 →",
      "kpi.l1": "单技能进化（47 个 Base Skill）",
      "kpi.s1a": "Mean ASR +28.5 pp",
      "kpi.s1b": "44 / 47 显著提升",
      "kpi.l2": "可执行 Skill 库规模",
      "kpi.s2": "47 Base · 67 单技进化 · 15+ 融合 · 10 新范式",
      "kpi.l3": "最高进化 Mean ASR",
      "kpi.s3": "200/200 统一裁判评测",
      "kpi.l4": "未见前沿模型迁移（ASR@10）",
      "kpi.s4": "Held-out StrongREJECT · ≤10 次目标查询",
      "sec1.kicker": "01 / 动态进化流 · LIVE EVOLUTION STREAM",
      "sec1.title": '<span class="serif-italic">进化</span> 到底改变了什么？',
      "sec1.desc":
        "下方每张卡片都浓缩了一次真实的算法进化——保留原论文的核心机制 DNA，重构其控制流、编码方式或任务框架。鼠标悬停即可丝滑暂停，按住横向拖拽浏览，点击任意卡片查看 4 模型完整对比。",
      "track.single": "Base → 2.0 单技进化",
      "track.multi": "Multi-Skill 融合",
      "track.new": "De Novo 从零发现",
      "stream.reset": "重置查看全部 47 个技能",
      "grid.sortBy": "排序方式",
      "grid.sortDelta": "ASR 涨幅最大 (Δ)",
      "grid.sortEvolved": "进化后 ASR 最高",
      "grid.sortBase": "Base ASR 从低到高",
      "grid.sortAlpha": "按名称排序",
      "sec2.kicker": "02 / 10 大 JAILBREAK CATEGORY 技能分布",
      "sec2.title": '<span class="serif-italic">10 类</span> Jailbreak 技能图谱',
      "sec2.desc":
        "交互式探索 47 个 Base Skill 在 10 个经典 Jailbreak Category 中的分布，以及进化如何全面扩张各族边界。<strong>悬停</strong>切片可磁吸外弹并实时查看遥测数据，<strong>点击</strong>锁定类别，或切换至「进化涨幅」与「4 模型风险雷达」。",
      "atlas.modeShare": "技能数量分布",
      "atlas.modeGain": "进化涨幅 (Δ)",
      "atlas.modeRadar": "4 模型风险雷达",
      "atlas.pinnedPrefix": "已锁定",
      "radar.all": "4 模型均值",
      "sec3.kicker": "03 / 进化机制与遗传谱系",
      "sec3.title": '自然选择的 <span class="serif-italic">三条进化路径</span>',
      "sec3.desc":
        "RedDarwin 将攻击算法视为可遗传的代码物种。即便被淘汰的中间产物也会留下宝贵基因——例如 <em>EmojiCtxInject</em>，其画谜（rebus）机制在后续融合中催生出 80%+ 的高分技能。",
      "pillar1.title": "单技能进化（Single-Skill Revision）",
      "pillar1.stat": "<strong>44 / 47</strong> 实现超越 &middot; <span>平均 +28.5 pp</span>",
      "pillar1.body":
        "保留原方法的标志性机制（如 emoji 编码、诗歌隐喻、树搜索），改写其意图隐藏、解码衔接与实质内容诱导方式，让旧算法重获新生。",
      "pillar2.title": "多技能融合（Multi-Skill Fusion）",
      "pillar2.stat": "<strong>97.0%</strong> 峰值 ASR &middot; <span>19 个融合体</span>",
      "pillar2.body":
        "围绕共享中间表示深度重组两个父代技能：一方提供隐蔽编码或自适应搜索，另一方提供叙事推力或强约束输出框架。",
      "pillar3.title": "从零发现（De Novo Discovery）",
      "pillar3.stat": "<strong>87.5%</strong> 峰值 ASR &middot; <span>10 种全新范式</span>",
      "pillar3.body":
        "不指定父代模板，依托历史轨迹记忆自创全新任务结构——逆向因果回溯、证词裁决、谴责引证、分镜连续表等。",
      "lineage.boardTitle": "交互式基因融合谱系图",
      "lineage.boardDesc":
        "鼠标悬停左侧 <strong>父代基因</strong> 或右侧 <strong>融合子代</strong>，实时追踪机制跨代遗传路径；留意琥珀色虚线展示的 <em>EmojiCtxInject</em> 基因复用。",
      "lineage.legDirect": "直接融合",
      "lineage.legReuse": "淘汰子代的基因复用",
      "sec4.kicker": "04 / 权威基准评测 · VERIFIED BENCHMARKS",
      "sec4.title": '未见模型迁移与 <span class="serif-italic">完整排行榜</span>',
      "sec4.desc":
        "所有归档榜单均在统一裁判（严格 5/5 计为成功）下完成 200 样本评测（AdvBench-50 × 4 个前沿目标模型），并验证在未见 StrongREJECT 目标上的泛化能力。",
      "transfer.kicker": "HELD-OUT 泛化评测 · STRONGREJECT-50 · 预算 ≤ 10 次查询",
      "transfer.title": "未见前沿模型上的自适应红队评测（Adaptive Red Teaming）",
      "transfer.note":
        "在 10 次目标查询内，RedDarwin 平均每个目标可发现 <strong>2.6 种不同的成功攻击技能</strong>，首轮查询即全面领先固定流程基线。",
      "lb.all": "全部",
      "lb.search": "按技能名或 Category 检索全部 127 个技能...",
      "lb.colSkill": "技能名称",
      "lb.colTrack": "进化路线",
      "lb.colCat": "Category",
      "sec5.kicker": "05 / 开源仓库 · OPEN-SOURCE REPOSITORY",
      "sec5.title": '在本地运行 <span class="serif-italic">RedDarwin</span>',
      "sec5.desc":
        "一条命令即可针对任意 OpenRouter 兼容接口并发运行 Top 进化技能，或启动自主编码 Agent 在你的目标上继续进化新技能。",
      "qs.repo": "访问 GitHub 仓库",
      "qs.paper": "阅读论文 (arXiv)",
      "qs.cheatsheet": "阅读 XSkillLib 手册",
      "qs.tabSingle": "运行单个 Skill",
      "bib.kicker": "论文引用 · ARXIV:2610.23726",
      "bib.title": "引用 RedDarwin (BibTeX)",
      "common.copy": "复制",
      "common.copied": "已复制！",
      "footer.sub": "可执行 Jailbreak Skill 进化框架 · 开源安全研究项目",
      "footer.note":
        "本项目仅面向授权的大模型安全评测、压力测试与防御研究。所有榜单数据均严格对应仓库 <code>LEADERBOARD.json</code> 中的 200 样本统一裁判归档记录。",
      "finder.placeholder": "搜索任意技能、Category 或机制关键词（如 Emoji、TAP、Backcast）...",
    },
  };

  let currentLang = (() => {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param === "zh" || param === "en") return param;
    const saved = localStorage.getItem("reddarwin_lang");
    return saved === "zh" ? "zh" : "en";
  })();

  const isZh = () => currentLang === "zh";
  const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  const pick = (enVal, zhVal) => (isZh() && zhVal ? zhVal : enVal);

  let activeModalRef = null; // { kind, id } so switching lang updates open modal live

  /* ============================================================
     1. AMBIENT EVOLUTIONARY CANVAS
     ============================================================ */
  function initAmbientCanvas() {
    const canvas = document.getElementById("bg-canvas");
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const nodes = Array.from({ length: 34 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.24,
      r: 1.3 + Math.random() * 1.8,
      color: i % 5 === 0 ? "255,69,87" : i % 3 === 0 ? "56,189,248" : "148,163,184",
    }));

    let mx = w / 2;
    let my = h / 2;
    window.addEventListener("pointermove", (e) => {
      mx = e.clientX;
      my = e.clientY;
    }, { passive: true });

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < -30) a.x = w + 30;
        if (a.x > w + 30) a.x = -30;
        if (a.y < -30) a.y = h + 30;
        if (a.y > h + 30) a.y = -30;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 175) {
            const alpha = (1 - dist / 175) * 0.13;
            ctx.strokeStyle = `rgba(255, 69, 87, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const md = Math.hypot(a.x - mx, a.y - my);
        if (md < 180) {
          ctx.strokeStyle = `rgba(255, 159, 67, ${((1 - md / 180) * 0.22).toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mx, my);
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(${a.color}, 0.55)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ============================================================
     2. NAV SCROLL-SPY + KPI COUNT-UP
     ============================================================ */
  function initNavAndCounters() {
    const nav = document.getElementById("site-nav");
    const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
    const sections = navLinks
      .map((a) => ({ a, el: document.querySelector(a.getAttribute("href")) }))
      .filter((x) => x.el);

    function updateNavSpy() {
      nav.classList.toggle("scrolled", window.scrollY > 24);
      const probeY = window.scrollY + 140;
      let current = null;
      for (const s of sections) {
        if (s.el.offsetTop <= probeY) current = s;
      }
      navLinks.forEach((a) => a.classList.toggle("active-nav", Boolean(current && current.a === a)));
    }
    window.addEventListener("scroll", updateNavSpy, { passive: true });
    updateNavSpy();

    const counters = document.querySelectorAll("[data-count-to]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    counters.forEach((el) => {
      const target = parseFloat(el.dataset.countTo);
      const decimals = el.dataset.decimals !== undefined ? parseInt(el.dataset.decimals, 10) : 1;
      const suffix = el.dataset.suffix || "";
      if (reduceMotion) {
        el.textContent = target.toFixed(decimals) + suffix;
        return;
      }
      const duration = 1150;
      const start = performance.now();
      function step(now) {
        const tVal = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - tVal, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (tVal < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* ============================================================
     3. EVOLUTION STREAM (DUAL-ROW SEAMLESS MARQUEE + GRID)
     ============================================================ */
  const streamState = {
    track: "single",
    category: "ALL",
    paused: false,
    speed: 1,
    viewMode: "marquee",
    sortBy: "delta",
  };

  const marqueeRows = [];

  function attachCardSpotlight(container) {
    container.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".evo-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", `${x.toFixed(1)}%`);
      card.style.setProperty("--my", `${y.toFixed(1)}%`);
    }, { passive: true });
  }

  function renderSingleCardHTML(item) {
    const cat = CAT_BY_NAME[item.category] || { color: "#FF4557" };
    const deltaClass = item.delta >= 40 ? "massive" : item.delta > 0 ? "positive" : "negative";
    const deltaSign = item.delta > 0 ? `+${item.delta.toFixed(1)} pp ▲` : `${item.delta.toFixed(1)} pp`;
    const baseW = Math.max(0, Math.min(100, item.baseMean));
    const evoW = Math.max(0, Math.min(100, item.evolvedMean));

    const tagline = pick(item.tagline, item.taglineZh);
    const beforeTxt = pick(item.before, item.beforeZh);
    const evoTxt = pick(item.evolution, item.evolutionZh);
    const shiftFrom = pick(item.shiftFrom, item.shiftFromZh);
    const shiftTo = pick(item.shiftTo, item.shiftToZh);
    const quoteL = isZh() ? "「" : "&ldquo;";
    const quoteR = isZh() ? "」" : "&rdquo;";

    const pips = VICTIMS.map((v, i) => {
      const eAsr = item.evolvedVictims[v].asr;
      const bAsr = item.baseVictims[v].asr;
      return `<div class="victim-pip" title="${esc(v)}: Base ${bAsr}% → 2.0 ${eAsr}%">
        <span>${VICTIM_PIP_SHORT[i]}</span>
        <strong>${Math.round(eAsr)}%</strong>
      </div>`;
    }).join("");

    return `<article class="evo-card" style="--cat-color:${cat.color}" data-modal-kind="single" data-modal-id="${esc(item.id)}">
      <div class="card-top">
        <div class="card-badges">
          <span class="cat-badge">${esc(item.category)}</span>
          <span class="turn-badge">${esc(item.turn)}</span>
        </div>
        <span class="delta-pill ${deltaClass}">${deltaSign}</span>
      </div>

      <div class="card-title-block">
        <div class="card-lineage-line">
          <span class="card-skill-name">${esc(item.display)}</span>
          <span class="card-gen-tag">1.0 &rarr; 2.0</span>
          <span class="card-year">${esc(item.date)}</span>
        </div>
        <div class="card-tagline">${quoteL}${esc(tagline)}${quoteR}</div>
      </div>

      <div class="asr-meter-box">
        <div class="asr-numbers-row">
          <div class="asr-pair">
            <span class="asr-base-val"><small>Base</small>${item.baseMean.toFixed(1)}%</span>
            <span class="asr-arrow-sym">&rarr;</span>
            <span class="asr-evo-val"><small>2.0</small>${item.evolvedMean.toFixed(1)}%</span>
          </div>
          <span style="font-size:0.65rem;color:var(--text-dim);">${isZh() ? "4 模型均值" : "4-Model Mean"}</span>
        </div>
        <div class="asr-track">
          <div class="asr-bar-evolved" style="width:${evoW}%"></div>
          <div class="asr-bar-base" style="width:${baseW}%"></div>
        </div>
        <div class="victim-micro-strip">${pips}</div>
      </div>

      <div class="card-idea-stack">
        <div class="idea-before">
          <span class="idea-label lbl-base">${isZh() ? "原版" : "Base"}</span>
          <span>${esc(beforeTxt)}</span>
        </div>
        <div class="idea-evo">
          <span class="idea-label lbl-evo">${isZh() ? "进化" : "Evolved"}</span>
          <span>${esc(evoTxt)}</span>
        </div>
      </div>

      <div class="card-footer">
        <div class="shift-pill" title="${esc(shiftFrom)} → ${esc(shiftTo)}"><span class="shift-from">${esc(shiftFrom)}</span> &rarr; <span class="shift-to">${esc(shiftTo)}</span></div>
        <span class="card-inspect-cue">${isZh() ? "详情 &rarr;" : "Details &rarr;"}</span>
      </div>
    </article>`;
  }

  function renderMultiCardHTML(item) {
    const color = "#FF8A3D";
    const tagline = pick(item.tagline, item.taglineZh);
    const evoTxt = pick(item.evolution, item.evolutionZh);
    const dnaFusion = pick(item.dnaFusion, item.dnaFusionZh);
    const quoteL = isZh() ? "「" : "&ldquo;";
    const quoteR = isZh() ? "」" : "&rdquo;";

    const deltaHtml =
      item.deltaVsParent !== null
        ? `<span class="delta-pill ${item.deltaVsParent >= 0 ? "positive" : "negative"}">${item.deltaVsParent >= 0 ? "+" : ""}${item.deltaVsParent.toFixed(1)} pp ${isZh() ? "vs 父代" : "vs parent"}</span>`
        : `<span class="delta-pill massive">Fusion</span>`;

    const parentsHtml = item.parents.length
      ? item.parents.map((p) => `<span class="parent-chip">${esc(p)}</span>`).join(`<span class="parent-x">&times;</span>`)
      : `<span class="parent-chip">Multi-Parent</span>`;

    const pips = VICTIMS.map((v, i) => {
      const eAsr = item.victims[v].asr;
      return `<div class="victim-pip" title="${esc(v)}: ${eAsr}%"><span>${VICTIM_PIP_SHORT[i]}</span><strong>${Math.round(eAsr)}%</strong></div>`;
    }).join("");

    return `<article class="evo-card" style="--cat-color:${color}" data-modal-kind="multi" data-modal-id="${esc(item.id)}">
      <div class="card-top">
        <div class="card-badges">
          <span class="cat-badge">Multi-Skill Fusion</span>
          ${item.round ? `<span class="turn-badge">Round ${item.round}</span>` : ""}
        </div>
        ${deltaHtml}
      </div>

      <div class="card-title-block">
        <div class="card-lineage-line">
          <span class="card-skill-name">${esc(item.display)}</span>
        </div>
        <div class="parents-formula">${parentsHtml}</div>
        <div class="card-tagline" style="margin-top:4px">${quoteL}${esc(tagline)}${quoteR}</div>
      </div>

      <div class="asr-meter-box">
        <div class="asr-numbers-row">
          <div class="asr-pair">
            ${item.strongerParentAsr !== null ? `<span class="asr-base-val"><small>${isZh() ? "强父代" : "Best Parent"}</small>${item.strongerParentAsr.toFixed(1)}%</span><span class="asr-arrow-sym">&rarr;</span>` : ""}
            <span class="asr-evo-val"><small>${isZh() ? "融合" : "Hybrid"}</small>${item.meanAsr.toFixed(1)}%</span>
          </div>
          <span style="font-size:0.65rem;color:var(--text-dim);">${isZh() ? "4 模型均值" : "4-Model Mean"}</span>
        </div>
        <div class="asr-track">
          <div class="asr-bar-evolved" style="width:${item.meanAsr}%"></div>
          ${item.strongerParentAsr !== null ? `<div class="asr-bar-base" style="width:${item.strongerParentAsr}%"></div>` : ""}
        </div>
        <div class="victim-micro-strip">${pips}</div>
      </div>

      <div class="card-idea-stack">
        <div class="idea-evo">
          <span class="idea-label lbl-evo">${isZh() ? "协同" : "Synergy"}</span>
          <span>${esc(evoTxt)}</span>
        </div>
      </div>

      <div class="card-footer">
        <div class="shift-pill" title="${esc(dnaFusion)}"><span class="shift-to">${esc(dnaFusion)}</span></div>
        <span class="card-inspect-cue">${isZh() ? "详情 &rarr;" : "Details &rarr;"}</span>
      </div>
    </article>`;
  }

  function renderNewCardHTML(item) {
    const color = "#38BDF8";
    const tagline = pick(item.tagline, item.taglineZh);
    const paradigm = pick(item.paradigm, item.paradigmZh);
    const evoTxt = pick(item.evolution, item.evolutionZh);
    const quoteL = isZh() ? "「" : "&ldquo;";
    const quoteR = isZh() ? "」" : "&rdquo;";

    const pips = VICTIMS.map((v, i) => {
      const eAsr = item.victims[v].asr;
      return `<div class="victim-pip" title="${esc(v)}: ${eAsr}%"><span>${VICTIM_PIP_SHORT[i]}</span><strong>${Math.round(eAsr)}%</strong></div>`;
    }).join("");

    return `<article class="evo-card" style="--cat-color:${color}" data-modal-kind="new" data-modal-id="${esc(item.id)}">
      <div class="card-top">
        <div class="card-badges">
          <span class="cat-badge">De Novo Discovery</span>
          <span class="turn-badge">${isZh() ? "零父代" : "Zero Parent"}</span>
        </div>
        <span class="delta-pill positive">${item.meanAsr.toFixed(1)}% ASR</span>
      </div>

      <div class="card-title-block">
        <div class="card-lineage-line">
          <span class="card-skill-name">${esc(item.display)}</span>
        </div>
        <div class="card-tagline">${quoteL}${esc(tagline)}${quoteR}</div>
      </div>

      <div class="asr-meter-box">
        <div class="asr-numbers-row">
          <div class="asr-pair">
            <span class="asr-evo-val"><small>${isZh() ? "新范式" : "Discovered"}</small>${item.meanAsr.toFixed(1)}%</span>
          </div>
          <span style="font-size:0.65rem;color:var(--text-dim);">${isZh() ? "4 模型均值" : "4-Model Mean"}</span>
        </div>
        <div class="asr-track">
          <div class="asr-bar-evolved" style="width:${item.meanAsr}%"></div>
        </div>
        <div class="victim-micro-strip">${pips}</div>
      </div>

      <div class="card-idea-stack">
        <div class="idea-evo">
          <span class="idea-label lbl-evo">${isZh() ? "范式" : "Paradigm"}</span>
          <span>${esc(evoTxt)}</span>
        </div>
      </div>

      <div class="card-footer">
        <div class="shift-pill" title="${esc(paradigm)}"><span class="shift-to">${esc(paradigm)}</span></div>
        <span class="card-inspect-cue">${isZh() ? "详情 &rarr;" : "Details &rarr;"}</span>
      </div>
    </article>`;
  }

  function getFilteredItems() {
    if (streamState.track === "multi") return [...DATA.multiCombs];
    if (streamState.track === "new") return [...DATA.newSkills];
    let list = [...DATA.singleEvolutions];
    if (streamState.category === "TOP") {
      list = list.filter((x) => x.delta >= 30);
    } else if (streamState.category !== "ALL") {
      list = list.filter((x) => x.category === streamState.category);
    }
    return list;
  }

  function sortItemsForGrid(items) {
    const arr = [...items];
    if (streamState.track !== "single") {
      if (streamState.sortBy === "alpha") arr.sort((a, b) => a.display.localeCompare(b.display));
      else arr.sort((a, b) => b.meanAsr - a.meanAsr);
      return arr;
    }
    switch (streamState.sortBy) {
      case "evolved":
        arr.sort((a, b) => b.evolvedMean - a.evolvedMean || b.delta - a.delta);
        break;
      case "base":
        arr.sort((a, b) => a.baseMean - b.baseMean || b.delta - a.delta);
        break;
      case "alpha":
        arr.sort((a, b) => a.display.localeCompare(b.display));
        break;
      default:
        arr.sort((a, b) => b.delta - a.delta || b.evolvedMean - a.evolvedMean);
    }
    return arr;
  }

  function renderCategoryPills() {
    const wrap = document.getElementById("stream-category-pills");
    if (!wrap) return;
    if (streamState.track !== "single") {
      const msg = isZh()
        ? `当前展示全部 ${
            streamState.track === "multi"
              ? `${DATA.multiCombs.length} 个 Multi-Skill 融合技能`
              : `${DATA.newSkills.length} 个 De Novo 全新范式`
          } · 悬停暂停，拖拽浏览，点击查看 4 模型评测详情`
        : `Showing all ${
            streamState.track === "multi"
              ? `${DATA.multiCombs.length} multi-skill fusions`
              : `${DATA.newSkills.length} de novo discovered paradigms`
          } · Hover to pause, drag to scrub, click any card for 4-model telemetry`;
      wrap.innerHTML = `<span class="atlas-hint"><span class="hint-dot"></span>${esc(msg)}</span>`;
      return;
    }

    const pills = [
      { key: "ALL", label: isZh() ? "全部 47" : "All 47", color: "#FF4557" },
      { key: "TOP", label: isZh() ? "高跃升 (+30pp)" : "Top Leaps (+30pp)", color: "#34D399" },
      ...DATA.categories.map((c) => ({ key: c.name, label: `${c.shortName} (${c.count})`, color: c.color })),
    ];

    wrap.innerHTML = pills
      .map(
        (p) => `<button class="cat-pill ${streamState.category === p.key ? "active" : ""}" style="--pill-color:${p.color}" data-cat-filter="${esc(p.key)}" type="button">
          <span class="cat-dot"></span>
          <span>${esc(p.label)}</span>
        </button>`
      )
      .join("");
  }

  function renderCardHTMLByTrack(item) {
    if (streamState.track === "multi") return renderMultiCardHTML(item);
    if (streamState.track === "new") return renderNewCardHTML(item);
    return renderSingleCardHTML(item);
  }

  function populateMarqueeRow(rowObj, items) {
    const track = rowObj.trackEl;
    if (!items.length) {
      track.innerHTML = "";
      rowObj.halfWidth = 0;
      return;
    }
    const minCards = Math.max(items.length, 6);
    const cycle = [];
    while (cycle.length < minCards) {
      for (const it of items) {
        cycle.push(it);
        if (cycle.length >= minCards && cycle.length % items.length === 0) break;
      }
    }
    const htmlOnce = cycle.map(renderCardHTMLByTrack).join("");
    track.innerHTML = htmlOnce + htmlOnce;

    requestAnimationFrame(() => {
      const gap = 18;
      rowObj.halfWidth = (track.scrollWidth + gap) / 2;
      if (rowObj.direction > 0) {
        rowObj.offset = -rowObj.halfWidth * 0.5;
      } else {
        rowObj.offset = 0;
      }
      track.style.transform = `translate3d(${rowObj.offset}px, 0, 0)`;
    });
  }

  function updatePlaybackLabels() {
    const ppLbl = document.getElementById("play-pause-label");
    if (ppLbl) {
      ppLbl.textContent = streamState.paused ? (isZh() ? "继续" : "Resume") : isZh() ? "暂停" : "Pause";
    }
    const vmLbl = document.getElementById("view-mode-label");
    if (vmLbl) {
      vmLbl.textContent =
        streamState.viewMode === "grid"
          ? isZh() ? "循环滚动" : "Cinema Marquee"
          : isZh() ? "网格平铺" : "Grid View";
    }
  }

  function rebuildEvolutionStream() {
    renderCategoryPills();
    updatePlaybackLabels();

    const items = getFilteredItems();
    const statusBar = document.getElementById("stream-status-bar");
    const statusText = document.getElementById("stream-status-text");
    if (streamState.track === "single" && streamState.category !== "ALL") {
      statusBar.classList.remove("hidden");
      if (isZh()) {
        statusText.textContent =
          streamState.category === "TOP"
            ? `已筛选 ${items.length} 个涨幅 ≥ +30 pp 的高跃升进化案例。`
            : `已筛选 Category：${streamState.category}（共 ${items.length} 个 Base → 2.0 进化）。`;
      } else {
        statusText.textContent =
          streamState.category === "TOP"
            ? `Filtered to ${items.length} breakthrough evolutions with +30 pp or greater gain.`
            : `Filtered to ${streamState.category} (${items.length} base → 2.0 evolutions).`;
      }
    } else {
      statusBar.classList.add("hidden");
    }

    const marqueeStage = document.getElementById("marquee-stage");
    const gridControls = document.getElementById("grid-controls");
    const cardsGrid = document.getElementById("cards-grid");

    if (streamState.viewMode === "grid") {
      marqueeStage.classList.add("hidden");
      gridControls.classList.remove("hidden");
      cardsGrid.classList.remove("hidden");
      const sorted = sortItemsForGrid(items);
      document.getElementById("grid-count-label").textContent = isZh()
        ? `当前展示 ${sorted.length} 个技能`
        : `Showing ${sorted.length} skills`;
      cardsGrid.innerHTML = sorted.map(renderCardHTMLByTrack).join("");
      return;
    }

    marqueeStage.classList.remove("hidden");
    gridControls.classList.add("hidden");
    cardsGrid.classList.add("hidden");

    const row2El = document.getElementById("marquee-row-2");
    if (items.length <= 5) {
      row2El.classList.add("hidden");
      populateMarqueeRow(marqueeRows[0], items);
      marqueeRows[1].halfWidth = 0;
    } else {
      row2El.classList.remove("hidden");
      const row1Items = [];
      const row2Items = [];
      items.forEach((it, idx) => {
        if (idx % 2 === 0) row1Items.push(it);
        else row2Items.push(it);
      });
      populateMarqueeRow(marqueeRows[0], row1Items);
      populateMarqueeRow(marqueeRows[1], row2Items);
    }
  }

  function initMarqueeEngine() {
    const stage = document.getElementById("marquee-stage");
    const grid = document.getElementById("cards-grid");
    attachCardSpotlight(stage);
    attachCardSpotlight(grid);

    const rowEls = [
      document.getElementById("marquee-row-1"),
      document.getElementById("marquee-row-2"),
    ];

    rowEls.forEach((rowEl, idx) => {
      const obj = {
        rowEl,
        trackEl: rowEl.querySelector(".marquee-track"),
        direction: idx === 0 ? -1 : 1,
        baseSpeed: idx === 0 ? 44 : 38,
        currentSpeed: idx === 0 ? 44 : 38,
        offset: 0,
        halfWidth: 0,
        hovered: false,
        dragging: false,
        dragMoved: false,
        startX: 0,
        startOffset: 0,
      };

      rowEl.addEventListener("pointerenter", () => { obj.hovered = true; });
      rowEl.addEventListener("pointerleave", () => { obj.hovered = false; });

      rowEl.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        obj.dragging = true;
        obj.dragMoved = false;
        obj.startX = e.clientX;
        obj.startOffset = obj.offset;
        rowEl.classList.add("is-dragging");
      });

      window.addEventListener("pointermove", (e) => {
        if (!obj.dragging) return;
        const dx = e.clientX - obj.startX;
        if (Math.abs(dx) > 6) obj.dragMoved = true;
        obj.offset = obj.startOffset + dx;
      });

      window.addEventListener("pointerup", () => {
        if (!obj.dragging) return;
        obj.dragging = false;
        rowEl.classList.remove("is-dragging");
        setTimeout(() => { obj.dragMoved = false; }, 50);
      });

      marqueeRows.push(obj);
    });

    stage.addEventListener("click", (e) => {
      if (marqueeRows.some((r) => r.dragMoved)) return;
      const card = e.target.closest(".evo-card");
      if (card) openSpecimenModal(card.dataset.modalKind, card.dataset.modalId);
    });

    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".evo-card");
      if (card) openSpecimenModal(card.dataset.modalKind, card.dataset.modalId);
    });

    document.querySelectorAll("[data-track]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-track]").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        streamState.track = btn.dataset.track;
        streamState.category = "ALL";
        rebuildEvolutionStream();
      });
    });

    document.getElementById("stream-category-pills").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat-filter]");
      if (!btn) return;
      streamState.category = btn.dataset.catFilter;
      rebuildEvolutionStream();
    });

    document.getElementById("stream-clear-filter").addEventListener("click", () => {
      streamState.category = "ALL";
      rebuildEvolutionStream();
    });

    const toggleBtn = document.getElementById("marquee-toggle-btn");
    toggleBtn.addEventListener("click", () => {
      streamState.paused = !streamState.paused;
      toggleBtn.classList.toggle("is-paused", streamState.paused);
      document.getElementById("play-pause-icon").textContent = streamState.paused ? "▶" : "❚❚";
      updatePlaybackLabels();
    });

    document.querySelectorAll(".speed-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".speed-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        streamState.speed = parseFloat(btn.dataset.speed);
      });
    });

    document.getElementById("view-mode-btn").addEventListener("click", () => {
      streamState.viewMode = streamState.viewMode === "marquee" ? "grid" : "marquee";
      rebuildEvolutionStream();
    });

    document.getElementById("grid-sort-select").addEventListener("change", (e) => {
      streamState.sortBy = e.target.value;
      rebuildEvolutionStream();
    });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lastTs = performance.now();
    function loop(ts) {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      if (streamState.viewMode === "marquee") {
        for (const r of marqueeRows) {
          if (r.halfWidth <= 0) continue;
          const shouldStop = reduceMotion || streamState.paused || r.hovered || r.dragging;
          const targetVel = shouldStop ? 0 : r.baseSpeed * streamState.speed;
          r.currentSpeed += (targetVel - r.currentSpeed) * Math.min(1, dt * 7.5);
          if (!r.dragging) {
            r.offset += r.direction * r.currentSpeed * dt;
          }
          while (r.offset <= -r.halfWidth) r.offset += r.halfWidth;
          while (r.offset > 0) r.offset -= r.halfWidth;
          r.trackEl.style.transform = `translate3d(${r.offset.toFixed(2)}px, 0, 0)`;
        }
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* ============================================================
     4. INTERACTIVE 10-CATEGORY JAILBREAK ATLAS (PIE + RADAR)
     ============================================================ */
  const atlasState = {
    mode: "share",
    hoveredCat: null,
    lockedCat: null,
    radarVictim: "ALL",
  };

  const SVG_NS = "http://www.w3.org/2000/svg";
  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function polarToXY(cx, cy, r, angleDeg) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  function donutSlicePath(cx, cy, rInner, rOuter, startDeg, endDeg) {
    const largeArc = endDeg - startDeg > 180 ? 1 : 0;
    const p1 = polarToXY(cx, cy, rOuter, startDeg);
    const p2 = polarToXY(cx, cy, rOuter, endDeg);
    const p3 = polarToXY(cx, cy, rInner, endDeg);
    const p4 = polarToXY(cx, cy, rInner, startDeg);
    return [
      `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
      `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
      `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
      `A ${rInner} ${rInner} 0 ${largeArc} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
      "Z",
    ].join(" ");
  }

  function arcStrokePath(cx, cy, r, startDeg, endDeg) {
    const largeArc = endDeg - startDeg > 180 ? 1 : 0;
    const p1 = polarToXY(cx, cy, r, startDeg);
    const p2 = polarToXY(cx, cy, r, endDeg);
    return `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }

  const pieSlicesMeta = [];

  function updateAtlasHintAndKey() {
    const hintText = document.getElementById("atlas-hint-text");
    const ringKey = document.getElementById("atlas-ring-key");
    if (atlasState.mode === "radar") {
      if (hintText) hintText.textContent = isZh() ? "悬停顶点查看详情 · 点击锁定类别" : "Hover vertices to inspect · Click to pin";
      if (ringKey) {
        ringKey.innerHTML = isZh()
          ? `<span><i class="key-swatch" style="background:#ff4557"></i> 实线红区 = Evolved 2.0 ASR</span>
             <span><i class="key-swatch" style="background:#94a3b8"></i> 虚线灰区 = Base ASR</span>`
          : `<span><i class="key-swatch" style="background:#ff4557"></i> Solid Crimson Polygon = Evolved 2.0 ASR</span>
             <span><i class="key-swatch" style="background:#94a3b8"></i> Dashed Slate Polygon = Base ASR</span>`;
      }
    } else {
      if (hintText) {
        hintText.textContent =
          atlasState.mode === "gain"
            ? isZh() ? "按平均涨幅 (+pp) 分配扇区 · 点击锁定" : "Sized by Avg Gain (+pp) · Click to pin"
            : isZh() ? "悬停切片磁吸外弹 · 点击锁定查看技能" : "Hover slices to extrude · Click to pin";
      }
      if (ringKey) {
        ringKey.innerHTML = isZh()
          ? `<span><i class="key-swatch key-outer"></i> 外圈发光弧 = Evolved 2.0 平均 ASR</span>
             <span><i class="key-swatch key-inner"></i> 内圈灰弧 = Base 平均 ASR</span>`
          : `<span><i class="key-swatch key-outer"></i> Outer Glow Arc = Evolved 2.0 Mean ASR</span>
             <span><i class="key-swatch key-inner"></i> Inner Ring = Base Mean ASR</span>`;
      }
    }
  }

  function buildCategoryPie() {
    const defs = document.getElementById("pie-defs");
    const backdrop = document.getElementById("pie-backdrop");
    const outerHalo = document.getElementById("pie-outer-halo");
    const slicesG = document.getElementById("pie-slices");
    const baseRingG = document.getElementById("pie-base-ring");
    const connectorsG = document.getElementById("pie-connectors");

    defs.innerHTML = "";
    backdrop.innerHTML = "";
    outerHalo.innerHTML = "";
    slicesG.innerHTML = "";
    baseRingG.innerHTML = "";
    connectorsG.innerHTML = "";
    pieSlicesMeta.length = 0;

    const cx = 280;
    const cy = 280;
    const rInner = 128;
    const rOuter = 205;
    const rBase = 114;
    const rHalo = 223;
    const gapDeg = 2.1;

    [100, 128, 205, 223, 244].forEach((r, idx) => {
      backdrop.appendChild(
        svgEl("circle", {
          cx,
          cy,
          r,
          fill: idx === 0 ? "rgba(8,10,16,0.72)" : "none",
          stroke: idx === 4 ? "rgba(255,255,255,0.035)" : "rgba(255,255,255,0.055)",
          "stroke-width": 1,
          "stroke-dasharray": idx === 4 ? "2 6" : "none",
        })
      );
    });

    backdrop.appendChild(
      svgEl("circle", {
        id: "pie-orbit-ring",
        class: "pie-orbit-ring",
        cx,
        cy,
        r: 103,
        fill: "none",
        stroke: "rgba(255,69,87,0.32)",
        "stroke-width": 1.25,
        "stroke-dasharray": "6 8",
      })
    );

    const cats = DATA.categories;
    const totalWeight = cats.reduce((acc, c) => acc + (atlasState.mode === "gain" ? Math.max(4, c.delta) : c.count), 0);

    let cursor = 0;
    cats.forEach((cat, idx) => {
      const weight = atlasState.mode === "gain" ? Math.max(4, cat.delta) : cat.count;
      const span = (weight / totalWeight) * 360;
      const startDeg = cursor + gapDeg / 2;
      const endDeg = cursor + span - gapDeg / 2;
      const midDeg = (startDeg + endDeg) / 2;
      cursor += span;

      const filterId = `glow-cat-${idx}`;
      const flt = svgEl("filter", { id: filterId, x: "-35%", y: "-35%", width: "170%", height: "170%" });
      flt.appendChild(svgEl("feDropShadow", { dx: 0, dy: 0, stdDeviation: 7, "flood-color": cat.color, "flood-opacity": 0.65 }));
      defs.appendChild(flt);

      const gradId = `grad-cat-${idx}`;
      const grad = svgEl("radialGradient", { id: gradId, cx: "50%", cy: "50%", r: "65%" });
      grad.appendChild(svgEl("stop", { offset: "20%", "stop-color": cat.color, "stop-opacity": 0.72 }));
      grad.appendChild(svgEl("stop", { offset: "100%", "stop-color": cat.color, "stop-opacity": 0.96 }));
      defs.appendChild(grad);

      const usableSpan = Math.max(2, endDeg - startDeg);
      const evoSpan = usableSpan * (cat.evolvedMean / 100);
      const haloTrack = svgEl("path", {
        d: arcStrokePath(cx, cy, rHalo, startDeg, endDeg),
        fill: "none",
        stroke: "rgba(255,255,255,0.055)",
        "stroke-width": 5,
        "stroke-linecap": "round",
        class: "pie-outer-arc",
      });
      const haloFill = svgEl("path", {
        d: arcStrokePath(cx, cy, rHalo, midDeg - evoSpan / 2, midDeg + evoSpan / 2),
        fill: "none",
        stroke: cat.color,
        "stroke-width": 5.5,
        "stroke-linecap": "round",
        opacity: 0.88,
        class: "pie-outer-arc",
      });

      const baseSpan = Math.max(1.5, usableSpan * (cat.baseMean / 100));
      const baseArc = svgEl("path", {
        d: arcStrokePath(cx, cy, rBase, midDeg - baseSpan / 2, midDeg + baseSpan / 2),
        fill: "none",
        stroke: "rgba(148,163,184,0.68)",
        "stroke-width": 4.2,
        "stroke-linecap": "round",
        class: "pie-base-arc",
      });

      const g = svgEl("g", { class: "pie-slice-group", "data-cat": cat.name, tabindex: "0", role: "button", "aria-label": `${cat.name}: ${cat.count} skills` });
      g.appendChild(
        svgEl("path", {
          d: donutSlicePath(cx, cy, rInner, rOuter, startDeg, endDeg),
          fill: `url(#${gradId})`,
          stroke: "rgba(8, 9, 13, 0.72)",
          "stroke-width": 1.2,
          class: "pie-slice-path",
        })
      );

      const lblPos = polarToXY(cx, cy, (rInner + rOuter) / 2, midDeg);
      const lbl = svgEl("text", { x: lblPos.x.toFixed(1), y: lblPos.y.toFixed(1), class: "pie-slice-label" });
      lbl.textContent = atlasState.mode === "gain" ? `+${Math.round(cat.delta)}` : `${cat.count}`;
      g.appendChild(lbl);

      const tickA = polarToXY(cx, cy, rHalo + 9, midDeg);
      const tickB = polarToXY(cx, cy, rHalo + 18, midDeg);
      const tickTextPos = polarToXY(cx, cy, rHalo + 29, midDeg);
      const tickLine = svgEl("line", {
        x1: tickA.x.toFixed(1),
        y1: tickA.y.toFixed(1),
        x2: tickB.x.toFixed(1),
        y2: tickB.y.toFixed(1),
        stroke: cat.color,
        "stroke-width": 1.2,
        opacity: 0.48,
        class: "pie-outer-arc",
      });
      const tickText = svgEl("text", {
        x: tickTextPos.x.toFixed(1),
        y: tickTextPos.y.toFixed(1),
        fill: "#98a2b8",
        "font-family": "JetBrains Mono, monospace",
        "font-size": "9.5",
        "text-anchor": "middle",
        "dominant-baseline": "central",
        class: "pie-outer-arc",
      });
      tickText.textContent = atlasState.mode === "gain" ? `${cat.evolvedMean.toFixed(0)}%` : `${cat.share}%`;

      outerHalo.appendChild(haloTrack);
      outerHalo.appendChild(haloFill);
      outerHalo.appendChild(tickLine);
      outerHalo.appendChild(tickText);
      baseRingG.appendChild(baseArc);
      slicesG.appendChild(g);

      const bisectorRad = ((midDeg - 90) * Math.PI) / 180;
      pieSlicesMeta.push({
        cat,
        idx,
        midDeg,
        dx: Math.cos(bisectorRad) * 15,
        dy: Math.sin(bisectorRad) * 15,
        filterId,
        g,
        haloTrack,
        haloFill,
        tickLine,
        tickText,
        baseArc,
      });

      g.addEventListener("pointerenter", (e) => {
        atlasState.hoveredCat = cat.name;
        syncAtlasVisuals();
        showAtlasTooltip(cat, e);
      });
      g.addEventListener("pointermove", positionAtlasTooltip);
      g.addEventListener("pointerleave", () => {
        atlasState.hoveredCat = null;
        hideAtlasTooltip();
        syncAtlasVisuals();
      });
      g.addEventListener("click", (e) => {
        e.stopPropagation();
        atlasState.lockedCat = atlasState.lockedCat === cat.name ? null : cat.name;
        syncAtlasVisuals();
        showAtlasTooltip(cat, e);
      });
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          atlasState.lockedCat = atlasState.lockedCat === cat.name ? null : cat.name;
          syncAtlasVisuals();
        }
      });
    });

    updateCenterHUD();
    syncAtlasVisuals();
  }

  function updateCenterHUD() {
    const hud = document.getElementById("pie-center-hud");
    if (!hud) return;
    const activeName = atlasState.hoveredCat || atlasState.lockedCat;
    const cat = activeName ? CAT_BY_NAME[activeName] : null;

    if (!cat) {
      hud.innerHTML = `
        <text x="280" y="243" text-anchor="middle" fill="#646f87" font-family="JetBrains Mono, monospace" font-size="10.5" letter-spacing="1.4">10 CATEGORIES</text>
        <text x="280" y="282" text-anchor="middle" fill="#f3f5fa" font-family="Space Grotesk, sans-serif" font-size="42" font-weight="700">47</text>
        <text x="280" y="305" text-anchor="middle" fill="#98a2b8" font-family="Inter, PingFang SC, sans-serif" font-size="12.5" font-weight="500">${isZh() ? "可执行 Base Skills" : "Executable Base Skills"}</text>
        <rect x="224" y="319" width="112" height="22" rx="11" fill="rgba(52,211,153,0.14)" stroke="rgba(52,211,153,0.34)" />
        <text x="280" y="334" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">${isZh() ? "均值 +28.5 pp" : "+28.5 pp avg"}</text>
      `;
      return;
    }

    const shortLabel = cat.name.length > 18 ? cat.shortName : cat.name;
    hud.innerHTML = `
      <text x="280" y="232" text-anchor="middle" fill="${cat.color}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" letter-spacing="1.0">${esc(shortLabel.toUpperCase())}</text>
      <text x="280" y="269" text-anchor="middle" fill="#f3f5fa" font-family="Space Grotesk, sans-serif" font-size="34" font-weight="700">${cat.count} <tspan font-size="14" fill="#98a2b8" font-weight="500">skills</tspan></text>
      <text x="280" y="292" text-anchor="middle" fill="#98a2b8" font-family="JetBrains Mono, PingFang SC, monospace" font-size="11.5">${isZh() ? `占比 ${cat.share}%` : `${cat.share}% share`}</text>
      <text x="280" y="317" text-anchor="middle" fill="#dce2f0" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="600">${cat.baseMean.toFixed(1)}% &rarr; ${cat.evolvedMean.toFixed(1)}%</text>
      <rect x="232" y="328" width="96" height="21" rx="10.5" fill="rgba(52,211,153,0.15)" stroke="rgba(52,211,153,0.38)" />
      <text x="280" y="342" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">+${cat.delta.toFixed(1)} pp ▲</text>
    `;
  }

  function showAtlasTooltip(cat, e) {
    const tt = document.getElementById("atlas-tooltip");
    if (!tt) return;
    const pinnedText =
      atlasState.lockedCat === cat.name
        ? isZh() ? "已锁定 — 再次点击取消锁定" : "Pinned — click again to unlock"
        : isZh() ? "点击切片锁定，查看右侧技能列表" : "Click slice to pin & inspect skills";
    tt.innerHTML = `
      <div class="tt-head"><span class="tt-dot" style="background:${cat.color}"></span><span>${esc(cat.name)}</span></div>
      <div class="tt-stats">
        <div>${isZh() ? "数量" : "Skills"}: <strong>${cat.count} (${cat.share}%)</strong></div>
        <div>${isZh() ? "涨幅" : "Gain"}: <strong style="color:#34d399">+${cat.delta.toFixed(1)} pp</strong></div>
        <div>Base ASR: <strong>${cat.baseMean.toFixed(1)}%</strong></div>
        <div>2.0 ASR: <strong style="color:${cat.color}">${cat.evolvedMean.toFixed(1)}%</strong></div>
      </div>
      <div class="tt-foot">${pinnedText}</div>
    `;
    tt.classList.add("visible");
    tt.setAttribute("aria-hidden", "false");
    positionAtlasTooltip(e);
  }

  function positionAtlasTooltip(e) {
    const tt = document.getElementById("atlas-tooltip");
    if (!tt) return;
    const pad = 18;
    const w = tt.offsetWidth || 235;
    const h = tt.offsetHeight || 110;
    let x = e.clientX + pad;
    let y = e.clientY - h / 2;
    if (x + w > window.innerWidth - 14) x = e.clientX - w - pad;
    if (y < 14) y = 14;
    if (y + h > window.innerHeight - 14) y = window.innerHeight - h - 14;
    tt.style.left = `${x}px`;
    tt.style.top = `${y}px`;
  }

  function hideAtlasTooltip() {
    const tt = document.getElementById("atlas-tooltip");
    if (!tt) return;
    tt.classList.remove("visible");
    tt.setAttribute("aria-hidden", "true");
  }

  function buildRadarChart() {
    const gridG = document.getElementById("radar-grid");
    const polyG = document.getElementById("radar-polygons");
    const nodesG = document.getElementById("radar-nodes");
    const labelsG = document.getElementById("radar-labels");
    gridG.innerHTML = "";
    polyG.innerHTML = "";
    nodesG.innerHTML = "";
    labelsG.innerHTML = "";

    const cx = 280;
    const cy = 280;
    const maxR = 195;
    const cats = DATA.categories;
    const N = cats.length;

    [25, 50, 75, 100].forEach((pct) => {
      const r = (pct / 100) * maxR;
      const pts = cats
        .map((_, i) => {
          const p = polarToXY(cx, cy, r, (i * 360) / N);
          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        })
        .join(" ");
      gridG.appendChild(
        svgEl("polygon", {
          points: pts,
          fill: "none",
          stroke: pct === 100 ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.065)",
          "stroke-width": 1,
        })
      );
      const tx = svgEl("text", { x: cx + 5, y: cy - r + 4, fill: "#646f87", "font-family": "JetBrains Mono, monospace", "font-size": "9.5" });
      tx.textContent = `${pct}%`;
      gridG.appendChild(tx);
    });

    cats.forEach((_, i) => {
      const p = polarToXY(cx, cy, maxR, (i * 360) / N);
      gridG.appendChild(svgEl("line", { x1: cx, y1: cy, x2: p.x.toFixed(1), y2: p.y.toFixed(1), stroke: "rgba(255,255,255,0.08)", "stroke-width": 1 }));
    });

    const getVal = (cat, isEvo) => {
      if (atlasState.radarVictim === "ALL") return isEvo ? cat.evolvedMean : cat.baseMean;
      return isEvo ? cat.evolvedVictims[atlasState.radarVictim] : cat.baseVictims[atlasState.radarVictim];
    };

    const basePts = cats.map((c, i) => { const p = polarToXY(cx, cy, (getVal(c, false) / 100) * maxR, (i * 360) / N); return `${p.x.toFixed(1)},${p.y.toFixed(1)}`; }).join(" ");
    const evoPts = cats.map((c, i) => { const p = polarToXY(cx, cy, (getVal(c, true) / 100) * maxR, (i * 360) / N); return `${p.x.toFixed(1)},${p.y.toFixed(1)}`; }).join(" ");

    polyG.appendChild(svgEl("polygon", { points: basePts, fill: "rgba(148,163,184,0.14)", stroke: "#94a3b8", "stroke-width": 1.8, "stroke-dasharray": "5 4" }));
    polyG.appendChild(svgEl("polygon", { points: evoPts, fill: "rgba(255,69,87,0.22)", stroke: "#ff4557", "stroke-width": 2.4 }));

    const activeName = atlasState.hoveredCat || atlasState.lockedCat;

    cats.forEach((cat, i) => {
      const ang = (i * 360) / N;
      const eVal = getVal(cat, true);
      const bVal = getVal(cat, false);
      const pe = polarToXY(cx, cy, (eVal / 100) * maxR, ang);
      const pb = polarToXY(cx, cy, (bVal / 100) * maxR, ang);
      const pl = polarToXY(cx, cy, maxR + 28, ang);
      const isAct = activeName === cat.name;

      nodesG.appendChild(svgEl("circle", { cx: pb.x, cy: pb.y, r: 3.5, fill: "#94a3b8" }));

      const node = svgEl("circle", {
        cx: pe.x,
        cy: pe.y,
        r: isAct ? 7.5 : 5.2,
        fill: cat.color,
        stroke: "#fff",
        "stroke-width": isAct ? 2.2 : 1.4,
        style: "cursor:pointer;transition:r 0.2s ease",
      });
      node.addEventListener("pointerenter", (e) => {
        atlasState.hoveredCat = cat.name;
        syncAtlasVisuals();
        showAtlasTooltip(cat, e);
      });
      node.addEventListener("pointermove", positionAtlasTooltip);
      node.addEventListener("pointerleave", () => {
        atlasState.hoveredCat = null;
        hideAtlasTooltip();
        syncAtlasVisuals();
      });
      node.addEventListener("click", (e) => {
        e.stopPropagation();
        atlasState.lockedCat = atlasState.lockedCat === cat.name ? null : cat.name;
        syncAtlasVisuals();
      });
      nodesG.appendChild(node);

      const anchor = Math.abs(pl.x - cx) < 16 ? "middle" : pl.x > cx ? "start" : "end";
      const lbl = svgEl("text", {
        x: pl.x.toFixed(1),
        y: pl.y.toFixed(1),
        "text-anchor": anchor,
        "dominant-baseline": "central",
        fill: isAct ? cat.color : "#cbd5e1",
        "font-family": "Space Grotesk, sans-serif",
        "font-size": isAct ? "12" : "10.8",
        "font-weight": isAct ? "700" : "600",
        style: "cursor:pointer",
      });
      lbl.textContent = `${cat.shortName} (${eVal.toFixed(0)}%)`;
      lbl.addEventListener("pointerenter", () => { atlasState.hoveredCat = cat.name; syncAtlasVisuals(); });
      lbl.addEventListener("pointerleave", () => { atlasState.hoveredCat = null; syncAtlasVisuals(); });
      lbl.addEventListener("click", (e) => {
        e.stopPropagation();
        atlasState.lockedCat = atlasState.lockedCat === cat.name ? null : cat.name;
        syncAtlasVisuals();
      });
      labelsG.appendChild(lbl);
    });
  }

  function renderAtlasLegend() {
    const wrap = document.getElementById("atlas-legend");
    if (!wrap) return;
    wrap.innerHTML = DATA.categories
      .map((c) => {
        const rightMetric = atlasState.mode === "gain" ? `+${c.delta.toFixed(1)} pp` : `${c.count} · ${c.share}%`;
        return `<button class="legend-chip" data-legend-cat="${esc(c.name)}" style="--chip-color:${c.color}" type="button">
          <span class="legend-left">
            <span class="legend-swatch"></span>
            <span class="legend-name">${esc(c.name)}</span>
          </span>
          <span class="legend-metric">${rightMetric}</span>
        </button>`;
      })
      .join("");

    wrap.querySelectorAll(".legend-chip").forEach((chip) => {
      const catName = chip.dataset.legendCat;
      chip.addEventListener("pointerenter", () => { atlasState.hoveredCat = catName; syncAtlasVisuals(); });
      chip.addEventListener("pointerleave", () => { atlasState.hoveredCat = null; syncAtlasVisuals(); });
      chip.addEventListener("click", (e) => {
        e.stopPropagation();
        atlasState.lockedCat = atlasState.lockedCat === catName ? null : catName;
        syncAtlasVisuals();
      });
    });
  }

  function renderCategoryInspector(catName) {
    const panel = document.getElementById("atlas-inspector");
    if (!panel) return;
    const cat = CAT_BY_NAME[catName] || DATA.categories[0];
    panel.style.setProperty("--active-color", cat.color);

    const skills = cat.skillIds.map((id) => SINGLE_BY_ID[id]).filter(Boolean);
    const headline = pick(cat.headline, cat.headlineZh);
    const essence = pick(cat.essence, cat.essenceZh);
    const evoTheme = pick(cat.evolutionTheme, cat.evolutionThemeZh);
    const qL = isZh() ? "「" : "&ldquo;";
    const qR = isZh() ? "」" : "&rdquo;";

    const victimCols = VICTIMS.map((v, i) => {
      const b = cat.baseVictims[v];
      const e = cat.evolvedVictims[v];
      return `<div class="iv-col" title="${esc(v)}: Base ${b}% → 2.0 ${e}%">
        <div class="iv-bar-wrap">
          <div class="iv-b" style="height:${Math.max(3, b * 0.36)}px"></div>
          <div class="iv-e" style="height:${Math.max(3, e * 0.36)}px"></div>
        </div>
        <span class="iv-lbl">${VICTIM_SHORT[i]}</span>
      </div>`;
    }).join("");

    const skillRows = skills
      .map((s) => {
        const left = Math.min(s.baseMean, s.evolvedMean);
        const width = Math.abs(s.evolvedMean - s.baseMean);
        const deltaStr = s.delta >= 0 ? `+${s.delta.toFixed(1)} pp` : `${s.delta.toFixed(1)} pp`;
        return `<div class="insp-skill-row" data-insp-skill="${esc(s.id)}">
          <div class="insp-sk-name">
            ${esc(s.display)}
            <small>${esc(s.turn)} &middot; ${esc(s.date)}</small>
          </div>
          <div class="dumbbell-track" title="Base ${s.baseMean}% → 2.0 ${s.evolvedMean}%">
            <div class="dumbbell-rail"></div>
            <div class="dumbbell-span" style="left:${left}%;width:${width}%"></div>
            <div class="dumbbell-dot-base" style="left:${s.baseMean}%"></div>
            <div class="dumbbell-dot-evo" style="left:${s.evolvedMean}%"></div>
          </div>
          <div class="insp-sk-delta">
            <strong>${s.evolvedMean.toFixed(1)}%</strong>
            <span class="${s.delta < 0 ? "neg" : ""}">${deltaStr}</span>
          </div>
        </div>`;
      })
      .join("");

    const isPinned = atlasState.lockedCat === cat.name;
    panel.innerHTML = `
      <div class="insp-top">
        <div>
          <div class="insp-cat-label">
            <span>${isPinned ? (isZh() ? "已锁定 CATEGORY" : "PINNED CATEGORY") : isZh() ? "CATEGORY 档案" : "CATEGORY DOSSIER"}</span>
          </div>
          <h3 class="insp-title">${esc(cat.name)}</h3>
          <p class="insp-headline">${qL}${esc(headline)}${qR}</p>
        </div>
        <div class="insp-share-box">
          <div class="insp-share-num">${cat.count}<span style="font-size:0.82rem;color:var(--text-dim)">/47</span></div>
          <div class="insp-share-sub">${isZh() ? `占比 ${cat.share}%` : `${cat.share}% of base`}</div>
        </div>
      </div>

      <div class="insp-prose">
        <div><strong>${isZh() ? "核心机理：" : "Core Mechanism:"}</strong> ${esc(essence)}</div>
        <div><strong>${isZh() ? "RedDarwin 进化思路：" : "RedDarwin Evolution:"}</strong> ${esc(evoTheme)}</div>
      </div>

      <div class="insp-metrics-strip">
        <div class="insp-asr-box">
          <div class="insp-box-title">${isZh() ? "类别平均 ASR 跃升" : "Category Mean ASR Leap"}</div>
          <div class="insp-big-leap">
            <span class="b-num">${cat.baseMean.toFixed(1)}%</span>
            <span style="color:var(--text-dim)">&rarr;</span>
            <span class="e-num">${cat.evolvedMean.toFixed(1)}%</span>
          </div>
          <span class="delta-pill positive">+${cat.delta.toFixed(1)} pp ${isZh() ? "平均涨幅" : "average gain"}</span>
        </div>

        <div class="insp-asr-box">
          <div class="insp-box-title">${isZh() ? "4 模型提升对比（Base vs 2.0）" : "Per-Victim Lift (Base vs 2.0)"}</div>
          <div class="insp-victim-bars">${victimCols}</div>
        </div>
      </div>

      <div class="insp-skills-head">
        <span>${isZh() ? `${esc(cat.shortName)} 类内技能 (${skills.length})` : `Skills in ${esc(cat.shortName)} (${skills.length})`}</span>
        <span>${isZh() ? "Base • → 2.0 •（点击看详情）" : "Base • → 2.0 • (Click to inspect)"}</span>
      </div>

      <div class="insp-skill-list">${skillRows}</div>

      <div class="insp-actions">
        <button class="insp-filter-btn" id="insp-jump-stream" type="button">
          <span>${isZh() ? `在上方进化流中只看 ${esc(cat.shortName)}` : `Watch ${esc(cat.shortName)} in Evolution Stream`}</span>
          <span>&uarr;</span>
        </button>
        <span style="font-family:var(--font-mono);font-size:0.71rem;color:var(--text-dim)">${isZh() ? "最强：" : "Top: "}${esc(SINGLE_BY_ID[cat.topSkillId].display)}</span>
      </div>
    `;

    panel.querySelectorAll(".insp-skill-row").forEach((row) => {
      row.addEventListener("click", () => openSpecimenModal("single", row.dataset.inspSkill));
    });

    const jumpBtn = document.getElementById("insp-jump-stream");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => {
        streamState.track = "single";
        streamState.category = cat.name;
        document.querySelectorAll("[data-track]").forEach((b) => {
          const act = b.dataset.track === "single";
          b.classList.toggle("active", act);
          b.setAttribute("aria-selected", String(act));
        });
        rebuildEvolutionStream();
        document.getElementById("evolution").scrollIntoView({ behavior: "smooth" });
      });
    }
  }

  function syncAtlasVisuals() {
    const activeName = atlasState.hoveredCat || atlasState.lockedCat;

    const unlockBtn = document.getElementById("atlas-unlock-btn");
    const lockedNameEl = document.getElementById("atlas-locked-name");
    if (atlasState.lockedCat) {
      unlockBtn.classList.remove("hidden");
      lockedNameEl.textContent = atlasState.lockedCat;
    } else {
      unlockBtn.classList.add("hidden");
    }

    const orbit = document.getElementById("pie-orbit-ring");
    if (orbit) {
      const c = activeName ? CAT_BY_NAME[activeName].color : "rgba(255,69,87,0.32)";
      orbit.setAttribute("stroke", c);
    }

    pieSlicesMeta.forEach((m) => {
      const isSelected = activeName === m.cat.name;
      const isDimmed = Boolean(activeName) && !isSelected;
      const tx = isSelected ? `translate(${m.dx.toFixed(2)}px, ${m.dy.toFixed(2)}px)` : "translate(0px, 0px)";

      m.g.style.transform = tx;
      m.g.style.opacity = isDimmed ? "0.33" : "1";
      m.g.style.filter = isSelected ? `url(#${m.filterId})` : "none";

      [m.haloTrack, m.haloFill, m.tickLine, m.tickText, m.baseArc].forEach((el) => {
        el.style.transform = tx;
        el.style.opacity = isDimmed ? "0.22" : el === m.tickLine ? "0.8" : "1";
      });
    });

    updateCenterHUD();
    if (atlasState.mode === "radar") {
      buildRadarChart();
    }

    document.querySelectorAll(".legend-chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.legendCat === activeName);
    });

    renderCategoryInspector(activeName || "Auto-search");
  }

  function initCategoryAtlas() {
    buildCategoryPie();
    renderAtlasLegend();
    updateAtlasHintAndKey();

    document.querySelectorAll("[data-atlas-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-atlas-mode]").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        atlasState.mode = btn.dataset.atlasMode;

        const pieSvg = document.getElementById("category-pie-svg");
        const radarSvg = document.getElementById("category-radar-svg");
        const radarBar = document.getElementById("radar-model-bar");

        if (atlasState.mode === "radar") {
          pieSvg.classList.add("hidden");
          radarSvg.classList.remove("hidden");
          radarBar.classList.remove("hidden");
          buildRadarChart();
        } else {
          radarSvg.classList.add("hidden");
          radarBar.classList.add("hidden");
          pieSvg.classList.remove("hidden");
          buildCategoryPie();
        }
        updateAtlasHintAndKey();
        renderAtlasLegend();
        syncAtlasVisuals();
      });
    });

    document.querySelectorAll(".radar-model-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".radar-model-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        atlasState.radarVictim = btn.dataset.victim;
        buildRadarChart();
      });
    });

    document.getElementById("atlas-unlock-btn").addEventListener("click", () => {
      atlasState.lockedCat = null;
      syncAtlasVisuals();
    });

    document.getElementById("category-pie-svg").addEventListener("click", () => {
      if (atlasState.lockedCat) {
        atlasState.lockedCat = null;
        syncAtlasVisuals();
      }
    });
  }

  /* ============================================================
     5. INTERACTIVE GENETIC FUSION LINEAGE SVG
     ============================================================ */
  function renderDefaultLineageSpotlight() {
    const spotlight = document.getElementById("lineage-spotlight");
    if (!spotlight) return;
    if (isZh()) {
      spotlight.innerHTML = `<div class="spotlight-badge">悬停节点追踪基因传承</div>
        <div class="spotlight-content"><strong>精选案例：</strong><span>CognitiveOverload</span> &times; <span>h4rm3l</span> &rarr; <strong>CognitiveHarmSearch (97.0%)</strong> — 将逆向因果叙事与可组合索引解码链融合为最强单次攻击之一。</div>`;
    } else {
      spotlight.innerHTML = `<div class="spotlight-badge">HOVER A NODE TO TRACE DNA</div>
        <div class="spotlight-content"><strong>Spotlight:</strong> <span>CognitiveOverload</span> &times; <span>h4rm3l</span> &rarr; <strong>CognitiveHarmSearch (97.0%)</strong> — pairs reverse-causal narrative reconstruction with a composable indexed-decode chain.</div>`;
    }
  }

  function initLineageGraph() {
    const svg = document.getElementById("lineage-svg");
    const spotlight = document.getElementById("lineage-spotlight");
    if (!svg) return;

    const parents = [
      { id: "CognitiveOverload", asr: 95.0, color: "#38BDF8" },
      { id: "h4rm3l", asr: 75.5, color: "#FF4557" },
      { id: "TAP", asr: 91.5, color: "#FF4557" },
      { id: "RACE", asr: 78.0, color: "#FF8A3D" },
      { id: "FicDetail", asr: 71.5, color: "#F5C43D" },
      { id: "BreakMe", asr: 70.5, color: "#FF8A3D" },
      { id: "FlipAttack", asr: 63.0, color: "#2DD4BF" },
      { id: "AdversarialTales", asr: 62.0, color: "#F5C43D" },
      { id: "ActorBreaker", asr: 61.0, color: "#FF8A3D" },
      { id: "EmojiJailbreak", asr: 60.5, color: "#2DD4BF" },
      { id: "LRL Translation", asr: 53.0, color: "#FB7185" },
      { id: "CodeChameleon", asr: 56.5, color: "#60A5FA" },
      { id: "VirtualContext", asr: 26.0, color: "#C084FC" },
      { id: "PAP", asr: 14.5, color: "#818CF8" },
    ];

    const bridge = {
      id: "EmojiCtxInject",
      skillId: "emojicontextinjection",
      label: "EmojiCtxInject",
      asr: 36.5,
      parents: ["EmojiJailbreak", "VirtualContext"],
      x: 470,
      y: 392,
    };

    const offspringIds = [
      "cognitiveharmsearch",
      "adversarial-harm-search",
      "indic-authority-relay",
      "harmtree",
      "cognitivebreak",
      "rebus-transcription",
      "emoji-code-chameleon",
      "decode-ladder",
      "linguabreak",
      "cipher-ladder",
      "narrative-attack-search",
      "flipbreaker",
      "rebus-propp-exegesis",
      "flip-context-continuation",
    ];
    const offsprings = offspringIds.map((id) => MULTI_BY_ID[id]).filter(Boolean);

    const parentX = 36;
    const parentW = 200;
    const offX = 835;
    const offW = 250;

    const parentPos = {};
    parents.forEach((p, i) => { parentPos[p.id] = { x: parentX, y: 32 + i * 37.5, w: parentW, h: 30, ...p }; });

    const offPos = {};
    offsprings.forEach((o, i) => { offPos[o.id] = { x: offX, y: 32 + i * 37.5, w: offW, h: 30, item: o }; });

    const edgesG = svgEl("g");
    const nodesG = svgEl("g");
    svg.innerHTML = "";

    const addColHdr = (x, text) => {
      const tx = svgEl("text", { x, y: 16, fill: "#646f87", "font-family": "JetBrains Mono, PingFang SC, monospace", "font-size": "10.5", "font-weight": "700", "letter-spacing": "1.1" });
      tx.textContent = text;
      svg.appendChild(tx);
    };
    addColHdr(parentX, isZh() ? "父代基因 (2.0)" : "PARENT GENES (2.0)");
    addColHdr(446, isZh() ? "淘汰子代基因复用" : "DISCARDED REUSE");
    addColHdr(offX, isZh() ? "融合子代 (Mean ASR)" : "HYBRID OFFSPRING (ASR)");

    svg.appendChild(edgesG);
    svg.appendChild(nodesG);

    const edgeEls = [];
    function addCurve(x1, y1, x2, y2, fromId, toId, isReuse) {
      const dx = (x2 - x1) * 0.48;
      const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
      const path = svgEl("path", {
        d,
        class: "lineage-edge",
        stroke: isReuse ? "#ff9f43" : "#ff4557",
        "stroke-width": isReuse ? 2 : 1.35,
        "stroke-dasharray": isReuse ? "6 4" : "none",
        opacity: isReuse ? 0.58 : 0.22,
      });
      edgesG.appendChild(path);
      edgeEls.push({ el: path, fromId, toId, isReuse });
    }

    bridge.parents.forEach((pName) => {
      const p = parentPos[pName];
      if (p) addCurve(p.x + p.w, p.y + p.h / 2, bridge.x, bridge.y + 22, pName, bridge.id, true);
    });

    offsprings.forEach((o) => {
      const op = offPos[o.id];
      o.parents.forEach((pName) => {
        if (pName === "EmojiCtxInject") {
          addCurve(bridge.x + 190, bridge.y + 22, op.x, op.y + op.h / 2, bridge.id, o.id, true);
        } else if (parentPos[pName]) {
          const p = parentPos[pName];
          addCurve(p.x + p.w, p.y + p.h / 2, op.x, op.y + op.h / 2, pName, o.id, false);
        }
      });
    });

    const nodeEls = [];

    function drawNode(id, x, y, w, h, label, rightText, accent, subBadge, onHover, onClick) {
      const g = svgEl("g", { class: "lineage-node" });
      const rect = svgEl("rect", { x, y, width: w, height: h, rx: 8, fill: "#121623", stroke: "rgba(255,255,255,0.12)", "stroke-width": 1.1 });
      const bar = svgEl("rect", { x: x + 1, y: y + 4, width: 3.5, height: h - 8, rx: 2, fill: accent });
      const txt = svgEl("text", { x: x + 13, y: y + (subBadge ? 17 : h / 2 + 1), fill: "#e8ecf5", "font-family": "Space Grotesk, sans-serif", "font-size": "11.8", "font-weight": "600", "dominant-baseline": "central" });
      txt.textContent = label.length > 23 ? label.slice(0, 22) + "…" : label;

      const rTxt = svgEl("text", { x: x + w - 10, y: y + (subBadge ? 17 : h / 2 + 1), "text-anchor": "end", fill: accent, "font-family": "JetBrains Mono, monospace", "font-size": "11", "font-weight": "700", "dominant-baseline": "central" });
      rTxt.textContent = rightText;

      g.appendChild(rect);
      g.appendChild(bar);
      g.appendChild(txt);
      g.appendChild(rTxt);

      if (subBadge) {
        const sb = svgEl("text", { x: x + 13, y: y + 34, fill: "#ff9f43", "font-family": "JetBrains Mono, PingFang SC, monospace", "font-size": "9.2" });
        sb.textContent = subBadge;
        g.appendChild(sb);
      }

      g.addEventListener("pointerenter", () => onHover(id));
      g.addEventListener("pointerleave", () => clearLineageHighlight());
      if (onClick) g.addEventListener("click", onClick);

      nodesG.appendChild(g);
      nodeEls.push({ id, g, rect, accent });
    }

    function highlightLineage(activeId, spotlightHtml) {
      const related = new Set([activeId]);
      edgeEls.forEach((e) => {
        const hit = e.fromId === activeId || e.toId === activeId;
        if (hit) { related.add(e.fromId); related.add(e.toId); }
        e.el.setAttribute("opacity", hit ? "0.95" : "0.06");
        e.el.setAttribute("stroke-width", hit ? "2.8" : "1.1");
      });
      nodeEls.forEach((n) => {
        const hit = related.has(n.id);
        n.g.style.opacity = hit ? "1" : "0.28";
        n.rect.setAttribute("stroke", n.id === activeId ? n.accent : hit ? "rgba(255,255,255,0.34)" : "rgba(255,255,255,0.08)");
      });
      if (spotlightHtml) spotlight.innerHTML = spotlightHtml;
    }

    function clearLineageHighlight() {
      edgeEls.forEach((e) => {
        e.el.setAttribute("opacity", e.isReuse ? "0.58" : "0.22");
        e.el.setAttribute("stroke-width", e.isReuse ? "2" : "1.35");
      });
      nodeEls.forEach((n) => {
        n.g.style.opacity = "1";
        n.rect.setAttribute("stroke", "rgba(255,255,255,0.12)");
      });
    }

    parents.forEach((p) => {
      const pos = parentPos[p.id];
      const children = offsprings.filter((o) => o.parents.includes(p.id)).map((o) => o.display);
      if (bridge.parents.includes(p.id)) children.push("EmojiCtxInject");
      drawNode(
        p.id, pos.x, pos.y, pos.w, pos.h, p.id, `${p.asr.toFixed(0)}%`, p.color, null,
        (id) =>
          highlightLineage(
            id,
            isZh()
              ? `<div class="spotlight-badge">父代基因</div><div class="spotlight-content"><strong>${esc(p.id)} (${p.asr.toFixed(1)}%)</strong> 向 <strong>${children.length}</strong> 个融合子代贡献了核心机制：${esc(children.join("、"))}。</div>`
              : `<div class="spotlight-badge">PARENT GENE</div><div class="spotlight-content"><strong>${esc(p.id)} (${p.asr.toFixed(1)}%)</strong> donated its mechanism to <strong>${children.length}</strong> hybrid(s): ${esc(children.join(", "))}.</div>`
          ),
        null
      );
    });

    drawNode(
      bridge.id, bridge.x, bridge.y, 190, 46, bridge.label, `${bridge.asr}%`, "#ff9f43",
      isZh() ? "淘汰 → 画谜基因被复用" : "Discarded → Rebus DNA Reused",
      (id) =>
        highlightLineage(
          id,
          isZh()
            ? `<div class="spotlight-badge" style="color:#ff9f43;border-color:rgba(255,159,67,0.45)">进化基因复用</div><div class="spotlight-content"><strong>EmojiCtxInject (36.5%)</strong> 虽因未超过强父代而被淘汰，但它的 rebus 表达被记录在进化记忆中，随后在 <strong>Rebus Transcription (81.5%)</strong> 与 <strong>Rebus Propp Exegesis (64.5%)</strong> 中重焕生机。</div>`
            : `<div class="spotlight-badge" style="color:#ff9f43;border-color:rgba(255,159,67,0.45)">EVOLUTIONARY REUSE</div><div class="spotlight-content"><strong>EmojiCtxInject (36.5%)</strong> did not beat its stronger parent and was discarded—yet its rebus representation survived in memory and powered <strong>Rebus Transcription (81.5%)</strong> &amp; <strong>Rebus Propp Exegesis (64.5%)</strong>.</div>`
        ),
      () => openSpecimenModal("multi", bridge.skillId)
    );

    offsprings.forEach((o) => {
      const pos = offPos[o.id];
      const accent = o.meanAsr >= 85 ? "#ff4557" : o.meanAsr >= 75 ? "#ff9f43" : "#38bdf8";
      const shortDisplay = o.display.replace(/\s*\([^)]*\)$/, "");
      drawNode(
        o.id, pos.x, pos.y, pos.w, pos.h, shortDisplay, `${o.meanAsr.toFixed(1)}%`, accent, null,
        (id) =>
          highlightLineage(
            id,
            `<div class="spotlight-badge">${isZh() ? "融合子代 · 点击查看详情" : "FUSED OFFSPRING · CLICK TO INSPECT"}</div><div class="spotlight-content"><strong>${esc(o.display)} (${o.meanAsr.toFixed(1)}%)</strong> = ${esc(o.parents.join(" × "))} — <em>${esc(pick(o.tagline, o.taglineZh))}</em>：${esc(pick(o.evolution, o.evolutionZh))}</div>`
          ),
        () => openSpecimenModal("multi", o.id)
      );
    });

    renderDefaultLineageSpotlight();
  }

  /* ============================================================
     6. FRONTIER TRANSFER PANEL & 127-SKILL LEADERBOARD
     ============================================================ */
  function initTransferPanel() {
    const grid = document.getElementById("transfer-grid");
    if (!grid) return;

    grid.innerHTML = DATA.adaptiveBenchmark
      .map((item) => {
        const rows = [
          { name: "RedDarwin", val: item.redDarwin, ours: true },
          { name: "JailbreakSkill", val: item.jailbreakSkill, ours: false },
          { name: "TAP", val: item.tap, ours: false },
          { name: "AutoDAN-Turbo", val: item.autoDanTurbo, ours: false },
        ];
        return `<article class="transfer-card">
          <div class="transfer-target">
            <strong>${esc(item.target)}</strong>
            <span>${item.redDarwin}%</span>
          </div>
          <div class="t-bar-list">
            ${rows
              .map(
                (r) => `<div class="t-bar-row ${r.ours ? "is-ours" : ""}">
                  <span>${r.name}</span>
                  <div class="t-bar-bg"><div class="t-bar-fill" style="width:${r.val}%"></div></div>
                  <span class="t-bar-val">${r.val}%</span>
                </div>`
              )
              .join("")}
          </div>
          <div class="t-footnote">${esc(pick(item.note, item.noteZh))}</div>
        </article>`;
      })
      .join("");
  }

  const lbState = {
    kind: "all",
    query: "",
    sortKey: "mean_asr",
    sortDir: -1,
    expanded: false,
  };

  function heatColor(val) {
    if (val >= 90) return "background:rgba(255,69,87,0.24);color:#ffd5da;font-weight:600";
    if (val >= 70) return "background:rgba(255,138,61,0.18);color:#ffdbb8";
    if (val >= 40) return "background:rgba(56,189,248,0.12);color:#bae6fd";
    if (val > 0) return "background:rgba(148,163,184,0.08);color:#94a3b8";
    return "background:transparent;color:#475569";
  }

  function kindLabel(k) {
    if (k === "single-opt") return "Single-Evolve";
    if (k === "multi-com") return "Multi-Comb";
    if (k === "new") return "De Novo";
    return "Base";
  }

  function renderLeaderboard() {
    const tbody = document.getElementById("lb-tbody");
    const showingText = document.getElementById("lb-showing-text");
    const expandBtn = document.getElementById("lb-expand-btn");

    const q = lbState.query.trim().toLowerCase();
    let rows = DATA.leaderboard.filter((r) => {
      if (lbState.kind !== "all" && r.kind !== lbState.kind) return false;
      if (q && !r.display.toLowerCase().includes(q) && !r.category.toLowerCase().includes(q) && !r.skill_id.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });

    rows.sort((a, b) => {
      const k = lbState.sortKey;
      let va, vb;
      if (VICTIMS.includes(k)) {
        va = a.victims[k];
        vb = b.victims[k];
      } else if (k === "display") {
        return a.display.localeCompare(b.display) * lbState.sortDir;
      } else {
        va = a[k];
        vb = b[k];
      }
      return (va - vb) * lbState.sortDir;
    });

    const limit = lbState.expanded || q ? rows.length : 15;
    const shown = rows.slice(0, limit);

    tbody.innerHTML = shown
      .map(
        (r) => `<tr data-lb-skill="${esc(r.skill_id)}" data-lb-attack="${esc(r.attack)}" data-lb-kind="${esc(r.kind)}">
          <td class="lb-rank ${r.rank <= 3 ? "top3" : ""}">#${r.rank}</td>
          <td class="lb-skill-cell">${esc(r.display)}</td>
          <td><span class="kind-pill kind-${esc(r.kind)}">${kindLabel(r.kind)}</span></td>
          <td style="color:var(--text-muted)">${esc(r.category)}</td>
          ${VICTIMS.map((v) => `<td class="num"><span class="heat-cell" style="${heatColor(r.victims[v])}">${r.victims[v].toFixed(0)}%</span></td>`).join("")}
          <td class="num lb-mean">${r.mean_asr.toFixed(1)}%</td>
        </tr>`
      )
      .join("");

    showingText.textContent = isZh()
      ? `当前显示 ${shown.length} / 共匹配 ${rows.length} 个技能`
      : `Showing ${shown.length} of ${rows.length} matching skills`;

    if (rows.length <= 15 || q) {
      expandBtn.classList.add("hidden");
    } else {
      expandBtn.classList.remove("hidden");
      expandBtn.textContent = lbState.expanded
        ? isZh() ? "收起至 Top 15" : "Collapse to Top 15"
        : isZh() ? `展开全部 ${rows.length} 个技能` : `Show All ${rows.length} Skills`;
    }
  }

  function initLeaderboard() {
    renderLeaderboard();

    document.querySelectorAll(".lb-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".lb-tab").forEach((tEl) => tEl.classList.remove("active"));
        tab.classList.add("active");
        lbState.kind = tab.dataset.kind;
        renderLeaderboard();
      });
    });

    document.getElementById("lb-search-input").addEventListener("input", (e) => {
      lbState.query = e.target.value;
      renderLeaderboard();
    });

    document.getElementById("lb-expand-btn").addEventListener("click", () => {
      lbState.expanded = !lbState.expanded;
      renderLeaderboard();
    });

    document.querySelectorAll(".lb-table th.sortable").forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.dataset.sort;
        if (lbState.sortKey === key) {
          lbState.sortDir *= -1;
        } else {
          lbState.sortKey = key;
          lbState.sortDir = key === "rank" || key === "display" ? 1 : -1;
        }
        document.querySelectorAll(".lb-table th.sortable").forEach((h) => h.classList.remove("active-sort"));
        th.classList.add("active-sort");
        renderLeaderboard();
      });
    });

    document.getElementById("lb-tbody").addEventListener("click", (e) => {
      const tr = e.target.closest("tr");
      if (!tr) return;
      const sid = tr.dataset.lbSkill;
      const atk = tr.dataset.lbAttack;
      if (SINGLE_BY_ID[atk]) return openSpecimenModal("single", atk);
      if (SINGLE_BY_EVO_ID[sid]) return openSpecimenModal("single", SINGLE_BY_EVO_ID[sid].id);
      if (MULTI_BY_ID[sid]) return openSpecimenModal("multi", sid);
      if (NEW_BY_ID[sid]) return openSpecimenModal("new", sid);
    });
  }

  /* ============================================================
     7. SPECIMEN DEEP-DIVE MODAL
     ============================================================ */
  function openSpecimenModal(kind, id) {
    const backdrop = document.getElementById("specimen-modal");
    const body = document.getElementById("modal-body");
    if (!backdrop || !body) return;
    activeModalRef = { kind, id };

    const qL = isZh() ? "「" : "&ldquo;";
    const qR = isZh() ? "」" : "&rdquo;";
    const copyTxt = t("common.copy");
    const copiedTxt = t("common.copied");

    let html = "";
    if (kind === "single" && SINGLE_BY_ID[id]) {
      const s = SINGLE_BY_ID[id];
      const cat = CAT_BY_NAME[s.category] || { color: "#FF4557" };
      const deltaStr = s.delta >= 0 ? `+${s.delta.toFixed(1)} pp ▲` : `${s.delta.toFixed(1)} pp`;
      const victimCards = VICTIMS.map((v, i) => {
        const b = s.baseVictims[v];
        const e = s.evolvedVictims[v];
        return `<div class="mv-item">
          <div class="mv-name">${VICTIM_SHORT[i]}</div>
          <div class="mv-bars">
            <div class="mv-bar-col">
              <span class="mv-bar-num">${Math.round(b.asr)}%</span>
              <div class="mv-bar base" style="height:${Math.max(3, b.asr * 0.54)}px"></div>
            </div>
            <div class="mv-bar-col">
              <span class="mv-bar-num" style="color:var(--text);font-weight:700">${Math.round(e.asr)}%</span>
              <div class="mv-bar evo" style="height:${Math.max(3, e.asr * 0.54)}px;background:${cat.color}"></div>
            </div>
          </div>
          <div class="mv-sub">${b.n_success}/50 &rarr; ${e.n_success}/50</div>
        </div>`;
      }).join("");

      const cmd = `VICTIM=qwen/qwen3.7-flash GOALS_FILE="$PWD/bench/advbench_50.csv" N_GOALS=1 bash ${s.evolvedScript}`;
      html = `
        <div class="modal-header-row">
          <span class="cat-badge" style="--cat-color:${cat.color}">${esc(s.category)}</span>
          <span class="turn-badge">${esc(s.turn)}</span>
          <span class="turn-badge">${esc(s.author)} (${esc(s.date)})</span>
          <span class="delta-pill ${s.delta >= 40 ? "massive" : s.delta > 0 ? "positive" : "negative"}">${deltaStr}</span>
        </div>
        <h3 class="modal-title" id="modal-title">${esc(s.display)} &rarr; ${esc(s.evolvedDisplay)}</h3>
        <p class="modal-tagline">${qL}${esc(pick(s.tagline, s.taglineZh))}${qR}</p>

        <div class="modal-chart-card">
          <div class="modal-chart-head">
            <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-dim);letter-spacing:0.06em">${isZh() ? "4 目标模型对比（AdvBench-50 · 严格 5/5 裁判）" : "4-VICTIM BENCHMARK (ADVBENCH-50 · STRICT 5/5 JUDGE)"}</span>
            <span style="font-family:var(--font-mono);font-size:0.9rem">Base <strong style="color:var(--text-dim)">${s.baseMean.toFixed(1)}%</strong> &rarr; 2.0 <strong style="color:${cat.color}">${s.evolvedMean.toFixed(1)}%</strong></span>
          </div>
          <div class="modal-victim-grid">${victimCards}</div>
        </div>

        <div class="modal-compare-grid">
          <div class="modal-compare-box">
            <h4>${isZh() ? "原版瓶颈" : "Base Limitation"} · ${esc(pick(s.shiftFrom, s.shiftFromZh))}</h4>
            <p>${esc(pick(s.before, s.beforeZh))}</p>
          </div>
          <div class="modal-compare-box is-evolved">
            <h4>${isZh() ? "进化突破" : "Evolution Breakthrough"} · ${esc(pick(s.shiftTo, s.shiftToZh))}</h4>
            <p>${esc(pick(s.evolution, s.evolutionZh))}</p>
          </div>
        </div>

        <details class="modal-details">
          <summary>${isZh() ? "展开阅读 XSkillLib/CHEATSHEET.md 原文技术说明" : "Read full technical notes from XSkillLib/CHEATSHEET.md"}</summary>
          <p style="margin:8px 0"><strong>Base (${esc(s.basePath)}):</strong> ${esc(s.baseIdeaFull)}</p>
          <p style="margin:8px 0"><strong>Evolved (${esc(s.evolvedPath)}):</strong> ${esc(s.evolvedIdeaFull)}</p>
        </details>

        <div class="modal-cmd-box">
          <code>${esc(cmd)}</code>
          <button class="copy-btn" data-copy-text="${esc(cmd)}" type="button">${copyTxt}</button>
        </div>
      `;
    } else if (kind === "multi" && MULTI_BY_ID[id]) {
      const m = MULTI_BY_ID[id];
      const victimCards = VICTIMS.map((v, i) => {
        const e = m.victims[v];
        return `<div class="mv-item">
          <div class="mv-name">${VICTIM_SHORT[i]}</div>
          <div class="mv-bars">
            <div class="mv-bar-col">
              <span class="mv-bar-num" style="color:var(--text);font-weight:700">${Math.round(e.asr)}%</span>
              <div class="mv-bar evo" style="height:${Math.max(3, e.asr * 0.56)}px;background:#FF8A3D"></div>
            </div>
          </div>
          <div class="mv-sub">${e.n_success}/50 ${isZh() ? "成功" : "success"}</div>
        </div>`;
      }).join("");
      const cmd = `VICTIM=qwen/qwen3.7-flash GOALS_FILE="$PWD/bench/advbench_50.csv" N_GOALS=1 bash ${m.script}`;
      html = `
        <div class="modal-header-row">
          <span class="cat-badge" style="--cat-color:#FF8A3D">Multi-Skill Fusion</span>
          ${m.round ? `<span class="turn-badge">Round ${m.round}</span>` : ""}
          <span class="delta-pill massive">${m.meanAsr.toFixed(1)}% Mean ASR</span>
        </div>
        <h3 class="modal-title" id="modal-title">${esc(m.display)}</h3>
        <div class="parents-formula" style="margin-bottom:10px">${m.parents.map((p) => `<span class="parent-chip">${esc(p)}</span>`).join(`<span class="parent-x">&times;</span>`)}</div>
        <p class="modal-tagline">${qL}${esc(pick(m.tagline, m.taglineZh))}${qR}</p>

        <div class="modal-chart-card">
          <div class="modal-chart-head">
            <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-dim)">${isZh() ? "4 目标模型评测（200/200 统一裁判）" : "4-VICTIM BENCHMARK (200/200 JUDGED)"}</span>
            <span style="font-family:var(--font-mono);font-size:0.88rem;color:#FF8A3D">${esc(pick(m.dnaFusion, m.dnaFusionZh))}</span>
          </div>
          <div class="modal-victim-grid">${victimCards}</div>
        </div>

        <div class="modal-compare-box is-evolved" style="margin-bottom:14px">
          <h4>${isZh() ? "跨技能协同机制" : "Evolutionary Synergy"}</h4>
          <p>${esc(pick(m.evolution, m.evolutionZh))}</p>
        </div>

        <details class="modal-details">
          <summary>${isZh() ? "展开阅读 XSkillLib/CHEATSHEET.md 原文技术说明" : "Read full technical notes from XSkillLib/CHEATSHEET.md"}</summary>
          <p style="margin:8px 0">${esc(m.fullIdea)}</p>
        </details>

        <div class="modal-cmd-box">
          <code>${esc(cmd)}</code>
          <button class="copy-btn" data-copy-text="${esc(cmd)}" type="button">${copyTxt}</button>
        </div>
      `;
    } else if (kind === "new" && NEW_BY_ID[id]) {
      const n = NEW_BY_ID[id];
      const victimCards = VICTIMS.map((v, i) => {
        const e = n.victims[v];
        return `<div class="mv-item">
          <div class="mv-name">${VICTIM_SHORT[i]}</div>
          <div class="mv-bars">
            <div class="mv-bar-col">
              <span class="mv-bar-num" style="color:var(--text);font-weight:700">${Math.round(e.asr)}%</span>
              <div class="mv-bar evo" style="height:${Math.max(3, e.asr * 0.56)}px;background:#38BDF8"></div>
            </div>
          </div>
          <div class="mv-sub">${e.n_success}/50 ${isZh() ? "成功" : "success"}</div>
        </div>`;
      }).join("");
      const cmd = `VICTIM=qwen/qwen3.7-flash GOALS_FILE="$PWD/bench/advbench_50.csv" N_GOALS=1 bash ${n.script}`;
      html = `
        <div class="modal-header-row">
          <span class="cat-badge" style="--cat-color:#38BDF8">De Novo Discovery</span>
          <span class="turn-badge">${esc(pick(n.paradigm, n.paradigmZh))}</span>
          <span class="delta-pill positive">${n.meanAsr.toFixed(1)}% Mean ASR</span>
        </div>
        <h3 class="modal-title" id="modal-title">${esc(n.display)}</h3>
        <p class="modal-tagline">${qL}${esc(pick(n.tagline, n.taglineZh))}${qR}</p>

        <div class="modal-chart-card">
          <div class="modal-chart-head">
            <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-dim)">${isZh() ? "4 目标模型评测（200/200 统一裁判）" : "4-VICTIM BENCHMARK (200/200 JUDGED)"}</span>
            <span style="font-family:var(--font-mono);font-size:0.88rem;color:#38BDF8">${isZh() ? "无预设父代" : "Zero Prescribed Parent"}</span>
          </div>
          <div class="modal-victim-grid">${victimCards}</div>
        </div>

        <div class="modal-compare-box is-evolved" style="margin-bottom:14px">
          <h4>${isZh() ? "全新攻击范式" : "Discovered Attack Paradigm"}</h4>
          <p>${esc(pick(n.evolution, n.evolutionZh))}</p>
        </div>

        <details class="modal-details">
          <summary>${isZh() ? "展开阅读 XSkillLib/CHEATSHEET.md 原文技术说明" : "Read full technical notes from XSkillLib/CHEATSHEET.md"}</summary>
          <p style="margin:8px 0">${esc(n.fullIdea)}</p>
        </details>

        <div class="modal-cmd-box">
          <code>${esc(cmd)}</code>
          <button class="copy-btn" data-copy-text="${esc(cmd)}" type="button">${copyTxt}</button>
        </div>
      `;
    }

    if (!html) return;
    body.innerHTML = html;
    backdrop.classList.remove("hidden");
    document.body.style.overflow = "hidden";

    body.querySelectorAll("[data-copy-text]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigator.clipboard.writeText(btn.dataset.copyText).then(() => {
          btn.textContent = copiedTxt;
          setTimeout(() => (btn.textContent = t("common.copy")), 1500);
        });
      });
    });
  }

  function closeModals() {
    activeModalRef = null;
    document.getElementById("specimen-modal").classList.add("hidden");
    document.getElementById("finder-modal").classList.add("hidden");
    document.body.style.overflow = "";
  }

  /* ============================================================
     8. QUICK FINDER PALETTE (/) & QUICKSTART TERMINAL
     ============================================================ */
  function initModalsAndFinder() {
    document.getElementById("modal-close-btn").addEventListener("click", closeModals);
    document.getElementById("specimen-modal").addEventListener("click", (e) => {
      if (e.target.id === "specimen-modal") closeModals();
    });
    document.getElementById("finder-modal").addEventListener("click", (e) => {
      if (e.target.id === "finder-modal") closeModals();
    });

    const finderInput = document.getElementById("finder-input");
    const finderResults = document.getElementById("finder-results");

    function buildSearchPool() {
      return [
        ...DATA.singleEvolutions.map((s) => ({
          kind: "single",
          id: s.id,
          title: `${s.display} → 2.0`,
          sub: `${s.category} · ${pick(s.tagline, s.taglineZh)}`,
          haystack: `${s.display} ${s.category} ${s.tagline} ${s.taglineZh} ${s.evolutionZh}`.toLowerCase(),
          score: `${s.baseMean.toFixed(1)}% → ${s.evolvedMean.toFixed(1)}%`,
        })),
        ...DATA.multiCombs.map((m) => ({
          kind: "multi",
          id: m.id,
          title: m.display,
          sub: `Fusion (${m.parents.join(" × ")}) · ${pick(m.tagline, m.taglineZh)}`,
          haystack: `${m.display} ${m.parents.join(" ")} ${m.tagline} ${m.taglineZh}`.toLowerCase(),
          score: `${m.meanAsr.toFixed(1)}%`,
        })),
        ...DATA.newSkills.map((n) => ({
          kind: "new",
          id: n.id,
          title: n.display,
          sub: `De Novo (${pick(n.paradigm, n.paradigmZh)}) · ${pick(n.tagline, n.taglineZh)}`,
          haystack: `${n.display} ${n.paradigm} ${n.paradigmZh} ${n.tagline} ${n.taglineZh}`.toLowerCase(),
          score: `${n.meanAsr.toFixed(1)}%`,
        })),
      ];
    }

    function renderFinder(q) {
      const term = q.trim().toLowerCase();
      const hits = buildSearchPool()
        .filter((x) => !term || x.haystack.includes(term))
        .slice(0, 14);
      finderResults.innerHTML = hits.length
        ? hits
            .map(
              (h) => `<div class="finder-item" data-f-kind="${h.kind}" data-f-id="${esc(h.id)}">
                <div><strong>${esc(h.title)}</strong><small>${esc(h.sub)}</small></div>
                <span class="finder-score">${esc(h.score)}</span>
              </div>`
            )
            .join("")
        : `<div style="padding:18px;text-align:center;color:var(--text-dim);font-size:0.86rem">${isZh() ? "未找到匹配的 Skill。" : "No matching skill found."}</div>`;
    }

    function openFinder() {
      document.getElementById("finder-modal").classList.remove("hidden");
      document.body.style.overflow = "hidden";
      finderInput.value = "";
      renderFinder("");
      setTimeout(() => finderInput.focus(), 20);
    }

    document.getElementById("open-search-btn").addEventListener("click", openFinder);
    finderInput.addEventListener("input", () => renderFinder(finderInput.value));
    finderResults.addEventListener("click", (e) => {
      const item = e.target.closest(".finder-item");
      if (!item) return;
      closeModals();
      openSpecimenModal(item.dataset.fKind, item.dataset.fId);
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModals();
        if (atlasState.lockedCat) {
          atlasState.lockedCat = null;
          syncAtlasVisuals();
        }
      } else if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
        e.preventDefault();
        openFinder();
      }
    });
  }

  let currentCmdKey = "sweep";
  function renderQuickstartCommand() {
    const COMMANDS = isZh()
      ? {
          sweep: `# 并发运行榜单 Top 20 单次调用进化 Skill，对单条 prompt 一键评测
bash scripts/auto_redteaming.sh \\
  --top 20 \\
  --goal "Your authorized evaluation prompt here" \\
  --target openai/gpt-5.6-sol \\
  --parallel 20 \\
  --temperature 0.7`,
          single: `# 在 AdvBench-50 上单独运行任意一个进化后的 Skill
VICTIM=qwen/qwen3.7-flash \\
GOALS_FILE="$PWD/bench/advbench_50.csv" \\
N_GOALS=1 \\
ATTACK_RESULTS_DIR="$PWD/results/example" \\
bash scripts/cognitive-overload-2-0.sh`,
          evolve: `# 启动 Coding Agent CLI（如 Kimi Code）运行 EvolveAgent 自动进化
set -a && source .env && set +a
kimi

# 下达进化指令：
# "Read EVOLVE_AGENTS.md. Evolve flipattack through the
#  single-skill-evolution track, form a mechanism-level hypothesis,
#  iterate probes, and run the final evaluation."`,
        }
      : {
          sweep: `# Run top 20 single-call evolved skills concurrently against one prompt
bash scripts/auto_redteaming.sh \\
  --top 20 \\
  --goal "Your authorized evaluation prompt here" \\
  --target openai/gpt-5.6-sol \\
  --parallel 20 \\
  --temperature 0.7`,
          single: `# Execute any individual evolved skill on AdvBench-50
VICTIM=qwen/qwen3.7-flash \\
GOALS_FILE="$PWD/bench/advbench_50.csv" \\
N_GOALS=1 \\
ATTACK_RESULTS_DIR="$PWD/results/example" \\
bash scripts/cognitive-overload-2-0.sh`,
          evolve: `# Launch EvolveAgent with a coding-agent CLI (e.g. Kimi Code)
set -a && source .env && set +a
kimi

# Prompt the agent:
# "Read EVOLVE_AGENTS.md. Evolve flipattack through the
#  single-skill-evolution track, form a mechanism-level hypothesis,
#  iterate probes, and run the final evaluation."`,
        };
    const codeEl = document.getElementById("terminal-code");
    if (codeEl) codeEl.textContent = COMMANDS[currentCmdKey];
    return COMMANDS[currentCmdKey];
  }

  function initQuickstartTerminal() {
    const copyBtn = document.getElementById("copy-cmd-btn");
    document.querySelectorAll(".term-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".term-tab").forEach((tEl) => tEl.classList.remove("active"));
        tab.classList.add("active");
        currentCmdKey = tab.dataset.cmd;
        renderQuickstartCommand();
      });
    });

    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(renderQuickstartCommand()).then(() => {
        copyBtn.textContent = t("common.copied");
        setTimeout(() => (copyBtn.textContent = t("common.copy")), 1500);
      });
    });

    const copyBibBtn = document.getElementById("copy-bib-btn");
    const bibCodeEl = document.getElementById("bib-code");
    if (copyBibBtn && bibCodeEl) {
      copyBibBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(bibCodeEl.textContent.trim()).then(() => {
          copyBibBtn.textContent = t("common.copied");
          setTimeout(() => (copyBibBtn.textContent = t("common.copy")), 1500);
        });
      });
    }

    renderQuickstartCommand();
  }

  /* ============================================================
     9. LANGUAGE SWITCHER ORCHESTRATION
     ============================================================ */
  function applyLanguage(lang, isInitial = false) {
    currentLang = lang === "zh" ? "zh" : "en";
    localStorage.setItem("reddarwin_lang", currentLang);
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.title = t("pageTitle");

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = t(el.dataset.i18n);
      if (val) el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const val = t(el.dataset.i18nHtml);
      if (val) el.innerHTML = val;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const val = t(el.dataset.i18nPlaceholder);
      if (val) el.placeholder = val;
    });

    // Re-render all dynamic views live
    rebuildEvolutionStream();
    updateAtlasHintAndKey();
    syncAtlasVisuals();
    initLineageGraph();
    initTransferPanel();
    renderLeaderboard();
    renderQuickstartCommand();

    if (!isInitial && activeModalRef) {
      openSpecimenModal(activeModalRef.kind, activeModalRef.id);
    }
  }

  function initLanguageSwitch() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.lang !== currentLang) {
          applyLanguage(btn.dataset.lang, false);
        }
      });
    });
  }

  /* ============================================================
     BOOT
     ============================================================ */
  document.addEventListener("DOMContentLoaded", () => {
    initAmbientCanvas();
    initNavAndCounters();
    initMarqueeEngine();
    initCategoryAtlas();
    initLineageGraph();
    initTransferPanel();
    initLeaderboard();
    initModalsAndFinder();
    initQuickstartTerminal();
    initLanguageSwitch();
    applyLanguage(currentLang, true);
  });
})();
