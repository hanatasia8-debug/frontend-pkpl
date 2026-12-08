/// <reference types="cypress" />

/**
 * ============================================================================
 * ID Test Case   : TC-E2E-003
 * Traceability   : RQ-001 / FS-001 (Autentikasi Login Admin & Kontrol Akses)
 * Test Scenario  : Pengguna mengakses halaman admin tanpa sesi, menguji
 *                  kredensial salah, lalu masuk dengan kredensial valid
 *                  hingga diarahkan ke dashboard admin.
 * Prasyarat      : Aplikasi lokal berjalan pada http://localhost:3000 dalam
 *                  keadaan browser bersih tanpa cookie sesi admin.
 * Data Uji       : Kredensial invalid & valid (cypress/fixtures/test-data.json).
 * ============================================================================
 */

describe("TC-E2E-003 — Autentikasi Login Admin & Proteksi Akses", () => {
  beforeEach(() => {
    cy.viewport(1440, 900);
    cy.clearAdminSession();
    cy.fixture("test-data").as("testData");
  });

  it("1. Pengguna tanpa sesi membuka dashboard admin hingga diarahkan otomatis ke halaman login", () => {
    cy.visitHydrated("/admin/dashboard");

    cy.url().should("include", "/admin/login");
    cy.contains("Panel Admin Lokal Pringgodani").should("be.visible");
    cy.get("#username").should("be.visible");
    cy.get("#password").should("be.visible");

    cy.screenshot("TC-E2E-003-step-1-proteksi-rute-admin");
  });

  it("2. Pengguna menekan tombol visibilitas sandi pada form login hingga tipe input berubah menjadi teks", () => {
    cy.visitHydrated("/admin/login");

    cy.get("#password").should("have.attr", "type", "password").type("ContohSandi123");

    cy.get("#password").parent().find('button[type="button"]').click();
    cy.get("#password").should("have.attr", "type", "text");

    cy.get("#password").parent().find('button[type="button"]').click();
    cy.get("#password").should("have.attr", "type", "password");
  });

  it("3. Pengguna memasukkan kredensial salah lalu menekan masuk hingga pesan error autentikasi tampil", function () {
    const { invalidEmail, invalidPassword } = this.testData.adminLogin;

    cy.intercept("POST", "**/api/auth/login", {
      statusCode: 401,
      body: { success: false, message: "Invalid login credentials" },
    }).as("loginFailed");

    cy.visitHydrated("/admin/login");

    cy.get("#username").should("be.visible").clear().type(invalidEmail);
    cy.get("#password").should("be.visible").clear().type(invalidPassword);
    cy.get('button[type="submit"]').should("be.visible").click();

    cy.wait("@loginFailed");

    cy.url().should("include", "/admin/login");
    cy.contains(
      "Email atau kata sandi salah atau akun Anda tidak memiliki hak akses admin.",
    ).should("be.visible");
    cy.getCookie("pringgodani_admin_session").should("be.null");

    cy.screenshot("TC-E2E-003-step-3-login-kredensial-salah");
  });

  it("4. Pengguna memasukkan kredensial valid lalu menekan masuk hingga berhasil diarahkan ke dashboard admin", function () {
    const { validEmail, validPassword } = this.testData.adminLogin;

    cy.intercept("POST", "**/api/auth/login", {
      statusCode: 200,
      body: {
        success: true,
        data: {
          email: validEmail,
          name: "Admin Desa Pringgodani",
          access_token: "e2e-local-access-token",
        },
      },
    }).as("loginSuccess");

    cy.visitHydrated("/admin/login");

    cy.get("#username").should("be.visible").clear().type(validEmail);
    cy.get("#password").should("be.visible").clear().type(validPassword);
    cy.get('button[type="submit"]').should("be.visible").click();

    cy.wait("@loginSuccess");

    cy.url().should("include", "/admin/dashboard");
    cy.getCookie("pringgodani_admin_session").should("not.be.null");

    cy.screenshot("TC-E2E-003-step-4-login-sukses-dashboard");
  });
});
