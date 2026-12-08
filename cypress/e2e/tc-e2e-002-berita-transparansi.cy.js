/// <reference types="cypress" />

/**
 * ============================================================================
 * ID Test Case   : TC-E2E-002
 * Traceability   : RQ-004 & RQ-008 / FS-004 & FS-008
 *                  (Warta Desa & Informasi Transparansi Publik)
 * Test Scenario  : Pengunjung menelusuri daftar warta desa, membuka artikel
 *                  berita, lalu memeriksa footer portal hingga informasi
 *                  transparansi resmi tampil.
 * Prasyarat      : Aplikasi lokal berjalan pada http://localhost:3000 bersama
 *                  mock API lokal yang memuat data berita dan produk desa.
 * Data Uji       : Kata kunci berita "UMKM" (cypress/fixtures/test-data.json).
 * ============================================================================
 */

describe("TC-E2E-002 — Warta Desa & Informasi Transparansi Publik", () => {
  beforeEach(() => {
    cy.viewport(1440, 900);
    cy.fixture("test-data").as("testData");
  });

  it("1. Pengunjung membuka halaman warta desa hingga daftar artikel berita tampil", () => {
    cy.visitHydrated("/berita");

    cy.get("h1")
      .should("be.visible")
      .and("contain.text", "Berita & Kegiatan Desa");
    cy.get("#cari-berita").should("be.visible");
    cy.get("article").its("length").should("be.greaterThan", 0);

    cy.screenshot("TC-E2E-002-step-1-daftar-berita");
  });

  it("2. Pengunjung mencari berita lalu mengklik artikel pertama hingga halaman detail berita terbuka", function () {
    const keyword = this.testData.berita.validSearchKeyword;

    cy.visitHydrated("/berita");

    cy.get("#cari-berita").should("be.visible").clear().type(keyword);
    cy.url().should("include", `cari=${keyword}`);

    cy.get('article h3 a[href^="/berita/"]')
      .first()
      .should("be.visible")
      .click();

    cy.url().should("match", /\/berita\/[^/?#]+$/);
    cy.get("article h1").should("be.visible").and("not.be.empty");

    cy.screenshot("TC-E2E-002-step-2-detail-berita");
  });

  it("3. Pengunjung menggulir ke footer portal publik hingga informasi transparansi resmi desa tampil", () => {
    cy.visitHydrated("/berita");

    cy.get("footer").scrollIntoView().should("be.visible");
    cy.get("footer").should("contain.text", "Kontak Kami");
    cy.get("footer").should("contain.text", "Pemerintah Desa Pringgodani");
    cy.get("footer").should("contain.text", "transparansi anggaran APBDes");
    cy.get('footer a[href="https://pringgodani-malangkab.desa.id"]')
      .should("be.visible")
      .and("contain.text", "Kunjungi Website Resmi Desa");

    cy.screenshot("TC-E2E-002-step-3-footer-transparansi");
  });

  it("4. Pengunjung membuka detail produk unggulan hingga tautan kontak WhatsApp produsen tampil", () => {
    cy.visitHydrated("/produk");

    cy.get("h1")
      .should("be.visible")
      .and("contain.text", "Katalog Produk");

    cy.get('a[href^="/produk/"]').first().should("be.visible").click();

    cy.url().should("match", /\/produk\/[^/?#]+$/);
    cy.get('a[href^="https://wa.me/"]').should("be.visible");

    cy.screenshot("TC-E2E-002-step-4-kontak-wa-produk");
  });
});
