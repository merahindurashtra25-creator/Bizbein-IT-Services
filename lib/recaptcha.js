export async function verifyRecaptcha(token) {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    return { ok: true, skipped: true };
  }
  if (!token) {
    return { ok: false, error: "Please complete the reCAPTCHA verification." };
  }

  try {
    const body = new URLSearchParams({ secret, response: token });
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
    const data = await res.json();
    if (!data.success) {
      return { ok: false, error: "reCAPTCHA verification failed. Please try again." };
    }
    return { ok: true, score: data.score };
  } catch {
    return { ok: false, error: "Unable to verify reCAPTCHA." };
  }
}
