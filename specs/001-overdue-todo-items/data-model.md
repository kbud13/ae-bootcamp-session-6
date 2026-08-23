# Data Model: Overdue Todo Items

## Todo

Existing persisted entity returned by the backend.

| Field | Type | Constraints | Role in this feature |
|---|---|---|---|
| `id` | number | Existing unique identifier | Identifies the rendered card |
| `title` | string | Existing title validation applies | Displayed unchanged |
| `dueDate` | string or null | Optional `YYYY-MM-DD` calendar date | Compared with the user's local current date |
| `completed` | number | Existing API convention: `0` incomplete, `1` complete | Completed todos are never overdue |
| `createdAt` | string | Existing timestamp | Unchanged and not used for overdue state |

## Derived State: `overdue`

- Type: boolean
- Persistence: none; computed in the browser
- Formula: `dueDate` exists AND `completed` is incomplete AND `dueDate` is earlier than the local current calendar date.
- Equality: a due date equal to today's local `YYYY-MM-DD` is not overdue.
- Invalid or absent due date: treated as not overdue; no new backend validation is introduced by this feature.

## State Transitions

- Incomplete past-due todo -> complete: `overdue` changes from true to false after the updated todo is rendered.
- Incomplete non-past-due todo -> edited to a past date: `overdue` changes from false to true after the updated todo is rendered.
- Incomplete past-due todo -> edited to today or a future date: `overdue` changes from true to false.
- Any todo -> no due date: `overdue` is false.

The existing todo order and API payload remain unchanged.
