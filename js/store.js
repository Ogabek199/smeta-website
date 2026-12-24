(function (global) {
  const KEY = "smeta.frontend.v1";

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) {
        const fresh = global.SmetaSeed.createState();
        save(fresh);
        return fresh;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.catalog || !Array.isArray(parsed.projects)) {
        throw new Error("bad-state");
      }
      return parsed;
    } catch (error) {
      const fresh = global.SmetaSeed.createState();
      save(fresh);
      return fresh;
    }
  }

  function save(state) {
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  global.SmetaStore = { KEY, load, save };
})(window);
