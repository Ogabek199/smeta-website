(function (global) {
  function num(value) {
    const n = Number(String(value ?? "").trim().replace(",", "."));
    return Number.isFinite(n) ? n : NaN;
  }

  function money(value) {
    const rounded = Math.round(Number(value) || 0);
    const currency = global.SmetaI18n ? global.SmetaI18n.t("currency") : "so‘m";
    return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " " + currency;
  }

  function qty(value) {
    const n = Number(value) || 0;
    return (Math.round(n * 1000) / 1000).toString().replace(".", ",");
  }

  function areas(input) {
    const length = num(input.length);
    const width = num(input.width);
    const height = num(input.height);
    const openings = num(input.openings);
    const errors = [];

    if (!(length > 0)) errors.push("errLength");
    if (!(width > 0)) errors.push("errWidth");
    if (!(height > 0)) errors.push("errHeight");
    if (!(openings >= 0)) errors.push("errOpenings");

    if (errors.length) return { errors };

    const wall = 2 * (length + width) * height - openings;
    const floor = length * width;
    if (!(wall > 0)) {
      errors.push("errWall");
    }

    return {
      errors,
      length,
      width,
      height,
      openings,
      wall,
      floor,
      ceiling: floor,
    };
  }

  function itemDirect(item) {
    return (Number(item.qty) || 0) * (Number(item.unitPrice) || 0);
  }

  function projectItems(project) {
    return (project.sections || []).flatMap((section) =>
      (section.items || []).map((item) => ({ section, item })),
    );
  }

  function totals(project) {
    const direct = projectItems(project).reduce((sum, row) => sum + itemDirect(row.item), 0);
    const overheadRate = Number(project.overhead) || 0;
    const profitRate = Number(project.profit) || 0;
    const vatRate = Number(project.vat) || 0;
    const overhead = direct * (overheadRate / 100);
    const profit = (direct + overhead) * (profitRate / 100);
    const subtotal = direct + overhead + profit;
    const vat = subtotal * (vatRate / 100);
    return {
      direct,
      overhead,
      profit,
      subtotal,
      vat,
      grand: subtotal + vat,
      factor: direct > 0 ? subtotal / direct : 1,
      overheadRate,
      profitRate,
      vatRate,
    };
  }

  function materials(project) {
    const map = new Map();
    for (const { item } of projectItems(project)) {
      for (const resource of item.resources || []) {
        const key = resource.resourceId + "|" + resource.price;
        const current = map.get(key) || {
          resourceId: resource.resourceId,
          name: resource.name,
          kind: resource.kind,
          unit: resource.unit,
          price: resource.price,
          qty: 0,
          amount: 0,
        };
        const amountQty = (Number(resource.norm) || 0) * (Number(item.qty) || 0);
        current.qty += amountQty;
        current.amount += amountQty * (Number(resource.price) || 0);
        map.set(key, current);
      }
    }
    const locale = global.SmetaI18n && global.SmetaI18n.lang === "ru" ? "ru" : "uz";
    return [...map.values()].sort((a, b) => a.name.localeCompare(b.name, locale));
  }

  function unitPriceFromResources(resources) {
    return (resources || []).reduce(
      (sum, resource) => sum + (Number(resource.norm) || 0) * (Number(resource.price) || 0),
      0,
    );
  }

  global.SmetaCalc = {
    num,
    money,
    qty,
    areas,
    itemDirect,
    projectItems,
    totals,
    materials,
    unitPriceFromResources,
  };
})(window);
