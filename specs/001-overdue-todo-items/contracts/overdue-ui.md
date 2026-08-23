# Overdue UI Contract

## Todo Card

For each todo rendered by `TodoCard`:

- If `completed` is incomplete and `dueDate` is earlier than the browser user's local date, the card MUST expose an overdue state through distinct styling and a textual or equivalent accessible indicator containing the meaning `Overdue`.
- If the todo is complete, due today, due in the future, or has no due date, the overdue indicator MUST NOT be rendered.
- The overdue state MUST compose with existing completed styling without changing the checkbox, edit, delete, list order, or filtering behavior.
- After the parent supplies an updated todo following completion or due-date editing, the card MUST reflect the new overdue state without a page reload.

## Non-Contractual Boundaries

- No new HTTP endpoint, request field, response field, or persistence record is introduced.
- The backend continues to return the existing todo payload. The browser derives overdue state locally.
