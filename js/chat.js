(function (global) {
  const root = document.getElementById("ai-chat");
  const scrollBtn = document.getElementById("scroll-top");
  if (!root || !scrollBtn) return;

  const t = (key, vars) => (global.SmetaI18n ? global.SmetaI18n.t(key, vars) : key);
  const messages = [];
  let pending = false;
  let open = false;

  function contextText() {
    try {
      const raw = localStorage.getItem("smeta.frontend.v1");
      if (!raw) return t("chatPage");
      const state = JSON.parse(raw);
      const project = (state.projects || []).find((item) => item.id === state.currentProjectId);
      if (!project) return t("chatNoProject");
      const title = global.SmetaI18n ? global.SmetaI18n.projectTitle(project.title) : project.title;
      const client = project.client
        ? global.SmetaI18n
          ? global.SmetaI18n.clientName(project.client)
          : project.client
        : t("chatNoClient");
      const status = project.status === "review" ? t("statusReview") : project.status === "approved" ? t("statusApproved") : t("statusDraft");
      return t("chatContext", { title, client, status });
    } catch (error) {
      return t("chatPage");
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function ensureShell() {
    if (root.querySelector(".ai-chat")) return;
    root.innerHTML = `
      <section class="ai-chat" aria-hidden="true" inert>
        <div class="ai-chat-head">
          <div>
            <strong>AI chat</strong>
            <span class="ai-chat-lead"></span>
          </div>
          <button class="ai-chat-close" type="button">×</button>
        </div>
        <div class="ai-chat-log"></div>
        <form class="ai-chat-form">
          <input name="question" maxlength="2000" />
          <button class="btn" type="submit"></button>
        </form>
      </section>
      <button class="ai-chat-toggle" type="button" aria-expanded="false" aria-label="AI chat">AI</button>
    `;

    root.querySelector(".ai-chat-toggle").addEventListener("click", () => {
      open = !open;
      render();
      if (open) root.querySelector(".ai-chat-form input")?.focus();
    });

    root.querySelector(".ai-chat-close").addEventListener("click", () => {
      open = false;
      render();
    });

    root.querySelector("form").addEventListener("submit", (event) => {
      event.preventDefault();
      const input = root.querySelector(".ai-chat-form input");
      const value = input.value;
      input.value = "";
      void send(value);
    });
  }

  function render() {
    ensureShell();
    const panel = root.querySelector(".ai-chat");
    const toggle = root.querySelector(".ai-chat-toggle");
    const log = root.querySelector(".ai-chat-log");
    const button = root.querySelector(".ai-chat-form button");
    const input = root.querySelector(".ai-chat-form input");
    const lead = root.querySelector(".ai-chat-lead");
    const close = root.querySelector(".ai-chat-close");
    if (!panel || !toggle || !log || !button || !input) return;
    root.classList.toggle("is-open", open);
    panel.setAttribute("aria-hidden", open ? "false" : "true");
    panel.inert = !open;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (lead) lead.textContent = t("chatLead");
    if (close) close.setAttribute("aria-label", t("chatClose"));
    input.placeholder = t("chatPlaceholder");
    input.setAttribute("aria-label", t("chatPlaceholder"));
    const items = messages
      .map((item) => {
        const label = item.role === "user" ? t("chatYou") : item.role === "assistant" ? "AI" : "AI chat";
        return `<p class="ai-chat-msg is-${item.role}"><span>${label}</span>${escapeHtml(item.content)}</p>`;
      })
      .join("");
    const loading = pending
      ? `<p class="ai-chat-msg is-assistant is-loading" aria-label="${escapeHtml(t("chatLoading"))}"><span>AI</span><span class="ai-chat-loading" aria-hidden="true"><i></i><i></i><i></i></span><span class="ai-chat-loading-text">${escapeHtml(t("chatLoading"))}</span></p>`
      : "";
    log.innerHTML = messages.length || pending
      ? `${items}${loading}`
      : `<p class="ai-chat-empty">${escapeHtml(t("chatEmpty"))}</p>`;
    log.scrollTop = log.scrollHeight;
    button.disabled = pending;
    button.textContent = pending ? t("chatSending") : t("chatSend");
    input.disabled = pending;
  }

  async function send(text) {
    const content = text.trim();
    if (!content || pending) return;
    messages.push({ role: "user", content });
    pending = true;
    render();

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang: global.SmetaI18n ? global.SmetaI18n.lang : "uz",
          context: contextText(),
          messages: messages
            .filter((item) => item.role === "user" || item.role === "assistant")
            .map((item) => ({ role: item.role, content: item.content })),
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.reply) {
        messages.push({
          role: "notice",
          content: data.error || t("chatError"),
        });
      } else {
        messages.push({ role: "assistant", content: data.reply });
      }
    } catch (error) {
      messages.push({
        role: "notice",
        content: t("chatError"),
      });
    } finally {
      pending = false;
      render();
    }
  }

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && open) {
      open = false;
      render();
    }
  });

  function syncScroll() {
    const raised = window.scrollY > 420;
    scrollBtn.hidden = !raised;
    root.classList.toggle("is-raised", raised);
  }

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  window.addEventListener("scroll", syncScroll, { passive: true });
  syncScroll();
  render();

  global.SmetaChat = { refresh: render };
})(window);
