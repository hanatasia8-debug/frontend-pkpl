// ***********************************************************
// Custom Cypress commands for Lokal Pringgodani E2E Testing.
// ***********************************************************

Cypress.Commands.add("clearAdminSession", () => {
  cy.clearCookies();
  cy.clearLocalStorage();
});

/**
 * Mengunjungi rute lokal dan menunggu XHR awal `/api/public/settings` selesai
 * sebagai penanda bahwa client-side hydration recovery Next.js telah stabil
 * tanpa menggunakan cy.wait(ms) statis.
 */
Cypress.Commands.add("visitHydrated", (path) => {
  cy.intercept("GET", "**/api/public/settings").as("publicSettings");
  cy.visit(path);
  cy.wait("@publicSettings");
});
