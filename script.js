(() => {
  const WHATSAPP_NUMBER = "966542158808";

  // 1. قائمة الجوال
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  if (menuToggle && mobileNav) {
    const closeMobileMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    };

    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileNav.hidden) {
        closeMobileMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1120 && !mobileNav.hidden) {
        closeMobileMenu();
      }
    });
  }

  // 2. الأسئلة الشائعة (Accordion)
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        const otherBtn = other.querySelector(".faq-question");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 3. منشئ قالب رسالة الواتساب
  const requestTypeEl = document.getElementById("requestType");
  const schoolNameEl = document.getElementById("schoolName");
  const deviceIdEl = document.getElementById("deviceId");
  const notesEl = document.getElementById("notes");
  const messagePreviewEl = document.getElementById("messagePreview");
  const sendWhatsAppBtn = document.getElementById("sendWhatsAppBtn");
  const copyTemplateBtn = document.getElementById("copyTemplateBtn");
  const chipButtons = document.querySelectorAll(".chip-btn");
  const selectPlanButtons = document.querySelectorAll(".select-plan-btn");

  function buildMessage() {
    const type = requestTypeEl ? requestTypeEl.value : "annual";
    const schoolName = schoolNameEl ? schoolNameEl.value.trim() : "";
    const deviceId = deviceIdEl ? deviceIdEl.value.trim() : "";
    const notes = notesEl ? notesEl.value.trim() : "";

    const lines = ["السلام عليكم ورحمة الله وبركاته،", "تواصل بخصوص تطبيق Synclass (سينكلاس):"];

    if (type === "annual") {
      lines.push("• نوع الطلب: اشتراك سنوي للمدرسة (120 ريال / سنة دراسية)");
    } else if (type === "complex") {
      lines.push("• نوع الطلب: باقة المجمعات والمدارس الكبيرة (190 ريال / سنة دراسية)");
    } else if (type === "support") {
      lines.push("• نوع الطلب: دعم فني ومساعدة تقنية");
    } else {
      lines.push("• نوع الطلب: استفسار عن الفترة التجريبية (14 يوم مجاناً)");
    }

    if (schoolName) {
      lines.push(`• اسم المدرسة: ${schoolName}`);
    }

    if (deviceId) {
      lines.push(`• رمز الجهاز: ${deviceId}`);
    } else if (type === "annual" || type === "complex") {
      lines.push("• رمز الجهاز: [أرفق رمز الجهاز من نافذة الاشتراك]");
    }

    if (notes) {
      lines.push(`• التفاصيل: ${notes}`);
    }

    if (type === "annual" || type === "complex") {
      lines.push("أرجو تزويدي ببيانات السداد ومفتاح التفعيل.");
    } else if (type === "support") {
      lines.push("أرجو مساعدتي في حل المشكلة الموضحة أعلاه.");
    } else {
      lines.push("أرجو إفادتي بتفاصيل بدء التجربة.");
    }

    return lines.join("\n");
  }

  function updatePreview() {
    if (!messagePreviewEl || !sendWhatsAppBtn) return;
    const message = buildMessage();
    messagePreviewEl.value = message;
    sendWhatsAppBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function setRequestType(type) {
    if (requestTypeEl) {
      requestTypeEl.value = type;
    }
    chipButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.type === type);
    });
    updatePreview();
  }

  [requestTypeEl, schoolNameEl, deviceIdEl, notesEl].forEach((el) => {
    if (!el) return;
    el.addEventListener("input", () => {
      if (el === requestTypeEl) {
        setRequestType(el.value);
      } else {
        updatePreview();
      }
    });
    el.addEventListener("change", () => {
      if (el === requestTypeEl) {
        setRequestType(el.value);
      } else {
        updatePreview();
      }
    });
  });

  chipButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.dataset.type || "annual";
      setRequestType(type);
    });
  });

  selectPlanButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = btn.dataset.plan === "trial" ? "trial" : "annual";
      setRequestType(plan);
      const supportSection = document.getElementById("support");
      if (supportSection) {
        supportSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  if (copyTemplateBtn && messagePreviewEl) {
    copyTemplateBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(messagePreviewEl.value);
        const original = copyTemplateBtn.textContent;
        copyTemplateBtn.textContent = "تم النسخ ✓";
        setTimeout(() => {
          copyTemplateBtn.textContent = original;
        }, 1800);
      } catch {
        messagePreviewEl.select();
        document.execCommand("copy");
      }
    });
  }

  updatePreview();

  // 4. روابط المتاجر المؤقتة حتى يتم إضافة الروابط الفعلية
  const storeLinks = document.querySelectorAll("[data-store-link]");
  const downloadToast = document.getElementById("downloadToast");

  storeLinks.forEach((link) => {
    const href = link.getAttribute("href");
    const badge = link.querySelector(".store-badge");

    if (href && href !== "#") {
      if (badge) badge.hidden = true;
      return;
    }

    link.addEventListener("click", (event) => {
      if (link.getAttribute("href") === "#") {
        event.preventDefault();
        if (downloadToast) {
          const isWindows = link.dataset.storeLink === "windows";
          downloadToast.textContent = isWindows
            ? "سيتم إضافة رابط تحميل تطبيق Synclass من متجر ويندوز قريباً."
            : "سيتم إضافة رابط تحميل إضافة جسر سينكلاس (Synclass Bridge) من متجر كروم قريباً.";
          downloadToast.hidden = false;
        }
      }
    });
  });

  // 5. عارض تكبير لقطات التطبيق (Lightbox)
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbTitle = document.getElementById("lbTitle");
  const lbDesc = document.getElementById("lbDesc");
  const lbClose = document.getElementById("lbClose");
  const screenshotCards = document.querySelectorAll(".screenshot-card");

  if (lightbox && lbImg && lbTitle && lbDesc && lbClose) {
    const closeLightbox = () => {
      lightbox.hidden = true;
      document.body.style.overflow = "";
    };

    screenshotCards.forEach((card) => {
      card.addEventListener("click", () => {
        lbImg.src = card.dataset.src || "";
        lbImg.alt = card.dataset.title || "";
        lbTitle.textContent = card.dataset.title || "";
        lbDesc.textContent = card.dataset.desc || "";
        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
      });
    });

    lbClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }

  // 6. تبويبات دليل الاستخدام + دعم الروابط المباشرة
  const guideTabs = document.querySelectorAll("[data-guide-tab]");
  const guidePanels = document.querySelectorAll(".guide-panel");

  function activateGuideTab(tabId) {
    if (!tabId) return;
    let matched = false;
    guideTabs.forEach((tab) => {
      const isMatch = tab.dataset.guideTab === tabId;
      if (isMatch) matched = true;
      tab.classList.toggle("is-active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
    });
    guidePanels.forEach((panel) => {
      const isMatch = panel.id === tabId;
      panel.classList.toggle("is-active", isMatch);
      panel.hidden = !isMatch;
    });
    return matched;
  }

  if (guideTabs.length && guidePanels.length) {
    guideTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activateGuideTab(tab.dataset.guideTab);
      });
    });

    const handleHashGuide = () => {
      const hashId = window.location.hash.replace("#", "");
      if (activateGuideTab(hashId)) {
        const guidesSection = document.getElementById("guides");
        if (guidesSection) {
          guidesSection.scrollIntoView({ behavior: "smooth" });
        }
      }
    };

    window.addEventListener("hashchange", handleHashGuide);
    if (window.location.hash) {
      handleHashGuide();
    }
  }

  // 7. زر العودة للأعلى
  const backToTopBtn = document.getElementById("backToTop");
  if (backToTopBtn) {
    const toggleBackToTop = () => {
      backToTopBtn.hidden = window.scrollY < 500;
    };
    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    toggleBackToTop();
  }
})();
