(function (global) {
  function uid(prefix) {
    return prefix + "-" + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
  }

  const resources = [
    { id: "r-plaster", name: "Gips suvoq aralashmasi", kind: "material", unit: "kg", price: 3200 },
    { id: "r-primer", name: "Grunt", kind: "material", unit: "l", price: 22000 },
    { id: "r-paint", name: "Ichki bo‘yoq", kind: "material", unit: "l", price: 48000 },
    { id: "r-laminate", name: "Laminat", kind: "material", unit: "m²", price: 125000 },
    { id: "r-underlay", name: "Laminat tagligi", kind: "material", unit: "m²", price: 18000 },
    { id: "r-labor-plaster", name: "Suvoqchi mehnati", kind: "labor", unit: "soat", price: 40000 },
    { id: "r-labor-paint", name: "Bo‘yoqchi mehnati", kind: "labor", unit: "soat", price: 35000 },
    { id: "r-labor-floor", name: "Laminatchi mehnati", kind: "labor", unit: "soat", price: 42000 },
    { id: "r-mixer", name: "Aralashtirgich", kind: "machine", unit: "soat", price: 18000 },
    { id: "r-laser", name: "Lazer nivelir", kind: "machine", unit: "soat", price: 12000 },
  ];

  const works = [
    {
      id: "w-plaster",
      name: "Devor suvog‘i",
      unit: "m²",
      quick: "wall",
      norms: [
        { resourceId: "r-plaster", qty: 8.5 },
        { resourceId: "r-primer", qty: 0.12 },
        { resourceId: "r-labor-plaster", qty: 0.45 },
        { resourceId: "r-mixer", qty: 0.08 },
      ],
    },
    {
      id: "w-wall-paint",
      name: "Devor bo‘yash",
      unit: "m²",
      quick: "wall",
      norms: [
        { resourceId: "r-paint", qty: 0.18 },
        { resourceId: "r-primer", qty: 0.08 },
        { resourceId: "r-labor-paint", qty: 0.22 },
      ],
    },
    {
      id: "w-ceiling-paint",
      name: "Shift bo‘yash",
      unit: "m²",
      quick: "ceiling",
      norms: [
        { resourceId: "r-paint", qty: 0.2 },
        { resourceId: "r-labor-paint", qty: 0.28 },
      ],
    },
    {
      id: "w-laminate",
      name: "Laminat yotqizish",
      unit: "m²",
      quick: "floor",
      norms: [
        { resourceId: "r-laminate", qty: 1.05 },
        { resourceId: "r-underlay", qty: 1.05 },
        { resourceId: "r-labor-floor", qty: 0.35 },
        { resourceId: "r-laser", qty: 0.04 },
      ],
    },
  ];

  function snapshotItem(work, qtyValue, catalog) {
    const resourcesSnap = work.norms
      .map((norm) => {
        const resource = catalog.resources.find((item) => item.id === norm.resourceId);
        if (!resource) return null;
        return {
          resourceId: resource.id,
          name: resource.name,
          kind: resource.kind,
          unit: resource.unit,
          norm: Number(norm.qty) || 0,
          price: Number(resource.price) || 0,
        };
      })
      .filter(Boolean);

    return {
      id: uid("item"),
      workId: work.id,
      name: work.name,
      unit: work.unit,
      qty: Math.round((Number(qtyValue) || 0) * 1000) / 1000,
      unitPrice: global.SmetaCalc.unitPriceFromResources(resourcesSnap),
      resources: resourcesSnap,
    };
  }

  function sampleProject(catalog) {
    const dimensions = { length: 5.2, width: 4, height: 2.8, openings: 4.6 };
    const area = global.SmetaCalc.areas(dimensions);
    const now = new Date().toISOString();
    const items = catalog.works
      .filter((work) => work.quick)
      .map((work) => {
        const qtyValue = work.quick === "wall" ? area.wall : work.quick === "ceiling" ? area.ceiling : area.floor;
        return snapshotItem(work, qtyValue, catalog);
      });

    return {
      id: "p-sample",
      title: "Namuna: mehmonxona ta’miri",
      client: "Dilnoza Rahimova",
      room: "Mehmonxona",
      status: "draft",
      overhead: 15,
      profit: 10,
      vat: 12,
      dimensions,
      sections: [{ id: "s-sample", name: "Mehmonxona", items }],
      createdAt: now,
      updatedAt: now,
    };
  }

  function createState() {
    const catalog = {
      resources: resources.map((item) => ({ ...item })),
      works: works.map((work) => ({
        ...work,
        norms: work.norms.map((norm) => ({ ...norm })),
      })),
    };
    const project = sampleProject(catalog);
    return {
      version: 1,
      theme: "light",
      currentProjectId: project.id,
      catalog,
      projects: [project],
    };
  }

  global.SmetaSeed = { uid, snapshotItem, createState, sampleProject };
})(window);
