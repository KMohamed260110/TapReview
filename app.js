(function () {
  const WA_BASE = "https://wa.me/201013167852";

  // 1. Sticky Header Separation
  const header = document.getElementById("siteHeader");
  function syncHeader() {
    if (window.scrollY > 16) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }
  window.addEventListener("scroll", syncHeader, { passive: true });
  syncHeader();

  // 2. How It Works Interactive Stepper
  const stepsData = [
    {
      title: "Hold any smartphone near the card",
      desc: "The built-in NFC chip triggers an instant notification banner on modern iPhone and Android devices. No app download or camera focus is required.",
      facts: [
        "Works through phone cases up to 4mm thick",
        "Zero battery or charging needed",
        "Durable matte PVC built for daily counter use"
      ],
      captionHeading: "Step 1: Contactless NFC trigger",
      captionText: "Place on your reception desk, cafe counter, or hand it directly with the receipt."
    },
    {
      title: "Your Google review link opens immediately",
      desc: "Instead of asking customers to search your business name on Google Maps, the card lands them straight on your official review composer.",
      facts: [
        "Pre-programmed with your exact Google Business Profile URL",
        "Zero third-party middleman screens or ads",
        "Tested on iOS and Android before delivery"
      ],
      captionHeading: "Step 2: Direct Google Maps redirect",
      captionText: "Customers skip typing and searching, cutting drop-off right at the counter."
    },
    {
      title: "Customers rate and post in seconds",
      desc: "With the five-star prompt already open on their screen, guests leave a rating and short comment before they even walk out the door.",
      facts: [
        "Higher review completion rate from happy visitors",
        "Consistent Google rating growth builds local trust",
        "Unlimited taps for the lifetime of the card"
      ],
      captionHeading: "Step 3: Five-star feedback",
      captionText: "Fresh, verified customer reviews boost your visibility in local Google searches."
    }
  ];

  const stepTabs = document.querySelectorAll("#how-it-works .seg-tab");
  const stepTitle = document.getElementById("stepTitle");
  const stepDesc = document.getElementById("stepDesc");
  const stepFacts = document.getElementById("stepFacts");
  const visualCaption = document.getElementById("visualCaption");

  stepTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.dataset.step);
      const data = stepsData[idx];
      if (!data) return;

      stepTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      stepTitle.textContent = data.title;
      stepDesc.textContent = data.desc;
      stepFacts.innerHTML = data.facts.map((f) => `<li>${f}</li>`).join("");
      visualCaption.querySelector(".caption-heading").textContent = data.captionHeading;
      visualCaption.querySelector(".caption-text").textContent = data.captionText;
    });
  });

  // 4. Pack Selector & Dynamic WhatsApp Order Link
  const packDetails = {
    "1 Card": {
      title: "Single Counter Card",
      desc: "Ideal for one checkout desk, reception counter, or solo practitioner."
    },
    "5 Cards": {
      title: "5-Card Team Pack",
      desc: "Great for cafes, clinics, and salons with multiple tables or service stations."
    },
    "10 Cards": {
      title: "10-Card Business Pack",
      desc: "Equip every cashier, waiter, or sales advisor across your location."
    },
    "25 Cards": {
      title: "25-Card Multi-Branch Pack",
      desc: "Built for multi-branch restaurants, retail chains, and hospitality teams."
    }
  };

  let selectedPack = "1 Card";
  const packRadios = document.querySelectorAll(".pack-selector .seg-tab");
  const packSummaryTitle = document.getElementById("packSummaryTitle");
  const packSummaryDesc = document.getElementById("packSummaryDesc");
  const bizInput = document.getElementById("businessNameInput");
  const waPreviewText = document.getElementById("waPreviewText");
  const waOrderBtn = document.getElementById("waOrderBtn");

  function updateOrderState() {
    const biz = bizInput.value.trim();
    const packLabel = selectedPack === "1 Card" ? "1 Google Review NFC Card" : `${selectedPack} of Google Review NFC Cards`;
    const msg = biz
      ? `Hello, I would like to order ${packLabel} for my business: ${biz}.`
      : `Hello, I would like to order ${packLabel}.`;

    waPreviewText.textContent = msg;
    waOrderBtn.href = `${WA_BASE}?text=${encodeURIComponent(msg)}`;
  }

  packRadios.forEach((radio) => {
    radio.addEventListener("click", () => {
      selectedPack = radio.dataset.pack;
      packRadios.forEach((r) => {
        const active = r === radio;
        r.classList.toggle("is-active", active);
        r.setAttribute("aria-checked", String(active));
      });

      const info = packDetails[selectedPack];
      if (info) {
        packSummaryTitle.textContent = info.title;
        packSummaryDesc.textContent = info.desc;
      }
      updateOrderState();
    });
  });

  bizInput.addEventListener("input", updateOrderState);
  updateOrderState();
})();
