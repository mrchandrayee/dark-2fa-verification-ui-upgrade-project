(() => {
  const toast = document.getElementById("toast");
  let toastTimer;
  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  const otpGroups = {};
  document.querySelectorAll(".otp").forEach(group => {
    const key = group.dataset.otp;
    const inputs = [...group.querySelectorAll("input")];
    otpGroups[key] = {group, inputs};
    inputs.forEach((input, index) => {
      input.addEventListener("input", () => {
        input.value = input.value.replace(/\D/g, "").slice(-1);
        input.classList.toggle("filled", Boolean(input.value));
        group.classList.remove("has-error");
        if (input.value && index < inputs.length - 1) inputs[index + 1].focus();
      });
      input.addEventListener("keydown", event => {
        if (event.key === "Backspace" && !input.value && index > 0) {
          inputs[index - 1].value = "";
          inputs[index - 1].classList.remove("filled");
          inputs[index - 1].focus();
        }
        if (event.key === "ArrowLeft" && index > 0) inputs[index - 1].focus();
        if (event.key === "ArrowRight" && index < inputs.length - 1) inputs[index + 1].focus();
        if (event.key === "Enter") verify(key);
      });
      input.addEventListener("paste", event => {
        event.preventDefault();
        const digits = (event.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 6);
        digits.split("").forEach((digit, i) => {
          inputs[i].value = digit;
          inputs[i].classList.toggle("filled", Boolean(digit));
        });
        inputs[Math.min(digits.length, 5)].focus();
      });
    });
  });

  function getCode(key) { return otpGroups[key].inputs.map(input => input.value).join(""); }
  function clearCode(key) {
    otpGroups[key].inputs.forEach(input => { input.value = ""; input.classList.remove("filled"); });
    otpGroups[key].inputs[0].focus();
  }
  function showError(key) {
    const group = otpGroups[key].group;
    group.classList.remove("has-error");
    void group.offsetWidth;
    group.classList.add("has-error");
    notify("Enter all 6 digits. Demo code: 123456.");
  }

  function verify(key) {
    const code = getCode(key);
    if (code.length !== 6) { showError(key); return; }
    if (code !== "123456") {
      otpGroups[key].group.classList.add("has-error");
      notify("Invalid verification code. Try 123456.");
      return;
    }
    if (key === "basic") {
      document.getElementById("basicResult").classList.add("show");
      document.querySelector('[data-verify="basic"]').textContent = "Verified";
      notify("Verification successful.");
    } else {
      const button = document.getElementById("premiumVerify");
      button.classList.add("is-loading");
      button.disabled = true;
      setTimeout(() => {
        document.getElementById("premiumSuccess").hidden = false;
        button.classList.remove("is-loading");
      }, 850);
    }
  }

  document.querySelector('[data-verify="basic"]').addEventListener("click", () => verify("basic"));
  document.getElementById("premiumVerify").addEventListener("click", () => verify("premium"));

  // Demo countdown and resend behaviour.
  let seconds = 30;
  const countdown = document.getElementById("countdown");
  const resend = document.querySelector('[data-resend="premium"]');
  function renderTimer() {
    countdown.textContent = `00:${String(seconds).padStart(2, "0")}`;
    resend.disabled = seconds > 0;
    if (seconds === 0) resend.textContent = "Resend code";
    else resend.textContent = "Resend available when timer ends";
  }
  renderTimer();
  const timerId = setInterval(() => {
    if (seconds > 0) seconds--;
    renderTimer();
    if (seconds === 0) clearInterval(timerId);
  }, 1000);

  document.querySelectorAll("[data-resend]").forEach(button => {
    button.addEventListener("click", () => {
      const key = button.dataset.resend;
      if (key === "premium" && button.disabled) return;
      clearCode(key);
      if (key === "premium") {
        seconds = 30;
        renderTimer();
        const interval = setInterval(() => {
          if (seconds > 0) seconds--;
          renderTimer();
          if (seconds === 0) clearInterval(interval);
        }, 1000);
      }
      notify("A new demo verification code is ready. Use 123456.");
    });
  });

  document.querySelectorAll("[data-method]").forEach(button => {
    button.addEventListener("click", () => {
      notify(button.dataset.method === "qr" ? "QR scan method selected (demo)." : "Text message method selected (demo).");
    });
  });
  document.querySelector(".back-btn").addEventListener("click", () => {
    clearCode("premium");
    notify("Back to verification code entry.");
  });
  document.querySelector(".success-done").addEventListener("click", () => {
    document.getElementById("premiumSuccess").hidden = true;
    clearCode("premium");
    document.getElementById("premiumVerify").disabled = false;
    notify("Dashboard action is a demo placeholder.");
  });
})();