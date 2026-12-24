// paste your kit form url here: replace YOUR_FORM_ID with the number of your form
const KIT_FORM_URL = "https://app.kit.com/forms/YOUR_FORM_ID/subscriptions";

// true = show the success state without sending anything to kit
const DEMO_MODE = false;

const isDemo = DEMO_MODE || KIT_FORM_URL.includes("YOUR_FORM_ID");
if (isDemo) {
  console.info("year designer '27: demo mode is on. no emails are saved. add your form id to KIT_FORM_URL in script.js to go live.");
}

const TIMEOUT_MS = 15000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
const MESSAGES = {
  empty: "pop your email in first, then i can send it.",
  invalid: "that email doesn’t look quite right. can you check it?",
  offline: "you seem to be offline. reconnect and try again.",
  failed: "something went wrong and your email wasn’t saved. please try again in a moment.",
};

const signups = [...document.querySelectorAll("[data-signup]")];

function showSuccess(current) {
  for (const signup of signups) {
    signup.querySelector("[data-form]").hidden = true;
    signup.querySelector("[data-success]").hidden = false;
  }
  current.querySelector("[data-success]").focus({ preventScroll: true });
  current.scrollIntoView({ block: "nearest" });
}

// resolves to "success", "failed", "fallback" (kit can't be read from here)
// or a url, when kit wants the visitor to pass a spam check first
async function subscribe(form) {
  let response;
  try {
    response = await fetch(KIT_FORM_URL, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
      signal: AbortSignal.timeout?.(TIMEOUT_MS),
    });
  } catch (error) {
    return error.name === "TimeoutError" ? "failed" : "fallback";
  }

  if (!response.ok) return "failed";
  const data = await response.json().catch(() => ({}));
  if (data.status === "quarantined" && /^https:\/\//.test(data.url)) return data.url;
  return data.status === "failed" ? "failed" : "success";
}

function setUpForm(signup) {
  const form = signup.querySelector("[data-form]");
  const input = form.elements.email_address;
  const button = form.querySelector("[data-button]");
  const error = form.querySelector("[data-error]");
  const buttonText = button.textContent;
  let sending = false;

  const setError = (message) => {
    error.textContent = message;
    input.toggleAttribute("aria-invalid", false);
    if (message === MESSAGES.empty || message === MESSAGES.invalid) {
      input.setAttribute("aria-invalid", "true");
      input.focus();
    }
  };
  const setSending = (value) => {
    sending = value;
    button.textContent = value ? "sending..." : buttonText;
    button.setAttribute("aria-disabled", String(value));
  };

  form.noValidate = true; // use the messages above instead of the browser's
  if (!isDemo) form.action = KIT_FORM_URL;

  input.addEventListener("input", () => {
    if (error.textContent) setError("");
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending) return;

    input.value = input.value.trim();
    if (!input.value) return setError(MESSAGES.empty);
    if (!EMAIL_PATTERN.test(input.value)) return setError(MESSAGES.invalid);
    if (!isDemo && !navigator.onLine) return setError(MESSAGES.offline);

    setError("");
    setSending(true);

    if (isDemo) {
      await new Promise((resolve) => setTimeout(resolve, 900));
      return showSuccess(signup);
    }

    const result = await subscribe(form);
    if (result === "success") return showSuccess(signup);
    if (result === "fallback") return form.submit(); // plain form post, opens kit's own page
    if (result !== "failed") return window.location.assign(result);
    setSending(false);
    setError(MESSAGES.failed);
  });

  // if the visitor comes back from kit's page, the button works again
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) setSending(false);
  });
}

signups.forEach(setUpForm);

// shows assets/workbook-preview.png as soon as that file exists
const preview = document.querySelector("[data-preview]");
const picture = new Image();
picture.alt = "preview of the year designer ’27 workbook";
picture.onload = () => {
  preview.append(picture);
  preview.hidden = false;
};
picture.src = "assets/workbook-preview.png";
