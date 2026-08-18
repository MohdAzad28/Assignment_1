class TextBoxPage {
  visitPage() { cy.visit("/text-box"); }
  enterFullName(name) { cy.get("#userName").type(name); }
  enterEmail(email) { cy.get("#userEmail").type(email); }
  enterCurrentAddress(address) { cy.get("#currentAddress").type(address); }
  enterPermanentAddress(address) { cy.get("#permanentAddress").type(address); }
  clickSubmit() { cy.get("#submit").click(); }
  verifyOutputVisible() { cy.get("#output").should("be.visible"); }
}
export default new TextBoxPage();
