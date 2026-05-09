describe("First E2E Test", () => {

  it("Login_1", () => {
    cy.logIn("user888@gmail.com", "1234567890")
    cy.wait(9000)
    cy.logOut()

  });

  it("Login_2", () => { 
    cy.logIn("testowyqa@qa.team", "QA!automation-1")
    cy.wait(9000)
    cy.logOut()
  })

});