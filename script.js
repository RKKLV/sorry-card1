(function () {
  const loaderScreen = document.getElementById("loaderScreen");
  const loaderPercent = document.getElementById("loaderPercent");
  const loaderBar = document.getElementById("loaderBar");
  const letterScreen = document.getElementById("letterScreen");
  const letterBody = document.getElementById("letterBody");
  const replayBtn = document.getElementById("replayLetterBtn");

  const MESSAGE =
    "بدأ العدّ التنازلي لسنة بتطوي أيامها، وقبل لا تنتهي أبي أقولك يا جودي تدرين وش الغريب؟ إنّي كل ما حاولت أختار أجمل لحظة عشتها ألقى ذاكرتي تروح لك؛ حتى اللحظات اللي ما كنتِ فيها معي صارت حلوة لأن نهايتها كانت توصّلني لك. أنتي الصدفة اللي ما أشوفها صدفة، وكأن العمر كان يمشي فيني كل هالسنين وهو يعرف إن فيه قلب ما راح يهدأ إلا عندك.\n\n" +
    "وأنتي الرضا وفيك ارتضيت، وأنتي الشي اللي لو خيّروني بينه وبين كل احتمالات الحياة الحلوة باختارك وأنا بكامل يقيني.\n\n" +
    "جودي، أنا ما أحبك لأنك أجمل بنت شافتها عيوني وبس، أنا أحبك لأن عيوني من عرفتك صارت تشوف الجمال بطريقة ثانية. صرت أحب تفاصيلك اللي يمكن ما تنتبهين لها، أحب صوتك يوم تناديني رياني، وأحب حتى هدوءك اللي يخليني أشتاق لك وأنتي قدامي.\n\n" +
    "وأبيك تعرفين إنك مو مطالبة تكونين بأحسن حالاتك عشان أحبك، ولا مطالبة تسبقين خوفي عليك بابتسامة، ولا تخبّين تعبك عشان ما أثقل عليك؛ نو، أنا أبيك أنتي بكل حالاتك، بكل تناقضاتك، بكل دلعك وعنادك، حتى بالأيام اللي ما تعرفين فيها كيف تحبين نفسك.\n\n" +
    "وأقسم لك إن فيه أشياء بالدنيا تنشرى، وأشياء تنطلب، وأشياء تنصادف، وأنتي من الأشياء اللي أحمد اللّٰه إنه كتبها لي لأني لو قضيت عمري أدور عليك ما أضمن إني ألقى قلب يشبه قلبك.\n\n" +
    "وأما السنة الجديدة فما عندي أمنية أكبر من إني أشوفك فيها وأكون سبب في ضحكة ما تفارق وجهك الحلو، وأمان ما تحتاجين تتأكدين منه كل يوم.\n\n" +
    "وإذا سألتيني وش أبي من الأعوام الجاية؟ أبي يجي يوم ما أقول لك فيه كل عام وأنتي دلوعتي يا جودي، وأبي أقول لك كل عام وأنتي زوجتي وبيتنا وأيامنا ومع بنتنا نحد وأجمل ما صار من نصيب رياني.\n\n" +
    "جودي تدري لو للعمر باب أختار أدخله من جديد، بدخله ألف مرة بس بشرط واحد: إن كل الطرق تنتهي عندك.";

  let loaderRaf = null;
  let typingTimer = null;

  function clearTimers() {
    if (loaderRaf) cancelAnimationFrame(loaderRaf);
    if (typingTimer) clearTimeout(typingTimer);
  }

  function typeMessage(text, index = 0) {
  letterBody.textContent = text.slice(0, index);
  if (index >= text.length) return;

  const currentChar = text[index - 1];
  let delay = 75; // السرعة الأساسية (أبطأ من 22)

  if (currentChar === "،" || currentChar === "؛") delay = 180;
  if (currentChar === "." || currentChar === "؟" || currentChar === "!") delay = 320;
  if (currentChar === "\n") delay = 450;

  typingTimer = setTimeout(() => typeMessage(text, index + 1), delay);
}

  function startExperience() {
    if (bgMusic) {
  bgMusic.pause();
  bgMusic.currentTime = 0;
}
    clearTimers();
    letterScreen.classList.add("is-hidden");
    loaderScreen.classList.add("is-hidden");
    letterScreen.classList.remove("is-hidden");
    playLetterMusic();
    typeMessage(MESSAGE, 0);
    letterBody.textContent = "";
    loaderScreen.classList.remove("is-hidden", "is-leaving");
    loaderPercent.textContent = "0%";
    loaderBar.style.width = "0%";

    const duration = 2600;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const rawProgress = Math.min(1, elapsed / duration);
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

  const bgMusic = document.getElementById("bgMusic");
  const musicBtn = document.getElementById("musicBtn");
  let userPausedMusic = false;

  function setMusicButtonLabel(isPlaying) {
    if (!musicBtn) return;
    musicBtn.textContent = isPlaying ? "إيقاف الموسيقى" : "تشغيل الموسيقى";
  }

  function playLetterMusic() {
    if (!bgMusic || userPausedMusic) return;
    bgMusic.volume = 0;
    const promise = bgMusic.play();
    if (promise && typeof promise.then === "function") {
      promise
        .then(() => {
          setMusicButtonLabel(true);
          // تدرج ناعم في الصوت
          let v = 0;
          const fade = setInterval(() => {
            v = Math.min(0.75, v + 0.05);
            bgMusic.volume = v;
            if (v >= 0.75) clearInterval(fade);
          }, 120);
        })
        .catch(() => {
          // لو المتصفح منع التشغيل التلقائي، يشتغل مع أول لمسة للشاشة
          setMusicButtonLabel(false);
          const unlock = () => {
            if (userPausedMusic) return;
            bgMusic.play().then(() => setMusicButtonLabel(true)).catch(() => {});
            document.removeEventListener("pointerdown", unlock);
          };
          document.addEventListener("pointerdown", unlock, { once: true });
        });
    }
  }

  if (musicBtn && bgMusic) {
    musicBtn.addEventListener("click", () => {
      if (bgMusic.paused) {
        userPausedMusic = false;
        bgMusic.play().then(() => setMusicButtonLabel(true)).catch(() => {});
      } else {
        userPausedMusic = true;
        bgMusic.pause();
        setMusicButtonLabel(false);
      }
    });
  }
