Feature: SauceDemo checkout
  
  Scenario Outline: Successful checkout for a valid user
    Given I am on the Sauce Labs login page
    When I login with username "<username>" and password "<password>"
    Then I should be redirected to the inventory page
    When I add "<product>" to the cart
    And I go to the cart page
    Then the item should be visible in the cart
    When I proceed to checkout
    And I enter my details as "Sayanth" "Heman" "682010"
    And I click cancel checkout
    And I proceed to checkout again
    And I enter my details as "Sayanth" "Heman" "682010"
    And I continue checkout
    Then the order summary should contain "<product>"
    And the total should be displayed
    When I finish the order
    Then I should see the thank you message
    When I logout

    Examples:
      | username      | password     | product             |
      | standard_user | secret_sauce | Sauce Labs Backpack |
     
  Scenario Outline: Login fails with invalid credentials
    Given I am on the Sauce Labs login page
    When I login with username "<username>" and password "<password>"
    Then I should see an error message "Epic sadface: Username and password do not match any user in this service"

    Examples:
      | username      | password    |
      | invalid_user  | wrong_pass  |
