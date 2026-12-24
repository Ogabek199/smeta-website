(function (global) {
  const KEY = "smeta-lang";

  const dict = {
    uz: {
      pageTitle: "Smeta — kalkulyator",
      pageDescription: "Ta’mirlash va qurilish smetasini bir necha daqiqada tayyorlash uchun frontend ilova.",
      scrollTop: "Yuqoriga",
      language: "Til",
      confirm: "Tasdiqlang",
      cancel: "Bekor qilish",
      delete: "O‘chirish",
      home: "Bosh sahifa",
      currentProject: "Joriy loyiha",
      navCalc: "Kalkulyator",
      navClient: "Mijoz uchun",
      navProjects: "Loyihalar",
      navEditor: "Muharrir",
      navMaterials: "Materiallar",
      navReference: "Ma’lumotnoma",
      statusDraft: "Qoralama",
      statusReview: "Tekshiruvda",
      statusApproved: "Tasdiqlangan",
      kindMaterial: "Material",
      kindLabor: "Mehnat",
      kindMachine: "Texnika",
      currency: "so‘m",
      unitHour: "soat",
      noProjectTitle: "Loyiha tanlanmagan",
      noProjectText: "Avval kalkulyatorda smeta yarating yoki loyihalar sahifasidan birini oching.",
      calcTitle: "Kalkulyator",
      calcLead: "Xona o‘lchamini kiriting, ishlarni belgilang va bir necha daqiqada hisob oling. Narxlar namunaviy.",
      clientName: "Mijoz ismi",
      clientPlaceholder: "Masalan, Dilnoza Rahimova",
      roomName: "Xona nomi",
      roomPlaceholder: "Masalan, Mehmonxona",
      length: "Uzunlik, m",
      width: "Eni, m",
      height: "Balandlik, m",
      openings: "Eshik va derazalar, m²",
      calculate: "Smetani hisoblash",
      fillSample: "Namuna qiymatlar",
      ruleTitle: "Hisoblash qoidasi",
      ruleWall: "Devor yuzasi = 2 × (uzunlik + eni) × balandlik − eshik va derazalar.",
      ruleFloor: "Pol va shift yuzasi = uzunlik × eni.",
      ruleHint: "Yaratilgan smetadagi narxlar o‘sha paytdagi ma’lumotnomadan olinadi va keyin o‘zgarmaydi.",
      sampleClient: "Dilnoza Rahimova",
      sampleRoom: "Mehmonxona",
      sampleTitle: "Namuna: mehmonxona ta’miri",
      projectSuffix: " ta’miri",
      errClient: "Mijoz ismini kiriting.",
      errRoom: "Xona nomini kiriting.",
      errWorks: "Kamida bitta ishni belgilang.",
      errLength: "Uzunlik musbat son bo‘lishi kerak.",
      errWidth: "Eni musbat son bo‘lishi kerak.",
      errHeight: "Balandlik musbat son bo‘lishi kerak.",
      errOpenings: "Eshik va derazalar yuzasi 0 yoki undan katta bo‘lishi kerak.",
      errWall: "Devor yuzasi musbat chiqishi kerak. Eshik va deraza yuzasini kamaytiring.",
      toastReady: "Smeta tayyor. Mijoz ko‘rinishi ochildi.",
      clientTitle: "Mijoz uchun smeta",
      clientLead: "Ustama va foyda ish narxlariga taqsimlangan. QQS alohida ko‘rsatiladi.",
      print: "Chop etish / PDF",
      client: "Mijoz",
      object: "Obyekt",
      status: "Holat",
      work: "Ish",
      qty: "Hajm",
      unit: "Birlik",
      sum: "Summa",
      noWorks: "Smetada ish yo‘q.",
      worksTotal: "Ishlar jami, ustama va foyda bilan",
      vatRate: "QQS stavkasi",
      vatSum: "QQS summasi",
      total: "Jami",
      projectsTitle: "Loyihalar",
      projectsLead: "Yaratish, ochish, nusxalash va zaxira nusxa shu yerda. Tasdiqlangan loyiha tahrirlanmaydi.",
      newProject: "Yangi loyiha",
      backup: "JSON zaxira",
      restore: "JSON tiklash",
      noClient: "Mijoz ko‘rsatilmagan",
      open: "Ochish",
      copy: "Nusxalash",
      noProjects: "Hali loyiha yo‘q.",
      editorTitle: "Smeta muharriri",
      editorLead: "Bo‘lim, ish, hajm va narxlarni tahrirlang. Tasdiqlangan loyiha yopiq.",
      exportCsv: "CSV eksport",
      locked: "Bu loyiha tasdiqlangan, shuning uchun tahrirlanmaydi.",
      projectName: "Loyiha nomi",
      overhead: "Ustama, %",
      profit: "Foyda, %",
      vat: "QQS, %",
      save: "Saqlash",
      addSection: "Bo‘lim qo‘shish",
      deleteSection: "Bo‘limni o‘chirish",
      price: "Narx",
      noSectionWorks: "Bu bo‘limda ish yo‘q.",
      addWork: "Ish qo‘shish",
      direct: "To‘g‘ridan-to‘g‘ri xarajat",
      overheadLine: "Ustama",
      profitLine: "Foyda",
      materialsTitle: "Materiallar",
      materialsLead: "Miqdor = norma × hajm. Narxlar smetaga yozilgan paytdagi qiymatda qoladi.",
      resource: "Resurs",
      amount: "Miqdor",
      noData: "Ma’lumot yo‘q.",
      referenceTitle: "Ma’lumotnoma",
      referenceLead: "Resurs narxi o‘zgarsa, yangi smetalar yangilanadi. Eski smetadagi saqlangan narx o‘zgarmaydi.",
      resourcesPrices: "Resurslar va narxlar",
      name: "Nomi",
      kind: "Turi",
      priceSum: "Narx, so‘m",
      addResource: "Resurs qo‘shish",
      worksNorms: "Ish turlari va normalar",
      workName: "Ish nomi",
      normsFor: "uchun normalar",
      deletedResource: "O‘chirilgan resurs",
      norm: "Norma",
      addNorm: "Norma qo‘shish",
      deleteWork: "Ishni o‘chirish",
      errRates: "Ustama, foyda va QQS 0 yoki undan katta son bo‘lishi kerak.",
      toastSaved: "Loyiha saqlandi.",
      errResource: "Resurs nomi, birligi va to‘g‘ri narxini kiriting.",
      toastResource: "Resurs qo‘shildi.",
      errWork: "Ish nomi va birligini kiriting.",
      toastWork: "Ish turi qo‘shildi.",
      mainSection: "Asosiy bo‘lim",
      copySuffix: " (nusxa)",
      toastCopied: "Loyiha nusxalandi.",
      deleteProjectTitle: "Loyihani o‘chirish",
      deleteProjectText: "Bu loyiha butunlay o‘chiriladi. Davom etasizmi?",
      toastDeleted: "Loyiha o‘chirildi.",
      toastBackup: "Zaxira fayl yuklab olindi.",
      sectionName: "Bo‘lim nomi",
      newSection: "Yangi bo‘lim",
      errSection: "Bo‘lim nomini kiriting.",
      deleteSectionTitle: "Bo‘limni o‘chirish",
      deleteSectionText: "Bo‘lim va undagi ishlar o‘chiriladi.",
      errAddItem: "Ishni tanlang va musbat hajm kiriting.",
      csvSection: "Bo‘lim",
      toastCsv: "CSV fayl yuklab olindi.",
      deleteResourceTitle: "Resursni o‘chirish",
      deleteResourceText: "Ma’lumotnomadan o‘chiriladi. Eski smetalar saqlanib qoladi.",
      deleteWorkTitle: "Ish turini o‘chirish",
      deleteWorkText: "Bu ish ma’lumotnomadan o‘chiriladi.",
      errNorm: "Resursni tanlang va musbat norma kiriting.",
      restoreTitle: "Zaxirani tiklash",
      restoreText: "Joriy ma’lumotlar zaxira bilan almashtiriladi.",
      restoreOk: "Tiklash",
      toastRestored: "Zaxira tiklandi.",
      errJson: "JSON fayl o‘qilmadi yoki tuzilmasi noto‘g‘ri.",
      errQty: "Hajm musbat son bo‘lishi kerak.",
      errPrice: "Narx 0 yoki undan katta bo‘lishi kerak.",
      errPriceNum: "Narx 0 yoki undan katta son bo‘lishi kerak.",
      toastPrice: "Ma’lumotnoma narxi yangilandi. Eski smetalar o‘zgarmadi.",
      chatLead: "Faqat smeta, hisob va dastur haqida so‘rang.",
      chatPlaceholder: "Smeta bo‘yicha savol yozing",
      chatSend: "Yuborish",
      chatSending: "Javob kutilmoqda...",
      chatLoading: "Javob kelmoqda...",
      chatError: "AI javobini olib bo‘lmadi. Keyinroq urinib ko‘ring.",
      chatYou: "Siz",
      chatClose: "Yopish",
      chatEmpty: "Faqat smeta, hisob va dastur haqida so‘rang.",
      chatPage: "Kalkulyator sahifasi",
      chatNoProject: "Kalkulyator sahifasi, loyiha tanlanmagan",
      chatContext: "Joriy loyiha: {title}. Mijoz: {client}. Holat: {status}.",
      chatNoClient: "ko‘rsatilmagan",
    },
    ru: {
      pageTitle: "Smeta — калькулятор",
      pageDescription: "Приложение для быстрой подготовки сметы на ремонт и строительство.",
      scrollTop: "Наверх",
      language: "Язык",
      confirm: "Подтвердите",
      cancel: "Отмена",
      delete: "Удалить",
      home: "Главная",
      currentProject: "Текущий проект",
      navCalc: "Калькулятор",
      navClient: "Для заказчика",
      navProjects: "Проекты",
      navEditor: "Редактор",
      navMaterials: "Материалы",
      navReference: "Справочник",
      statusDraft: "Черновик",
      statusReview: "На проверке",
      statusApproved: "Утверждена",
      kindMaterial: "Материал",
      kindLabor: "Труд",
      kindMachine: "Техника",
      currency: "сум",
      unitHour: "час",
      noProjectTitle: "Проект не выбран",
      noProjectText: "Сначала создайте смету в калькуляторе или откройте проект со страницы проектов.",
      calcTitle: "Калькулятор",
      calcLead: "Введите размеры помещения, отметьте работы и получите расчёт за несколько минут. Цены ориентировочные.",
      clientName: "Имя заказчика",
      clientPlaceholder: "Например, Дильноза Рахимова",
      roomName: "Название помещения",
      roomPlaceholder: "Например, Гостиная",
      length: "Длина, м",
      width: "Ширина, м",
      height: "Высота, м",
      openings: "Двери и окна, м²",
      calculate: "Рассчитать смету",
      fillSample: "Пример значений",
      ruleTitle: "Правило расчёта",
      ruleWall: "Площадь стен = 2 × (длина + ширина) × высота − двери и окна.",
      ruleFloor: "Площадь пола и потолка = длина × ширина.",
      ruleHint: "Цены в созданной смете берутся из справочника на момент расчёта и дальше не меняются.",
      sampleClient: "Дильноза Рахимова",
      sampleRoom: "Гостиная",
      sampleTitle: "Пример: ремонт гостиной",
      projectSuffix: "Ремонт: ",
      errClient: "Введите имя заказчика.",
      errRoom: "Введите название помещения.",
      errWorks: "Отметьте хотя бы одну работу.",
      errLength: "Длина должна быть положительным числом.",
      errWidth: "Ширина должна быть положительным числом.",
      errHeight: "Высота должна быть положительным числом.",
      errOpenings: "Площадь дверей и окон должна быть 0 или больше.",
      errWall: "Площадь стен должна быть положительной. Уменьшите площадь дверей и окон.",
      toastReady: "Смета готова. Открыт вид для заказчика.",
      clientTitle: "Смета для заказчика",
      clientLead: "Накладные расходы и прибыль распределены по ценам работ. НДС показан отдельно.",
      print: "Печать / PDF",
      client: "Заказчик",
      object: "Объект",
      status: "Статус",
      work: "Работа",
      qty: "Объём",
      unit: "Ед.",
      sum: "Сумма",
      noWorks: "В смете нет работ.",
      worksTotal: "Итого по работам, с накладными и прибылью",
      vatRate: "Ставка НДС",
      vatSum: "Сумма НДС",
      total: "Итого",
      projectsTitle: "Проекты",
      projectsLead: "Здесь можно создать, открыть, скопировать проект и сделать резервную копию. Утверждённый проект не редактируется.",
      newProject: "Новый проект",
      backup: "Резерв JSON",
      restore: "Восстановить JSON",
      noClient: "Заказчик не указан",
      open: "Открыть",
      copy: "Копировать",
      noProjects: "Проектов пока нет.",
      editorTitle: "Редактор сметы",
      editorLead: "Редактируйте разделы, работы, объёмы и цены. Утверждённый проект закрыт.",
      exportCsv: "Экспорт CSV",
      locked: "Этот проект утверждён, поэтому его нельзя редактировать.",
      projectName: "Название проекта",
      overhead: "Накладные, %",
      profit: "Прибыль, %",
      vat: "НДС, %",
      save: "Сохранить",
      addSection: "Добавить раздел",
      deleteSection: "Удалить раздел",
      price: "Цена",
      noSectionWorks: "В этом разделе нет работ.",
      addWork: "Добавить работу",
      direct: "Прямые затраты",
      overheadLine: "Накладные",
      profitLine: "Прибыль",
      materialsTitle: "Материалы",
      materialsLead: "Количество = норма × объём. Цены остаются такими, какими они были записаны в смету.",
      resource: "Ресурс",
      amount: "Количество",
      noData: "Нет данных.",
      referenceTitle: "Справочник",
      referenceLead: "Если цена ресурса изменится, обновятся новые сметы. Сохранённая цена в старой смете не меняется.",
      resourcesPrices: "Ресурсы и цены",
      name: "Название",
      kind: "Тип",
      priceSum: "Цена, сум",
      addResource: "Добавить ресурс",
      worksNorms: "Виды работ и нормы",
      workName: "Название работы",
      normsFor: "нормы на",
      deletedResource: "Удалённый ресурс",
      norm: "Норма",
      addNorm: "Добавить норму",
      deleteWork: "Удалить работу",
      errRates: "Накладные, прибыль и НДС должны быть числом 0 или больше.",
      toastSaved: "Проект сохранён.",
      errResource: "Введите название, единицу и корректную цену ресурса.",
      toastResource: "Ресурс добавлен.",
      errWork: "Введите название и единицу работы.",
      toastWork: "Вид работы добавлен.",
      mainSection: "Основной раздел",
      copySuffix: " (копия)",
      toastCopied: "Проект скопирован.",
      deleteProjectTitle: "Удалить проект",
      deleteProjectText: "Этот проект будет удалён полностью. Продолжить?",
      toastDeleted: "Проект удалён.",
      toastBackup: "Файл резервной копии скачан.",
      sectionName: "Название раздела",
      newSection: "Новый раздел",
      errSection: "Введите название раздела.",
      deleteSectionTitle: "Удалить раздел",
      deleteSectionText: "Раздел и работы в нём будут удалены.",
      errAddItem: "Выберите работу и введите положительный объём.",
      csvSection: "Раздел",
      toastCsv: "Файл CSV скачан.",
      deleteResourceTitle: "Удалить ресурс",
      deleteResourceText: "Ресурс будет удалён из справочника. Старые сметы сохранятся.",
      deleteWorkTitle: "Удалить вид работы",
      deleteWorkText: "Эта работа будет удалена из справочника.",
      errNorm: "Выберите ресурс и введите положительную норму.",
      restoreTitle: "Восстановить резервную копию",
      restoreText: "Текущие данные будут заменены резервной копией.",
      restoreOk: "Восстановить",
      toastRestored: "Резервная копия восстановлена.",
      errJson: "Файл JSON не прочитан или имеет неверную структуру.",
      errQty: "Объём должен быть положительным числом.",
      errPrice: "Цена должна быть 0 или больше.",
      errPriceNum: "Цена должна быть числом 0 или больше.",
      toastPrice: "Цена в справочнике обновлена. Старые сметы не изменились.",
      chatLead: "Спрашивайте только о смете, расчёте и программе.",
      chatPlaceholder: "Вопрос по смете",
      chatSend: "Отправить",
      chatSending: "Ждём ответ...",
      chatLoading: "Ответ приходит...",
      chatError: "Не удалось получить ответ AI. Попробуйте позже.",
      chatYou: "Вы",
      chatClose: "Закрыть",
      chatEmpty: "Спрашивайте только о смете, расчёте и программе.",
      chatPage: "Страница калькулятора",
      chatNoProject: "Страница калькулятора, проект не выбран",
      chatContext: "Текущий проект: {title}. Заказчик: {client}. Статус: {status}.",
      chatNoClient: "не указан",
    },
  };

  const catalog = {
    uz: {
      works: {
        "w-plaster": "Devor suvog‘i",
        "w-wall-paint": "Devor bo‘yash",
        "w-ceiling-paint": "Shift bo‘yash",
        "w-laminate": "Laminat yotqizish",
      },
      resources: {
        "r-plaster": "Gips suvoq aralashmasi",
        "r-primer": "Grunt",
        "r-paint": "Ichki bo‘yoq",
        "r-laminate": "Laminat",
        "r-underlay": "Laminat tagligi",
        "r-labor-plaster": "Suvoqchi mehnati",
        "r-labor-paint": "Bo‘yoqchi mehnati",
        "r-labor-floor": "Laminatchi mehnati",
        "r-mixer": "Aralashtirgich",
        "r-laser": "Lazer nivelir",
      },
    },
    ru: {
      works: {
        "w-plaster": "Штукатурка стен",
        "w-wall-paint": "Покраска стен",
        "w-ceiling-paint": "Покраска потолка",
        "w-laminate": "Укладка ламината",
      },
      resources: {
        "r-plaster": "Гипсовая штукатурная смесь",
        "r-primer": "Грунтовка",
        "r-paint": "Интерьерная краска",
        "r-laminate": "Ламинат",
        "r-underlay": "Подложка под ламинат",
        "r-labor-plaster": "Работа штукатура",
        "r-labor-paint": "Работа маляра",
        "r-labor-floor": "Работа укладчика ламината",
        "r-mixer": "Миксер",
        "r-laser": "Лазерный нивелир",
      },
    },
  };

  const units = {
    uz: { "m²": "m²", "m³": "m³", soat: "soat", час: "soat", kg: "kg", кг: "kg", l: "l", л: "l", nuqta: "nuqta", точка: "nuqta" },
    ru: { "m²": "м²", "м²": "м²", "m³": "м³", "м³": "м³", soat: "час", час: "час", kg: "кг", кг: "кг", l: "л", л: "л", nuqta: "точка", точка: "точка" },
  };

  function readQuery() {
    const value = new URLSearchParams(location.search).get("lang");
    return value === "ru" || value === "uz" ? value : null;
  }

  function readStored() {
    return localStorage.getItem(KEY) === "ru" ? "ru" : localStorage.getItem(KEY) === "uz" ? "uz" : null;
  }

  let lang = readQuery() || readStored() || "uz";

  function t(key, vars) {
    let text = dict[lang][key] ?? dict.uz[key] ?? key;
    if (vars) {
      for (const [name, value] of Object.entries(vars)) {
        text = text.replaceAll("{" + name + "}", String(value));
      }
    }
    return text;
  }

  function applyDocument() {
    document.documentElement.lang = lang;
    document.title = t("pageTitle");
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", t("pageDescription"));
    const scrollBtn = document.getElementById("scroll-top");
    if (scrollBtn) scrollBtn.setAttribute("aria-label", t("scrollTop"));
    const cancel = document.querySelector("#confirm-dialog .btn-ghost");
    if (cancel) cancel.textContent = t("cancel");
    const ok = document.querySelector("#confirm-dialog .btn-danger");
    if (ok && !dialogOpen()) ok.textContent = t("delete");
    const title = document.getElementById("confirm-title");
    if (title && !dialogOpen()) title.textContent = t("confirm");
  }

  function dialogOpen() {
    const dialog = document.getElementById("confirm-dialog");
    return Boolean(dialog && dialog.open);
  }

  function syncUrl() {
    const url = new URL(location.href);
    if (url.searchParams.get("lang") === lang) return;
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
  }

  function setLang(next) {
    lang = next === "ru" ? "ru" : "uz";
    localStorage.setItem(KEY, lang);
    applyDocument();
    syncUrl();
  }

  function workName(id, fallback) {
    return (id && catalog[lang].works[id]) || fallback;
  }

  function resourceName(id, fallback) {
    return (id && catalog[lang].resources[id]) || fallback;
  }

  function unit(value) {
    return units[lang][value] || value;
  }

  function known(value, pairs) {
    for (const [uzValue, ruValue] of pairs) {
      if (value === uzValue || value === ruValue) return lang === "ru" ? ruValue : uzValue;
    }
    return value;
  }

  function projectTitle(value) {
    const localized = known(value, [
      [dict.uz.sampleTitle, dict.ru.sampleTitle],
      [dict.uz.newProject, dict.ru.newProject],
    ]);
    if (localized !== value) return localized;

    const copySuffixes = [dict.uz.copySuffix, dict.ru.copySuffix];
    for (const current of copySuffixes) {
      if (!value.endsWith(current)) continue;
      const base = value.slice(0, -current.length);
      const nextBase = projectTitle(base) !== base ? projectTitle(base) : sectionName(base);
      return nextBase + t("copySuffix");
    }

    if (value.endsWith(dict.uz.projectSuffix)) {
      const room = sectionName(value.slice(0, -dict.uz.projectSuffix.length));
      return lang === "ru" ? dict.ru.projectSuffix + room : room + dict.uz.projectSuffix;
    }
    if (value.startsWith(dict.ru.projectSuffix)) {
      const room = sectionName(value.slice(dict.ru.projectSuffix.length));
      return lang === "ru" ? dict.ru.projectSuffix + room : room + dict.uz.projectSuffix;
    }
    if (value.endsWith(" ремонт")) {
      const room = sectionName(value.slice(0, -" ремонт".length));
      return lang === "ru" ? dict.ru.projectSuffix + room : room + dict.uz.projectSuffix;
    }
    return value;
  }

  function sectionName(value) {
    return known(value, [
      [dict.uz.sampleRoom, dict.ru.sampleRoom],
      [dict.uz.mainSection, dict.ru.mainSection],
    ]);
  }

  function clientName(value) {
    return known(value, [[dict.uz.sampleClient, dict.ru.sampleClient]]);
  }

  localStorage.setItem(KEY, lang);
  applyDocument();
  syncUrl();

  global.SmetaI18n = {
    KEY,
    get lang() {
      return lang;
    },
    t,
    setLang,
    applyDocument,
    workName,
    resourceName,
    unit,
    projectTitle,
    sectionName,
    clientName,
  };
})(window);
