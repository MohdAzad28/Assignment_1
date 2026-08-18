class AlertsPage {
  visitPage() { cy.visit("/alerts"); }
  clickAlertButton() { cy.get("#alertButton").click(); }
  clickConfirmButton() { cy.get("#confirmButton").click(); }
  clickPromptButton() { cy.get("#promtButton").click(); }
}
export default new AlertsPage();
