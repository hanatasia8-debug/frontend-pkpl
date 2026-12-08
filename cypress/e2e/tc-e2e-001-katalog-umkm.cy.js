/// <reference types="cypress" />

/**
 * ============================================================================
 * ID Test Case   : TC-E2E-001
 * Traceability   : RQ-007 / FS-007 (Pencarian & Filter Katalog Publik UMKM)
 * Test Scenario  : Pengunjung membuka direktori UMKM, mencari usaha dengan kata
 *                  kunci lalu memilih kategori Kuliner hingga halaman detail
 *                  usaha tampil sesuai pilihan.
 * Prasyarat      : Aplikasi lokal berjalan pada http://localhost:3000 bersama
 *                  mock API lokal yang memuat data UMKM kategori Kuliner.
 * Data Uji       : Kata kunci "Kerupuk", kategori "kuliner", kata kunci kosong
 *                  "ZzzTidakAdaUmkm99999" (cypress/fixtures/test-data.json).
 * ============================================================================
 */

describe("TC-E2E-001 — Pencarian & Filter Katalog Publik UMKM", () => {
  beforeEach(() => {
    cy.viewport(1440, 900);
    cy.fixture("test-data").as("testData");
  });

  it("1. Pengunjung membuka direktori UMKM hingga daftar usaha tampil", () => {
    cy.visitHydrated("/umkm");

    cy.get("h1")
      .should("be.visible")
      .and("contain.text", "Direktori UMKM");
    cy.get("#cari-umkm").should("be.visible");
    cy.get("article").its("length").should("be.greaterThan", 0);

    cy.screenshot("TC-E2E-001-step-1-direktori-umkm");
  });

  it("2. Pengunjung mengetik kata kunci pencarian lalu menghapusnya hingga URL pencarian kembali bersih", function () {
    const keyword = this.testData.umkm.validSearchKeyword;

    cy.visitHydrated("/umkm");

    cy.get("#cari-umkm").should("be.visible").clear().type(keyword);
    // Auto-retry Cypress menunggu debounce 400ms SearchBox memperbarui URL
    cy.url().should("include", `cari=${keyword}`);
    cy.get("article").should("have.length.greaterThan", 0);
    cy.get("article").first().should("contain.text", keyword);

    cy.screenshot("TC-E2E-001-step-2-hasil-pencarian");

    cy.get('button[aria-label="Hapus kata kunci pencarian"]')
      .should("be.visible")
      .click();

    cy.url().should("not.include", `cari=${keyword}`);
    cy.get("#cari-umkm").should("have.value", "");
  });

  it("3. Pengunjung memilih chip kategori Kuliner hingga daftar UMKM tersaring ke kategori tersebut", function () {
    const categorySlug = this.testData.umkm.categorySlug;

    cy.visitHydrated("/umkm");

    cy.get(`a[href="/umkm?kategori=${categorySlug}"]`)
      .should("be.visible")
      .click();

    cy.url().should("include", `kategori=${categorySlug}`);
    cy.get("article").its("length").should("be.greaterThan", 0);

    cy.screenshot("TC-E2E-001-step-3-filter-kategori-kuliner");
  });

  it("4. Pengunjung mengklik kartu UMKM pertama hingga halaman detail usaha tampil", () => {
    cy.visitHydrated("/umkm");

    cy.get('article h3 a[href^="/umkm/"]')
      .first()
      .should("be.visible")
      .click();

    cy.url().should("match", /\/umkm\/[^/?#]+$/);
    cy.contains("h2", "Tentang Usaha").should("be.visible");
    cy.get('a[href^="https://wa.me/"]').should("be.visible");

    cy.screenshot("TC-E2E-001-step-4-detail-umkm");
  });

  it("5. Pengunjung memasukkan kata kunci yang tidak cocok hingga tampilan empty state muncul", function () {
    const unknownKeyword = this.testData.umkm.notFoundKeyword;

    cy.visit(`/umkm?cari=${unknownKeyword}`);

    cy.contains("Belum ada UMKM yang cocok dengan pencarian Anda").should(
      "be.visible",
    );
    cy.contains("a", "Tampilkan Semua UMKM").should("be.visible");

    cy.screenshot("TC-E2E-001-step-5-empty-state");
  });
});
