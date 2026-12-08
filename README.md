# Dark 2FA Verification UI Upgrade

Runnable vanilla HTML/CSS/JavaScript recreation of the uploaded 13.5-second video titled **DARK 2FA VERIFICATION UI UPGRADE**.

## Video UI
The video compares a Basic 2FA UI with a Premium 2FA UI.

### Basic 2FA UI
- Shield/lock icon
- Two-Factor Authentication heading and instruction
- Six separate OTP inputs
- Blue Verify button
- Resend link
- Green Verified state and Verification Successful message

### Premium 2FA UI
- Dark navy security card with back control and SECURE label
- Glowing blue/purple security icon
- Six outlined OTP inputs
- Code expiry countdown
- Gradient Verify & Continue button
- Alternative methods: Scan QR Code and Text Message
- Premium success state with green check circle

## Readable source code transcribed from the video

HTML fragment visible in the video:
```html
<div class="auth-card premium-card">
  <div class="premium-default-view">
    <div class="card-top"></div>
    <div class="premium-security">
      <div class="security-badge"></div>
    </div>
    <div class="otp-container premium-otp">
      <input type="text" maxlength="1"
             inputmode="numeric" aria-label="Digit 1">
    </div>
    <div class="timer">
      <strong>00:<span id="countdown">06</span></strong>
    </div>
    <div class="resend-wrapper"></div>
    <button class="verify-btn premium-verify">
      <span class="verify-text">Verify &amp; Continue</span>
      <i class="fa-solid fa-arrow-right"></i>
      <span class="loader"></span>
    </button>
    <div class="alternative"></div>
    <div class="alternative-methods"></div>
  </div>
  <div class="premium-success-view"></div>
</div>
```

CSS fragments legible in the video:
```css
.premium-otp { display: flex; gap: 10px; }

.premium-otp input {
  border: 1px solid #354261;
  background: #151e33;
  color: white;
}

.premium-otp input:focus {
  border-color: #6482ff;
  background: #1b2742;
  animation: otpFocus .35s cubic-bezier(.22, .8, .3, 1);
}

.premium-otp input.premium-error {
  animation: otpError .45s ease;
}

.premium-verify {
  background: linear-gradient(105deg,
    #08b9e9, #3869ff 55%, #8245f5);
}

.alternative-methods button:hover {
  border-color: #6574e9;
  background: #202b49;
  box-shadow: 0 0 15px rgba(91, 105, 255, .12);
}

.success-circle {
  background: linear-gradient(145deg, #24e6a0, #0eaa72);
}
```

Readable JavaScript fragment:
```js
premiumVerify.addEventListener("click", () => {
  const code = [...premiumInputs].map(input => input.value).join("");
  if (code.length !== 6) {
    premiumInputs.forEach(input => input.classList.add("premium-error"));
    return;
  }
  premiumVerify.classList.add("is-loading");
  setTimeout(() => {
    premiumCard.classList.add("success-state");
  }, 1400);
});
```

The source panels are small, so the fragments above are transcriptions of the readable portions; remaining code is reconstructed to make the project runnable.

## Working interactions
- Six-digit OTP entry with auto-advance.
- Backspace and arrow-key navigation.
- Paste a full six-digit code into the OTP fields.
- Input validation and error animation.
- Demo verification and success states.
- Premium countdown and resend interaction.
- Alternative QR and SMS method selection feedback.
- Responsive layout and reduced-motion support.

**Demo OTP:** `123456`

## Project structure
```text
dark-2fa-verification-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Run locally
Open `index.html` directly, or run:
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000.

## Limitations
This is a front-end interaction demo only. OTP verification is simulated with the demo code `123456`; no authenticator provider, SMS gateway, backend, account session, or real 2FA security is connected. QR and SMS buttons show demo feedback only.
