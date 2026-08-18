import TextBoxPage from "../pages/TextBoxPage";

describe("Text Box Tests", () => {
  beforeEach(() => TextBoxPage.visitPage());

  it("should submit form with valid data", () => {
    cy.fixture("testData").then((data) => {
      TextBoxPage.enterFullName(data.user.fullName);
      TextBoxPage.enterEmail(data.user.email);
      TextBoxPage.enterCurrentAddress(data.user.currentAddress);
      TextBoxPage.enterPermanentAddress(data.user.permanentAddress);
      TextBoxPage.clickSubmit();
      TextBoxPage.verifyOutputVisible();
      cy.get("#name").should("contain", data.user.fullName);
      cy.get("#email").should("contain", data.user.email);
    });
  });

  it("should show error for invalid email", () => {
    TextBoxPage.enterFullName("Aman Kumar");
    TextBoxPage.enterEmail("invalidEmail");
    TextBoxPage.clickSubmit();
    cy.get("#userEmail").should("have.class", "field-error");
  });
});
