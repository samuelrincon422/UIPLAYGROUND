# Traceability: TC-003 · RF-09

Feature: Dynamic control recognition
  As a user of UI Testing Playground
  I want the same page control to remain recognizable after the page changes
  So that the action can still be identified reliably

  Background:
    Given the UI Testing Playground application is accessible

  Scenario: The same control remains recognizable after the page is loaded again
    Given the user is on the dynamic control page
    When the page is loaded again
    Then the user can still recognize the same control