# Implementation Plan: Support for Overdue Todo Items

**Branch**: `001-overdue-todo-items` | **Date**: 2026-08-23 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-overdue-todo-items/spec.md`

## Summary

Add a client-side overdue indicator for incomplete todos whose date-only due date is earlier
than the user's local calendar date. Implement the comparison as a reusable pure frontend
utility, render an accessible text indicator and distinct card styling in `TodoCard`, and cover
all boundary cases and display behavior with the existing Jest and Testing Library patterns.

## Technical Context

**Language/Version**: JavaScript, React 18.2, Node.js/npm workspaces

**Primary Dependencies**: React 18.2, Create React App/react-scripts 5.0.1, Testing Library, Jest

**Storage**: Existing backend persistence; no storage changes

**Testing**: Jest via `react-scripts test`, React Testing Library, existing MSW integration patterns

**Target Platform**: Browser frontend supported by the existing Create React App browserslist

**Project Type**: React web application with an Express API

**Performance Goals**: Overdue computation is synchronous and constant-time per rendered todo; no additional network request

**Constraints**: Date-only comparison must use the browser's local calendar date; no backend fields, API, schema, sorting, or filtering changes; accessible indication must not rely on color alone

**Scale/Scope**: Single-user todo list; existing todo volume and 600px responsive layout

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

All gates pass:

- Focused product scope: derived overdue visibility supports the existing todo workflow and adds no out-of-scope collaboration, filtering, or reminder behavior.
- Maintainable JavaScript: use descriptive names, focused modules, existing React structure, and no duplicated comparison logic.
- Behavior-first testing: add pure utility boundary tests and `TodoCard` display tests, maintaining the project's 80% coverage target.
- Accessible interface: provide distinct styling plus a text/accessible overdue indicator, preserve keyboard-accessible controls, and support existing themes and responsive layout.
- Reliable persistence: reuse existing completion and edit API flows; no optimistic persistence or new backend behavior is introduced.

## Project Structure

### Documentation (this feature)

```text
specs/001-overdue-todo-items/
├── plan.md              # This file
├── research.md          # Phase 0 research decisions
├── data-model.md        # Phase 1 entity and derived-state model
├── quickstart.md        # Phase 1 validation guide
├── contracts/           # Phase 1 UI contract
└── tasks.md             # Phase 2 output; not created by this command
```

### Source Code (repository root)

```text
packages/
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── TodoCard.js
│       │   └── __tests__/TodoCard.test.js
│       ├── utils/
│       │   ├── isTodoOverdue.js
│       │   └── __tests__/isTodoOverdue.test.js
│       └── App.css
└── backend/             # unchanged; existing API and persistence
```

**Structure Decision**: Keep the existing npm-workspaces monorepo. The feature is owned by the
frontend presentation layer: a new utility under `packages/frontend/src/utils/`, `TodoCard.js`,
its focused tests, and the existing `App.css`. `App.js` already replaces todo objects after edit
and completion updates, so no orchestration change is needed. `TodoList.js`, frontend services,
and all backend files remain unchanged.

## Complexity Tracking

No constitution violations. The design stays within the existing frontend project and does not
introduce a new service or persistence layer.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|---|---|---|
| None | N/A | No exception is required. |

## Post-Design Constitution Check

All pre-design gates remain passing after research and design. The generated artifacts add no
new service, schema, API, authentication, or persistence behavior. The UI contract and quickstart
preserve the accessibility, testing, scope, and reliability requirements from the constitution.
