Feature: Checkout

  Scenario: Complete checkout with one item
    Given I am logged in as "standard_user" with password "secret_sauce"
    And I add product "Sauce Labs Backpack" to cart
    When I checkout with first name "Rifky" last name "QA" zip "65111"
    Then I should see checkout complete page
