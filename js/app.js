/* Public site rendering for Nidaun Nahda International Madrasa.
 * Content comes from Firestore doc `site/content` when Firebase is
 * configured; otherwise the built-in generic placeholder content below
 * is used. No Firestore orderBy is used anywhere. */

var DEFAULT_CONTENT = {
  nameBn: "নিদাউন নাহদা ইন্টারন্যাশনাল মাদরাসা",
  nameEn: "NIDAUN NAHDA INTERNATIONAL MADRASA",
  tagline: "আন্তর্জাতিক শিক্ষামান সমৃদ্ধ মাদরাসা",
  established: "",
  regNo: "",
  address: "",
  locationShort: "",
  introFacts: [
    "আবাসিক, ডে-কেয়ার, ডে-নাইট ও অনাবাসিক ব্যবস্থা রয়েছে।",
    "কুরআন ও ইসলামি শিক্ষার পাশাপাশি সাধারণ শিক্ষার ব্যবস্থা রয়েছে।"
  ],
  aboutParagraphs: [
    "এই মাদরাসায় শিক্ষার্থীদের কুরআন, ইসলামি জ্ঞান ও নৈতিক শিক্ষার পাশাপাশি যুগোপযোগী সাধারণ শিক্ষা দেওয়ার চেষ্টা করা হয়।",
    "অভিজ্ঞ শিক্ষকমণ্ডলীর তত্ত্বাবধানে শিক্ষার্থীদের পড়াশোনা, আমল-আখলাক ও চরিত্র গঠনের প্রতি যত্ন নেওয়া হয়।"
  ],
  goals: [
    "ইসলামি শিক্ষার আলোকে সৎ, আদর্শ ও দায়িত্বশীল মানুষ গড়ে তোলা।",
    "শিক্ষার্থীদের কুরআন ও সুন্নাহর জ্ঞানে পারদর্শী করে তোলা।",
    "আরবি ভাষা ও ইসলামি জ্ঞানচর্চার প্রসার ঘটানো।",
    "ইসলামি ও আধুনিক জ্ঞান-বিজ্ঞানে দক্ষ প্রজন্ম তৈরি করা।",
    "শিক্ষার্থীদের মধ্যে উত্তম চরিত্র, শৃঙ্খলা ও মানবিক মূল্যবোধ গড়ে তোলা।"
  ],
  features: [
    "বিষয়ভিত্তিক ও অভিজ্ঞ শিক্ষকমণ্ডলীর মাধ্যমে পাঠদান।",
    "শ্রেণির পড়া শ্রেণিতেই আয়ত্ত করার ব্যবস্থা।",
    "শিক্ষার্থীদের নিয়মিত পরীক্ষা ও মূল্যায়নের ব্যবস্থা।",
    "হিফয বিভাগের শিক্ষার্থীদের জন্য নিয়মিত মাশক ও শবীনার ব্যবস্থা।",
    "কিতাব বিভাগের শিক্ষার্থীদের জন্য দৈনিক তেলাওয়াতের ব্যবস্থা।",
    "আরবি ও ইংরেজি ভাষায় পড়া, লেখা ও বলার অনুশীলন।",
    "সাপ্তাহিক সাংস্কৃতিক অনুষ্ঠান ও প্রতিযোগিতার আয়োজন।"
  ],
  departments: [
    {
      title: "নূরানী বিভাগ",
      bullets: [
        "শিশু শ্রেণি থেকে প্রাথমিক পর্যায়ের শিক্ষার্থীদের জন্য।",
        "নূরানী পদ্ধতিতে কুরআন শিক্ষা ও প্রয়োজনীয় মাসআলা-মাসায়েল শেখানো হয়।"
      ]
    },
    {
      title: "নাযেরা বিভাগ",
      bullets: [
        "সহিহ-শুদ্ধভাবে কুরআন তেলাওয়াত শেখানো হয়।",
        "তাজবীদসহ নাযেরা পাঠের অনুশীলন করানো হয়।"
      ]
    },
    {
      title: "হিফযুল কুরআন বিভাগ",
      bullets: [
        "পূর্ণ কুরআন হিফয করার জন্য ধারাবাহিক পাঠদান করা হয়।",
        "নিয়মিত শবীনা ও পরীক্ষার মাধ্যমে অগ্রগতি যাচাই করা হয়।"
      ]
    },
    {
      title: "কিতাব বিভাগ",
      bullets: [
        "ক্রমান্বয়ে কিতাবি পাঠদানের ব্যবস্থা রয়েছে।",
        "কুরআন ও সুন্নাহভিত্তিক জীবন গঠনের প্রশিক্ষণ দেওয়া হয়।"
      ]
    }
  ],
  admissionBullets: [
    "ভর্তির জন্য মাদরাসার অফিস থেকে ফরম সংগ্রহ করতে হবে।",
    "ভর্তির জন্য লিখিত ও মৌখিক পরীক্ষায় অংশ নিতে হবে।",
    "ভর্তির সময় শিক্ষার্থীর বয়স, মেধা ও আচরণ বিবেচনা করা হবে।",
    "ভর্তি সংক্রান্ত যেকোনো সিদ্ধান্ত মাদরাসা কর্তৃপক্ষের।"
  ],
  admissionDocs: [
    "পাসপোর্ট সাইজের ছবি।",
    "জন্ম নিবন্ধনের ফটোকপি।",
    "অভিভাবকের ছবি।",
    "অভিভাবকের জাতীয় পরিচয়পত্রের ফটোকপি।"
  ],
  uniform: "মাদরাসার নির্ধারিত ইউনিফর্ম পরিধান করতে হবে।",
  feeTables: [
    {
      title: "ভর্তি বিষয়ক খরচ (এককালীন)",
      columns: ["বিবরণ", "নতুন ছাত্র", "পুরাতন ছাত্র"],
      rows: [
        ["ভর্তি ফরম", "—", "—"],
        ["ভর্তি ফি", "—", "—"],
        ["সর্বমোট", "—", "—"]
      ]
    },
    {
      title: "মাসিক বেতন ও আবাসন ফি",
      columns: ["সুবিধাসমূহ", "আবাসিক", "ডে-কেয়ার", "ডে-নাইট", "অনাবাসিক"],
      rows: [
        ["সাধারণ", "—", "—", "—", "—"]
      ]
    }
  ],
  studentRules: [
    "মাদরাসার সকল নিয়ম-কানুন ও শৃঙ্খলা মেনে চলতে হবে।",
    "শিক্ষক ও মুহতামিমের আদেশ-নিষেধ মেনে চলতে হবে।",
    "চুল, দাড়ি, পোশাক ও আচরণে সুন্নতের অনুসরণ করতে হবে।",
    "কোনো ধরনের রাজনৈতিক কর্মকাণ্ডে অংশ নেওয়া যাবে না।",
    "মোবাইল ফোন ও অন্যান্য ইলেকট্রনিক ডিভাইস ব্যবহার নিষিদ্ধ।",
    "পড়াশোনায় নিয়মিত ও মনোযোগী হতে হবে।"
  ],
  guardianRules: [
    "সন্তানকে ইলমে দ্বীন শেখানোর নিয়তে ভর্তি করতে হবে।",
    "প্রতি মাসের নির্ধারিত সময়ের মধ্যে মাসিক প্রদেয় পরিশোধ করতে হবে।",
    "নির্ধারিত দিনে কর্তৃপক্ষের সঙ্গে সাক্ষাৎ করতে হবে।",
    "সন্তানের অনুপস্থিতির ক্ষেত্রে কর্তৃপক্ষকে জানাতে হবে।",
    "আর্থিক লেনদেন অভিভাবককেই করতে হবে।",
    "ভর্তির পর ভর্তি বাতিল করতে চাইলে জমাকৃত অর্থ ফেরতযোগ্য নয়।"
  ],
  phones: [],
  facebookPage: "",
  meetingTime: "",
  logoUrl: "",
  heroImageUrl: "",
  noticeText: ""
};

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isNonEmptyArray(v) {
  return Array.isArray(v) && v.length > 0;
}

