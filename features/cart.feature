Feature: Cart

  Scenario: Add an item to cart from inventory
    Given I am logged in as "standard_user" with password "secret_sauce"
    When I add product "Sauce Labs Backpack" to cart
    Then cart badge should be "1"
    And cart should contain product "Sauce Labs Backpack"
