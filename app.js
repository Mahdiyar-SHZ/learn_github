/* ============================================================
   GitLearn - Interactive Demo
   این فایل برای تمرین JS در حین آموزش Git هست
   ============================================================ */

const statusText = document.getElementById("statusText");
const startBtn = document.getElementById("startBtn");
const ctaBtn = document.getElementById("ctaBtn");
const commandsList = document.getElementById("commandsList");

/* --- پیام‌های آموزشی --- */
const messages = [
  "✅ مرحله ۱: git init — مخزن ساخته شد",
  "📝 مرحله ۲: git add — فایل‌ها stage شدن",
  "💾 مرحله ۳: git commit — تغییرات ثبت شد",
  "🌿 مرحله ۴: git branch — branch جدید ساختی",
  "🚀 مرحله ۵: git push — آماده‌ی pull request!",
];

let step = 0;

/* --- تابع اصلی دموی مرحله‌ای --- */
function runNextStep() {
  if (step < messages.length) {
    statusText.textContent = messages[step];
    step++;
  } else {
    statusText.textContent = "🎉 تبریک! مسیر Git رو کامل یاد گرفتی.";
    step = 0;
  }
}

/* --- رویدادها --- */
startBtn.addEventListener("click", runNextStep);
ctaBtn.addEventListener("click", runNextStep);

/* --- هایلایت کردن دستورات با کلیک --- */
commandsList.addEventListener("click", (e) => {
  const command = e.target.closest(".command");
  if (!command) return;

  const code = command.querySelector(".command__code").textContent;
  navigator.clipboard?.writeText(code).then(() => {
    const original = command.querySelector(".command__desc").textContent;
    const descEl = command.querySelector(".command__desc");
    descEl.textContent = "✅ کپی شد!";
    setTimeout(() => (descEl.textContent = original), 1200);
  });
});

/* --- Launcher کنسول برای آموزش --- */
console.log(
  "%c🚀 GitLearn پروژه آماده‌ی یادگیریه!",
  "color:#f78166;font-size:16px;font-weight:bold;",
);
console.log("مرحله بعدی: git init رو بزن و اولین commit خودت رو ثبت کن.");
