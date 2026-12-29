const STORAGE_KEY = "banglarbhumi_webapp_state_v1";
const ROWS_PER_PAGE = 19;

const I18N = {
  bn: {
    modalTitle: "ভাষা ও রিপোর্টের ধরন নির্বাচন করুন",
    modalSubtitle: "যে ভাষা সিলেক্ট করবেন, ফর্ম ও PDF দুটোই সেই ভাষায় আসবে।",
    modeDagTitle: "দাগ নম্বর (Dag)",
    modeDagDesc: "উপরে দাগ, নিচে খতিয়ান ও রায়ত",
    modeKhatianTitle: "খতিয়ান নম্বর (Khatian)",
    modeKhatianDesc: "উপরে খতিয়ান, নিচে দাগ লিস্ট",
    modeBadgeDag: "মোড: দাগ নম্বর",
    modeBadgeKhatian: "মোড: খতিয়ান নম্বর",
    switchMode: "মোড / ভাষা বদলান",
    toggleForm: "ফর্ম লুকান/দেখান",
    printBtn: "প্রিন্ট / PDF",
    resetBtn: "রিসেট",
    panelTitle: "তথ্য ফর্ম ফিলাপ",
    panelSub: "ড্রপডাউন, ক্যালেন্ডার ও বাংলা কিবোর্ড",
    secAreaTitle: "এলাকার তথ্য",
    lblDistrict: "জেলা",
    lblBlock: "ব্লক",
    lblMouza: "মৌজা",
    lblJl: "জে.এল নং",
    lblPs: "থানা",
    secDagTitle: "দাগের প্রাথমিক তথ্য",
    lblDagNo: "দাগ নং",
    lblLandClass: "জমির শ্রেণী",
    lblLrDag: "এল আর (হাল) দাগ",
    lblRsDag: "আর এস (সাবেক) দাগ",
    secKhatianTitle: "খতিয়ান ও রায়তের তথ্য",
    lblKhatianNo: "খতিয়ান নং",
    lblPlotCount: "দাগের সংখ্যা (অটো)",
    lblRaiyatName: "রায়তের নাম",
    lblGuardian: "পিতা/স্বামী",
    lblRaiyatType: "রায়তের ধরন",
    lblAddress: "ঠিকানা",
    lblCreatedDate: "খতিয়ান তৈরির তারিখ (dd/mm/yyyy)",
    entryAddTitle: "নতুন এন্ট্রি যোগ করুন",
    entryEditTitle: "এন্ট্রি এডিট করুন",
    codeDag: "খতিয়ান নং",
    codeKhatian: "দাগ নং",
    lblEntryClass: "জমির শ্রেণী",
    lblEntryName: "রায়তের নাম",
    lblEntryGuardian: "পিতা/স্বামী",
    lblShare: "অংশ",
    lblArea: "অংশ পরিমাণ (একর)",
    lblOccupier: "দখলদার",
    lblRemark: "মন্তব্য",
    saveBtn: "✓ সেভ করুন",
    updateBtn: "✓ আপডেট করুন",
    cancelBtn: "বাতিল",
    secListTitle: "সেট করা এন্ট্রিসমূহ",
    brand: "বাংলারভুমি",
    thLr: "এল আর (হাল) দাগ",
    thRs: "আর এস (সাবেক) দাগ",
    noteDag: "(উল্লিখিত খতিয়ানের যথার্থ অংশ পরিমাণ, ঐ খতিয়ানে উক্ত দাগে অংশ অনুসারে নির্ধারিত হইবে।)",
    noteKhatian: "* দাগের অত্রসত্ত্বের জমির যথার্থ পরিমাণ, দাগের মধ্যে অত্রসত্ত্বের অংশ অনুসারে নির্ধারিত হইবে।",
    acre: "একর",
    satak: "শতক",
    sqft: "বর্গফুট",
    person: "জন",
    plotUnit: "টি",
    totalShare: "মোট অংশ",
    totalArea: "মোট পরিমাণ",
    raiyatTypes: ["ব্যক্তি", "যৌথ", "প্রতিষ্ঠান"],
    landClasses: ["ডাঙ্গা", "শালি", "ধানি", "বাস্তু", "পুকুর", "বাগান", "বাঁশঝাড়", "ভিটি", "পতিত", "পথ", "ডোবা"],
    locations: {
      "(15) উত্তর ২৪ পরগণা": {
        "(22) গাইঘাটা": [
          "(70) গদাধরপুর", "(01) বাঙ্গলানী", "(02) পশ্চিম সোনাটিকারী", "(03) শেরগড়", "(04) গাজীপুর", "(05) ঘোঁজা", "(06) নেড়া গাজিপুর", "(07) হাসপুর", "(08) মরালডাঙ্গা", "(09) আমনকান্দিয়া",
          "(10) কুলঝুটি", "(11) শ্রীপুর", "(12) জয়তারা", "(13) ময়না", "(14) গোপাল বালিয়াডাঙ্গা", "(15) হোড়পাড়া", "(16) নলকুড়া", "(17) আমবুলা", "(18) নটগ্রাম", "(19) পাটাবুকা",
          "(20) ধর্মপুর", "(21) শিমূলিয়া", "(22) জলেশ্বর", "(23) নারিকেলা", "(24) চণ্ডীগড়", "(25) ট্যাংরা", "(26) রাজাপুর", "(27) রামপুর", "(28) গাইঘাটা", "(29) আমকোলা",
          "(30) বাগনা", "(31) গোপালপুর", "(32) চড়ুইগাছি", "(33) নাইগাছি", "(34) শ্যামপুর শ্রীপুর", "(35) মাটিকুমড়া", "(36) ইছাপুর", "(37) জামদানী", "(38) বায়সা", "(39) কামিয়া",
          "(40) গরিবপুর", "(41) গুটরি", "(42) বড়া", "(43) কারোলা", "(44) চিকনপাড়া", "(45) কয়া", "(46) পানশিলা", "(47) হৃদা শিমূলপুর", "(48) কাঁটাখালি", "(49) গাঁতি",
          "(50) ঢাকুরিয়া", "(51) বকচরা", "(52) বৈকারা", "(53) চৌগাছা", "(54) ফুলসরা", "(55) শিমূলিয়াপাড়া", "(56) পূর্ব্ব সোনাটিকারী", "(57) চাঁদপাড়া", "(58) মণ্ডলপাড়া", "(59) দোগাছিয়া",
          "(60) বড় সেহানা", "(61) তিলি", "(62) বাগোয়ান", "(63) আংরাইল", "(64) ব্যাসাটি", "(65) ঝিকরা", "(66) ছোটো সেহানা", "(67) ছেকাঠি", "(68) ডিঙ্গা মাণিক", "(69) ডুমা",
          "(71) বর্ণবেড়িয়া", "(72) নোরাদহ", "(73) ঝাউডাঙ্গা", "(74) গোয়ালবাথান", "(75) সরুইপুর", "(76) ডেওপুল", "(77) ধানকুনী", "(78) দীঘা", "(79) সিংজোল", "(80) মলয়পুর",
          "(81) কৈপুকুরিয়া", "(82) রামচন্দ্রপুর", "(83) ভাদুড়িয়া", "(84) মাণিক হীরা", "(85) শিমূলপুর", "(86) ফরিদকাটি", "(87) মধুসূদনকাটি", "(88) বিষ্ণুপুর", "(89) তেঘড়ি", "(90) গাজনা",
          "(91) শুটিয়া", "(92) যাদবপুর", "(93) ভারাডাঙ্গা", "(94) বারাসাত", "(95) মহিষাকাটি", "(96) কাহনকিয়া", "(97) শশাডাঙ্গা", "(98) রঘুনন্দনপুর", "(99) চক ঝাউডাঙ্গা", "(100) পিপলি",
          "(101) তেঁতুলবেড়িয়া", "(102) পাঁচপোতা", "(103) রামনগর", "(104) পুরন্দরপুর", "(105) সুবিদপুর", "(106) কালাঞ্চি", "(107) গড়জালা"
        ],
        "আমডাঙ্গা": [],
        "বারাসত-১": [],
        "বারাসত-২": [],
        "দেগঙ্গা": [],
        "হাবড়া-১": [],
        "হাবড়া-২": [],
        "রাজারহাট": [],
        "ব্যারাকপুর-১": [],
        "ব্যারাকপুর-২": [],
        "বাদুড়িয়া": [],
        "বসিরহাট-১": [],
        "বসিরহাট-২": [],
        "হাড়োয়া": [],
        "হাসনাবাদ": [],
        "হীঙ্গলগঞ্জ": [],
        "মীনাখা": [],
        "সন্দেশখালি-১": [],
        "সন্দেশখালি-২": [],
        "স্বরুপনগড়": [],
        "বনগাঁ": [],
        "বাগদা": []
      }
    }
  },
  en: {
    modalTitle: "Select Language & Report Type",
    modalSubtitle: "Form and PDF will both switch to your selected language.",
    modeDagTitle: "Plot / Dag Number",
    modeDagDesc: "Dag on top, Khatian & Raiyat below",
    modeKhatianTitle: "Khatian Number",
    modeKhatianDesc: "Khatian on top, Dag list below",
    modeBadgeDag: "Mode: Dag Number",
    modeBadgeKhatian: "Mode: Khatian Number",
    switchMode: "Mode / Language",
    toggleForm: "Toggle Form",
    printBtn: "Print / PDF",
    resetBtn: "Reset",
    panelTitle: "Data Entry Form",
    panelSub: "Dropdowns, calendar & manual entry",
    secAreaTitle: "Location Details",
    lblDistrict: "District",
    lblBlock: "Block",
    lblMouza: "Mouza",
    lblJl: "J.L. No.",
    lblPs: "Police Station",
    secDagTitle: "Dag Details",
    lblDagNo: "Dag No.",
    lblLandClass: "Land Class",
    lblLrDag: "LR (Current) Dag",
    lblRsDag: "RS (Old) Dag",
    secKhatianTitle: "Khatian & Raiyat Details",
    lblKhatianNo: "Khatian No.",
    lblPlotCount: "No. of Plots (Auto)",
    lblRaiyatName: "Raiyat Name",
    lblGuardian: "Father / Husband",
    lblRaiyatType: "Raiyat Type",
    lblAddress: "Address",
    lblCreatedDate: "Creation Date (dd/mm/yyyy)",
    entryAddTitle: "Add New Entry",
    entryEditTitle: "Edit Entry",
    codeDag: "Khatian No.",
    codeKhatian: "Dag No.",
    lblEntryClass: "Land Class",
    lblEntryName: "Raiyat Name",
    lblEntryGuardian: "Father / Husband",
    lblShare: "Share",
    lblArea: "Area (Acre)",
    lblOccupier: "Occupier",
    lblRemark: "Remarks",
    saveBtn: "✓ Save",
    updateBtn: "✓ Update",
    cancelBtn: "Cancel",
    secListTitle: "Saved Entries",
    brand: "BanglarBhumi",
    thLr: "LR (Current) Dag",
    thRs: "RS (Old) Dag",
    noteDag: "(Actual share area of the mentioned Khatian shall be determined by share in that Dag.)",
    noteKhatian: "* Actual area of land in the plot shall be determined by share proportion.",
    acre: "Acre",
    satak: "Satak",
    sqft: "Sq.Ft",
    person: "Persons",
    plotUnit: "Plots",
    totalShare: "Total Share",
    totalArea: "Total Area",
    raiyatTypes: ["Individual", "Joint", "Entity"],
    landClasses: ["Danga", "Shali", "Bastu", "Pukur", "Bagan", "Bhiti", "Patit"],
    locations: {
      "North 24 Parganas": {
        "Gaighata": ["(70) Gadadharpur", "(71) Angrail", "(72) Chekati"],
        "Bongaon": ["(10) Bongaon", "(12) Gopalnagar"]
      }
    }
  }
};

