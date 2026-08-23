---

description: "Task list for implementing overdue todo indicators"
---

# Tasks: Support for Overdue Todo Items

**Input**: Design documents from `/specs/001-overdue-todo-items/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/overdue-ui.md, quickstart.md

**Tests**: Included because the specification explicitly requires automated coverage for overdue determination and display, and the constitution requires behavior-first testing.

**Organization**: Tasks are grouped by user story so each story can be implemented and validated independently.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Confirm the existing frontend test and source layout needed by the feature.

- [X] T001 Confirm the frontend Jest, Testing Library, coverage, and workspace test commands in `package.json`, `packages/frontend/package.json`, and `packages/frontend/src/setupTests.js`

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: No new foundational infrastructure is required; the feature uses the existing React component tree, API payload, themes, and test configuration.

**Checkpoint**: Existing frontend structure and test setup are confirmed; user story work can begin.

## Phase 3: User Story 1 - Spot Overdue Todos at a Glance (Priority: P1) 🎯 MVP

**Goal**: Mark incomplete past-due todos with an accessible overdue indicator while leaving completed, current-day, future, and undated todos unmarked.

**Independent Test**: Render representative todos for yesterday, today, a future date, no date, and a completed past date; verify only the incomplete past-date todo has the overdue class and visible or accessible `Overdue` text.

### Tests for User Story 1

> Write these tests first and confirm they fail before implementing the overdue behavior.

- [X] T002 [P] [US1] Add deterministic boundary tests for incomplete, completed, undated, today, yesterday, and future todos in `packages/frontend/src/utils/__tests__/isTodoOverdue.test.js`
- [X] T003 [P] [US1] Extend card rendering tests to assert overdue marker presence and absence for all required display cases in `packages/frontend/src/components/__tests__/TodoCard.test.js`

### Implementation for User Story 1

- [X] T004 [US1] Implement the pure date-only overdue predicate with local-calendar-date behavior in `packages/frontend/src/utils/isTodoOverdue.js`
- [X] T005 [US1] Integrate the reusable overdue predicate into `TodoCard` and render an accessible `Overdue` indicator without changing card actions in `packages/frontend/src/components/TodoCard.js`
- [X] T006 [US1] Add overdue card and indicator styling that composes with completed styling, supports existing themes, and does not rely on color alone in `packages/frontend/src/App.css`

**Checkpoint**: US1 passes its focused utility and component tests and satisfies all five display boundary scenarios independently.

## Phase 4: User Story 2 - Overdue Status Updates Automatically (Priority: P2)

**Goal**: Recompute the overdue marker immediately when completion status or due date changes through the existing parent update flow.

**Independent Test**: Through the rendered application, toggle an overdue todo complete and edit an overdue todo to today or a future date; verify the marker disappears without a page reload, then edit a non-overdue incomplete todo to yesterday and verify it appears.

### Tests for User Story 2

- [X] T007 [P] [US2] Extend MSW-backed application tests to assert overdue marker removal after completion and due-date edits and appearance after editing to a past date in `packages/frontend/src/__tests__/App.test.js`

### Implementation for User Story 2

- [X] T008 [US2] Preserve or correct the existing updated-todo state flow from `App` through `TodoList` to `TodoCard`, changing only the necessary production code in `packages/frontend/src/App.js`, `packages/frontend/src/components/TodoList.js`, or `packages/frontend/src/components/TodoCard.js` so prop updates recompute overdue state immediately

**Checkpoint**: US1 and US2 both pass their focused tests without API, persistence, ordering, or filtering changes.

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Validate the complete feature against the specification and repository quality gates.

- [X] T009 [P] Run the focused overdue utility, card, and application tests and verify coverage remains at least 80% with `npm test --workspace=frontend -- --runTestsByPath src/utils/__tests__/isTodoOverdue.test.js src/components/__tests__/TodoCard.test.js src/__tests__/App.test.js`
- [X] T010 Run the full repository test suite and the manual acceptance scenarios in `specs/001-overdue-todo-items/quickstart.md` with `npm test` and `npm start`

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: T001 has no dependencies and confirms the existing test baseline.
- **Foundational (Phase 2)**: No implementation tasks; complete the checkpoint after T001.
- **User Story 1 (Phase 3)**: T002 and T003 can start after T001 and should be written before T004-T006. T004 must complete before T005. T006 follows the component markup decision in T005.
- **User Story 2 (Phase 4)**: T007 depends on the US1 component behavior. T008 uses the existing App/TodoList flow and follows T007 if the integration test exposes a gap.
- **Polish (Phase 5)**: T009 depends on US1 and US2 implementation. T010 depends on passing focused tests.

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Setup; no dependency on another story.
- **User Story 2 (P2)**: Depends on the US1 overdue predicate and card indicator, but validates the existing update flow independently through App integration tests.

### Parallel Opportunities

- T002 and T003 can run in parallel because they modify different test files and both precede implementation.
- T006 can be prepared in parallel with T004 after the indicator markup decision, but must be finalized after T005 so selectors and class names match.
- T009 is marked parallel because it is a validation-only task in a separate execution concern; it must still run after story implementation.

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete T001 and the Phase 2 checkpoint.
2. Write T002 and T003, confirming the new tests fail for the missing behavior.
3. Complete T004, T005, and T006.
4. Run T009 focused validation and demo US1.

### Incremental Delivery

1. Deliver US1 with the reusable predicate, accessible card indicator, styling, and boundary tests.
2. Add US2 integration coverage and preserve the existing immediate state update flow.
3. Run full tests and the quickstart acceptance scenarios in T010.

## Traceability

| Requirement or scenario | Tasks |
|---|---|
| FR-001 to FR-004 and SC-003 | T002, T004 |
| FR-005 and SC-001/SC-002 | T003, T005, T006 |
| FR-006 and User Story 2 | T007, T008 |
| FR-007 and constitution testing gate | T002, T004 |
| No API/schema/order/filter changes | T008, T010 |

## Notes

- Every task includes a checkbox, sequential ID, required story label where applicable, and concrete file path(s).
- `[P]` marks tasks that can work in parallel without editing the same file or depending on incomplete work.
- No backend task is included because the derived overdue state is explicitly client-side and non-persisted.

## Phase 6: Convergence

- [X] T011 Run and record the manual acceptance scenarios for persistence, unchanged ordering, light and dark themes, mobile layout, and non-color overdue identification in `specs/001-overdue-todo-items/quickstart.md` (T010 / quickstart.md, partial)
