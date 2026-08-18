import AlertsPage from "../pages/AlertsPage";

describe("Alerts Tests", () => {
  beforeEach(() => AlertsPage.visitPage());

  it("should validate normal alert", () => {
    cy.on("window:alert", (message) => {
      expect(message).to.equal("You clicked a button");
    });
    AlertsPage.clickAlertButton();
  });

  it("should accept confirm alert", () => {
    cy.on("window:confirm", () => true);
    AlertsPage.clickConfirmButton();
    cy.get("#confirmResult").should("contain", "Ok");
  });

  it("should cancel confirm alert", () => {
    cy.on("window:confirm", () => false);
    AlertsPage.clickConfirmButton();
    cy.get("#confirmResult").should("contain", "Cancel");
  });

  it("should enter text in prompt alert", () => {
    cy.window().then((win) => {
      cy.stub(win, "prompt").returns("Aman");
      AlertsPage.clickPromptButton();
    });
    cy.get("#promptResult").should("contain", "Aman");
  });
});