function mergeContent(remote) {
  var out = JSON.parse(JSON.stringify(DEFAULT_CONTENT));
  if (!remote || typeof remote !== "object") return out;
  Object.keys(DEFAULT_CONTENT).forEach(function (key) {
    var val = remote[key];
    if (val === undefined || val === null) return;
    if (Array.isArray(DEFAULT_CONTENT[key])) {
      if (Array.isArray(val)) out[key] = val;
    } else if (typeof val === typeof DEFAULT_CONTENT[key]) {
      out[key] = val;
    }
  });
  // Keep department / fee-table shapes sane.
  out.departments = (out.departments || []).filter(function (d) {
    return d && typeof d.title === "string";
  }).map(function (d) {
    return { title: d.title, bullets: Array.isArray(d.bullets) ? d.bullets : [] };
  });
  out.feeTables = (out.feeTables || []).filter(function (t) {
    return t && typeof t.title === "string";
  }).map(function (t) {
    return {
      title: t.title,
      columns: Array.isArray(t.columns) ? t.columns : [],
      rows: Array.isArray(t.rows) ? t.rows.filter(Array.isArray) : []
    };
  });
  return out;
}

function firebaseIsConfigured() {
  var cfg = window.NIDAUN_FIREBASE_CONFIG;
  return !!(cfg && cfg.apiKey && String(cfg.apiKey).indexOf("YOUR_") !== 0);
}

