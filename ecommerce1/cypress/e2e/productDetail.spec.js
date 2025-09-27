describe("Product Detail Page", () => {
  it("displays correct product details", () => {
    cy.visit("http://localhost:3000");
    cy.get("a").contains("View Details").first().click();

    // Check that the product detail loads
    cy.get("h2").should("exist");
    cy.get("img").should("exist");
    cy.get("button").should("contain", "Add to Cart");
    cy.get("p").should("contain", "$");

    // Check accessibility label
    cy.get("img").should("have.attr", "alt").and("not.be.empty");
  });

  it("adds item to cart", () => {
    cy.visit("http://localhost:3000");
    cy.get("a").contains("View Details").first().click();

    cy.get("button").contains("Add to Cart").click();

    // The cart count in navbar should increment
    cy.get("nav").contains("Cart (1)");
  });

  it("shows cart value in footer after adding product", () => {
    cy.visit("http://localhost:3000");
    cy.get("a").contains("View Details").first().click();
    cy.get("button").contains("Add to Cart").click();

    cy.get("footer")
      .should("contain", "Cart Value:")
      .and("contain", "Items: 1");
  });
});
