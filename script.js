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
    "Machine Learning & Predictive Modeling",
    "Python (Pandas, NumPy, Scikit-learn)",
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
    joblens: {
      category: "Regression & Feature Engineering",
      title: "JobLens Salary Prediction System",
      summary:
        "Built an end-to-end Linear Regression predictive model across 12,000+ job market records and 9 engineered features to estimate candidate compensation with reproducible training pipelines.",
      metrics: [
        { value: "0.69 → 0.82", label: "Model R² Fit" },
        { value: "-18%", label: "Noise Reduction" },
        { value: "5-Fold", label: "Cross-Validation" }
      ],
      bullets: [
        "Engineered 9 domain-relevant features across 12,000+ structured job market records.",
        "Performed feature scaling, categorical encoding, and outlier handling in Python (Pandas, NumPy), reducing data noise by 18% and improving model fit (R²) from 0.69 to 0.82.",
        "Evaluated prediction accuracy using MAE and RMSE across a 5-fold validation split and published the reproducible training pipeline on GitHub."
      ],
      tags: ["Python", "Scikit-learn", "Linear Regression", "Feature Engineering", "Pandas", "NumPy"]
    },
    churn: {
      category: "Classification · Clustering · BI",
      title: "Telecom Customer Churn Prediction & Segmentation",
      summary:
        "Combined supervised churn prediction with unsupervised K-Means segmentation and SQL-backed Power BI reporting to pinpoint high-risk customer cohorts.",
      metrics: [
        { value: "81%", label: "Test Accuracy" },
        { value: "4 Tiers", label: "K-Means Segments" },
        { value: "26%", label: "High-Risk Churn" }
      ],
      bullets: [
        "Built a supervised classification pipeline (Logistic Regression, Decision Tree) on 7,000+ customer records with an 80:20 train-test split, achieving 81% test accuracy.",
        "Applied K-Means clustering across 5 behavioral features (validated via Elbow method) to segment customers into 4 tiers across tenure, billing, and usage.",
        "Extracted cohort metrics with SQL queries and designed a Power BI summary view highlighting high-risk segments driving a 26% churn rate across 3 plans."
      ],
      tags: ["Python", "Scikit-learn", "Logistic Regression", "Decision Tree", "K-Means", "SQL", "Power BI"]
    },
    fraud: {
      category: "Anomaly & Risk Detection",
      title: "Credit Card Fraud & Transaction Risk Detection",
      summary:
        "Developed a high-recall binary classification pipeline across 50,000+ financial transaction records and 14 features to detect anomalous and fraudulent activity under severe class imbalance.",
      metrics: [
        { value: "0.91", label: "ROC-AUC Score" },
        { value: "84% / 79%", label: "Recall / Precision" },
        { value: "0.81", label: "F1-Score" }
      ],
      bullets: [
        "Developed a binary classification model across 50,000+ financial transaction records and 14 features to detect fraudulent activities and anomalies.",
        "Addressed severe class imbalance using stratified sampling and threshold tuning, achieving 0.91 ROC-AUC, 84% Recall, 79% Precision, and 0.81 F1-score.",
        "Analyzed false positives and false negatives across 3 probability thresholds via Confusion Matrix and Precision-Recall curves to optimize alert volume."
      ],
      tags: ["Python", "Scikit-learn", "Classification", "Model Evaluation", "Pandas", "Stratified Sampling"]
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
