// Thin helper around the Razorpay Checkout script tag loaded in index.html
// (<script src="https://checkout.razorpay.com/v1/checkout.js">). Handles the
// (rare) case where this module runs before that script has finished loading.

export function loadRazorpay(): Promise<Window["Razorpay"]> {
  if (typeof window !== "undefined" && window.Razorpay) {
    return Promise.resolve(window.Razorpay);
  }

  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );

    const onLoad = () => {
      if (window.Razorpay) resolve(window.Razorpay);
      else reject(new Error("Razorpay checkout script failed to initialize."));
    };

    if (existing) {
      existing.addEventListener("load", onLoad, { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error("Failed to load the Razorpay checkout script.")),
        { once: true }
      );
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.addEventListener("load", onLoad, { once: true });
    script.addEventListener(
      "error",
      () => reject(new Error("Failed to load the Razorpay checkout script.")),
      { once: true }
    );
    document.body.appendChild(script);
  });
}
