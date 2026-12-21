/**
 * VANTORA DIGITAL / PRODUÇÃO 01
 * Studio Malu Bertinoti • Marília, SP
 * Prévia Demonstrativa Híbrida (Studio Evie Nails × Dear Sundays × @studiomalubertinoti.nails)
 */
(function () {
  "use strict";

  const state = {
    service: "Banho de Gel",
    nailState: "naturais (sem produto)",
    period: "Tarde",
    dayNote: "",
    channelMode: "pendente", // "pendente" | "whatsapp" | "instagram"
    theme: "equilibrio",
    photoMode: "demo", // "demo" | "moldura"
    customPhotoUrls: {
      hero: null,
      banho: null,
      alongamento: null,
    },
  };

  const INSTAGRAM_URL = "https://www.instagram.com/studiomalubertinoti.nails/";

  // Elementos do comparativo e consulta de horários
  const serviceCards = document.querySelectorAll("[data-service-card]");
  const selectServiceButtons = document.querySelectorAll("[data-select-service]");
  const servicePills = document.querySelectorAll("[data-service-option]");
  const nailStatePills = document.querySelectorAll("[data-nail-state]");
  const periodPills = document.querySelectorAll("[data-period-option]");
  const dayNoteInput = document.getElementById("dayNoteInput");
  const generatedMessageEl = document.getElementById("generatedMessage");
  const copyFeedbackEl = document.getElementById("copyFeedback");
  const primaryChannelBtn = document.getElementById("primaryChannelBtn");
  const secondaryChannelLink = document.getElementById("secondaryChannelLink");
  const channelPendingNote = document.getElementById("channelPendingNote");

  // Controles da barra demonstrativa
  const previewBar = document.getElementById("previewBar");
  const hidePreviewBarBtn = document.getElementById("hidePreviewBar");
  const reopenPreviewBarBtn = document.getElementById("reopenPreviewBar");
  const togglePreviewDrawerBtn = document.getElementById("togglePreviewDrawer");
  const previewDrawer = document.getElementById("previewDrawer");
  const toggleMobileSimBtn = document.getElementById("toggleMobileSim");
  const deviceStage = document.getElementById("deviceStage");
  const themeButtons = document.querySelectorAll("[data-set-theme]");
  const photoModeButtons = document.querySelectorAll("[data-set-photos]");
  const channelButtons = document.querySelectorAll("[data-set-channel]");

  function buildInquiryMessage() {
    const isDoubt = state.service.indexOf("Avaliação") === 0;
    const servicePhrase = isDoubt
      ? "consultar horários disponíveis (ainda estou em dúvida entre Banho de Gel e Alongamento)"
      : "consultar horários disponíveis para " + state.service;

    let msg =
      "Olá, Malu! Vi a página do estúdio e gostaria de " +
      servicePhrase +
      ". Hoje minhas unhas estão " +
      state.nailState +
      " e tenho preferência pelo período da " +
      state.period.toLowerCase() +
      ".";

    const cleanNote = state.dayNote.trim();
    if (cleanNote) {
      msg += " Observação: " + cleanNote + ".";
    }

    msg += " Como está sua disponibilidade?";
    return msg;
  }

  function syncServiceHighlight() {
    serviceCards.forEach(function (card) {
      const cardName = card.getAttribute("data-service-card");
      const isMatch = cardName === state.service;
      card.classList.toggle("is-selected", isMatch);

      const btn = card.querySelector("[data-select-service]");
      if (btn) {
        btn.textContent = isMatch ? "Selecionado ✓" : "Ver horários →";
      }
    });

    servicePills.forEach(function (pill) {
      const val = pill.getAttribute("data-service-option");
      const selected = val === state.service;
      pill.classList.toggle("is-selected", selected);
      pill.setAttribute("aria-checked", selected ? "true" : "false");
    });
  }

  function syncChannelUI() {
    if (state.channelMode === "whatsapp") {
      primaryChannelBtn.textContent = "Enviar consulta via WhatsApp (simulação) →";
      secondaryChannelLink.hidden = false;
      secondaryChannelLink.textContent = "Ver perfil no Instagram (@studiomalubertinoti.nails)";
      channelPendingNote.innerHTML =
        "<strong>Simulação WhatsApp ativa:</strong> assim que a Malu confirmar o número oficial, este botão abrirá direto o WhatsApp com a mensagem acima preenchida.";
    } else if (state.channelMode === "instagram") {
      primaryChannelBtn.textContent = "Copiar mensagem e abrir Direct no Instagram →";
      secondaryChannelLink.hidden = true;
      channelPendingNote.innerHTML =
        "<strong>Simulação Direct ativa:</strong> ao tocar acima, a mensagem é copiada automaticamente e o perfil <code>@studiomalubertinoti.nails</code> é aberto para colar no Direct.";
    } else {
      primaryChannelBtn.textContent = "Copiar mensagem para consultar horários →";
      secondaryChannelLink.hidden = false;
      secondaryChannelLink.textContent = "Abrir Instagram (@studiomalubertinoti.nails)";
      channelPendingNote.innerHTML =
        "<strong>Canal oficial em confirmação na prévia:</strong> assim que a Malu definir o canal principal (WhatsApp, Direct do Instagram ou link de agenda), o botão acima abrirá diretamente a conversa com esta mensagem preenchida.";
    }
  }

  function renderMessage() {
    generatedMessageEl.textContent = buildInquiryMessage();
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        resolve();
      } catch (err) {
        reject(err);
      }
    });
  }

  let feedbackTimer = null;
  function showFeedback(message) {
    copyFeedbackEl.textContent = message;
    if (feedbackTimer) {
      clearTimeout(feedbackTimer);
    }
    feedbackTimer = setTimeout(function () {
      copyFeedbackEl.textContent = "";
    }, 4200);
  }

  // Seleção nos cards do comparativo lado a lado -> rola suavemente para #horarios
  selectServiceButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.service = btn.getAttribute("data-select-service");
      syncServiceHighlight();
      renderMessage();

      const scheduleSection = document.getElementById("horarios");
      if (scheduleSection) {
        scheduleSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Chips de procedimento
  servicePills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      state.service = pill.getAttribute("data-service-option");
      syncServiceHighlight();
      renderMessage();
    });
  });

  // Chips de estado atual da unha
  nailStatePills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      state.nailState = pill.getAttribute("data-nail-state");
      nailStatePills.forEach(function (item) {
        const active = item === pill;
        item.classList.toggle("is-selected", active);
        item.setAttribute("aria-checked", active ? "true" : "false");
      });
      renderMessage();
    });
  });

  // Chips de período
  periodPills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      state.period = pill.getAttribute("data-period-option");
      periodPills.forEach(function (item) {
        const active = item === pill;
        item.classList.toggle("is-selected", active);
        item.setAttribute("aria-checked", active ? "true" : "false");
      });
      renderMessage();
    });
  });

  // Observação opcional
  if (dayNoteInput) {
    dayNoteInput.addEventListener("input", function (event) {
      state.dayNote = event.target.value;
      renderMessage();
    });
  }

  // Botão principal de consulta de horários
  primaryChannelBtn.addEventListener("click", function () {
    const message = buildInquiryMessage();

    copyToClipboard(message)
      .then(function () {
        if (state.channelMode === "instagram") {
          showFeedback("Mensagem copiada! Abrindo Instagram...");
          window.open(INSTAGRAM_URL, "_blank", "noopener,noreferrer");
        } else if (state.channelMode === "whatsapp") {
          showFeedback("Simulação: mensagem copiada (aguardando número oficial).");
        } else {
          showFeedback("Mensagem copiada! Agora é só colar na conversa.");
        }
      })
      .catch(function () {
        showFeedback("Selecione o texto acima para copiar.");
      });
  });

  // Abrir / fechar gaveta de itens em aprovação
  if (togglePreviewDrawerBtn && previewDrawer) {
    togglePreviewDrawerBtn.addEventListener("click", function () {
      const isOpen = !previewDrawer.hidden;
      previewDrawer.hidden = isOpen;
      togglePreviewDrawerBtn.setAttribute("aria-expanded", isOpen ? "false" : "true");
    });
  }

  // Ocultar / reabrir barra demonstrativa
  if (hidePreviewBarBtn && reopenPreviewBarBtn && previewBar) {
    hidePreviewBarBtn.addEventListener("click", function () {
      previewBar.hidden = true;
      reopenPreviewBarBtn.hidden = false;
    });

    reopenPreviewBarBtn.addEventListener("click", function () {
      previewBar.hidden = false;
      reopenPreviewBarBtn.hidden = true;
    });
  }

  // Simulador de celular 390px no desktop
  if (toggleMobileSimBtn && deviceStage) {
    toggleMobileSimBtn.addEventListener("click", function () {
      const active = deviceStage.classList.toggle("is-mobile-sim");
      toggleMobileSimBtn.setAttribute("aria-pressed", active ? "true" : "false");
      toggleMobileSimBtn.textContent = active ? "Sair da simulação" : "Simular celular";
    });
  }

  // Troca de proposta de estilo visual
  themeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const nextTheme = btn.getAttribute("data-set-theme");
      state.theme = nextTheme;
      document.documentElement.setAttribute("data-theme", nextTheme);

      themeButtons.forEach(function (item) {
        item.classList.toggle("is-active", item === btn);
      });
    });
  });

  // Troca de modo de fotos (Ambientação demonstrativa vs Molduras neutras)
  photoModeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const nextMode = btn.getAttribute("data-set-photos");
      state.photoMode = nextMode;
      document.documentElement.setAttribute("data-photos", nextMode);

      photoModeButtons.forEach(function (item) {
        item.classList.toggle("is-active", item === btn);
      });
    });
  });

  // Troca de simulação do canal de agendamento
  channelButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.channelMode = btn.getAttribute("data-set-channel");
      channelButtons.forEach(function (item) {
        item.classList.toggle("is-active", item === btn);
      });
      syncChannelUI();
    });
  });

  // Teste local de fotos reais da cliente em qualquer moldura
  function setupPhotoSlot(slotKey, imgId, tagId, demoLabel) {
    const frame = document.querySelector('[data-slot="' + slotKey + '"]');
    const input = document.querySelector('[data-photo-input="' + slotKey + '"]');
    const resetBtn = document.querySelector('[data-photo-reset="' + slotKey + '"]');
    const imgEl = document.getElementById(imgId);
    const tagEl = document.getElementById(tagId);

    if (!frame || !input || !resetBtn || !imgEl || !tagEl) {
      return;
    }

    const defaultSrc = imgEl.getAttribute("data-default-src");

    input.addEventListener("change", function (event) {
      const file = event.target.files && event.target.files[0];
      if (!file) {
        return;
      }

      if (state.customPhotoUrls[slotKey]) {
        URL.revokeObjectURL(state.customPhotoUrls[slotKey]);
      }

      const objectUrl = URL.createObjectURL(file);
      state.customPhotoUrls[slotKey] = objectUrl;
      imgEl.src = objectUrl;
      frame.classList.add("has-custom-photo");
      tagEl.textContent = "Teste com foto da cliente";
      resetBtn.hidden = false;
    });

    resetBtn.addEventListener("click", function () {
      if (state.customPhotoUrls[slotKey]) {
        URL.revokeObjectURL(state.customPhotoUrls[slotKey]);
        state.customPhotoUrls[slotKey] = null;
      }
      input.value = "";
      imgEl.src = defaultSrc;
      frame.classList.remove("has-custom-photo");
      tagEl.textContent = demoLabel;
      resetBtn.hidden = true;
    });
  }

  setupPhotoSlot("hero", "imgPreviewHero", "tagHero", "Ambientação demonstrativa • prévia");
  setupPhotoSlot("banho", "imgPreviewBanho", "tagBanho", "Foto demo");
  setupPhotoSlot("alongamento", "imgPreviewAlongamento", "tagAlongamento", "Foto demo");

  // Inicialização
  syncServiceHighlight();
  syncChannelUI();
  renderMessage();
})();
