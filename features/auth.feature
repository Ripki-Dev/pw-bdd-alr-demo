Feature: Authentication

  Scenario: Login success with standard user
    Given I open the application
    When I login with username "standard_user" and password "secret_sauce"
    Then I should be on the inventory page

  Scenario: Login failed with wrong password
    Given I open the application
    When I login with username "standard_user" and password "wrong_password"
    Then I should see login error message containing "Username and password do not match"
