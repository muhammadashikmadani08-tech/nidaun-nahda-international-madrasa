/* Admin dashboard for Nidaun Nahda International Madrasa.
 * Google sign-in via Firebase Auth; only the authorised email below may
 * edit. Content is stored as ONE document: Firestore `site/content`.
 * If Firebase is not configured yet, the page shows a setup-pending
 * message instead of crashing. No Firestore orderBy is used anywhere. */

var ADMIN_EMAIL = "muhammadashikmadani08@gmail.com";

/* Default content mirrors js/app.js so the forms work even before any
 * document exists in Firestore. Keep the two in sync when adding fields. */
var ADMIN_DEFAULTS = {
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
    { title: "নূরানী বিভাগ", bullets: ["শিশু শ্রেণি থেকে প্রাথমিক পর্যায়ের শিক্ষার্থীদের জন্য।", "নূরানী পদ্ধতিতে কুরআন শিক্ষা ও প্রয়োজনীয় মাসআলা-মাসায়েল শেখানো হয়।"] },
    { title: "নাযেরা বিভাগ", bullets: ["সহিহ-শুদ্ধভাবে কুরআন তেলাওয়াত শেখানো হয়।", "তাজবীদসহ নাযেরা পাঠের অনুশীলন করানো হয়।"] },
    { title: "হিফযুল কুরআন বিভাগ", bullets: ["পূর্ণ কুরআন হিফয করার জন্য ধারাবাহিক পাঠদান করা হয়।", "নিয়মিত শবীনা ও পরীক্ষার মাধ্যমে অগ্রগতি যাচাই করা হয়।"] },
    { title: "কিতাব বিভাগ", bullets: ["ক্রমান্বয়ে কিতাবি পাঠদানের ব্যবস্থা রয়েছে।", "কুরআন ও সুন্নাহভিত্তিক জীবন গঠনের প্রশিক্ষণ দেওয়া হয়।"] }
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
      rows: [["ভর্তি ফরম", "—", "—"], ["ভর্তি ফি", "—", "—"], ["সর্বমোট", "—", "—"]]
    },
    {
      title: "মাসিক বেতন ও আবাসন ফি",
      columns: ["সুবিধাসমূহ", "আবাসিক", "ডে-কেয়ার", "ডে-নাইট", "অনাবাসিক"],
      rows: [["সাধারণ", "—", "—", "—", "—"]]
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

function firebaseIsConfigured() {
  var cfg = window.NIDAUN_FIREBASE_CONFIG;
  return !!(cfg && cfg.apiKey && String(cfg.apiKey).indexOf("YOUR_") !== 0);
}

function linesToArray(text) {
  return String(text || "").split("\n").map(function (l) { return l.trim(); })
    .filter(function (l) { return l.length > 0; });
}
function arrayToLines(arr) {
  return (arr || []).join("\n");
}

var db = null;
var currentContent = null;

function setStatus(msg, ok) {
  var el = document.getElementById("saveStatus");
  el.textContent = msg;
  el.className = "status-msg " + (ok === true ? "ok" : ok === false ? "err" : "");
}

function textField(key, label, hint) {
  return '<div class="field"><label>' + esc(label) + '</label>' +
    '<input type="text" data-key="' + key + '" value="' + esc(currentContent[key] || "") + '">' +
    (hint ? '<p class="hint">' + esc(hint) + "</p>" : "") + "</div>";
}

function listField(key, label, hint) {
  return '<div class="field"><label>' + esc(label) + '</label>' +
    '<textarea data-key="' + key + '">' + esc(arrayToLines(currentContent[key])) + "</textarea>" +
    (hint ? '<p class="hint">' + esc(hint) + "</p>" : "") + "</div>";
}

function deptBlock(d, idx) {
  return '<div class="editor-block dept-block">' +
    '<div class="field"><label>বিভাগের নাম</label>' +
    '<input type="text" class="dept-title" value="' + esc(d.title || "") + '"></div>' +
    '<div class="field"><label>বিবরণ (প্রতি লাইনে একটি পয়েন্ট)</label>' +
    '<textarea class="dept-bullets">' + esc(arrayToLines(d.bullets)) + "</textarea></div>" +
    '<button type="button" class="btn danger remove-block">বিভাগটি মুছুন</button></div>';
}

function feeBlock(t) {
  var rowsText = (t.rows || []).map(function (r) { return r.join(" | "); }).join("\n");
  return '<div class="editor-block fee-block">' +
    '<div class="field"><label>টেবিলের শিরোনাম</label>' +
    '<input type="text" class="fee-title" value="' + esc(t.title || "") + '"></div>' +
    '<div class="field"><label>কলাম ( | দিয়ে আলাদা করুন)</label>' +
    '<input type="text" class="fee-columns" value="' + esc((t.columns || []).join(" | ")) + '"></div>' +
    '<div class="field"><label>সারি (প্রতি লাইনে একটি সারি, | দিয়ে ঘর আলাদা করুন)</label>' +
    '<textarea class="fee-rows">' + esc(rowsText) + "</textarea></div>" +
    '<button type="button" class="btn danger remove-block">টেবিলটি মুছুন</button></div>';
}

function buildForms() {
  var c = currentContent;
  var html = "";

  html += '<fieldset><legend>সাধারণ তথ্য</legend>';
  html += textField("nameBn", "মাদরাসার নাম (বাংলা)");
  html += textField("nameEn", "মাদরাসার নাম (ইংরেজি)");
  html += textField("tagline", "ট্যাগলাইন");
  html += textField("established", "প্রতিষ্ঠাকাল", "যেমন: ২০০০ইং। খালি রাখলে হোম পাতায় “—” দেখাবে।");
  html += textField("regNo", "রেজিস্ট্রেশন নম্বর");
  html += textField("address", "ঠিকানা");
  html += textField("locationShort", "সংক্ষিপ্ত অবস্থান", "হেডারের পিল বারে দেখাবে, যেমন: উত্তরা, ঢাকা।");
  html += textField("noticeText", "নোটিশ (খালি রাখলে হোম পাতায় দেখাবে না)");
  html += textField("logoUrl", "লোগোর ছবির লিংক (URL)", "খালি রাখলে সাধারণ মসজিদের প্রতীক দেখাবে।");
  html += textField("heroImageUrl", "হোম পাতার বড় ছবির লিংক (URL)", "খালি রাখলে কোনো ছবি দেখাবে না।");
  html += "</fieldset>";

  html += "<fieldset><legend>সংক্ষিপ্ত পরিচিতি ও আমাদের কথা</legend>";
  html += textField("introSlogan", "পরিচিতির পাশের লেখা (মসজিদের ছবির নিচের খালি জায়গায়)");
  html += listField("introFacts", "পরিচিতির তথ্য (প্রতি লাইনে একটি)", "প্রতিষ্ঠাকাল, রেজি. নম্বর ও ঠিকানা আলাদা ঘরে লিখুন; এখানে বাড়তি তথ্য লিখুন।");
  html += listField("aboutParagraphs", "আমাদের কথা (প্রতি লাইনে একটি অনুচ্ছেদ)");
  html += "</fieldset>";

  html += "<fieldset><legend>লক্ষ্য ও উদ্দেশ্য / শিক্ষা বৈশিষ্ট্য</legend>";
  html += listField("goals", "লক্ষ্য ও উদ্দেশ্য (প্রতি লাইনে একটি)");
  html += listField("features", "শিক্ষা বৈশিষ্ট্য (প্রতি লাইনে একটি)");
  html += "</fieldset>";

  html += '<fieldset><legend>বিভাগ সমূহ</legend><div id="deptEditor">';
  html += (c.departments || []).map(deptBlock).join("");
  html += '</div><button type="button" class="btn secondary" id="addDeptBtn">বিভাগ যোগ করুন</button></fieldset>';

  html += "<fieldset><legend>ভর্তি তথ্য</legend>";
  html += listField("admissionProcess", "ভর্তি প্রক্রিয়া (প্রতি লাইনে একটি অনুচ্ছেদ)");
  html += listField("admissionBullets", "ভর্তির নিয়ম (প্রতি লাইনে একটি)");
  html += listField("admissionDocs", "ভর্তি ফরমের সাথে যা লাগবে (প্রতি লাইনে একটি)");
  html += textField("uniform", "ইউনিফর্ম");
  html += "</fieldset>";

  html += '<fieldset><legend>খরচের তালিকা (টেবিল)</legend><div id="feeEditor">';
  html += (c.feeTables || []).map(feeBlock).join("");
  html += '</div><button type="button" class="btn secondary" id="addFeeBtn">টেবিল যোগ করুন</button></fieldset>';

  html += "<fieldset><legend>ছাত্র ও অভিভাবকদের জ্ঞাতব্য</legend>";
  html += listField("studentRules", "ছাত্রের জ্ঞাতব্য (প্রতি লাইনে একটি)");
  html += listField("guardianRules", "অভিভাবকদের জ্ঞাতব্য (প্রতি লাইনে একটি)");
  html += "</fieldset>";

  html += "<fieldset><legend>যোগাযোগ</legend>";
  html += listField("phones", "ফোন নম্বর (প্রতি লাইনে একটি)");
  html += textField("facebookPage", "ফেসবুক পেজের লিংক (URL)");
  html += textField("contactEmail", "ইমেইল ঠিকানা");
  html += textField("meetingTime", "সাক্ষাতের সময়");
  html += "</fieldset>";

  document.getElementById("formFields").innerHTML = html;

  document.getElementById("addDeptBtn").addEventListener("click", function () {
    var wrap = document.getElementById("deptEditor");
    var div = document.createElement("div");
    div.innerHTML = deptBlock({ title: "", bullets: [] });
    wrap.appendChild(div.firstChild);
  });
  document.getElementById("addFeeBtn").addEventListener("click", function () {
    var wrap = document.getElementById("feeEditor");
    var div = document.createElement("div");
    div.innerHTML = feeBlock({ title: "", columns: [], rows: [] });
    wrap.appendChild(div.firstChild);
  });
  document.querySelectorAll(".remove-block").forEach(function (btn) {
    btn.addEventListener("click", function () { btn.closest(".editor-block").remove(); });
  });
  // Rebind remove buttons added later (event delegation on the form).
  document.getElementById("adminForm").addEventListener("click", function (e) {
    if (e.target && e.target.classList.contains("remove-block")) {
      e.target.closest(".editor-block").remove();
    }
  });
}

function collectContent() {
  var out = JSON.parse(JSON.stringify(ADMIN_DEFAULTS));
  document.querySelectorAll("#formFields [data-key]").forEach(function (el) {
    var key = el.getAttribute("data-key");
    if (el.tagName === "TEXTAREA") out[key] = linesToArray(el.value);
    else out[key] = el.value.trim();
  });
  out.departments = [];
  document.querySelectorAll(".dept-block").forEach(function (block) {
    var title = block.querySelector(".dept-title").value.trim();
    if (!title) return;
    out.departments.push({
      title: title,
      bullets: linesToArray(block.querySelector(".dept-bullets").value)
    });
  });
  out.feeTables = [];
  document.querySelectorAll(".fee-block").forEach(function (block) {
    var title = block.querySelector(".fee-title").value.trim();
    if (!title) return;
    var columns = block.querySelector(".fee-columns").value.split("|")
      .map(function (s) { return s.trim(); }).filter(Boolean);
    var rows = linesToArray(block.querySelector(".fee-rows").value)
      .map(function (line) {
        return line.split("|").map(function (s) { return s.trim(); });
      }).filter(function (r) { return r.length > 0; });
    out.feeTables.push({ title: title, columns: columns, rows: rows });
  });
  return out;
}

function mergeWithDefaults(remote) {
  var out = JSON.parse(JSON.stringify(ADMIN_DEFAULTS));
  if (!remote || typeof remote !== "object") return out;
  Object.keys(ADMIN_DEFAULTS).forEach(function (key) {
    var val = remote[key];
    if (val === undefined || val === null) return;
    if (Array.isArray(ADMIN_DEFAULTS[key])) {
      if (Array.isArray(val)) out[key] = val;
    } else if (typeof val === typeof ADMIN_DEFAULTS[key]) {
      out[key] = val;
    }
  });
  return out;
}

function showForms() {
  document.getElementById("adminForm").style.display = "block";
  document.getElementById("deniedArea").style.display = "none";
  buildForms();
}

function loadAndShowForms() {
  setStatus("তথ্য লোড করা হচ্ছে…", null);
  db.doc("site/content").get().then(function (snap) {
    currentContent = mergeWithDefaults(snap.exists ? snap.data() : null);
    showForms();
    setStatus("", null);
  }).catch(function (err) {
    setStatus("তথ্য লোড করা যায়নি: " + (err && err.message ? err.message : err), false);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  var authStatus = document.getElementById("authStatus");
  var signInBtn = document.getElementById("signInBtn");
  var signOutBtn = document.getElementById("signOutBtn");

  if (!firebaseIsConfigured() || typeof firebase === "undefined") {
    document.getElementById("setupNotice").style.display = "block";
    authStatus.textContent = "Firebase সেটআপ হয়নি — লগইন এখন বন্ধ আছে।";
    currentContent = JSON.parse(JSON.stringify(ADMIN_DEFAULTS));
    showForms();
    document.getElementById("saveBtn").disabled = true;
    setStatus("Firebase কনফিগারেশন বসানো হলে সংরক্ষণ চালু হবে।", false);
    return;
  }

  try {
    if (!firebase.apps || firebase.apps.length === 0) {
      firebase.initializeApp(window.NIDAUN_FIREBASE_CONFIG);
    }
    db = firebase.firestore();
  } catch (e) {
    document.getElementById("setupNotice").style.display = "block";
    authStatus.textContent = "Firebase চালু করা যায়নি। কনফিগারেশন যাচাই করুন।";
    return;
  }

  var auth = firebase.auth();
  signInBtn.addEventListener("click", function () {
    var provider = new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(provider).catch(function (err) {
      setStatus("লগইন করা যায়নি: " + (err && err.message ? err.message : err), false);
    });
  });
  signOutBtn.addEventListener("click", function () { auth.signOut(); });

  auth.onAuthStateChanged(function (user) {
    if (!user) {
      authStatus.textContent = "লগইন করা হয়নি।";
      signInBtn.style.display = "inline-block";
      signOutBtn.style.display = "none";
      document.getElementById("adminForm").style.display = "none";
      document.getElementById("deniedArea").style.display = "none";
      return;
    }
    signInBtn.style.display = "none";
    signOutBtn.style.display = "inline-block";
    if (user.email !== ADMIN_EMAIL) {
      authStatus.textContent = "লগইন: " + user.email;
      document.getElementById("deniedArea").style.display = "block";
      document.getElementById("adminForm").style.display = "none";
      return;
    }
    authStatus.textContent = "লগইন: " + user.email + " (অ্যাডমিন)";
    loadAndShowForms();
  });

  document.getElementById("adminForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var user = firebase.auth().currentUser;
    if (!user || user.email !== ADMIN_EMAIL) {
      setStatus("শুধুমাত্র অনুমোদিত অ্যাডমিন সংরক্ষণ করতে পারবেন।", false);
      return;
    }
    var data = collectContent();
    setStatus("সংরক্ষণ করা হচ্ছে…", null);
    db.doc("site/content").set(data, { merge: true }).then(function () {
      currentContent = data;
      setStatus("সংরক্ষণ হয়েছে। ওয়েবসাইটে নতুন তথ্য দেখা যাবে।", true);
    }).catch(function (err) {
      setStatus("সংরক্ষণ করা যায়নি: " + (err && err.message ? err.message : err), false);
    });
  });

  document.getElementById("reloadBtn").addEventListener("click", function () {
    loadAndShowForms();
  });
});
