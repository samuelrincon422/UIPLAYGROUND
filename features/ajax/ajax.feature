# Traceability: TC-007 · RF-07

Feature: Data loading
  As a user of UI Testing Playground
  I want the page to show requested information after loading
  So that I can confirm the requested data is available

  Background:
    Given the UI Testing Playground application is accessible

  Scenario: Requested data is displayed after loading
    Given the user is on the data loading page
    When the user requests the data
    Then the page displays the loaded data message