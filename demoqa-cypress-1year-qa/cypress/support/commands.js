Cypress.Commands.add("openPage", (pageName) => {
  cy.visit(pageName);
  cy.get("body").should("be.visible");
});
