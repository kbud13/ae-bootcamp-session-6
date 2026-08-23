<!--
Sync Impact Report
- Version change: unresolved scaffold -> 1.0.0
- Modified principles: none; the previous document contained only template placeholders
- Added sections: five project principles, Technical and UX Constraints, Development Workflow
	and Quality Gates, and Governance rules
- Removed sections: none
- Follow-up TODOs: TODO(RATIFICATION_DATE) requires confirmation of the original adoption date
-->

# Todo App Constitution

## Core Principles

### I. Focused Product Scope
The application MUST remain a simple single-user todo manager. Features MUST support creating,
viewing, completing, editing, or deleting todos, including optional due dates, and MUST persist
changes through the Express API. Authentication, collaboration, priorities, categories, tags,
recurrence, reminders, bulk operations, undo/redo, and advanced search or filtering are out of
scope unless this constitution is amended. This keeps the product centered on its documented
workflow and prevents incidental complexity.

### II. Maintainable JavaScript
Code MUST use two-space indentation, LF line endings, descriptive `camelCase` names for
variables and functions, `PascalCase` names for React components and classes, and `UPPER_SNAKE_CASE`
names for constants. Modules, functions, and components MUST have focused responsibilities, avoid
circular dependencies, and favor simple readable solutions over premature optimization. Shared
logic MUST be extracted when duplication would otherwise spread, and public functions or
components with non-obvious contracts SHOULD use JSDoc. These rules make the JavaScript monorepo
consistent and easier to change.

### III. Behavior-First Testing
New behavior MUST have automated tests written before or alongside implementation, and bug fixes
MUST add a regression test. Tests MUST verify observable behavior rather than implementation
details, use descriptive names and Arrange-Act-Assert structure, remain isolated, and mock
external systems. Unit tests MUST cover focused components and functions; integration tests MUST
cover component interactions and API communication. The project MUST target at least 80% coverage,
with critical user workflows targeted for complete coverage. This protects the documented contract
while keeping tests resilient to refactoring.

### IV. Accessible, Consistent Interface
The frontend MUST use the documented single-column, Material-inspired visual language and support
light and dark modes. Interactive controls MUST be keyboard accessible, form labels MUST be
associated with inputs, icon controls MUST have descriptive accessible names, focus indicators MUST
be visible, and color contrast MUST meet WCAG AA. Responsive layouts MUST remain usable on mobile,
tablet, and desktop widths. UI changes MUST provide clear feedback for loading, success, failure,
empty, and destructive-confirmation states. This makes the core workflow predictable and usable
across supported devices and modes.

### V. Reliable Persistence and Error Handling
Every create, update, completion toggle, and confirmed delete MUST be persisted immediately through
the backend API. The frontend MUST handle failures gracefully with meaningful user feedback, and
backend boundaries MUST validate inputs and return actionable errors. Tests MUST cover persistence
success and failure paths, including page-refresh durability where applicable. This ensures users
can trust that the state shown by the interface reflects the durable application state.

## Technical and UX Constraints

The project MUST remain an npm-workspaces monorepo with a React frontend and an Express.js backend.
The existing backend persistence mechanism MUST be used without introducing database schema changes
beyond basic todo storage. Todos are global to the single-user application; no user identity or
isolation model is required. Layouts MUST follow the documented 8px spacing scale, a 600px maximum
content width on larger screens, and the established light and dark theme tokens. Visual motion
MUST remain minimal and functional.

## Development Workflow and Quality Gates

Developers MUST run the relevant package tests, and MUST run the full test suite before opening a
pull request. Linting MUST be run when configured, and all lint errors MUST be resolved before
review. Changes MUST be organized into atomic commits with descriptive messages, developed on a
feature branch, and submitted through a pull request for review. A pull request MUST demonstrate
how affected requirements, accessibility expectations, error paths, and tests were addressed.

## Governance

This constitution governs project decisions and takes precedence over conflicting informal
practice. Amendments MUST be proposed in the constitution file, describe the affected principles
and rationale in a Sync Impact Report, and receive review before merging. Any amendment that adds
or changes product behavior MUST also update the relevant specification or documentation.

Versioning follows semantic versioning: MAJOR denotes backward-incompatible governance changes or
principle removals, MINOR denotes new principles or materially expanded guidance, and PATCH denotes
clarifications and non-semantic corrections. Every amendment MUST update the last-amended date and
version. Each pull request review MUST check compliance with this constitution and identify any
intentional exception. Exceptions MUST be documented with scope, rationale, and an expiration or
revisit condition. The project MUST review this constitution when requirements, architecture, or
testing policy materially changes.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): confirm original adoption date | **Last Amended**: 2026-08-23
