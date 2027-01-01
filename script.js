document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const toastEl = document.getElementById("toast");

  /* -----------------------------------------
     1. Theme Switcher (Dark / Light)
     ----------------------------------------- */
  const savedTheme = localStorage.getItem("reshma_portfolio_theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("reshma_portfolio_theme", next);
    showToast(`Switched to ${next} mode`);
  });

  /* -----------------------------------------
     2. Mobile Navigation Drawer
     ----------------------------------------- */
  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  /* -----------------------------------------
     3. Hero Role Ticker
     ----------------------------------------- */
  const roleTicker = document.getElementById("roleTicker");
  const focusAreas = [
    "Hugging Face, Two-Stage RAG & GenAI",
    "GenAI / RAG Applications & Document Q&A",
    "Machine Learning & Predictive Modeling",
    "Python (Pandas, NumPy, Scikit-learn, Streamlit)",
    "Production-Ready SQL & Window Functions",
    "Power BI Dashboards & Star Schema Modeling",
    "Exploratory Data Analysis & Statistics"
  ];
  let focusIndex = 0;

  if (roleTicker) {
    setInterval(() => {
      roleTicker.style.opacity = "0";
      setTimeout(() => {
        focusIndex = (focusIndex + 1) % focusAreas.length;
        roleTicker.textContent = focusAreas[focusIndex];
        roleTicker.style.opacity = "1";
      }, 220);
    }, 3200);
  }

  /* -----------------------------------------
     4. Project Category Filtering
     ----------------------------------------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      projectCards.forEach((card) => {
        const categories = (card.dataset.categories || "").split(" ");
        const shouldShow = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden-card", !shouldShow);
      });
    });
  });

  /* -----------------------------------------
     5. Project Case Study Modal
     ----------------------------------------- */
  const projectData = {
    documind: {
      category: "GenAI · Two-Stage RAG (Hugging Face)",
      title: "DocuMind v2 — Semantic RAG Assistant",
      summary:
        "Document Q&A assistant upgraded from keyword TF-IDF to a Two-Stage Retrieval pipeline combining Hugging Face Bi-Encoder dense embeddings, Hybrid Search, and Cross-Encoder reranking — deployed live for free on Hugging Face Spaces using Transformers.js.",
      metrics: [
        { value: "0.000 → 0.447", label: "Synonym Recall" },
        { value: "+6.13 vs -11.13", label: "Reranker Logit Gap" },
        { value: "384-dim", label: "MiniLM Embeddings" }
      ],
      bullets: [
        "Stage 1 (Hybrid Recall): Blends TF-IDF keyword matching with Hugging Face all-MiniLM-L6-v2 384-dim dense embeddings using a tunable semantic weight (α = 0.7).",
        "Stage 2 (Cross-Encoder Precision): Re-scores candidate pairs with cross-encoder/ms-marco-MiniLM-L-6-v2 to push true answers (+6.13 logit) far above keyword distractors (-11.13 logit).",
        "Deployed as a free client-side Hugging Face Static Space (Transformers.js) at huggingface.co/spaces/reshmabegum/documind-rag-assistant, plus Python Streamlit and Gradio UIs on GitHub."
      ],
      tags: ["Python", "Hugging Face", "Sentence-Transformers", "Cross-Encoder", "Transformers.js", "Gradio", "Streamlit"],
      repoUrl: "https://github.com/breshmabegum/documind-rag-assistant",
      liveUrl: "https://huggingface.co/spaces/reshmabegum/documind-rag-assistant"
    },
    joblens: {
      category: "Live ETL · Resume Matcher · Explainable ML",
      title: "JobLens Live — Job Market, Resume Matcher & Salary App",
      summary:
        "Real-time job market & salary prediction web app trained on 250,000 job records (9 features), connected to live public job APIs, daily GitHub Actions auto-updates, in-memory PDF/DOCX/TXT resume matching, and Hyderabad/India direct Apply links.",
      metrics: [
        { value: "0.9805", label: "Model R² Fit" },
        { value: "$4,155", label: "Model MAE" },
        { value: "250,000", label: "Job Records" }
      ],
      bullets: [
        "Built a live salary predictor on 250,000 job records (9 features), achieving 0.9805 R², $4,155 average error, and 3.06% MAPE with clear Waterfall charts explaining what drives salary.",
        "Connected free live job APIs (Remotive, Jobicy, Arbeitnow, Open ER-API FX) with daily GitHub Actions auto-updates so job listings and USD/INR rates stay fresh automatically.",
        "Added in-memory resume upload (PDF/DOCX/TXT) to match skills against live jobs, highlight missing skills, and give direct Apply links for Hyderabad/India on LinkedIn, Naukri, Indeed, Foundit, and Internshala."
      ],
      tags: ["Python", "Scikit-learn", "Streamlit", "Plotly", "GitHub Actions"],
      repoUrl: "https://github.com/breshmabegum/JobLens-Salary-Prediction",
      liveUrl: "https://breshmabegum-joblens-salary-prediction-streamlit-app-wv78or.streamlit.app/"
    },
    churn: {
      category: "Classification · Clustering",
      title: "Telecom Customer Churn Prediction & Segmentation",
      summary:
        "Built Logistic Regression, Decision Tree, Random Forest, and HistGradientBoosting models on 50,000 real customer records across 15 business features plus K-Means clustering into 4 behavioral segments, deployed as a live Streamlit app.",
      metrics: [
        { value: "0.679", label: "ROC-AUC Score" },
        { value: "62.62%", label: "Test Accuracy" },
        { value: "55.23%", label: "High-Risk Churn" }
      ],
      bullets: [
        "Built Logistic Regression, Decision Tree, Random Forest, and HistGradientBoosting models on 50,000 real customer records across 15 key business features (80:20 stratified split; tenure: 6–61 months), achieving 62.62% test accuracy and 0.679 ROC-AUC.",
        "Grouped customers into 4 behavioral segments using K-Means clustering across 5 core features (revenue, minutes, monthly charge, tenure, equipment days).",
        "Identified highest-risk segment (11,942 customers) with a 55.23% churn rate vs. 49.56% overall churn rate and deployed a live Streamlit app."
      ],
      tags: ["Python", "Scikit-learn", "K-Means", "Classification", "Streamlit"],
      repoUrl: "https://github.com/breshmabegum/telecom-customer-churn",
      liveUrl: "https://breshmabegum-telecom-customer-churn-app-j8cqx6.streamlit.app/"
    }
  };

  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalDoneBtn = document.getElementById("modalDoneBtn");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalMetrics = document.getElementById("modalMetrics");
  const modalBullets = document.getElementById("modalBullets");
  const modalTags = document.getElementById("modalTags");
  const modalRepoLink = document.getElementById("modalRepoLink");
  const modalLiveLink = document.getElementById("modalLiveLink");

  function openModal(projectKey) {
    const data = projectData[projectKey];
    if (!data || !modal) return;

    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    modalMetrics.innerHTML = data.metrics
      .map(
        (m) => `
        <div class="modal-metric-box">
          <strong>${m.value}</strong>
          <span>${m.label}</span>
        </div>`
      )
      .join("");

    modalBullets.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join("");
    modalTags.innerHTML = data.tags.map((t) => `<span class="tech-tag">${t}</span>`).join("");

    if (modalRepoLink) {
      modalRepoLink.href = data.repoUrl || "https://github.com/breshmabegum";
    }
    if (modalLiveLink) {
      if (data.liveUrl) {
        modalLiveLink.href = data.liveUrl;
        modalLiveLink.hidden = false;
      } else {
        modalLiveLink.hidden = true;
      }
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".open-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.project));
  });

  modalClose?.addEventListener("click", closeModal);
  modalDoneBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      navLinks?.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    }
  });

  /* -----------------------------------------
     6. Copy to Clipboard & Toast
     ----------------------------------------- */
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2400);
  }

  async function copyText(text, label = text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied: ${label}`);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
      showToast(`Copied: ${label}`);
    }
  }

  document.getElementById("copyEmailHero")?.addEventListener("click", () => {
    copyText("breshmabegum87@gmail.com");
  });

  document.querySelectorAll(".copy-mini-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.copy;
      if (val) copyText(val);
    });
  });

  /* -----------------------------------------
     7. Contact Form -> Mailto Composer
     ----------------------------------------- */
  const contactForm = document.getElementById("contactForm");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName")?.value.trim();
    const email = document.getElementById("senderEmail")?.value.trim();
    const message = document.getElementById("senderMessage")?.value.trim();

    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Hi Reshma,\n\n${message}\n\nBest regards,\n${name}\n(${email})`
    );
    window.location.href = `mailto:breshmabegum87@gmail.com?subject=${subject}&body=${body}`;
    showToast("Opening your email client...");
    contactForm.reset();
  });

  /* -----------------------------------------
     8. Scroll Reveal & Active Nav Highlight
     ----------------------------------------- */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }

  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navAnchors.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach((sec) => sectionObserver.observe(sec));

  const yearNow = document.getElementById("yearNow");
  if (yearNow) {
    yearNow.textContent = String(new Date().getFullYear());
  }
});
