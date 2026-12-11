@intent:readonly-status
Feature: Read the Factory board before assigning task identities
  Scenario: Inspect a plain Markdown task in the ready lane
    When I invoke "factory-status" with {"name":"repair-export.md"}
    Then response "rows[0].name" equals "repair-export.md"
    And response "rows[0].lane" equals "ready"
    And response "rows[0].id" equals null
    And response "rows[0].attention" equals "New task; reconcile to assign an identity."
    And response "cardContents" equals "# Repair the exported CSV\n\nPreserve the header when there are no rows.\n"
    And response "privateStateExists" equals false
