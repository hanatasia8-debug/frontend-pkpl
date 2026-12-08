// ***********************************************************
// Support file loaded automatically before every E2E spec.
// ***********************************************************

import "./commands";

/**
 * Handler terarah khusus untuk bug hydration mismatch bawaan SUT pada
 * `src/app/layout.tsx` (<script type="application/ld+json"> di dalam <head>)
 * yang muncul baik di localhost:3000 (dev) maupun produksi (React error #418).
 * Semua uncaught exception aplikasi lainnya TETAP menggagalkan tes.
 */
Cypress.on("uncaught:exception", (err) => {
  if (
    err.message.includes("Hydration failed") ||
    err.message.includes("Minified React error #418")
  ) {
    return false;
  }
  return true;
});
