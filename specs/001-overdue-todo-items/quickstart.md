# Quickstart: Overdue Todo Items

## Prerequisites

- Node.js and npm installed
- Repository dependencies installed with `npm install`
- Work from the `001-overdue-todo-items` branch

## Focused Automated Validation

Run the utility and card tests after implementation:

```bash
npm test --workspace=frontend -- --runTestsByPath src/utils/__tests__/isTodoOverdue.test.js src/components/__tests__/TodoCard.test.js
```

Expected result: all overdue boundary and display tests pass, including no due date, due today,
yesterday, future, and completed past-due cases.

## Full Validation

```bash
npm test
```

Expected result: frontend and backend Jest suites pass without API or persistence regressions.

## Manual Acceptance Flow

1. Start the existing application with `npm start`.
2. Create or edit an incomplete todo with yesterday's local date. Confirm the card visibly shows an `Overdue` indicator and distinct styling.
3. Edit that todo to today's date or a future date. Confirm the indicator disappears immediately after saving.
4. Mark an overdue todo complete. Confirm the indicator disappears immediately.
5. Refresh the page and confirm the todo's persisted title, due date, and completion state remain intact.
6. Verify the existing list order is unchanged and todos are not filtered or reordered by overdue status.
7. Repeat the visual checks in light and dark themes and at a mobile viewport; the indicator must remain readable and distinguishable without color alone.
