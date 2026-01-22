Feature: Logout

  Scenario: Logout from inventory page
    Given I am logged in as "standard_user" with password "secret_sauce"
    When I logout
    Then I should be on the login page