const BN_KBD = {
  vowels: ["অ", "আ", "ই", "ঈ", "উ", "ঊ", "ঋ", "এ", "ঐ", "ও", "ঔ"],
  kars: ["া", "ি", "ী", "ু", "ূ", "ৃ", "ে", "ৈ", "ো", "ৌ"],
  consonants: [
    "ক", "খ", "গ", "ঘ", "ঙ", "চ", "ছ", "জ", "ঝ", "ঞ",
    "ট", "ঠ", "ড", "ঢ", "ণ", "ত", "থ", "দ", "ধ", "ন",
    "প", "ফ", "ব", "ভ", "ম", "য", "র", "ল", "শ", "ষ",
    "স", "হ", "ড়", "ঢ়", "য়", "ৎ"
  ],
  mods: [
    { label: "্ হসন্ত", val: "্" },
    { label: "র্ রেফ", val: "র্" },
    { label: "্য য-ফলা", val: "্য" },
    { label: "্র র-ফলা", val: "্র" },
    { label: "ং অনুস্বার", val: "ং" },
    { label: "ঃ বিসর্গ", val: "ঃ" },
    { label: "ঁ চন্দ্রবিন্দু", val: "ঁ" },
    { label: "ZWJ", val: "\u200D" }
  ],
  conjuncts: [
    "ক্ষ", "ক্ত", "ঙ্গ", "জ্জ", "ঞ্চ", "ঞ্জ", "জ্ঞ", "ত্ত", "ঙ্ক", "ক্ষ্ম", "ত্র", "শ্র",
    "প্র", "স্ত", "ন্দ", "ন্ধ", "ম্ব", "ম্প", "ল্ল", "ষ্ণ", "শ্চ", "চ্ছ", "দ্ভ", "গ্র"
  ],
  numbers: ["১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯", "০"]
};

const FIELD_LABELS = {
  bn: {
    raiyatNameInput: "রায়তের নাম",
    guardianInput: "পিতা/স্বামী",
    addressInput: "ঠিকানা",
    entryNameInput: "রায়তের নাম",
    entryGuardianInput: "পিতা/স্বামী"
  },
  en: {
    raiyatNameInput: "Raiyat Name",
    guardianInput: "Father / Husband",
    addressInput: "Address",
    entryNameInput: "Raiyat Name",
    entryGuardianInput: "Father / Husband"
  }
};

const state = {
  lang: "bn",
  mode: "dag",
  district: "",
  block: "",
  mouza: "",
  jlNo: "70",
  ps: "",
  psManual: false,
  dagMeta: { dagNo: "826", landClassIndex: 0, lrDag: "826", rsDag: "826" },
  khatianMeta: {
    khatianNo: "1230",
    raiyatName: "সৌরভ রায়",
    guardian: "অনিল রায়",
    raiyatTypeIndex: 0,
    address: "নিজ",
    createdDate: "06/03/2020"
  },
  entries: [
    { code: "1429", landClassIndex: 0, name: "শ্রীবাস বিশ্বাস", guardian: "ইন্দুভূষন", share: 0.1, area: 0.2, occupier: "-", remark: "-" },
    { code: "1430", landClassIndex: 0, name: "শান্তি সরকার (বিশ্বাস)", guardian: "ইন্দুভূষন", share: 0.1, area: 0.2, occupier: "-", remark: "-" }
  ]
};

let activeKbdInput = null;
let activeKbdTab = "all";
let lastInputKey = "";

const $ = (id) => document.getElementById(id);
const setText = (id, val) => { const el = $(id); if (el) el.textContent = val; };

const toEnDigits = (v) => String(v).replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
const fmtNum = (n, dec = 2) => Number(n || 0).toFixed(dec);

function saveStateToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

function loadStateFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== "object") return;
    Object.assign(state, saved, {
      dagMeta: { ...state.dagMeta, ...(saved.dagMeta || {}) },
      khatianMeta: { ...state.khatianMeta, ...(saved.khatianMeta || {}) },
      entries: Array.isArray(saved.entries) ? saved.entries : state.entries
    });
  } catch (_) {}
}

function extractJlFromMouza(label) {
  const m = String(label || "").match(/^\(\s*([0-9০-৯]+)\s*\)/);
  if (!m) return "";
  return toEnDigits(m[1]).replace(/^0+(?=\d)/, "");
}

