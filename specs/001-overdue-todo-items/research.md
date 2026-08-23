# Research: Overdue Todo Items

## Decision: Use a pure client-side date-only comparison

- **Decision**: Add a reusable frontend function that returns true only when a todo is incomplete, has a due date, and its `YYYY-MM-DD` date is earlier than the browser user's local current date.
- **Rationale**: The specification defines overdue as derived, non-persisted state and explicitly requires the user's local date. Comparing calendar-date strings avoids JavaScript's UTC interpretation of date-only ISO strings and keeps the boundary behavior deterministic.
- **Alternatives considered**: Server-side calculation was rejected because it would use the wrong timezone for some users and require an unnecessary API contract change. Comparing parsed timestamps was rejected because time-of-day and UTC conversion can shift a date across calendar boundaries.

## Decision: Keep overdue presentation in `TodoCard`

- **Decision**: Compute the derived state at the existing todo card presentation boundary, add an accessible text indicator, and compose an overdue class with the existing completed class.
- **Rationale**: `TodoList` already maps todos to `TodoCard`, while `App` already replaces todo objects after completion and edits. This gives immediate updates without changing data flow, ordering, filtering, or persistence.
- **Alternatives considered**: Adding derived state to the backend or duplicating checks in `TodoList` and `TodoCard` was rejected because it expands scope and risks inconsistent behavior.

## Decision: Test the pure logic and observable UI

- **Decision**: Add unit tests for no date, due today, yesterday, future, and completed-past cases, plus component tests for the overdue marker's presence and absence.
- **Rationale**: This matches the constitution's behavior-first testing rule and the existing Jest/Testing Library patterns. A comparison date can be supplied to the pure function so tests do not depend on wall-clock time.
- **Alternatives considered**: Relying only on live system time was rejected as flaky. Backend tests were rejected because no backend behavior changes.

## Decision: No API contract or schema changes

- **Decision**: Leave the Express API, persistence, and todo payload shape unchanged.
- **Rationale**: Existing `dueDate` and `completed` fields are sufficient; overdue is explicitly non-persisted.
- **Alternatives considered**: Adding an `overdue` response field was rejected because it would duplicate derived state and create timezone ambiguity.
