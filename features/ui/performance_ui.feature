Feature: Etc parking Search Performance Testing
  Etc parking Search Performance Validation
  Background:
    Given page url - "https://ejemplo.com/#/login"

  @Consistency_ui @HighCPU
  Scenario: Load Etc parking homepage and measure page load time
    When I load the main page
    Then the main page load time should be less than 5 seconds

  @LowCPU
  Scenario: Load Etc parking homepage and measure page load time with 8sec and CPU throttling
    When I load the main page
    Then the main page load time should be less than 8 seconds


  Scenario: Load Etc parking homepage and measure page load time with 3sec network
    When I load the main page
    Then the main page load time should be less than 13 seconds

  @Consistency_ui @LowCPU
  Scenario: Load Etc parking homepage and measure page load time with CPU throttling
    When I load the main page
    Then the main page load time should be less than 6 seconds

  @Consistency_ui @HighCPU
  Scenario: Load Etc parking search components and measure performance
    When I load the subcomponents with selectors and text
      | selector | expectedText |
      | body     | text_ejemplo |
    Then each subcomponent load time should be less than 6 seconds

  @HighCPU
  Scenario: Load Etc parking search components with 6sec network
    When I load the subcomponents with selectors and text
      | selector | expectedText |
      | body     | text_ejemplo |
    Then each subcomponent load time should be less than 6 seconds
