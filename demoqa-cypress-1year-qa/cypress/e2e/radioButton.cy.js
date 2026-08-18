describe("Radio Button Tests", () => {
  beforeEach(() => cy.visit("/radio-button"));

  it("should select Yes radio button", () => {
    cy.get("label[for='yesRadio']").click();
    cy.get(".text-success").should("have.text", "Yes");
  });

  it("should select Impressive radio button", () => {
    cy.get("label[for='impressiveRadio']").click();
    cy.get(".text-success").should("have.text", "Impressive");
  });

  it("No radio button should be disabled", () => {
    cy.get("#noRadio").should("be.disabled");
  });
});
