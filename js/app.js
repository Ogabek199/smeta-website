(function () {
  const I18n = window.SmetaI18n;
  const t = (key, vars) => I18n.t(key, vars);

  function statusLabel(status) {
    if (status === "review") return t("statusReview");
    if (status === "approved") return t("statusApproved");
    return t("statusDraft");
  }

  function kindLabel(kind) {
    if (kind === "labor") return t("kindLabor");
    if (kind === "machine") return t("kindMachine");
    return t("kindMaterial");
  }

  function workLabel(work) {
    return I18n.workName(work.workId || work.id, work.name);
  }

  function resourceLabel(resource) {
    return I18n.resourceName(resource.id || resource.resourceId, resource.name);
  }

  const app = document.getElementById("app");
  const toastEl = document.getElementById("toast");
  const dialog = document.getElementById("confirm-dialog");
  let state = SmetaStore.load();
  let route = parseRoute();
  let quickDraft = {
    client: "",
    room: "",
    length: "",
    width: "",
    height: "",
    openings: "",
    works: null,
  };

  function parseRoute() {
    const hash = location.hash.replace(/^#\/?/, "") || "tez";
    return hash.split("?")[0];
  }

  function save() {
    SmetaStore.save(state);
  }

  function toast(message, kind) {
    toastEl.hidden = false;
    toastEl.textContent = message;
    toastEl.classList.toggle("is-error", kind === "error");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  function fail(message) {
    toast(message, "error");
  }

  function esc(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function currentProject() {
    return state.projects.find((project) => project.id === state.currentProjectId) || null;
  }

  function isLocked(project) {
    return project && project.status === "approved";
  }

  function touch(project) {
    project.updatedAt = new Date().toISOString();
  }

  function confirmAction(title, text, okLabel) {
    document.getElementById("confirm-title").textContent = title;
    document.getElementById("confirm-text").textContent = text;
    dialog.querySelector(".btn-ghost").textContent = t("cancel");
    dialog.querySelector(".btn-danger").textContent = okLabel || t("delete");
    dialog.showModal();
    return new Promise((resolve) => {
      dialog.addEventListener(
        "close",
        () => resolve(dialog.returnValue === "ok"),
        { once: true },
      );
    });
  }

  function nav() {
    const items = [
      ["tez", t("navCalc")],
      ["mijoz", t("navClient")],
      ["loyihalar", t("navProjects")],
      ["muharrir", t("navEditor")],
      ["materiallar", t("navMaterials")],
      ["malumotnoma", t("navReference")],
    ];
    return items
      .map(
        ([id, label]) =>
          `<a href="#/${id}" class="${route === id ? "is-active" : ""}">${label}</a>`,
      )
      .join("");
  }

  function langSwitch() {
    return `
      <div class="lang" role="group" aria-label="${esc(t("language"))}">
        <button type="button" data-action="set-lang" data-lang="uz" class="${I18n.lang === "uz" ? "is-active" : ""}">UZ</button>
        <button type="button" data-action="set-lang" data-lang="ru" class="${I18n.lang === "ru" ? "is-active" : ""}">RU</button>
      </div>
    `;
  }

  function layout(content) {
    const project = currentProject();
    return `
      <div class="shell">
        <header class="topbar no-print">
          <div class="topbar-inner">
            <a class="brand" href="/"><span class="brand-mark">S</span>Smeta</a>
            <nav class="nav">${nav()}</nav>
            <div class="top-actions">
              ${langSwitch()}
              <a class="btn btn-ghost" href="/">${t("home")}</a>
            </div>
          </div>
        </header>
        <main class="main">
          ${project ? `<p class="muted no-print">${t("currentProject")}: <strong>${esc(I18n.projectTitle(project.title))}</strong> · ${statusLabel(project.status)}</p>` : ""}
          ${content}
        </main>
      </div>
    `;
  }

  function needProject() {
    return `
      <section class="card empty">
        <h2>${t("noProjectTitle")}</h2>
        <p>${t("noProjectText")}</p>
        <div class="btn-row">
          <a class="btn" href="#/tez">${t("navCalc")}</a>
          <a class="btn btn-ghost" href="#/loyihalar">${t("navProjects")}</a>
        </div>
      </section>
    `;
  }

  function renderQuick() {
    const works = state.catalog.works.filter((work) => work.quick);
    const selected = quickDraft.works || works.map((work) => work.id);
    return `
      <div class="page-head">
        <div>
          <h1>${t("calcTitle")}</h1>
          <p>${t("calcLead")}</p>
        </div>
      </div>
      <div class="grid-2">
        <form class="card" id="quick-form" novalidate>
          <div class="form-grid">
            <label>${t("clientName")}<input name="client" required placeholder="${esc(t("clientPlaceholder"))}" value="${esc(quickDraft.client)}" /></label>
            <label>${t("roomName")}<input name="room" required placeholder="${esc(t("roomPlaceholder"))}" value="${esc(quickDraft.room)}" /></label>
            <label>${t("length")}<input name="length" inputmode="decimal" required placeholder="5,2" value="${esc(quickDraft.length)}" /></label>
            <label>${t("width")}<input name="width" inputmode="decimal" required placeholder="4" value="${esc(quickDraft.width)}" /></label>
            <label>${t("height")}<input name="height" inputmode="decimal" required placeholder="2,8" value="${esc(quickDraft.height)}" /></label>
            <label>${t("openings")}<input name="openings" inputmode="decimal" required placeholder="4,6" value="${esc(quickDraft.openings)}" /></label>
          </div>
          <div class="checks">
            ${works
              .map(
                (work) => `
              <label class="check">
                <input type="checkbox" name="work" value="${esc(work.id)}" ${selected.includes(work.id) ? "checked" : ""} />
                ${esc(workLabel(work))}
              </label>`,
              )
              .join("")}
          </div>
          <div class="btn-row">
            <button class="btn" type="submit">${t("calculate")}</button>
            <button class="btn btn-ghost" type="button" data-action="fill-sample">${t("fillSample")}</button>
          </div>
        </form>
        <aside class="card">
          <h2>${t("ruleTitle")}</h2>
          <p>${t("ruleWall")}</p>
          <p>${t("ruleFloor")}</p>
          <p class="hint">${t("ruleHint")}</p>
        </aside>
      </div>
    `;
  }

  function renderClient() {
    const project = currentProject();
    if (!project) return needProject();
    const calc = SmetaCalc.totals(project);
    const rows = SmetaCalc.projectItems(project);
    return `
      <div class="page-head">
        <div>
          <h1>${t("clientTitle")}</h1>
          <p>${t("clientLead")}</p>
        </div>
        <div class="btn-row no-print">
          <button class="btn" data-action="print">${t("print")}</button>
        </div>
      </div>
      <article class="card" id="client-sheet">
        <p class="print-only">${t("navCalc")} · ${esc(I18n.projectTitle(project.title))}</p>
        <div class="client-meta"><span>${t("client")}</span><strong>${esc(I18n.clientName(project.client) || "—")}</strong></div>
        <div class="client-meta"><span>${t("object")}</span><strong>${esc(I18n.sectionName(project.room || project.title))}</strong></div>
        <div class="client-meta"><span>${t("status")}</span><strong>${statusLabel(project.status)}</strong></div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>${t("work")}</th><th>${t("qty")}</th><th>${t("unit")}</th><th>${t("sum")}</th></tr>
            </thead>
            <tbody>
              ${
                rows.length
                  ? rows
                      .map(({ item }) => {
                        const sum = SmetaCalc.itemDirect(item) * calc.factor;
                        return `<tr>
                          <td>${esc(workLabel(item))}</td>
                          <td>${SmetaCalc.qty(item.qty)}</td>
                          <td>${esc(I18n.unit(item.unit))}</td>
                          <td>${SmetaCalc.money(sum)}</td>
                        </tr>`;
                      })
                      .join("")
                  : `<tr><td colspan="4">${t("noWorks")}</td></tr>`
              }
            </tbody>
          </table>
        </div>
        <div class="totals" style="margin-top:16px">
          <div><span>${t("worksTotal")}</span><strong>${SmetaCalc.money(calc.subtotal)}</strong></div>
          <div><span>${t("vatRate")}</span><strong>${calc.vatRate}%</strong></div>
          <div><span>${t("vatSum")}</span><strong>${SmetaCalc.money(calc.vat)}</strong></div>
          <div class="grand"><span>${t("total")}</span><strong>${SmetaCalc.money(calc.grand)}</strong></div>
        </div>
      </article>
    `;
  }

  function renderProjects() {
    return `
      <div class="page-head">
        <div>
          <h1>${t("projectsTitle")}</h1>
          <p>${t("projectsLead")}</p>
        </div>
        <div class="btn-row">
          <button class="btn" data-action="new-project">${t("newProject")}</button>
          <button class="btn btn-ghost" data-action="backup">${t("backup")}</button>
          <label class="btn btn-ghost">${t("restore")}<input id="restore-file" type="file" accept="application/json" hidden /></label>
        </div>
      </div>
      <div class="project-grid">
        ${
          state.projects.length
            ? state.projects
                .map(
                  (project) => `
            <article class="card project-card">
              <span class="status">${statusLabel(project.status)}</span>
              <h2>${esc(I18n.projectTitle(project.title))}</h2>
              <p class="muted">${esc(I18n.clientName(project.client) || t("noClient"))} · ${SmetaCalc.money(SmetaCalc.totals(project).grand)}</p>
              <div class="btn-row">
                <button class="btn" data-action="open-project" data-id="${project.id}">${t("open")}</button>
                <button class="btn btn-ghost" data-action="copy-project" data-id="${project.id}">${t("copy")}</button>
                <button class="btn btn-ghost" data-action="delete-project" data-id="${project.id}">${t("delete")}</button>
              </div>
            </article>`,
                )
                .join("")
            : `<div class="card empty">${t("noProjects")}</div>`
        }
      </div>
    `;
  }

  function renderEditor() {
    const project = currentProject();
    if (!project) return needProject();
    const locked = isLocked(project);
    const calc = SmetaCalc.totals(project);
    return `
      <div class="page-head">
        <div>
          <h1>${t("editorTitle")}</h1>
          <p>${t("editorLead")}</p>
        </div>
        <div class="btn-row no-print">
          <button class="btn btn-ghost" data-action="export-csv">${t("exportCsv")}</button>
        </div>
      </div>
      ${locked ? `<div class="banner">${t("locked")}</div>` : ""}
      <form class="card ${locked ? "locked" : ""}" id="editor-form" novalidate>
        <div class="form-grid">
          <label>${t("projectName")}<input name="title" value="${esc(I18n.projectTitle(project.title))}" /></label>
          <label>${t("client")}<input name="client" value="${esc(I18n.clientName(project.client))}" /></label>
          <label>${t("status")}
            <select name="status">
              ${["draft", "review", "approved"]
                .map((value) => `<option value="${value}" ${project.status === value ? "selected" : ""}>${statusLabel(value)}</option>`)
                .join("")}
            </select>
          </label>
          <label>${t("overhead")}<input name="overhead" inputmode="decimal" value="${project.overhead}" /></label>
          <label>${t("profit")}<input name="profit" inputmode="decimal" value="${project.profit}" /></label>
          <label>${t("vat")}<input name="vat" inputmode="decimal" value="${project.vat}" /></label>
        </div>
        <div class="btn-row" style="margin-top:14px">
          <button class="btn needs-edit" type="submit">${t("save")}</button>
          <button class="btn btn-ghost needs-edit" type="button" data-action="add-section">${t("addSection")}</button>
        </div>
      </form>
      ${project.sections
        .map(
          (section) => `
        <section class="card ${locked ? "locked" : ""}" style="margin-top:16px">
          <div class="toolbar" style="justify-content:space-between;margin-bottom:12px">
            <h2>${esc(I18n.sectionName(section.name))}</h2>
            <button class="btn btn-ghost needs-edit" data-action="delete-section" data-id="${section.id}">${t("deleteSection")}</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>${t("work")}</th><th>${t("qty")}</th><th>${t("unit")}</th><th>${t("price")}</th><th>${t("sum")}</th><th></th></tr></thead>
              <tbody>
                ${
                  section.items
                    .map(
                      (item) => `
                  <tr>
                    <td>${esc(workLabel(item))}</td>
                    <td><input class="needs-edit" data-edit="qty" data-section="${section.id}" data-id="${item.id}" value="${Math.round(item.qty * 1000) / 1000}" /></td>
                    <td>${esc(I18n.unit(item.unit))}</td>
                    <td><input class="needs-edit" data-edit="price" data-section="${section.id}" data-id="${item.id}" value="${Math.round(item.unitPrice)}" /></td>
                    <td>${SmetaCalc.money(SmetaCalc.itemDirect(item))}</td>
                    <td><button class="btn btn-ghost needs-edit" data-action="delete-item" data-section="${section.id}" data-id="${item.id}">${t("delete")}</button></td>
                  </tr>`,
                    )
                    .join("") || `<tr><td colspan="6">${t("noSectionWorks")}</td></tr>`
                }
              </tbody>
            </table>
          </div>
          <div class="toolbar" style="margin-top:12px">
            <select class="needs-edit" data-work-select="${section.id}">
              ${state.catalog.works.map((work) => `<option value="${work.id}">${esc(workLabel(work))}</option>`).join("")}
            </select>
            <input class="needs-edit" data-work-qty="${section.id}" inputmode="decimal" placeholder="${esc(t("qty"))}" />
            <button class="btn needs-edit" data-action="add-item" data-id="${section.id}">${t("addWork")}</button>
          </div>
        </section>`,
        )
        .join("")}
      <section class="card" style="margin-top:16px">
        <div class="totals">
          <div><span>${t("direct")}</span><strong>${SmetaCalc.money(calc.direct)}</strong></div>
          <div><span>${t("overheadLine")} ${calc.overheadRate}%</span><strong>${SmetaCalc.money(calc.overhead)}</strong></div>
          <div><span>${t("profitLine")} ${calc.profitRate}%</span><strong>${SmetaCalc.money(calc.profit)}</strong></div>
          <div><span>${I18n.lang === "ru" ? "НДС" : "QQS"} ${calc.vatRate}%</span><strong>${SmetaCalc.money(calc.vat)}</strong></div>
          <div class="grand"><span>${t("total")}</span><strong>${SmetaCalc.money(calc.grand)}</strong></div>
        </div>
      </section>
    `;
  }

  function renderMaterials() {
    const project = currentProject();
    if (!project) return needProject();
    const rows = SmetaCalc.materials(project);
    const groups = ["material", "labor", "machine"];
    return `
      <div class="page-head">
        <div>
          <h1>${t("materialsTitle")}</h1>
          <p>${t("materialsLead")}</p>
        </div>
      </div>
      ${groups
        .map((kind) => {
          const list = rows.filter((row) => row.kind === kind);
          const sum = list.reduce((acc, row) => acc + row.amount, 0);
          return `
            <section class="card" style="margin-bottom:16px">
              <h2>${kindLabel(kind)}</h2>
              <div class="table-wrap">
                <table>
                  <thead><tr><th>${t("resource")}</th><th>${t("amount")}</th><th>${t("unit")}</th><th>${t("price")}</th><th>${t("sum")}</th></tr></thead>
                  <tbody>
                    ${
                      list
                        .map(
                          (row) => `<tr>
                            <td>${esc(resourceLabel(row))}</td>
                            <td>${SmetaCalc.qty(row.qty)}</td>
                            <td>${esc(I18n.unit(row.unit))}</td>
                            <td>${SmetaCalc.money(row.price)}</td>
                            <td>${SmetaCalc.money(row.amount)}</td>
                          </tr>`,
                        )
                        .join("") || `<tr><td colspan="5">${t("noData")}</td></tr>`
                    }
                  </tbody>
                </table>
              </div>
              <p><strong>${t("total")}: ${SmetaCalc.money(sum)}</strong></p>
            </section>`;
        })
        .join("")}
    `;
  }

  function renderReference() {
    return `
      <div class="page-head">
        <div>
          <h1>${t("referenceTitle")}</h1>
          <p>${t("referenceLead")}</p>
        </div>
      </div>
      <div class="ref-grid">
        <section class="card">
          <h2>${t("resourcesPrices")}</h2>
          <form id="resource-form" class="form-grid" style="margin:14px 0" novalidate>
            <label>${t("name")}<input name="name" required /></label>
            <label>${t("kind")}
              <select name="kind">
                <option value="material">${t("kindMaterial")}</option>
                <option value="labor">${t("kindLabor")}</option>
                <option value="machine">${t("kindMachine")}</option>
              </select>
            </label>
            <label>${t("unit")}<input name="unit" required placeholder="${esc(I18n.unit("m²"))}" /></label>
            <label>${t("priceSum")}<input name="price" inputmode="decimal" required /></label>
            <button class="btn" type="submit">${t("addResource")}</button>
          </form>
          <div class="table-wrap">
            <table>
              <thead><tr><th>${t("name")}</th><th>${t("kind")}</th><th>${t("price")}</th><th></th></tr></thead>
              <tbody>
                ${state.catalog.resources
                  .map(
                    (resource) => `
                  <tr>
                    <td>${esc(resourceLabel(resource))}<div class="muted">${esc(I18n.unit(resource.unit))}</div></td>
                    <td>${kindLabel(resource.kind)}</td>
                    <td><input data-resource-price="${resource.id}" value="${resource.price}" /></td>
                    <td><button class="btn btn-ghost" data-action="delete-resource" data-id="${resource.id}">${t("delete")}</button></td>
                  </tr>`,
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>
        <section class="card">
          <h2>${t("worksNorms")}</h2>
          <form id="work-form" class="form-grid" style="margin:14px 0" novalidate>
            <label>${t("workName")}<input name="name" required /></label>
            <label>${t("unit")}<input name="unit" required placeholder="${esc(I18n.unit("m²"))}" /></label>
            <button class="btn" type="submit">${t("addWork")}</button>
          </form>
          ${state.catalog.works
            .map(
              (work) => `
            <article class="ref-card" style="margin-top:14px;padding-top:14px;border-top:1px solid var(--line)">
              <strong>${esc(workLabel(work))}</strong>
              <span class="muted">${I18n.lang === "ru" ? `Нормы на 1 ${esc(I18n.unit(work.unit))}` : `1 ${esc(I18n.unit(work.unit))} ${t("normsFor")}`}</span>
              ${(work.norms || [])
                .map((norm) => {
                  const resource = state.catalog.resources.find((item) => item.id === norm.resourceId);
                  return `<div class="client-meta"><span>${esc(resource ? resourceLabel(resource) : t("deletedResource"))}</span><span>${SmetaCalc.qty(norm.qty)} ${esc(resource ? I18n.unit(resource.unit) : "")}</span></div>`;
                })
                .join("")}
              <div class="toolbar">
                <select data-norm-resource="${work.id}">
                  ${state.catalog.resources.map((resource) => `<option value="${resource.id}">${esc(resourceLabel(resource))}</option>`).join("")}
                </select>
                <input data-norm-qty="${work.id}" inputmode="decimal" placeholder="${esc(t("norm"))}" />
                <button class="btn btn-ghost" data-action="add-norm" data-id="${work.id}">${t("addNorm")}</button>
                <button class="btn btn-ghost" data-action="delete-work" data-id="${work.id}">${t("deleteWork")}</button>
              </div>
            </article>`,
            )
            .join("")}
        </section>
      </div>
    `;
  }

  function render() {
    I18n.applyDocument();
    const pages = {
      tez: renderQuick,
      mijoz: renderClient,
      loyihalar: renderProjects,
      muharrir: renderEditor,
      materiallar: renderMaterials,
      malumotnoma: renderReference,
    };
    const view = pages[route] || renderQuick;
    app.innerHTML = layout(view());
    if (window.SmetaChat) window.SmetaChat.refresh();
  }

  function download(filename, text, type) {
    const blob = new Blob([text], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  function createProjectFromQuick(form) {
    const data = new FormData(form);
    const client = String(data.get("client") || "").trim();
    const room = String(data.get("room") || "").trim();
    const selected = data.getAll("work");
    quickDraft = {
      client,
      room,
      length: String(data.get("length") || ""),
      width: String(data.get("width") || ""),
      height: String(data.get("height") || ""),
      openings: String(data.get("openings") || ""),
      works: selected,
    };
    const area = SmetaCalc.areas({
      length: data.get("length"),
      width: data.get("width"),
      height: data.get("height"),
      openings: data.get("openings"),
    });
    const errors = area.errors.map((code) => t(code));
    if (!client) errors.push(t("errClient"));
    if (!room) errors.push(t("errRoom"));
    if (!selected.length) errors.push(t("errWorks"));
    if (errors.length) {
      fail(errors.join(" "));
      return;
    }

    const items = selected.map((workId) => {
      const work = state.catalog.works.find((item) => item.id === workId);
      const qtyValue = work.quick === "wall" ? area.wall : work.quick === "ceiling" ? area.ceiling : area.floor;
      return SmetaSeed.snapshotItem(work, qtyValue, state.catalog);
    });

    const now = new Date().toISOString();
    const project = {
      id: SmetaSeed.uid("p"),
      title: I18n.lang === "ru" ? t("projectSuffix") + room : room + t("projectSuffix"),
      client,
      room,
      status: "draft",
      overhead: 15,
      profit: 10,
      vat: 12,
      dimensions: {
        length: area.length,
        width: area.width,
        height: area.height,
        openings: area.openings,
      },
      sections: [{ id: SmetaSeed.uid("s"), name: room, items }],
      createdAt: now,
      updatedAt: now,
    };
    state.projects.unshift(project);
    state.currentProjectId = project.id;
    save();
    quickDraft = { client: "", room: "", length: "", width: "", height: "", openings: "", works: null };
    location.hash = "#/mijoz";
    toast(t("toastReady"));
  }

  app.addEventListener("submit", (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    event.preventDefault();

    if (form.id === "quick-form") {
      createProjectFromQuick(form);
      return;
    }

    if (form.id === "editor-form") {
      const project = currentProject();
      if (!project || isLocked(project)) return;
      const data = new FormData(form);
      const overhead = SmetaCalc.num(data.get("overhead"));
      const profit = SmetaCalc.num(data.get("profit"));
      const vat = SmetaCalc.num(data.get("vat"));
      if (!(overhead >= 0) || !(profit >= 0) || !(vat >= 0)) {
        fail(t("errRates"));
        return;
      }
      project.title = String(data.get("title") || "").trim() || project.title;
      project.client = String(data.get("client") || "").trim();
      project.status = String(data.get("status") || "draft");
      project.overhead = overhead;
      project.profit = profit;
      project.vat = vat;
      touch(project);
      save();
      toast(t("toastSaved"));
      render();
      return;
    }

    if (form.id === "resource-form") {
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const unit = String(data.get("unit") || "").trim();
      const price = SmetaCalc.num(data.get("price"));
      if (!name || !unit || !(price >= 0)) {
        fail(t("errResource"));
        return;
      }
      state.catalog.resources.push({
        id: SmetaSeed.uid("r"),
        name,
        kind: String(data.get("kind") || "material"),
        unit,
        price,
      });
      save();
      toast(t("toastResource"));
      render();
      return;
    }

    if (form.id === "work-form") {
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const unit = String(data.get("unit") || "").trim();
      if (!name || !unit) {
        fail(t("errWork"));
        return;
      }
      state.catalog.works.push({ id: SmetaSeed.uid("w"), name, unit, norms: [] });
      save();
      toast(t("toastWork"));
      render();
    }
  });

  app.addEventListener("click", async (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;
    const project = currentProject();

    if (action === "set-lang") {
      I18n.setLang(target.dataset.lang);
      render();
      return;
    }

    if (action === "fill-sample") {
      quickDraft = {
        client: t("sampleClient"),
        room: t("sampleRoom"),
        length: "5.2",
        width: "4",
        height: "2.8",
        openings: "4.6",
        works: state.catalog.works.filter((work) => work.quick).map((work) => work.id),
      };
      render();
      return;
    }

    if (action === "print") {
      window.print();
      return;
    }

    if (action === "new-project") {
      const now = new Date().toISOString();
      const created = {
        id: SmetaSeed.uid("p"),
        title: t("newProject"),
        client: "",
        room: "",
        status: "draft",
        overhead: 15,
        profit: 10,
        vat: 12,
        sections: [{ id: SmetaSeed.uid("s"), name: t("mainSection"), items: [] }],
        createdAt: now,
        updatedAt: now,
      };
      state.projects.unshift(created);
      state.currentProjectId = created.id;
      save();
      location.hash = "#/muharrir";
      return;
    }

    if (action === "open-project") {
      state.currentProjectId = target.dataset.id;
      save();
      location.hash = "#/muharrir";
      return;
    }

    if (action === "copy-project") {
      const source = state.projects.find((item) => item.id === target.dataset.id);
      if (!source) return;
      const copy = JSON.parse(JSON.stringify(source));
      copy.id = SmetaSeed.uid("p");
      copy.title = I18n.projectTitle(source.title) + t("copySuffix");
      copy.status = "draft";
      copy.createdAt = new Date().toISOString();
      copy.updatedAt = copy.createdAt;
      state.projects.unshift(copy);
      save();
      toast(t("toastCopied"));
      render();
      return;
    }

    if (action === "delete-project") {
      const ok = await confirmAction(t("deleteProjectTitle"), t("deleteProjectText"));
      if (!ok) return;
      state.projects = state.projects.filter((item) => item.id !== target.dataset.id);
      if (state.currentProjectId === target.dataset.id) {
        state.currentProjectId = state.projects[0]?.id || null;
      }
      save();
      toast(t("toastDeleted"));
      render();
      return;
    }

    if (action === "backup") {
      download("smeta-zaxira.json", JSON.stringify(state, null, 2), "application/json");
      toast(t("toastBackup"));
      return;
    }

    if (action === "add-section" && project && !isLocked(project)) {
      const name = prompt(t("sectionName"), t("newSection"));
      if (!name || !name.trim()) {
        fail(t("errSection"));
        return;
      }
      project.sections.push({ id: SmetaSeed.uid("s"), name: name.trim(), items: [] });
      touch(project);
      save();
      render();
      return;
    }

    if (action === "delete-section" && project && !isLocked(project)) {
      const ok = await confirmAction(t("deleteSectionTitle"), t("deleteSectionText"));
      if (!ok) return;
      project.sections = project.sections.filter((section) => section.id !== target.dataset.id);
      touch(project);
      save();
      render();
      return;
    }

    if (action === "add-item" && project && !isLocked(project)) {
      const section = project.sections.find((item) => item.id === target.dataset.id);
      const workId = document.querySelector(`[data-work-select="${target.dataset.id}"]`)?.value;
      const qtyValue = SmetaCalc.num(document.querySelector(`[data-work-qty="${target.dataset.id}"]`)?.value);
      const work = state.catalog.works.find((item) => item.id === workId);
      if (!section || !work || !(qtyValue > 0)) {
        fail(t("errAddItem"));
        return;
      }
      section.items.push(SmetaSeed.snapshotItem(work, qtyValue, state.catalog));
      touch(project);
      save();
      render();
      return;
    }

    if (action === "delete-item" && project && !isLocked(project)) {
      const section = project.sections.find((item) => item.id === target.dataset.section);
      if (!section) return;
      section.items = section.items.filter((item) => item.id !== target.dataset.id);
      touch(project);
      save();
      render();
      return;
    }

    if (action === "export-csv" && project) {
      const calc = SmetaCalc.totals(project);
      const lines = [[t("csvSection"), t("work"), t("qty"), t("unit"), t("price"), t("sum")].join(";")];
      for (const { section, item } of SmetaCalc.projectItems(project)) {
        lines.push(
          [I18n.sectionName(section.name), workLabel(item), item.qty, I18n.unit(item.unit), Math.round(item.unitPrice), Math.round(SmetaCalc.itemDirect(item))]
            .map((value) => `"${String(value).replace(/"/g, '""')}"`)
            .join(";"),
        );
      }
      lines.push(`"${t("total")}";"";"";"";"";${Math.round(calc.grand)}`);
      download((I18n.projectTitle(project.title) || "smeta") + ".csv", "\uFEFF" + lines.join("\n"), "text/csv;charset=utf-8");
      toast(t("toastCsv"));
      return;
    }

    if (action === "delete-resource") {
      const ok = await confirmAction(t("deleteResourceTitle"), t("deleteResourceText"));
      if (!ok) return;
      state.catalog.resources = state.catalog.resources.filter((item) => item.id !== target.dataset.id);
      save();
      render();
      return;
    }

    if (action === "delete-work") {
      const ok = await confirmAction(t("deleteWorkTitle"), t("deleteWorkText"));
      if (!ok) return;
      state.catalog.works = state.catalog.works.filter((item) => item.id !== target.dataset.id);
      save();
      render();
      return;
    }

    if (action === "add-norm") {
      const work = state.catalog.works.find((item) => item.id === target.dataset.id);
      const resourceId = document.querySelector(`[data-norm-resource="${target.dataset.id}"]`)?.value;
      const qtyValue = SmetaCalc.num(document.querySelector(`[data-norm-qty="${target.dataset.id}"]`)?.value);
      if (!work || !resourceId || !(qtyValue > 0)) {
        fail(t("errNorm"));
        return;
      }
      work.norms = work.norms || [];
      work.norms.push({ resourceId, qty: qtyValue });
      save();
      render();
    }
  });

  app.addEventListener("change", (event) => {
    const target = event.target;
    const project = currentProject();

    if (target.id === "restore-file") {
      const file = target.files && target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const parsed = JSON.parse(String(reader.result || ""));
          if (!parsed.catalog || !Array.isArray(parsed.projects)) {
            throw new Error("invalid");
          }
          const ok = await confirmAction(t("restoreTitle"), t("restoreText"), t("restoreOk"));
          if (!ok) return;
          state = parsed;
          save();
          toast(t("toastRestored"));
          render();
        } catch (error) {
          fail(t("errJson"));
        }
      };
      reader.readAsText(file);
      return;
    }

    if (target.dataset.edit && project && !isLocked(project)) {
      const section = project.sections.find((item) => item.id === target.dataset.section);
      const item = section?.items.find((row) => row.id === target.dataset.id);
      const value = SmetaCalc.num(target.value);
      if (!item || !(value >= 0) || (target.dataset.edit === "qty" && !(value > 0))) {
        fail(target.dataset.edit === "qty" ? t("errQty") : t("errPrice"));
        return;
      }
      if (target.dataset.edit === "qty") item.qty = value;
      if (target.dataset.edit === "price") item.unitPrice = value;
      touch(project);
      save();
      render();
      return;
    }

    if (target.dataset.resourcePrice) {
      const resource = state.catalog.resources.find((item) => item.id === target.dataset.resourcePrice);
      const value = SmetaCalc.num(target.value);
      if (!resource || !(value >= 0)) {
        fail(t("errPriceNum"));
        return;
      }
      resource.price = value;
      save();
      toast(t("toastPrice"));
    }
  });

  window.addEventListener("hashchange", () => {
    route = parseRoute();
    render();
  });

  window.addEventListener("storage", (event) => {
    if (event.key === I18n.KEY && (event.newValue === "ru" || event.newValue === "uz")) {
      I18n.setLang(event.newValue);
      render();
    }
  });

  if (!location.hash) location.hash = "#/tez";
  render();
})();