function loadRemoteContent() {
  if (!firebaseIsConfigured() || typeof firebase === "undefined") {
    return Promise.resolve(null);
  }
  try {
    if (!firebase.apps || firebase.apps.length === 0) {
      firebase.initializeApp(window.NIDAUN_FIREBASE_CONFIG);
    }
    return firebase.firestore().doc("site/content").get()
      .then(function (snap) {
        return snap.exists ? snap.data() : null;
      })
      .catch(function () { return null; });
  } catch (e) {
    return Promise.resolve(null);
  }
}

function bulletList(items) {
  if (!isNonEmptyArray(items)) return '<p class="empty-note">তথ্য যুক্ত করা হয়নি।</p>';
  return '<ul class="bullet-list">' + items.map(function (it) {
    return "<li>" + esc(it) + "</li>";
  }).join("") + "</ul>";
}

function numberList(items) {
  if (!isNonEmptyArray(items)) return '<p class="empty-note">তথ্য যুক্ত করা হয়নি।</p>';
  return '<ol class="number-list">' + items.map(function (it) {
    return "<li>" + esc(it) + "</li>";
  }).join("") + "</ol>";
}

function renderHeader(c) {
  document.getElementById("brandNameBn").textContent = c.nameBn;
  document.getElementById("brandNameEn").textContent = c.nameEn;
  document.getElementById("brandTagline").textContent = c.tagline;
  document.getElementById("establishedVal").textContent =
    c.established ? "প্রতিষ্ঠাকাল: " + c.established : "প্রতিষ্ঠাকাল: —";
  document.getElementById("locationVal").textContent = c.locationShort || "—";
  var logoBox = document.getElementById("logoBox");
  if (c.logoUrl) {
    logoBox.innerHTML = '<img src="' + esc(c.logoUrl) + '" alt="মাদরাসার লোগো">';
  }
  var notice = document.getElementById("noticeBar");
  notice.textContent = c.noticeText || "";
  var heroWrap = document.getElementById("heroImageWrap");
  if (c.heroImageUrl) {
    heroWrap.innerHTML = '<img src="' + esc(c.heroImageUrl) + '" alt="" style="width:100%;border-radius:14px;display:block;margin-top:14px;">';
  } else {
    heroWrap.innerHTML = "";
  }
  document.title = c.nameBn;
}

function renderHome(c) {
  var facts = [];
  if (c.established) facts.push('<span class="lbl">প্রতিষ্ঠাকাল:</span> ' + esc(c.established));
  if (c.regNo) facts.push('<span class="lbl">রেজি. নং:</span> ' + esc(c.regNo));
  (c.introFacts || []).forEach(function (f) { facts.push(esc(f)); });
  if (c.address) facts.push('<span class="lbl">ঠিকানা:</span> ' + esc(c.address));
  var deptNames = (c.departments || []).map(function (d) { return d.title; }).join("; ");
  if (deptNames) facts.push('<span class="lbl">বিভাগ:</span> ' + esc(deptNames));
  document.getElementById("introFacts").innerHTML = facts.length
    ? facts.map(function (f) { return "<li>" + f + "</li>"; }).join("")
    : '<li class="empty-note">তথ্য যুক্ত করা হয়নি।</li>';

  document.getElementById("aboutParagraphs").innerHTML =
    isNonEmptyArray(c.aboutParagraphs)
      ? c.aboutParagraphs.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("")
      : '<p class="empty-note">তথ্য যুক্ত করা হয়নি।</p>';
}

function renderLists(c) {
  document.getElementById("goalsList").innerHTML = bulletList(c.goals);
  document.getElementById("featuresList").innerHTML = bulletList(c.features);
  document.getElementById("admissionBullets").innerHTML = bulletList(c.admissionBullets);
  document.getElementById("admissionDocs").innerHTML = bulletList(c.admissionDocs);
  document.getElementById("uniformText").textContent = c.uniform || "—";
  document.getElementById("studentRules").innerHTML = numberList(c.studentRules);
  document.getElementById("guardianRules").innerHTML = numberList(c.guardianRules);
}

