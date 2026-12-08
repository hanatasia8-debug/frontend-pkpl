/// <reference types="cypress" />

/**
 * ============================================================================
 * ID Test Case   : TC-E2E-004
 * Traceability   : RQ-002 & RQ-003 / FS-002 & FS-003
 *                  (Registrasi Admin BVA 10-50 Karakter & Forgot Password Regex)
 * Test Scenario  : Calon admin menguji aturan validasi form registrasi admin
 *                  baru lalu memulihkan akun pada form lupa kata sandi hingga
 *                  umpan balik sistem tampil sesuai aturan.
 * Prasyarat      : Aplikasi lokal berjalan pada http://localhost:3000 dengan
 *                  rute /admin/register dan /admin/forgot-password aktif.
 * Data Uji       : Nama 9 char "Budi Sant", nama 10 char "Budi Setya", email
 *                  invalid "admin@pringgodani", email valid
 *                  "admin.baru@pringgodani.desa.id" (fixtures/test-data.json).
 * ============================================================================
 */

describe("TC-E2E-004 — Registrasi Admin & Forgot Password (Lokal)", () => {
  beforeEach(() => {
    cy.viewport(1440, 900);
    cy.clearAdminSession();
    cy.fixture("test-data").as("testData");
  });

  it("1. Calon admin mengetik nama lengkap 9 karakter di bawah batas BVA pada registrasi hingga pesan error batas minimal tampil", function () {
    const { belowMinName, validEmail, validPassword } =
      this.testData.adminRegister;

    cy.intercept("POST", "**/api/auth/register").as("registerApi");

    cy.visitHydrated("/admin/register");

    cy.get("h1")
      .should("be.visible")
      .and("contain.text", "Register Admin Baru");

    cy.get("#fullName").should("be.visible").clear().type(belowMinName);
    cy.contains("Nama minimal 10 karakter.").should("be.visible");
    cy.contains("9/50 karakter (minimal 10)").should("be.visible");

    cy.get("#email").clear().type(validEmail);
    cy.get("#password").clear().type(validPassword);
    cy.get("#confirmPassword").clear().type(validPassword);
    cy.get('button[type="submit"]').click();

    cy.get("@registerApi.all").should("have.length", 0);

    cy.screenshot("TC-E2E-004-step-1-register-bva-9-char");
  });

  it("2. Calon admin memasukkan email invalid, sandi pendek, lalu konfirmasi berbeda pada registrasi hingga pesan error validasi tampil", function () {
    const { exactMinName, invalidEmail, shortPassword, mismatchPassword } =
      this.testData.adminRegister;

    cy.intercept("POST", "**/api/auth/register").as("registerApi");

    cy.visitHydrated("/admin/register");

    cy.get("#fullName").clear().type(exactMinName);
    cy.get("#email").clear().type(invalidEmail);
    cy.get("#password").clear().type(shortPassword);
    cy.get("#confirmPassword").clear().type(mismatchPassword);

    cy.contains("Masukkan email dengan format yang valid.").should("be.visible");
    cy.contains("Kata sandi minimal 8 karakter.").should("be.visible");
    cy.contains("Konfirmasi kata sandi tidak cocok.").should("be.visible");

    cy.get('button[type="submit"]').click();
    cy.get("@registerApi.all").should("have.length", 0);

    cy.screenshot("TC-E2E-004-step-2-register-validasi-negatif");
  });

  it("3. Calon admin mengirim data registrasi valid dengan nama tepat 10 karakter batas bawah BVA hingga notifikasi registrasi terkirim tampil", function () {
    const { exactMinName, validEmail, validPassword } =
      this.testData.adminRegister;

    cy.intercept("POST", "**/api/auth/register", {
      statusCode: 201,
      body: { success: true, data: { message: "Registrasi berhasil." } },
    }).as("registerSuccess");

    cy.visitHydrated("/admin/register");

    cy.get("#fullName").clear().type(exactMinName);
    cy.contains("10/50 karakter (minimal 10)").should("be.visible");
    cy.get("#email").clear().type(validEmail);
    cy.get("#password").clear().type(validPassword);
    cy.get("#confirmPassword").clear().type(validPassword);
    cy.get('button[type="submit"]').click();

    cy.wait("@registerSuccess")
      .its("request.body")
      .should("deep.equal", {
        name: exactMinName,
        email: validEmail,
        password: validPassword,
      });

    cy.contains("Registrasi terkirim.").should("be.visible");
    cy.get("#fullName").should("have.value", "");

    cy.screenshot("TC-E2E-004-step-3-register-sukses");
  });

  it("4. Admin memasukkan email tanpa domain TLD pada form lupa kata sandi hingga pesan error regex tampil", function () {
    const { invalidEmail } = this.testData.forgotPassword;

    cy.intercept("POST", "**/api/auth/forgot-password").as("forgotApi");

    cy.visitHydrated("/admin/forgot-password");

    cy.get("h1")
      .should("be.visible")
      .and("contain.text", "Lupa Kata Sandi");

    cy.get("#email").should("be.visible").clear().type(invalidEmail);
    cy.get('button[type="submit"]').click();

    cy.contains("Masukkan email dengan format yang valid.").should("be.visible");
    cy.get("@forgotApi.all").should("have.length", 0);

    cy.screenshot("TC-E2E-004-step-4-forgot-password-invalid-regex");
  });

  it("5. Admin memasukkan email berformat valid pada form lupa kata sandi hingga notifikasi pemulihan tampil", function () {
    const { validEmail } = this.testData.forgotPassword;

    cy.intercept("POST", "**/api/auth/forgot-password", {
      statusCode: 200,
      body: {
        success: true,
        data: {
          message: "Instruksi pemulihan kata sandi telah dikirim ke email admin.",
        },
      },
    }).as("forgotSuccess");

    cy.visitHydrated("/admin/forgot-password");

    cy.get("#email").should("be.visible").clear().type(validEmail);
    cy.get('button[type="submit"]').click();

    cy.wait("@forgotSuccess")
      .its("request.body")
      .should("deep.equal", { email: validEmail });

    cy.contains(
      "Instruksi pemulihan kata sandi telah dikirim ke email admin.",
    ).should("be.visible");

    cy.screenshot("TC-E2E-004-step-5-forgot-password-sukses");
  });
});
