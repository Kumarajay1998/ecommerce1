describe("Home Page", () => {
  it("shows products grid", () => {
    cy.visit("http://localhost:3000");
    cy.get("h1").should("contain", "Products");
    cy.get("img").should("have.length.at.least", 1);
  });
});
