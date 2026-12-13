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
  address: "কোনাখোলা, পেট্রোল পাম্পের বিপরীতে, কেরানীগঞ্জ, ঢাকা-১৩১০",
  locationShort: "কেরানীগঞ্জ, ঢাকা",
  introSlogan: "কুরআন, সুন্নাহ, নৈতিক ও আধুনিক জ্ঞানের সমন্বয়ে গড়ে উঠুক আলোকিত প্রজন্ম।",
  introFacts: [
    "মেয়েদের শাখায় পাঠদান করেন শুধুই (নারী) উস্তাযাগণ,",
    "প্লে থেকে ৫ন শ্রেণী ওয়ান আওয়ার মাকতাব (স্কুল এর শিক্ষার্থীদের জন্য),",
    "মেয়ে শাখা, নাযিরা-হিফজ বিভাগ মাদানী নিসাব ও NCTB পাঠ্যক্রমের সমন্বিত,",
    "কিতাব বিভাগ ১ম বর্ষ থেকে ৫ম বর্ষ পর্যাক্রমে দারুল হাদিস",
    "ডিপ্লোমা ইন ইসলামিক শরী'আহ ফরযে আইন কোর্স,"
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
    "আবাসিক, অনাবাসিক, ও ফুলটাইম কেয়ার ব্যবস্থা।",
    "প্রহার নয় হেসে খেলে কৌশলে আমরা পড়াতে ভালবাসি।",
    "উস্তাযা/উস্তাযদের নিবিড় তত্ত্বাবধানে যে কোন সময় যে কোন শিক্ষার্থী ক্লাসের পড়া পুনরায় বুঝে নিতে পারে;",
    "কওমি মাদ্রাসা ও ন্যাশনাল কারিকুলামের সমন্বিত সিলেবাস।",
    "সেমিস্টার পরীক্ষা ছাড়াও সাপ্তাহিক ও মাসিক পরীক্ষার বিশেষ ব্যবস্থা।",
    "শিক্ষার্থীদের পড়া হৃদয়ঙ্গমের জন্য তাকরার/গ্রুপস্টাডি বাধ্যতামূলক।",
    "আমাদের রয়েছে প্রতিটি বিষয়ের উপর বিশেষত্ব অর্জনকারী উস্তায/উস্তাযা।",
    "আখলাকের উন্নয়ন ও মানবীয় গুণাবলী বিকাশের পরিবেশ নিশ্চিত করা।",
    "পাঠের পাশাপাশি প্রতিভা বিকাশের লক্ষ্যে সুস্থ বিনোদন ও ইসলামী সাংস্কৃতিক চর্চার ব্যবস্থা।",
    "ব্যক্তিগত, পারিবারিক ও সামাজিক জীবনে আচার-আচারণ মানবীয় মূল্যবোধ ও অনুভূতির পরিচর্যা; দৃঢ় মনোবল, আত্মা-মর্যাদাবোধ ও আদর্শ ব্যক্তিত্ব গঠনের পাশাপাশি সেবা ও দাওয়ার মনোভাব সৃষ্টি;",
    "নিদাউন নাহদার উস্তায/উস্তাযাগণ, পরিচালক, কমিটি ও উপদেষ্টা পরিষদে রয়েছেন মাদরাসা, কলেজ, বিশ্ববিদ্যালয় সহ বিভিন্ন ক্ষেত্র ও পেশার অভিজ্ঞ ব্যক্তিবর্গ।",
    "সাহিত্য চর্চা ও নিজেকে কলম যোদ্ধা হিসেবে গড়ে তুলতে আমাদের থাকবে লেখালেখির ব্যবস্থা।",
    "শিক্ষার পাশাপাশি কম্পিউটার, সেলাই মেশিন, গার্হস্থ্য ও কুঠির শিল্প সহ বিভিন্ন বিষয়ে বিশেষ প্রশিক্ষণ।",
    "শিক্ষার্থীদের বিতার্কিক, যোগ্য উপস্থাপক ও ইসলামী স্কলার হিসেবে গড়ে তুলতে এক অনন্য ব্যবস্থা।",
    "শিক্ষার্থীদের মেধাবিকাশ ও মনোনজগতের দ্বার খুলতে বাৎসরিক শিক্ষা সফর, পিঠা এবং মৌসুমী ফল উৎসব ব্যবস্থা।",
    "শিক্ষার্থীদের নিরাপত্তার জন্য আমাদের রয়েছে সর্বোচ্চ সিকিউরিটি ব্যবস্থা।",
    "শিক্ষার্থীদেরকে মানসম্মত পরিবেশ প্রদানে ও স্বাস্থ্যকর খাবার পরিবেশনে আলাদা ক্যান্টিন ব্যবস্থা।",
    "মহিলা অভিভাবিকাদের জন্য রয়েছে সম্পূর্ণ নারী স্টাফ দ্বারা নিয়ন্ত্রিত আলাদা অফিসকক্ষ।",
    "অভিভাবকদের জন্য থাকবে শিক্ষার বিশেষ ব্যবস্থা।",
    "আরবী, ইংরেজী ভাষা শিক্ষার জন্য বিশেষ ভাষা শিক্ষা ক্লাস।"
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
  admissionProcess: [
    "কিন্ডারগার্টেন শাখায় নভেম্বর থেকে আবেদন শুরু ও ডিসেম্বর মাসের মধ্যে ভর্তি কার্যক্রম সম্পন্ন করে পরবর্তী বছরের জানুয়ারী মাস থেকে পাঠদান কার্যক্রম চালু হয়। অন্যান বিভাগে আরবী মাস হিসেবে রমজান থেকে ১০ শাওয়াল পর্যন্ত। হিফজ বিভাগে উভয় সময় ভর্তি কার্যক্রম সম্পন্ন করা যায়।"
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
  phones: ["01877406663", "01601009221"],
  facebookPage: "",
  contactEmail: "nidaunnahda@gmail.com",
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

  var strip = document.getElementById("topStrip");
  if (strip) {
    var parts = [];
    (c.phones || []).forEach(function (p) {
      var tel = String(p).replace(/[^0-9+]/g, "");
      parts.push('<span>ফোন: <a href="tel:' + esc(tel) + '">' + esc(p) + "</a></span>");
    });
    if (c.facebookPage) {
      parts.push('<span><a href="' + esc(c.facebookPage) + '" target="_blank" rel="noopener">ফেসবুক পেজ</a></span>');
    }
    strip.innerHTML = parts.join("");
  }

  renderSlider(c);
  document.title = c.nameBn;
}

var sliderIndex = 0;

function renderSlider(c) {
  var track = document.getElementById("sliderSlides");
  var dots = document.getElementById("sliderDots");
  if (!track) return;
  var slides = [];
  if (c.heroImageUrl) {
    slides.push('<div class="slide has-photo"><img src="' + esc(c.heroImageUrl) + '" alt=""></div>');
  }
  slides.push(
    '<div class="slide"><span class="slide-tag">' + esc(c.nameBn) + "</span><h3>" +
    esc(c.introSlogan || c.tagline || "") + "</h3><p>" + esc(c.tagline || "") + "</p></div>"
  );
  var firstFact = (c.introFacts || [])[0] || "";
  if (firstFact) {
    slides.push('<div class="slide"><span class="slide-tag">সংক্ষিপ্ত পরিচিতি</span><h3>' +
      esc(firstFact) + "</h3></div>");
  }
  var adm = (c.admissionProcess || [])[0] || "";
  if (adm) {
    slides.push('<div class="slide"><span class="slide-tag">ভর্তি তথ্য</span><h3>' +
      esc(adm.slice(0, 160)) + "</h3></div>");
  }
  track.innerHTML = slides.join("");
  sliderIndex = 0;
  if (dots) {
    dots.innerHTML = slides.map(function (_, i) {
      return '<button type="button" data-slide="' + i + '" aria-label="স্লাইড ' + (i + 1) + '"></button>';
    }).join("");
    dots.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () { goSlide(parseInt(b.getAttribute("data-slide"), 10)); });
    });
  }
  goSlide(0);
}

