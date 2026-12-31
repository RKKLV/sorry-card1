(function () {
  const loaderScreen = document.getElementById("loaderScreen");
  const loaderPercent = document.getElementById("loaderPercent");
  const loaderBar = document.getElementById("loaderBar");
  const letterScreen = document.getElementById("letterScreen");
  const letterBody = document.getElementById("letterBody");
  const replayBtn = document.getElementById("replayLetterBtn");

  // غيّر نص الرسالة هنا إلى كلامك الخاص
  const MESSAGE =
    "تنتهي هذه السنة وتبقى التفاصيل الصغيرة اللي عشناها هي الأصدق.\n" +
    "كل ضحكة عابرة، وكل حديث طال بلا موعد، صارت علامة دافئة في الذاكرة.\n" +
    "أتمنى للسنة الجديدة أن تحمل لك طمأنينة أعمق وأياماً تشبه قلبك.";

  let loaderRaf = null;
  let typingTimer = null;

  function clearTimers() {
    if (loaderRaf) cancelAnimationFrame(loaderRaf);
    if (typingTimer) clearTimeout(typingTimer);
  }

  function typeMessage(text, index = 0) {
    letterBody.textContent = text.slice(0, index);
    if (index >= text.length) return;
    typingTimer = setTimeout(() => typeMessage(text, index + 1), 24);
  }

  function startExperience() {
    clearTimers();
    letterScreen.classList.add("is-hidden");
    letterBody.textContent = "";
    loaderScreen.classList.remove("is-hidden", "is-leaving");
    loaderPercent.textContent = "0%";
    loaderBar.style.width = "0%";

    const duration = 2600; // مدة التحميل من 0 إلى 100% بالمللي ثانية
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const rawProgress = Math.min(1, elapsed / duration);
      // تدرج ناعم يبطئ قليلاً قرب النهاية
      const eased = 1 - Math.pow(1 - rawProgress, 1.45);
      const pct = Math.round(eased * 100);

      loaderPercent.textContent = `${pct}%`;
      loaderBar.style.width = `${pct}%`;

      if (rawProgress < 1) {
        loaderRaf = requestAnimationFrame(tick);
      } else {
        loaderPercent.textContent = "100%";
        loaderBar.style.width = "100%";
        setTimeout(() => {
          loaderScreen.classList.add("is-leaving");
          setTimeout(() => {
            loaderScreen.classList.add("is-hidden");
            letterScreen.classList.remove("is-hidden");
            typeMessage(MESSAGE, 0);
          }, 550);
        }, 280);
      }
    }

    loaderRaf = requestAnimationFrame(tick);
  }

  replayBtn.addEventListener("click", startExperience);
  startExperience();
})();
