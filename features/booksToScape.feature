Feature: Navigation and search
  As a user
  I want to navigate the site and find the book with the lowest price

  Scenario: Find the lowest price book in Mystery category
    Given I am on the site Books to Scrape
    When I click on the Mystery category
    Then The category books listing page is displayed
    And I get all books title and price from the page
    And I find the book with the lowest price
    When I click on the book with the lowest price
    Then The book detail page is displayed
    And I extract the title the price and the rating
    And I save the data in JSON and Excel 