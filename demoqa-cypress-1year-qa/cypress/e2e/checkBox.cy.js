describe("Check Box Tests", () => {
  beforeEach(() => cy.visit("/checkbox"));

  it("should select Home checkbox", () => {
    cy.get(".rct-checkbox").first().click();
    cy.get("#result").should("be.visible").and("contain", "home");
  });

  it("should expand checkbox tree", () => {
    cy.get(".rct-option-expand-all").click();
    cy.contains("Desktop").should("be.visible");
    cy.contains("Documents").should("be.visible");
    cy.contains("Downloads").should("be.visible");
  });
});