function goSlide(i) {
  var track = document.getElementById("sliderSlides");
  var dots = document.getElementById("sliderDots");
  if (!track) return;
  var count = track.children.length;
  if (!count) return;
  sliderIndex = ((i % count) + count) % count;
  track.style.transform = "translateX(-" + (sliderIndex * 100) + "%)";
  if (dots) {
    dots.querySelectorAll("button").forEach(function (b, j) {
      b.classList.toggle("on", j === sliderIndex);
    });
  }
}

function renderHome(c) {
  document.getElementById("introSlogan").textContent = c.introSlogan || "";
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

  var why = document.getElementById("whyHeading");
  if (why) why.textContent = "কেন " + c.nameBn;

  var featWrap = document.getElementById("homeFeatures");
  if (featWrap) {
    featWrap.innerHTML = isNonEmptyArray(c.features)
      ? c.features.map(function (f, i) {
          var num = ("0" + (i + 1)).slice(-2);
          var text = String(f);
          var head = text.length > 90 ? text.slice(0, 90) + "…" : text;
          return '<article class="feature-card"><div class="feature-num">' + num + "</div><h3>" +
            esc(head) + "</h3>" +
            (text.length > 90 ? "<p>" + esc(text) + "</p>" : "") +
            '<button type="button" class="more-link" data-goto="features">আরও দেখুন ›</button></article>';
        }).join("")
      : '<p class="empty-note">তথ্য যুক্ত করা হয়নি।</p>';
    featWrap.querySelectorAll("[data-goto]").forEach(function (btn) {
      btn.addEventListener("click", function () { showView(btn.getAttribute("data-goto")); });
    });
  }

  // Facilities: only facts already supplied in the features list — no new claims.
  var facWrap = document.getElementById("homeFacilities");
  if (facWrap) {
    var picks = [
      { title: "আবাসিক ও ডে-কেয়ার ব্যবস্থা", idx: 0 },
      { title: "নিরাপত্তা ব্যবস্থা", idx: 15 },
      { title: "ক্যান্টিন ব্যবস্থা", idx: 16 },
      { title: "অভিভাবকদের জন্য আলাদা অফিসকক্ষ", idx: 17 }
    ];
    facWrap.innerHTML = picks.map(function (p) {
      var text = (c.features || [])[p.idx] || "";
      return '<article class="facility-card"><h3>' + esc(p.title) + "</h3><p>" +
        (text ? esc(text) : "তথ্য যুক্ত করা হয়নি।") + "</p></article>";
    }).join("");
  }

  var homeContact = document.getElementById("homeContact");
  if (homeContact) {
    var bits = [];
    (c.phones || []).forEach(function (p) {
      var tel = String(p).replace(/[^0-9+]/g, "");
      bits.push('<div class="contact-item"><a href="tel:' + esc(tel) + '">' + esc(p) + "</a></div>");
    });
    if (c.address) bits.push('<div class="contact-item">' + esc(c.address) + "</div>");
    homeContact.innerHTML = bits.length
      ? bits.join("")
      : '<p class="empty-note">ফোন নম্বর ও ঠিকানা যুক্ত করা হয়নি।</p>';
  }
}

function renderLists(c) {
  document.getElementById("goalsList").innerHTML = bulletList(c.goals);
  document.getElementById("featuresList").innerHTML = bulletList(c.features);
  document.getElementById("admissionProcessText").innerHTML =
    isNonEmptyArray(c.admissionProcess)
      ? c.admissionProcess.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("")
      : '<p class="empty-note">তথ্য যুক্ত করা হয়নি।</p>';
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
  if (c.contactEmail) {
    fb.innerHTML += '<br><a href="mailto:' + esc(c.contactEmail) + '">' + esc(c.contactEmail) + "</a>";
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
  var prev = document.getElementById("slidePrev");
  var next = document.getElementById("slideNext");
  if (prev) prev.addEventListener("click", function () { goSlide(sliderIndex - 1); });
  if (next) next.addEventListener("click", function () { goSlide(sliderIndex + 1); });
  showView("home");
});
