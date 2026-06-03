# Traceability: TC-010 · RF-04
# Traceability: TC-012 · RF-04

Feature: Button name update
  As a user of UI Testing Playground
  I want to provide or omit a new button name
  So that the interface reflects valid changes and ignores empty updates

  Background:
    Given the UI Testing Playground application is accessible

  Scenario: Button name is updated with valid text
    Given the user is on the button name update page
    When the user provides a valid button name
    Then the button displays the provided name

  Scenario: Button name remains unchanged without a provided name
    Given the user is on the button name update page
    When the user provides no button name
    Then the button keeps its original name