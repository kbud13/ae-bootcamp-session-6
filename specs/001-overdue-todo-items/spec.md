# Feature Specification: Support for Overdue Todo Items

**Feature Branch**: `001-overdue-todo-items`

**Created**: 2026-08-23

**Status**: Draft

**Input**: User description: "Support for Overdue Todo Items - Users need a clear, visual way to identify which todos have not been completed by their due date, so they can prioritize work and quickly spot overdue items without manually checking dates against today's date. Must include automated tests covering the overdue determination logic and its display, following existing Jest patterns."

## Clarifications

### Session 2026-08-23

- Q: When should an incomplete todo become overdue relative to its due date? → A: Starting the day after its due date, using a date-only comparison in the user's local timezone.
- Q: How should overdue todos be visually identified? → A: Use distinct styling plus a text label or equivalent accessible indicator; do not rely on color alone.
- Q: Should overdue todos change the existing list ordering or filtering? → A: No; keep the existing ordering and display all todos.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Spot Overdue Todos at a Glance (Priority: P1)

As a todo application user, I want incomplete todos whose due date has passed to be visually distinguished in my todo list, so that I can immediately see which tasks need my attention without comparing dates manually.

**Why this priority**: This is the core value of the feature. Without a visible overdue indicator, users gain no benefit; this alone delivers the requested outcome.

**Independent Test**: Create a todo with a due date in the past and leave it incomplete. Verify it is visually marked as overdue in the todo list without any other changes.

**Acceptance Scenarios**:

1. **Given** a todo with a due date earlier than today and marked incomplete, **When** the todo list is displayed, **Then** the todo is visually marked as overdue.
2. **Given** a todo with a due date earlier than today that is marked complete, **When** the todo list is displayed, **Then** the todo is NOT marked as overdue.
3. **Given** a todo with a due date of today, **When** the todo list is displayed, **Then** the todo is NOT marked as overdue.
4. **Given** a todo with a due date in the future, **When** the todo list is displayed, **Then** the todo is NOT marked as overdue.
5. **Given** a todo with no due date set, **When** the todo list is displayed, **Then** the todo is NOT marked as overdue.

---

### User Story 2 - Overdue Status Updates Automatically (Priority: P2)

As a todo application user, I want a todo's overdue status to update automatically as time passes or as I edit/complete it, so that the list always reflects the current, accurate state without requiring manual refresh logic on my part.

**Why this priority**: Ensures the indicator stays trustworthy over the todo's lifecycle (e.g., after completing a task or editing its due date), which is necessary for the feature to be reliable, but the app already re-renders on data changes, so this is an extension of Story 1 rather than the core capability.

**Independent Test**: Mark an overdue todo as complete and verify the overdue marker disappears immediately; edit an overdue todo's due date to a future date and verify the marker disappears.

**Acceptance Scenarios**:

1. **Given** a todo currently marked as overdue, **When** the user marks it complete, **Then** the overdue marker is removed immediately.
2. **Given** a todo currently marked as overdue, **When** the user edits its due date to a future date, **Then** the overdue marker is removed immediately.
3. **Given** a todo that is not overdue, **When** the user edits its due date to a past date and it remains incomplete, **Then** the overdue marker appears immediately.

---

### Edge Cases

- What happens when the due date is exactly the current moment (today, no time component)? The todo is NOT overdue on its due date itself; it becomes overdue starting the day after the due date.
- How does the system handle a todo with no due date? It is never considered overdue.
- How does the system handle timezone differences between the server and the user's browser? Overdue status MUST be determined using the user's local date (browser/client time) so the visual indicator matches what the user expects to see "today".

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST determine a todo to be "overdue" when it is incomplete AND its due date is earlier than the current date (date-only comparison, ignoring time-of-day).
- **FR-002**: System MUST NOT consider a todo overdue if it has no due date set.
- **FR-003**: System MUST NOT consider a todo overdue if it is marked complete, regardless of its due date.
- **FR-004**: System MUST NOT consider a todo overdue on the day of its due date; a todo only becomes overdue the day after its due date passes.
- **FR-005**: The todo list UI MUST visually distinguish overdue todos from non-overdue todos (e.g., through distinct styling and/or a text label) in a way that meets accessible color contrast requirements and does not rely on color alone.
- **FR-006**: The overdue visual indicator MUST update immediately when a todo's completion status or due date changes, without requiring a page reload.
- **FR-007**: The overdue determination logic MUST be implemented as a reusable, independently testable function/unit rather than being inline-duplicated across components.

### Key Entities

- **Todo**: Existing entity with `title`, `dueDate` (optional), and `completed` status. This feature adds a derived, non-persisted "overdue" state computed from `dueDate` and `completed` relative to the current date; no schema changes are required.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can visually identify all overdue todos in their list within 2 seconds of the list rendering, without checking any dates manually.
- **SC-002**: 100% of incomplete todos with a past due date are marked overdue in the UI; 0% of completed or non-past-due todos are incorrectly marked overdue.
- **SC-003**: Overdue determination logic has automated test coverage for all boundary cases (no due date, due today, due yesterday, due in the future, completed with past due date).

## Assumptions

- "Overdue" is defined purely by date comparison (day-level granularity), not by time-of-day, since todos do not currently have a time component.
- The client's local date/time is used to determine "today" for overdue comparisons, consistent with how due dates are entered and displayed elsewhere in the app.
- No new backend fields or API changes are required; `dueDate` and `completed` already exist and are sufficient to derive overdue status on the frontend.
- Sorting/ordering of the todo list is unchanged; this feature only adds a visual indicator, not reordering by overdue status.