function renderDepartments(c) {
  var wrap = document.getElementById("departmentsWrap");
  if (!isNonEmptyArray(c.departments)) {
    wrap.innerHTML = '<p class="empty-note">তথ্য যুক্ত করা হয়নি।</p>';
    return;
  }
  wrap.innerHTML = c.departments.map(function (d) {
    return '<div class="card dept-card"><h3 class="sub-heading">' + esc(d.title) + "</h3>" +
      bulletList(d.bullets) + "</div>";
  }).join("");
}

function renderFeeTables(c) {
  var wrap = document.getElementById("feeTablesWrap");
  if (!isNonEmptyArray(c.feeTables)) {
    wrap.innerHTML = '<p class="empty-note">তথ্য যুক্ত করা হয়নি।</p>';
    return;
  }
  wrap.innerHTML = c.feeTables.map(function (t) {
    var head = (t.columns || []).map(function (col) {
      return "<th>" + esc(col) + "</th>";
    }).join("");
    var body = (t.rows || []).map(function (row, i) {
      var isTotal = String(row[0] || "").indexOf("সর্বমোট") === 0;
      var cells = row.map(function (cell) { return "<td>" + esc(cell) + "</td>"; }).join("");
      return '<tr' + (isTotal ? ' class="total-row"' : "") + ">" + cells + "</tr>";
    }).join("");
    return '<h3 class="table-title">' + esc(t.title) + "</h3>" +
      '<div class="table-scroll"><table class="fee-table"><thead><tr>' + head +
      "</tr></thead><tbody>" + body + "</tbody></table></div>";
  }).join("");
}

function renderContact(c) {
  var phones = document.getElementById("phonesList");
  if (isNonEmptyArray(c.phones)) {
    phones.innerHTML = c.phones.map(function (p) {
      var tel = String(p).replace(/[^0-9+]/g, "");
      return '<div class="contact-item"><a href="tel:' + esc(tel) + '">' + esc(p) + "</a></div>";
    }).join("");
  } else {
    phones.innerHTML = '<p class="empty-note">ফোন নম্বর যুক্ত করা হয়নি।</p>';
  }
  document.getElementById("contactAddress").textContent = c.address || "—";
  var fb = document.getElementById("facebookLink");
  if (c.facebookPage) {
    fb.innerHTML = '<a href="' + esc(c.facebookPage) + '" target="_blank" rel="noopener">ফেসবুক পেজ</a>';
  } else {
    fb.innerHTML = '<span class="empty-note">ফেসবুক পেজ যুক্ত করা হয়নি।</span>';
  }
  document.getElementById("meetingTime").textContent = c.meetingTime || "—";
}

function renderAll(c) {
  renderHeader(c);
  renderHome(c);
  renderLists(c);
  renderDepartments(c);
  renderFeeTables(c);
  renderContact(c);
}

/* ---------- View switching ---------- */
var MENU_VIEWS = ["goals", "features", "departments", "admission", "fees", "rules"];

function showView(name) {
  document.querySelectorAll(".view").forEach(function (v) {
    v.classList.toggle("active", v.getAttribute("data-view") === name);
  });
  document.querySelectorAll("[data-goto]").forEach(function (btn) {
    btn.classList.toggle("active", btn.getAttribute("data-goto") === name);
  });
  window.scrollTo(0, 0);
  var titles = {
    home: null, contact: null, more: null,
    goals: "লক্ষ্য ও উদ্দেশ্য", features: "শিক্ষা বৈশিষ্ট্য",
    departments: "বিভাগ সমূহ", admission: "ভর্তি তথ্য",
    fees: "বেতন ও ফি কাঠামো", rules: "ছাত্র ও অভিভাবকদের জ্ঞাতব্য"
  };
  var h = document.querySelector('[data-view="' + name + '"] .view-header h2');
  if (h && titles[name]) h.textContent = titles[name];
}

document.addEventListener("DOMContentLoaded", function () {
  renderAll(mergeContent(null));
  loadRemoteContent().then(function (remote) {
    if (remote) renderAll(mergeContent(remote));
  });
  document.querySelectorAll("[data-goto]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      showView(btn.getAttribute("data-goto"));
    });
  });
  document.querySelectorAll("[data-back]").forEach(function (btn) {
    btn.addEventListener("click", function () { showView("home"); });
  });
  showView("home");
});
