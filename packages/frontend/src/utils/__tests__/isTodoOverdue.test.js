import isTodoOverdue from '../isTodoOverdue';

describe('isTodoOverdue', () => {
  const today = new Date(2025, 11, 26);

  it('returns true for an incomplete todo due yesterday', () => {
    expect(isTodoOverdue({ dueDate: '2025-12-25', completed: 0 }, today)).toBe(true);
  });

  it('returns false for a todo due today', () => {
    expect(isTodoOverdue({ dueDate: '2025-12-26', completed: 0 }, today)).toBe(false);
  });

  it('returns false for a todo due in the future', () => {
    expect(isTodoOverdue({ dueDate: '2025-12-27', completed: 0 }, today)).toBe(false);
  });

  it('returns false when the todo has no due date', () => {
    expect(isTodoOverdue({ dueDate: null, completed: 0 }, today)).toBe(false);
  });

  it('returns false for a completed todo with a past due date', () => {
    expect(isTodoOverdue({ dueDate: '2025-12-25', completed: 1 }, today)).toBe(false);
  });
});