function cleanBlockToPs(blockName) {
  let s = String(blockName || "").trim();
  s = s.replace(/[0-9০-৯\-–—/\\()[\]{}.,:;'"!@#$%^&*+=<>?~`|]/g, " ");
  s = s.replace(/(^|\s)(টু|ও|নং|no\.?|part)(\s|$)/gi, " ");
  return s.replace(/\s+/g, " ").trim();
}

function normalizeSearchKey(str) {
  return toEnDigits(String(str || ""))
    .toLowerCase()
    .replace(/[()\-–—]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function formatAutoDate(raw, isDeleting = false) {
  const digits = toEnDigits(String(raw || "")).replace(/\D/g, "").slice(0, 8);
  if (!digits) return "";
  if (digits.length <= 2) return digits.length === 2 && !isDeleting ? `${digits}/` : digits;
  if (digits.length <= 4) {
    const part = `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits.length === 4 && !isDeleting ? `${part}/` : part;
  }
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function formatAutoDecimal(raw, decimals, isDeleting = false) {
  const digits = toEnDigits(String(raw || "")).replace(/\D/g, "").slice(0, 1 + decimals);
  if (!digits) return "";
  if (digits.length === 1) return isDeleting ? digits : `${digits}.`;
  return `${digits.slice(0, 1)}.${digits.slice(1)}`;
}

function dmyToIso(dmy) {
  const clean = toEnDigits(String(dmy || "").trim());
  const m = clean.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : "";
}

function isoToDmy(iso) {
  const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : "";
}

function syncPlotCountInput() {
  const count = state.entries.length;
  if ($("plotCountInput")) {
    $("plotCountInput").value = state.lang === "bn" ? `${count} টি` : `${count} Plots`;
  }
}

function syncComboInputs() {
  if ($("districtInput")) $("districtInput").value = state.district || "";
  if ($("blockInput")) $("blockInput").value = state.block || "";
  if ($("mouzaInput")) $("mouzaInput").value = state.mouza || "";
}

function syncHeaderInputs() {
  if ($("dagNoInput")) $("dagNoInput").value = state.dagMeta.dagNo;
  if ($("lrDagInput")) $("lrDagInput").value = state.dagMeta.lrDag;
  if ($("rsDagInput")) $("rsDagInput").value = state.dagMeta.rsDag;
  if ($("khatianNoInput")) $("khatianNoInput").value = state.khatianMeta.khatianNo;
  if ($("raiyatNameInput")) $("raiyatNameInput").value = state.khatianMeta.raiyatName;
  if ($("guardianInput")) $("guardianInput").value = state.khatianMeta.guardian;
  if ($("addressInput")) $("addressInput").value = state.khatianMeta.address;
  if ($("createdDateInput")) $("createdDateInput").value = state.khatianMeta.createdDate;
  const iso = dmyToIso(state.khatianMeta.createdDate);
  if (iso && $("createdDateNative")) $("createdDateNative").value = iso;
}

function getComboItems(kind) {
  const locs = I18N[state.lang].locations;
  if (kind === "district") return Object.keys(locs);
  if (kind === "block") return Object.keys(locs[state.district] || {});
  if (kind === "mouza") return locs[state.district]?.[state.block] || [];
  return [];
}

function closeAllComboMenus() {
  ["districtMenu", "blockMenu", "mouzaMenu"].forEach((id) => $(id)?.classList.add("hidden"));
}

function syncLocationOptions(resetSelection = false) {
  const locs = I18N[state.lang].locations;
  const dists = Object.keys(locs);
  if (resetSelection || !locs[state.district]) state.district = dists[0];

  const blocks = Object.keys(locs[state.district]);
  if (resetSelection || !blocks.includes(state.block)) state.block = blocks[0];

  if (!state.psManual) state.ps = cleanBlockToPs(state.block);
  if ($("psInput")) $("psInput").value = state.ps;

  const mouzas = locs[state.district][state.block] || [];
  if (resetSelection || !mouzas.includes(state.mouza)) state.mouza = mouzas[0] || "";

  state.jlNo = extractJlFromMouza(state.mouza);
  if ($("jlNoInput")) $("jlNoInput").value = state.jlNo;
  syncComboInputs();
}

function applyComboSelection(kind, value) {
  if (!value) return;
  if (kind === "district") {
    state.district = value;
    state.psManual = false;
    syncLocationOptions(true);
  } else if (kind === "block") {
    state.block = value;
    state.psManual = false;
    syncLocationOptions(false);
  } else if (kind === "mouza") {
    state.mouza = value;
    state.jlNo = extractJlFromMouza(value);
    if ($("jlNoInput")) $("jlNoInput").value = state.jlNo;
    syncComboInputs();
  }
  renderSheet();
}

function renderComboMenu(kind, query = "", autoSelectFirst = false) {
  const menu = $(`${kind}Menu`);
  if (!menu) return;

  const items = getComboItems(kind);
  const q = normalizeSearchKey(query);

  const filtered = !q
    ? items
    : items.filter((item) => {
        const norm = normalizeSearchKey(item);
        const numMatch = kind === "mouza" && /^\d+$/.test(q)
          ? extractJlFromMouza(item) === q.replace(/^0+(?=\d)/, "")
          : false;
        return numMatch || norm.includes(q) || norm.split(" ").some((w) => w.startsWith(q));
      });

  if (!filtered.length) {
    menu.innerHTML = `<div class="combo-empty">${state.lang === "bn" ? "কোনো মিল পাওয়া যায়নি" : "No match found"}</div>`;
    menu.classList.remove("hidden");
    return;
  }

  menu.innerHTML = filtered
    .map((item, idx) => `<div class="combo-item ${idx === 0 ? "active" : ""}" data-val="${item}">${item}</div>`)
    .join("");
  menu.classList.remove("hidden");

  if (autoSelectFirst && q) {
    const first = filtered[0];
    if (kind === "district" && state.district !== first) {
      state.district = first;
      state.psManual = false;
      syncLocationOptions(true);
    } else if (kind === "block" && state.block !== first) {
      state.block = first;
      state.psManual = false;
      syncLocationOptions(false);
    } else if (kind === "mouza") {
      state.mouza = first;
      state.jlNo = extractJlFromMouza(first);
      if ($("jlNoInput")) $("jlNoInput").value = state.jlNo;
    }
    renderSheet();
  }
}

function syncSelects() {
  const t = I18N[state.lang];
  if ($("raiyatTypeSelect")) {
    $("raiyatTypeSelect").innerHTML = t.raiyatTypes.map((v, i) => `<option value="${i}">${v}</option>`).join("");
    $("raiyatTypeSelect").value = String(state.khatianMeta.raiyatTypeIndex);
  }
  const clsHtml = t.landClasses.map((v, i) => `<option value="${i}">${v}</option>`).join("");
  if ($("dagClassSelect")) {
    $("dagClassSelect").innerHTML = clsHtml;
    $("dagClassSelect").value = String(state.dagMeta.landClassIndex);
  }
  if ($("entryClassSelect")) {
    $("entryClassSelect").innerHTML = clsHtml;
    $("entryClassSelect").value = String(state.dagMeta.landClassIndex);
  }
}

function updateKbdActiveButtons() {
  document.querySelectorAll(".kbd-btn").forEach((btn) => {
    const isOpen = $("bnKeyboard") && !$("bnKeyboard").classList.contains("hidden");
    const isTarget = isOpen && activeKbdInput && btn.dataset.kbdTarget === activeKbdInput.id;
    btn.classList.toggle("active-kbd", Boolean(isTarget));
  });
  if (activeKbdInput && $("kbdTargetName")) {
    const labels = FIELD_LABELS[state.lang] || FIELD_LABELS.bn;
    setText("kbdTargetName", labels[activeKbdInput.id] || activeKbdInput.id);
  }
}

function applyLangTexts() {
  const t = I18N[state.lang];
  const isDag = state.mode === "dag";
  const isBn = state.lang === "bn";

  if ($("toolbarLangSelect")) $("toolbarLangSelect").value = state.lang;
  document.querySelectorAll(".lang-pill").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));
  document.querySelectorAll(".kbd-btn").forEach((b) => b.classList.toggle("hidden", !isBn));
  if (!isBn) {
    $("bnKeyboard")?.classList.add("hidden");
    updateKbdActiveButtons();
  }

  setText("modalTitle", t.modalTitle);
  setText("modalSubtitle", t.modalSubtitle);
  setText("modeDagTitle", t.modeDagTitle);
  setText("modeDagDesc", t.modeDagDesc);
  setText("modeKhatianTitle", t.modeKhatianTitle);
  setText("modeKhatianDesc", t.modeKhatianDesc);

  setText("modeBadge", isDag ? t.modeBadgeDag : t.modeBadgeKhatian);
  setText("switchModeBtn", t.switchMode);
  setText("toggleFormBtn", t.toggleForm);
  setText("printBtn", t.printBtn);
  setText("resetAllBtn", t.resetBtn);
  setText("panelTitle", t.panelTitle);
  setText("panelSub", t.panelSub);
  setText("secAreaTitle", t.secAreaTitle);
  setText("lblDistrict", t.lblDistrict);
  setText("lblBlock", t.lblBlock);
  setText("lblMouza", t.lblMouza);
  setText("lblJl", t.lblJl);
  setText("lblPs", t.lblPs);
  setText("secDagTitle", t.secDagTitle);
  setText("lblDagNo", t.lblDagNo);
  setText("lblLandClass", t.lblLandClass);
  setText("lblLrDag", t.lblLrDag);
  setText("lblRsDag", t.lblRsDag);
  setText("secKhatianTitle", t.secKhatianTitle);
  setText("lblKhatianNo", t.lblKhatianNo);
  setText("lblPlotCount", t.lblPlotCount);
  setText("lblRaiyatName", t.lblRaiyatName);
  setText("lblGuardian", t.lblGuardian);
  setText("lblRaiyatType", t.lblRaiyatType);
  setText("lblAddress", t.lblAddress);
  setText("lblCreatedDate", t.lblCreatedDate);
  setText("codeLabel", isDag ? t.codeDag : t.codeKhatian);
  setText("lblEntryClass", t.lblEntryClass);
  setText("lblEntryName", t.lblEntryName);
  setText("lblEntryGuardian", t.lblEntryGuardian);
  setText("lblShare", t.lblShare);
  setText("lblArea", t.lblArea);
  setText("lblOccupier", t.lblOccupier);
  setText("lblRemark", t.lblRemark);
  setText("secListTitle", t.secListTitle);
  setText("cancelEditBtn", t.cancelBtn);

  const isEditing = $("editIndex") ? Number($("editIndex").value) >= 0 : false;
  setText("entryFormTitle", isEditing ? t.entryEditTitle : t.entryAddTitle);
  setText("saveEntryBtn", isEditing ? t.updateBtn : t.saveBtn);
  syncPlotCountInput();
  updateKbdActiveButtons();
}

function buildHeaderHtml(t) {
  return `
    <div class="header">
      <div class="logo-box">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
          alt="Emblem"
          onerror="this.style.display='none'"
        >
        <div class="logo-text">सत्यमेव जयते<br>Government of West Bengal</div>
      </div>
      <div class="header-title">
        <h1>ভূমি ও ভূমি সংস্কার এবং উদ্বাস্তু ত্রাণ ও পুনর্বাসন দপ্তর</h1>
        <h2>Land &amp; Land Reforms and Refugee Relief and Rehabilitation Department</h2>
        <h3>${t.brand}</h3>
      </div>
    </div>
  `;
}

function buildFooterHtml(pageIdx, totalPages) {
  return `
    <div class="footer-disclaimer">
      Disclaimer: This application is for informational purposes only and is not affiliated with or endorsed by any government entity.
      <div class="page-no">Page ${pageIdx + 1} / ${totalPages}</div>
    </div>
  `;
}

function renderSheet() {
  applyLangTexts();
  const t = I18N[state.lang];
  const isDag = state.mode === "dag";

  $("dagHeaderForm")?.classList.toggle("hidden", !isDag);
  $("khatianHeaderForm")?.classList.toggle("hidden", isDag);
  $("psFieldWrap")?.classList.toggle("hidden", isDag);
  $("dagExtraFields")?.classList.toggle("hidden", !isDag);

  const totalShare = state.entries.reduce((s, e) => s + (Number(e.share) || 0), 0);
  const totalArea = state.entries.reduce((s, e) => s + (Number(e.area) || 0), 0);
  const areaText = `${fmtNum(totalArea, 2)} ${t.acre} (${fmtNum(totalArea * 100, 2)} ${t.satak} / ${Math.round(totalArea * 43560)} ${t.sqft})`;
  const plotCountText = `${state.entries.length} ${t.plotUnit}`;

  const now = new Date();
  const p = (n) => String(n).padStart(2, "0");
  const stamp = `${p(now.getDate())}/${p(now.getMonth() + 1)}/${now.getFullYear()},${p(now.getHours())}:${p(now.getMinutes())}:${p(now.getSeconds())}`;

  const chunks = [];
  if (state.entries.length === 0) {
    chunks.push([]);
  } else {
    for (let i = 0; i < state.entries.length; i += ROWS_PER_PAGE) {
      chunks.push(state.entries.slice(i, i + ROWS_PER_PAGE));
    }
  }

  const totalPages = chunks.length;
  const container = $("printPage");

  if (container) {
    container.innerHTML = chunks.map((rows, pageIdx) => {
      const isFirstPage = pageIdx === 0;
      const isLastPage = pageIdx === totalPages - 1;

      const leftInfoHtml = isDag
        ? `
          <tr><td class="label">${t.lblDistrict} :</td><td>${state.district}</td></tr>
          <tr><td class="label">${t.lblBlock} :</td><td>${state.block}</td></tr>
          <tr><td class="label">${t.lblMouza} :</td><td>${state.mouza}</td></tr>
          <tr><td class="label">${t.lblJl} :</td><td>${toEnDigits(state.jlNo)}</td></tr>
        `
        : `
          <tr><td class="label">${t.lblDistrict} :</td><td>${state.district}</td></tr>
          <tr><td class="label">${t.lblBlock} :</td><td>${state.block}</td></tr>
          <tr><td class="label">${t.lblMouza} :</td><td>${state.mouza}</td></tr>
          <tr><td class="label">${t.lblJl} :</td><td>${toEnDigits(state.jlNo)}</td></tr>
          <tr><td class="label">${t.lblPs} :</td><td>${state.ps}</td></tr>
        `;

      const rightInfoHtml = isDag
        ? `
          <tr><td class="label">${t.lblDagNo} :</td><td>${state.dagMeta.dagNo}</td></tr>
          <tr><td class="label">${t.lblLandClass} :</td><td>${t.landClasses[state.dagMeta.landClassIndex]}</td></tr>
          <tr><td class="label">${t.lblEntryName} :</td><td>${state.entries.length} ${t.person}</td></tr>
          <tr><td class="label">${t.totalArea} :</td><td>${areaText}</td></tr>
        `
        : `
          <tr><td class="label">${t.lblKhatianNo} :</td><td>${state.khatianMeta.khatianNo}</td></tr>
          <tr><td class="label">${t.lblRaiyatName} :</td><td>${state.khatianMeta.raiyatName}</td></tr>
          <tr><td class="label">${t.lblGuardian} :</td><td>${state.khatianMeta.guardian}</td></tr>
          <tr><td class="label">${t.lblRaiyatType} :</td><td>${t.raiyatTypes[state.khatianMeta.raiyatTypeIndex]}</td></tr>
          <tr><td class="label">${t.lblAddress} :</td><td>${state.khatianMeta.address}</td></tr>
          <tr><td class="label">${t.lblPlotCount} :</td><td>${plotCountText}</td></tr>
          <tr><td class="label">${t.lblCreatedDate} :</td><td>${toEnDigits(state.khatianMeta.createdDate)}</td></tr>
        `;

      const firstPageMetaHtml = isFirstPage
        ? `
          <div class="live-time">(Live Data As On ${stamp})</div>
          <div class="info-grid">
            <table class="info-table">${leftInfoHtml}</table>
            <table class="info-table">${rightInfoHtml}</table>
          </div>
          <div class="note-line">${isDag ? t.noteDag : t.noteKhatian}</div>
          ${isDag ? `
            <table class="dag-compare">
              <thead>
                <tr><th>${t.thLr}</th><th>${t.thRs}</th></tr>
              </thead>
              <tbody>
                <tr><td>${state.dagMeta.lrDag}</td><td>${state.dagMeta.rsDag}</td></tr>
              </tbody>
            </table>
          ` : ""}
        `
        : `<div class="cont-spacer"></div>`;

      const headHtml = isDag
        ? `
          <tr>
            <th>${t.codeDag}</th><th>${t.lblEntryName}</th><th>${t.lblEntryGuardian}</th>
            <th>${t.lblShare}</th><th>${t.lblArea}</th><th>${t.lblOccupier}</th><th>${t.lblRemark}</th>
          </tr>
        `
        : `
          <tr>
            <th>${t.codeKhatian}</th><th>${t.lblLandClass}</th><th>${t.lblShare}</th>
            <th>${t.lblArea}</th><th>${t.lblOccupier}</th><th>${t.lblRemark}</th>
          </tr>
        `;

      const bodyRowsHtml = rows.map((e) => isDag
        ? `
          <tr>
            <td class="dag-bold">${e.code}</td><td>${e.name}</td><td>${e.guardian}</td>
            <td>${fmtNum(e.share, 4)}</td>
            <td>${fmtNum(e.area, 2)} (${t.landClasses[e.landClassIndex]})</td>
            <td>${e.occupier}</td><td>${e.remark}</td>
          </tr>
        `
        : `
          <tr>
            <td class="dag-bold">${e.code}</td><td>${t.landClasses[e.landClassIndex]}</td><td>${fmtNum(e.share, 4)}</td>
            <td>${fmtNum(e.area, 2)} (${t.landClasses[e.landClassIndex]})</td>
            <td>${e.occupier}</td><td>${e.remark}</td>
          </tr>
        `
      ).join("");

      const summaryHtml = isLastPage
        ? (isDag
          ? `
            <div class="summary-badges">
              <div class="badge badge-green">${t.totalShare} : ${fmtNum(totalShare, 4)}</div>
              <div class="badge badge-blue">${t.totalArea} : ${fmtNum(totalArea, 2)} ${t.acre}</div>
            </div>
          `
          : `
            <div class="summary-badges">
              <div class="badge badge-blue">${t.totalArea} : ${fmtNum(totalArea, 2)} ${t.acre}</div>
            </div>
          `)
        : "";

      return `
        <section class="a4-page ${isFirstPage ? "page-first" : "page-cont"}">
          <div class="a4-frame">
            ${buildHeaderHtml(t)}
            <div class="sheet-body">
              ${firstPageMetaHtml}
              <table class="main-table">
                <thead>${headHtml}</thead>
                <tbody>${bodyRowsHtml}</tbody>
              </table>
              ${summaryHtml}
            </div>
            ${buildFooterHtml(pageIdx, totalPages)}
          </div>
        </section>
      `;
    }).join("");
  }

  setText("entryCountLabel", String(state.entries.length));
  if ($("entryManagerList")) {
    $("entryManagerList").innerHTML = state.entries.map((e, i) => `
      <div class="manager-item">
        <div><strong>${e.code}</strong> (${t.landClasses[e.landClassIndex]})<br>${fmtNum(e.area, 2)} ${t.acre}</div>
        <div class="manager-actions">
          <button type="button" class="mini-btn mini-edit" data-edit="${i}">Edit</button>
          <button type="button" class="mini-btn mini-del" data-del="${i}">Del</button>
        </div>
      </div>
    `).join("");
  }

  saveStateToStorage();
}

function renderKeyboardTabBody() {
  const body = $("kbdBody");
  if (!body) return;

  const vowelsHtml = `<div class="kbd-section-label">স্বরবর্ণ (অ - ঔ)</div><div class="kbd-grid kbd-grid-6">${BN_KBD.vowels.map((ch) => `<button type="button" class="kbtn" data-k="${ch}">${ch}</button>`).join("")}</div>`;
  const karsHtml = `<div class="kbd-section-label">কার-চিহ্ন (া - ৌ)</div><div class="kbd-grid kbd-grid-10">${BN_KBD.kars.map((ch) => `<button type="button" class="kbtn kbtn-kar" data-k="${ch}">${ch}</button>`).join("")}</div>`;
  const consHtml = `<div class="kbd-section-label">ব্যঞ্জনবর্ণ (ক - ৎ)</div><div class="kbd-grid kbd-grid-10">${BN_KBD.consonants.map((ch) => `<button type="button" class="kbtn" data-k="${ch}">${ch}</button>`).join("")}</div>`;
  const modsHtml = `<div class="kbd-section-label">হসন্ত, রেফ ও ফলা</div><div class="kbd-grid kbd-grid-8">${BN_KBD.mods.map((m) => `<button type="button" class="kbtn kbtn-mod" data-k="${m.val}">${m.label}</button>`).join("")}</div>`;
  const conjHtml = `<div class="kbd-section-label">যুক্তাক্ষর (Conjuncts)</div><div class="kbd-grid kbd-grid-8">${BN_KBD.conjuncts.map((ch) => `<button type="button" class="kbtn kbtn-conj" data-k="${ch}">${ch}</button>`).join("")}</div>`;
  const numsHtml = `<div class="kbd-section-label">সংখ্যা (1 - 0)</div><div class="kbd-grid kbd-grid-10">${BN_KBD.numbers.map((ch) => `<button type="button" class="kbtn kbtn-num" data-k="${ch}">${ch}</button>`).join("")}</div>`;

  if (activeKbdTab === "vowels") body.innerHTML = vowelsHtml + karsHtml;
  else if (activeKbdTab === "consonants") body.innerHTML = consHtml;
  else if (activeKbdTab === "conjuncts") body.innerHTML = conjHtml + modsHtml;
  else if (activeKbdTab === "numbers") body.innerHTML = numsHtml;
  else body.innerHTML = vowelsHtml + karsHtml + consHtml + modsHtml + conjHtml + numsHtml;
}

function initBanglaKeyboard() {
  const kbd = $("bnKeyboard");
  if (!kbd) return;

  kbd.classList.add("hidden");
  kbd.innerHTML = `
    <div class="kbd-head" id="kbdDragHandle">
      <div class="kbd-title-wrap">
        <span>বাংলা কিবোর্ড</span>
        <span class="kbd-target-pill" id="kbdTargetName">রায়তের নাম</span>
      </div>
      <div class="kbd-head-actions">
        <button type="button" class="kbd-clear-btn" id="kbdClearBtn">Clear</button>
        <button type="button" class="kbd-close-btn" id="closeKbdBtn">✕</button>
      </div>
    </div>
    <div class="kbd-tabs">
      <button type="button" class="kbd-tab active" data-tab="all">সব একসাথে</button>
      <button type="button" class="kbd-tab" data-tab="consonants">ক-খ</button>
      <button type="button" class="kbd-tab" data-tab="vowels">অ-আ ও কার</button>
      <button type="button" class="kbd-tab" data-tab="conjuncts">যুক্তাক্ষর ও রেফ</button>
      <button type="button" class="kbd-tab" data-tab="numbers">1 2 3 4</button>
    </div>
    <div id="kbdBody"></div>
    <div class="kbd-bottom-bar">
      <button type="button" class="kbtn kbtn-util" id="kbdBack">⌫ Back</button>
      <button type="button" class="kbtn kbtn-space" id="kbdSpace">SPACE</button>
      <button type="button" class="kbtn kbtn-util" id="kbdDot">।</button>
      <button type="button" class="kbtn kbtn-done" id="kbdDone">Done ✓</button>
    </div>
  `;

  renderKeyboardTabBody();

  kbd.querySelectorAll(".kbd-tab").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      activeKbdTab = tabBtn.dataset.tab;
      kbd.querySelectorAll(".kbd-tab").forEach((b) => b.classList.toggle("active", b === tabBtn));
      renderKeyboardTabBody();
    });
  });

  document.querySelectorAll("#formPanel input[type='text']").forEach((inp) => {
    inp.addEventListener("focus", () => {
      activeKbdInput = inp;
      updateKbdActiveButtons();
    });
  });

  document.querySelectorAll(".kbd-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (state.lang !== "bn") return;
      const target = $(btn.dataset.kbdTarget);
      if (!target) return;

      const isSameOpen = !kbd.classList.contains("hidden") && activeKbdInput === target;
      if (isSameOpen) {
        kbd.classList.add("hidden");
        updateKbdActiveButtons();
        return;
      }

      activeKbdInput = target;
      kbd.classList.remove("hidden");
      target.focus();
      updateKbdActiveButtons();
    });
  });

  const handle = $("kbdDragHandle");
  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  handle?.addEventListener("mousedown", (e) => {
    if (e.target.closest("button")) return;
    isDragging = true;
    const rect = kbd.getBoundingClientRect();
    kbd.style.transform = "none";
    kbd.style.left = `${rect.left}px`;
    kbd.style.top = `${rect.top}px`;
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const maxX = window.innerWidth - kbd.offsetWidth - 8;
    const maxY = window.innerHeight - kbd.offsetHeight - 8;
    kbd.style.left = `${Math.max(8, Math.min(maxX, e.clientX - offsetX))}px`;
    kbd.style.top = `${Math.max(8, Math.min(maxY, e.clientY - offsetY))}px`;
  });

  document.addEventListener("mouseup", () => { isDragging = false; });

  kbd.addEventListener("mousedown", (e) => {
    if (e.target.closest("button") && !e.target.closest("#closeKbdBtn, #kbdDone")) e.preventDefault();
  });

  const insertText = (text) => {
    if (!activeKbdInput) return;
    const start = typeof activeKbdInput.selectionStart === "number" ? activeKbdInput.selectionStart : activeKbdInput.value.length;
    const end = typeof activeKbdInput.selectionEnd === "number" ? activeKbdInput.selectionEnd : activeKbdInput.value.length;
    const val = activeKbdInput.value;
    activeKbdInput.value = val.slice(0, start) + text + val.slice(end);
    const pos = start + text.length;
    try { activeKbdInput.setSelectionRange(pos, pos); } catch (_) {}
    activeKbdInput.dispatchEvent(new Event("input", { bubbles: true }));
    activeKbdInput.dispatchEvent(new Event("change", { bubbles: true }));
  };

  $("closeKbdBtn")?.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); kbd.classList.add("hidden"); updateKbdActiveButtons(); });
  $("kbdDone")?.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); kbd.classList.add("hidden"); updateKbdActiveButtons(); });
  $("kbdClearBtn")?.addEventListener("click", () => {
    if (!activeKbdInput) return;
    activeKbdInput.value = "";
    activeKbdInput.dispatchEvent(new Event("input", { bubbles: true }));
    activeKbdInput.dispatchEvent(new Event("change", { bubbles: true }));
  });

  kbd.addEventListener("click", (e) => {
    const kBtn = e.target.closest("[data-k]");
    if (kBtn) { insertText(kBtn.dataset.k); return; }
    if (e.target.closest("#kbdSpace")) { insertText(" "); return; }
    if (e.target.closest("#kbdDot")) { insertText("।"); return; }
    if (e.target.closest("#kbdBack")) {
      if (!activeKbdInput) return;
      const start = typeof activeKbdInput.selectionStart === "number" ? activeKbdInput.selectionStart : activeKbdInput.value.length;
      const end = typeof activeKbdInput.selectionEnd === "number" ? activeKbdInput.selectionEnd : activeKbdInput.value.length;
      const val = activeKbdInput.value;
      if (start !== end) {
        activeKbdInput.value = val.slice(0, start) + val.slice(end);
        try { activeKbdInput.setSelectionRange(start, start); } catch (_) {}
      } else if (start > 0) {
        activeKbdInput.value = val.slice(0, start - 1) + val.slice(end);
        try { activeKbdInput.setSelectionRange(start - 1, start - 1); } catch (_) {}
      }
      activeKbdInput.dispatchEvent(new Event("input", { bubbles: true }));
      activeKbdInput.dispatchEvent(new Event("change", { bubbles: true }));
    }
  });
}

function resetEntryForm() {
  if ($("editIndex")) $("editIndex").value = "-1";
  $("entryForm")?.reset();
  if ($("occupierInput")) $("occupierInput").value = "-";
  if ($("remarkInput")) $("remarkInput").value = "-";
  if ($("entryClassSelect")) $("entryClassSelect").value = String(state.dagMeta.landClassIndex);
  $("cancelEditBtn")?.classList.add("hidden");
  applyLangTexts();
}

function selectModeAndClose(mode) {
  state.mode = mode;
  $("setupModal")?.classList.add("hidden");
  $("bnKeyboard")?.classList.add("hidden");
  renderSheet();
}

function bindEvents() {
  const setLang = (lang) => {
    state.lang = lang;
    state.psManual = false;
    syncLocationOptions(true);
    syncSelects();
    renderSheet();
  };

  document.addEventListener("keydown", (e) => { lastInputKey = e.key; }, true);

  document.addEventListener("click", (e) => {
    const langBtn = e.target.closest(".lang-pill");
    if (langBtn && langBtn.dataset.lang) { setLang(langBtn.dataset.lang); return; }
    if (e.target.closest("#chooseDagMode")) { selectModeAndClose("dag"); return; }
    if (e.target.closest("#chooseKhatianMode")) { selectModeAndClose("khatian"); return; }
    if (e.target.closest("#switchModeBtn")) { $("setupModal")?.classList.remove("hidden"); return; }
    if (e.target.closest("#toggleFormBtn")) { $("formPanel")?.classList.toggle("hidden"); return; }
    if (e.target.closest("#printBtn")) { window.print(); return; }
    if (e.target.closest("#resetAllBtn")) {
      localStorage.removeItem(STORAGE_KEY);
      state.entries = [];
      resetEntryForm();
      renderSheet();
      return;
    }
    if (e.target.closest("#openCalBtn")) {
      const nat = $("createdDateNative");
      if (nat) { if (nat.showPicker) nat.showPicker(); else nat.click(); }
      return;
    }
    if (e.target.closest("#cancelEditBtn")) { resetEntryForm(); }
    if (!e.target.closest(".combo-field")) closeAllComboMenus();
  });

  ["district", "block", "mouza"].forEach((kind) => {
    const inp = $(`${kind}Input`);
    const toggle = document.querySelector(`[data-combo-toggle="${kind}"]`);
    const menu = $(`${kind}Menu`);

    inp?.addEventListener("focus", () => { closeAllComboMenus(); renderComboMenu(kind, "", false); });
    inp?.addEventListener("input", (e) => { renderComboMenu(kind, e.target.value, true); });

    inp?.addEventListener("keydown", (e) => {
      const opts = [...(menu?.querySelectorAll(".combo-item") || [])];
      const activeIdx = opts.findIndex((el) => el.classList.contains("active"));

      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (menu?.classList.contains("hidden")) renderComboMenu(kind, inp.value, false);
        const next = opts[(activeIdx + 1) % Math.max(opts.length, 1)];
        opts.forEach((o) => o.classList.toggle("active", o === next));
        next?.scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prev = opts[(activeIdx - 1 + opts.length) % Math.max(opts.length, 1)];
        opts.forEach((o) => o.classList.toggle("active", o === prev));
        prev?.scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") {
        e.preventDefault();
        const chosen = opts[activeIdx >= 0 ? activeIdx : 0]?.dataset.val;
        if (chosen) applyComboSelection(kind, chosen);
        closeAllComboMenus();
      } else if (e.key === "Escape") {
        closeAllComboMenus();
      }
    });

    toggle?.addEventListener("click", (e) => {
      e.stopPropagation();
      const wasHidden = menu?.classList.contains("hidden");
      closeAllComboMenus();
      if (wasHidden) renderComboMenu(kind, "", false);
    });

    menu?.addEventListener("click", (e) => {
      const item = e.target.closest(".combo-item");
      if (!item) return;
      applyComboSelection(kind, item.dataset.val);
      closeAllComboMenus();
    });
  });

  $("toolbarLangSelect")?.addEventListener("change", (e) => setLang(e.target.value));
  $("psInput")?.addEventListener("input", (e) => { state.ps = e.target.value; state.psManual = true; renderSheet(); });
  $("jlNoInput")?.addEventListener("input", (e) => { state.jlNo = toEnDigits(e.target.value); renderSheet(); });

  $("createdDateNative")?.addEventListener("change", (e) => {
    const dmy = isoToDmy(e.target.value);
    if (dmy) {
      state.khatianMeta.createdDate = dmy;
      if ($("createdDateInput")) $("createdDateInput").value = dmy;
      renderSheet();
    }
  });

  $("createdDateInput")?.addEventListener("input", (e) => {
    const isDeleting = lastInputKey === "Backspace" || lastInputKey === "Delete";
    const formatted = formatAutoDate(e.target.value, isDeleting);
    e.target.value = formatted;
    state.khatianMeta.createdDate = formatted;
    const iso = dmyToIso(formatted);
    if (iso && $("createdDateNative")) $("createdDateNative").value = iso;
    renderSheet();
  });

  const focusClassDropdown = () => {
    const sel = $("entryClassSelect");
    if (!sel) return;
    sel.focus();
    if (typeof sel.showPicker === "function") {
      try { sel.showPicker(); } catch (_) {}
    }
  };

  const closeClassDropdown = () => {
    const sel = $("entryClassSelect");
    if (!sel) return;
    try { sel.blur(); } catch (_) {}
  };

  $("codeInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault();
      focusClassDropdown();
    }
  });

  $("entryClassSelect")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || (e.key === "Tab" && !e.shiftKey)) {
      e.preventDefault();
      closeClassDropdown();
      $("shareInput")?.focus();
    } else if (e.key === "Escape") {
      closeClassDropdown();
      $("codeInput")?.focus();
    }
  });

  $("shareInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault();
      $("areaInput")?.focus();
    }
  });

  $("shareInput")?.addEventListener("input", (e) => {
    const isDeleting = lastInputKey === "Backspace" || lastInputKey === "Delete";
    const formatted = formatAutoDecimal(e.target.value, 4, isDeleting);
    e.target.value = formatted;
    if (!isDeleting && /^\d\.\d{4}$/.test(formatted)) {
      $("areaInput")?.focus();
    }
  });

  $("areaInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      $("entryForm")?.requestSubmit();
    }
  });

  $("areaInput")?.addEventListener("input", (e) => {
    const isDeleting = lastInputKey === "Backspace" || lastInputKey === "Delete";
    e.target.value = formatAutoDecimal(e.target.value, 2, isDeleting);
  });

  const bind = (id, fn) => $(id)?.addEventListener("input", (e) => { fn(e.target.value); renderSheet(); });
  bind("dagNoInput", (v) => { state.dagMeta.dagNo = toEnDigits(v); state.dagMeta.lrDag = state.dagMeta.dagNo; if ($("lrDagInput")) $("lrDagInput").value = state.dagMeta.dagNo; });
  $("dagClassSelect")?.addEventListener("change", (e) => { state.dagMeta.landClassIndex = Number(e.target.value); renderSheet(); });
  bind("lrDagInput", (v) => { state.dagMeta.lrDag = toEnDigits(v); });
  bind("rsDagInput", (v) => { state.dagMeta.rsDag = toEnDigits(v); });
  bind("khatianNoInput", (v) => { state.khatianMeta.khatianNo = toEnDigits(v); });
  bind("raiyatNameInput", (v) => { state.khatianMeta.raiyatName = v; });
  bind("guardianInput", (v) => { state.khatianMeta.guardian = v; });
  $("raiyatTypeSelect")?.addEventListener("change", (e) => { state.khatianMeta.raiyatTypeIndex = Number(e.target.value); renderSheet(); });
  bind("addressInput", (v) => { state.khatianMeta.address = v; });

  $("entryForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const isDag = state.mode === "dag";
    const idx = Number($("editIndex").value);
    const item = {
      code: toEnDigits($("codeInput").value.trim()),
      landClassIndex: Number($("entryClassSelect").value),
      name: isDag ? ($("entryNameInput")?.value.trim() || "-") : "-",
      guardian: isDag ? ($("entryGuardianInput")?.value.trim() || "-") : "-",
      share: parseFloat(toEnDigits($("shareInput").value)) || 0,
      area: parseFloat(toEnDigits($("areaInput").value)) || 0,
      occupier: $("occupierInput").value.trim() || "-",
      remark: $("remarkInput").value.trim() || "-"
    };
    if (idx >= 0) state.entries[idx] = item;
    else state.entries.push(item);
    resetEntryForm();
    renderSheet();
    $("codeInput")?.focus();
  });

  $("entryManagerList")?.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit]");
    const delBtn = e.target.closest("[data-del]");
    if (editBtn) {
      const idx = Number(editBtn.dataset.edit);
      const item = state.entries[idx];
      if (!item) return;
      $("editIndex").value = String(idx);
      $("codeInput").value = item.code;
      $("entryClassSelect").value = String(item.landClassIndex);
      if ($("entryNameInput")) $("entryNameInput").value = item.name;
      if ($("entryGuardianInput")) $("entryGuardianInput").value = item.guardian;
      $("shareInput").value = fmtNum(item.share, 4);
      $("areaInput").value = fmtNum(item.area, 2);
      $("occupierInput").value = item.occupier;
      $("remarkInput").value = item.remark;
      $("cancelEditBtn")?.classList.remove("hidden");
      applyLangTexts();
      $("entryForm")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      $("codeInput")?.focus();
    }
    if (delBtn) {
      const idx = Number(delBtn.dataset.del);
      state.entries.splice(idx, 1);
      resetEntryForm();
      renderSheet();
    }
  });
}

async function transliterateToBangla(text) {
  const clean = String(text || "").trim();
  if (!clean || !/[a-zA-Z]/.test(clean)) return text;

  try {
    const url = `https://inputtools.google.com/request?text=${encodeURIComponent(clean)}&itc=bn-t-i0-und&num=1&cp=0&cs=1&ie=utf-8&oe=utf-8`;
    const res = await fetch(url);
    const data = await res.json();
    if (data && data[0] === "SUCCESS" && data[1]?.[0]?.[1]?.[0]) {
      return data[1][0][1][0];
    }
  } catch (err) {
    console.warn("Transliteration offline or failed:", err);
  }
  return text;
}

function attachAutoBanglaTranslit(inputId, onValueUpdate) {
  const el = $(inputId);
  if (!el) return;

  const convertIfNeeded = async () => {
    if (state.lang !== "bn") return;
    const raw = el.value;
    if (!/[a-zA-Z]/.test(raw)) return;

    const parts = raw.split(/(\s+)/);
    let changed = false;

    for (let i = 0; i < parts.length; i++) {
      if (/[a-zA-Z]/.test(parts[i])) {
        const bn = await transliterateToBangla(parts[i]);
        if (bn && bn !== parts[i]) {
          parts[i] = bn;
          changed = true;
        }
      }
    }

    if (changed) {
      el.value = parts.join("");
      if (onValueUpdate) onValueUpdate(el.value);
      renderSheet();
    }
  };

  el.addEventListener("keydown", (e) => {
    if (e.key === " " && state.lang === "bn" && /[a-zA-Z]/.test(el.value)) {
      setTimeout(() => convertIfNeeded(), 10);
    }
  });

  el.addEventListener("blur", () => {
    convertIfNeeded();
  });
}

function initAutoBanglaFields() {
  attachAutoBanglaTranslit("raiyatNameInput", (v) => { state.khatianMeta.raiyatName = v; });
  attachAutoBanglaTranslit("guardianInput", (v) => { state.khatianMeta.guardian = v; });
  attachAutoBanglaTranslit("entryNameInput");
  attachAutoBanglaTranslit("entryGuardianInput");
}

function initApp() {
  initMobileScanFeature();
  if (new URLSearchParams(location.search).get("mobile") === "1") { startPhonePairing(); return; }
  try {
    loadStateFromStorage();
    syncLocationOptions(false);
    syncHeaderInputs();
    syncSelects();
    initBanglaKeyboard();
    renderSheet();
    setInterval(renderSheet, 60000);
  } catch (err) {
    console.error("Init error:", err);
  }
  bindEvents();
  initAutoBanglaFields();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
/* ================= Mobile Camera Scan + OCR review =================
   PeerJS provides encrypted browser-to-browser data transport after QR pairing.
   The public PeerJS signaling broker requires internet; data itself is peer-to-peer. */
let scanPeer = null;
let scanConnection = null;
let pendingOcrFields = {};
let pendingOcrText = "";

const OCR_FIELD_DEFS = [
  ["district", "জেলা / District"], ["block", "ব্লক / Block"], ["mouza", "মৌজা / Mouza"],
  ["jlNo", "JL নম্বর / JL No."], ["dagNo", "দাগ নম্বর / Dag No."], ["lrDag", "LR দাগ / LR Dag"],
  ["rsDag", "RS দাগ / RS Dag"], ["khatianNo", "খতিয়ান নম্বর / Khatian No."],
  ["raiyatName", "রায়তের নাম / Raiyat Name"], ["guardian", "পিতা/স্বামী / Father-Husband"],
  ["address", "ঠিকানা / Address"], ["code", "এন্ট্রি নম্বর / Entry No."],
  ["share", "অংশ / Share"], ["area", "জমির পরিমাণ / Area"],
  ["occupier", "দখলকার / Occupier"], ["remark", "মন্তব্য / Remarks"]
];

function scanStatus(id, message) { const el = $(id); if (el) el.textContent = message; }
function showScanPage(panel) {
  $("mobileScanPage")?.classList.remove("hidden");
  ["desktopPairPanel", "phoneScanPanel", "desktopReviewPanel"].forEach(id => $(id)?.classList.add("hidden"));
  if (panel) $(panel)?.classList.remove("hidden");
}
function closeMobileScan() {
  $("mobileScanPage")?.classList.add("hidden");
  if (scanConnection) { try { scanConnection.close(); } catch (_) {} scanConnection = null; }
  if (scanPeer) { try { scanPeer.destroy(); } catch (_) {} scanPeer = null; }
}
function getMobilePageBaseUrl() {
  const saved = localStorage.getItem("bb_mobile_page_url_v1") || "";
  if (location.protocol === "https:") return location.href.split("?")[0].split("#")[0];
  return saved;
}
function startDesktopPairing() {
  showScanPage("desktopPairPanel");
  const localFileMode = location.protocol === "file:";
  const setup = $("fileModeSetup");
  const urlInput = $("mobilePageUrlInput");
  const saveUrlBtn = $("saveMobilePageUrl");
  const savedUrl = localStorage.getItem("bb_mobile_page_url_v1") || "";
  if (urlInput && !urlInput.value) urlInput.value = savedUrl;
  if (localFileMode) setup?.classList.remove("hidden");
  else setup?.classList.add("hidden");

  const mobileBase = getMobilePageBaseUrl();
  if (!mobileBase || !/^https:\/\//i.test(mobileBase)) {
    scanStatus("scanConnectionStatus", "QR এখনো তৈরি হয়নি। প্রথমে HTTPS-এ প্রকাশিত Mobile Page URL দিন।");
    if (localFileMode) scanStatus("scanConnectionStatus", "আপনি index.html ডাবল-ক্লিক করে খুলেছেন। ফোনে ক্যামেরা চালাতে HTTPS পেজ দরকার—নিচে GitHub Pages-এর ঠিকানা দিন।");
    return;
  }
  if (!window.Peer || !window.QRCode) {
    scanStatus("scanConnectionStatus", "PeerJS/QR লাইব্রেরি লোড হয়নি। ইন্টারনেট সংযোগ পরীক্ষা করে পেজ Reload করুন।"); return;
  }
  scanStatus("scanConnectionStatus", "Secure peer connection তৈরি হচ্ছে…");
  if (scanPeer) { try { scanPeer.destroy(); } catch (_) {} }
  scanPeer = new Peer(undefined, { debug: 1 });
  scanPeer.on("open", id => {
    const base = getMobilePageBaseUrl();
    const join = new URL(base, location.href);
    join.searchParams.set("mobile", "1");
    join.searchParams.set("peer", id);
    const qr = $("scanQr");
    if (qr) { qr.innerHTML = ""; new QRCode(qr, { text: join.href, width: 220, height: 220, correctLevel: QRCode.CorrectLevel.M }); }
    scanStatus("scanConnectionStatus", "QR তৈরি হয়েছে। মোবাইল দিয়ে স্ক্যান করুন — Connected হলে এখানে দেখাবে।");
  });
  scanPeer.on("connection", conn => {
    scanConnection = conn;
    conn.on("open", () => scanStatus("scanConnectionStatus", "মোবাইল যুক্ত হয়েছে। এখন ফোনে ছবি তুলুন।"));
    conn.on("data", data => {
      if (data?.type === "ocr-result") {
        pendingOcrText = String(data.text || "");
        pendingOcrFields = data.fields || parseLandRecordText(pendingOcrText);
        renderOcrReview(); showScanPage("desktopReviewPanel");
      }
    });
    conn.on("close", () => scanStatus("scanConnectionStatus", "মোবাইল সংযোগ বিচ্ছিন্ন হয়েছে। আবার QR স্ক্যান করুন।"));
  });
  scanPeer.on("error", err => scanStatus("scanConnectionStatus", `কানেকশন সমস্যা: ${err.type || err.message || "Unknown error"}`));
}

function startPhonePairing() {
  document.body.classList.add("phone-scan-mode");
  document.querySelector(".toolbar")?.classList.add("hidden");
  document.querySelector(".workspace")?.classList.add("hidden");
  $("setupModal")?.classList.add("hidden");
  showScanPage("phoneScanPanel");
  const hostId = new URLSearchParams(location.search).get("peer");
  if (!window.isSecureContext || location.protocol !== "https:" && location.hostname !== "localhost") { scanStatus("phoneConnectionStatus", "ক্যামেরা/Peer কানেকশনের জন্য HTTPS ওয়েবসাইটে অ্যাপটি খুলুন।"); return; }
  if (!hostId || !window.Peer) { scanStatus("phoneConnectionStatus", "QR লিংকটি সঠিক নয় অথবা কানেকশন লাইব্রেরি লোড হয়নি।"); return; }
  scanPeer = new Peer(undefined, { debug: 1 });
  scanPeer.on("open", () => {
    scanConnection = scanPeer.connect(hostId, { reliable: true });
    scanConnection.on("open", () => scanStatus("phoneConnectionStatus", "কম্পিউটারের সঙ্গে যুক্ত হয়েছে। এখন রেকর্ডের ছবি তুলুন।"));
    scanConnection.on("error", e => scanStatus("phoneConnectionStatus", `কানেকশন সমস্যা: ${e.message || "আবার চেষ্টা করুন"}`));
  });
  scanPeer.on("error", e => scanStatus("phoneConnectionStatus", `কানেকশন সমস্যা: ${e.type || e.message || "Unknown error"}`));
}
function parseLandRecordText(raw) {
  const lines = String(raw || "").split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  const all = lines.join("\n");
  const pick = (patterns) => {
    for (const pattern of patterns) {
      const re = new RegExp(`(?:${pattern})\\s*[:：#-]?\\s*([^\\n|,;]+)`, "i");
      const m = all.match(re); if (m?.[1]) return m[1].trim().replace(/[|]+$/, "");
    }
    return "";
  };
  const fields = {
    district: pick(["জেলা", "District"]), block: pick(["ব্লক", "Block", "প\.?স\.?", "P\\.?S\\.?"]),
    mouza: pick(["মৌজা", "Mouza", "মৌজার নাম"]), jlNo: pick(["জে\\.?এল\\.?", "JL\\.?\\s*No", "JL"]),
    dagNo: pick(["দাগ নম্বর", "দাগ নং", "Dag No\\.?", "Plot No\\.?", "দাগ"]),
    lrDag: pick(["LR দাগ", "LR Dag"]), rsDag: pick(["RS দাগ", "RS Dag"]),
    khatianNo: pick(["খতিয়ান নম্বর", "খতিয়ান নং", "Khatian No\\.?", "Khatian"]),
    raiyatName: pick(["রায়তের নাম", "রাইয়তের নাম", "Raiyat Name", "Name of Raiyat", "রায়ত"]),
    guardian: pick(["পিতা/স্বামী", "পিতা", "স্বামী", "Father/Husband", "Father", "Guardian"]),
    address: pick(["ঠিকানা", "Address"]), code: pick(["ক্রমিক", "Serial No\\.?", "Sl\\.? No\\.?", "দাগ নম্বর", "Khatian No\\.?"]),
    share: pick(["অংশ", "Share"]), area: pick(["জমির পরিমাণ", "পরিমাণ", "Area", "আয়তন"]),
    occupier: pick(["দখলকার", "Occupier", "Possessor"]), remark: pick(["মন্তব্য", "Remarks?", "বিবরণ"])
  };
  // A single-line/tabular record may not have labels; retain OCR text for manual review.
  return fields;
}
function renderOcrReview() {
  const wrap = $("ocrReviewFields"); if (!wrap) return;
  wrap.innerHTML = "";
  OCR_FIELD_DEFS.forEach(([key, label]) => {
    const div = document.createElement("div"); div.className = "ocr-review-field";
    const lab = document.createElement("label"); lab.textContent = label;
    const input = document.createElement("input"); input.type = "text"; input.dataset.ocrField = key;
    input.value = pendingOcrFields[key] || "";
    lab.appendChild(input); div.appendChild(lab); wrap.appendChild(div);
  });
  if ($("ocrRawText")) $("ocrRawText").value = pendingOcrText;
}
async function processRecordPhoto(file) {
  if (!file) return;
  const preview = $("recordPhotoPreview");
  if (preview) { preview.src = URL.createObjectURL(file); preview.classList.remove("hidden"); }
  if (!window.Tesseract) { scanStatus("ocrProgress", "OCR লাইব্রেরি লোড হয়নি। ইন্টারনেট সংযোগ পরীক্ষা করুন।"); return; }
  const sendBtn = $("sendOcrResult"); sendBtn?.classList.add("hidden");
  scanStatus("ocrProgress", "ছবি থেকে বাংলা ও ইংরেজি লেখা শনাক্ত করা হচ্ছে…");
  try {
    const result = await Tesseract.recognize(file, "ben+eng", {
      logger: m => { if (m.status === "recognizing text") scanStatus("ocrProgress", `OCR চলছে… ${Math.round((m.progress || 0) * 100)}%`); }
    });
    pendingOcrText = result.data.text || "";
    pendingOcrFields = parseLandRecordText(pendingOcrText);
    scanStatus("ocrProgress", "OCR সম্পূর্ণ। কম্পিউটারে পাঠানোর আগে তথ্য একবার দেখে নিন।");
    sendBtn?.classList.remove("hidden");
  } catch (err) { scanStatus("ocrProgress", `OCR করা যায়নি: ${err.message || err}`); }
}
function applyReviewedOcr() {
  const data = {};
  document.querySelectorAll("[data-ocr-field]").forEach(el => data[el.dataset.ocrField] = el.value.trim());
  const setInput = (id, value, event = "input") => {
    const el = $(id); if (!el || !value) return;
    el.value = value; el.dispatchEvent(new Event(event, { bubbles: true }));
  };
  setInput("districtInput", data.district); setInput("blockInput", data.block); setInput("mouzaInput", data.mouza);
  setInput("jlNoInput", data.jlNo); setInput("dagNoInput", data.dagNo); setInput("lrDagInput", data.lrDag); setInput("rsDagInput", data.rsDag);
  setInput("khatianNoInput", data.khatianNo); setInput("raiyatNameInput", data.raiyatName); setInput("guardianInput", data.guardian); setInput("addressInput", data.address);
  // Current mode determines the code and raiyat-name fields in the entry form.
  const entryCode = state.mode === "dag" ? (data.khatianNo || data.code) : (data.dagNo || data.code);
  setInput("codeInput", entryCode); setInput("entryNameInput", data.raiyatName); setInput("entryGuardianInput", data.guardian);
  setInput("shareInput", data.share); setInput("areaInput", data.area); setInput("occupierInput", data.occupier); setInput("remarkInput", data.remark);
  saveStateToStorage(); renderSheet(); closeMobileScan();
  $("formPanel")?.classList.remove("hidden");
  $("entryForm")?.scrollIntoView({ behavior: "smooth", block: "center" });
  alert(state.lang === "bn" ? "যাচাই করা তথ্য মূল ফর্মে বসানো হয়েছে। সংরক্ষণের আগে আবার মিলিয়ে নিন।" : "Reviewed data has been filled into the form. Please verify before saving.");
}
function initMobileScanFeature() {
  $("mobileScanBtn")?.addEventListener("click", startDesktopPairing);
  $("saveMobilePageUrl")?.addEventListener("click", () => {
    const value = $("mobilePageUrlInput")?.value.trim() || "";
    try {
      const parsed = new URL(value);
      if (parsed.protocol !== "https:") throw new Error("HTTPS required");
      localStorage.setItem("bb_mobile_page_url_v1", parsed.href.split("?")[0].split("#")[0]);
      startDesktopPairing();
    } catch (_) {
      scanStatus("scanConnectionStatus", "সঠিক HTTPS GitHub Pages URL দিন। উদাহরণ: https://username.github.io/repository/");
    }
  });
  $("closeScanPanel")?.addEventListener("click", closeMobileScan);
  $("recordPhotoInput")?.addEventListener("change", e => processRecordPhoto(e.target.files?.[0]));
  $("sendOcrResult")?.addEventListener("click", () => {
    if (!scanConnection || !scanConnection.open) { scanStatus("phoneConnectionStatus", "কম্পিউটারের সঙ্গে সংযোগ নেই। QR আবার স্ক্যান করুন।"); return; }
    scanConnection.send({ type: "ocr-result", text: pendingOcrText, fields: pendingOcrFields });
    scanStatus("ocrProgress", "OCR তথ্য কম্পিউটারে পাঠানো হয়েছে।");
  });
  $("applyOcrData")?.addEventListener("click", applyReviewedOcr);
  $("discardOcrData")?.addEventListener("click", () => { pendingOcrFields = {}; pendingOcrText = ""; closeMobileScan(); });
}
