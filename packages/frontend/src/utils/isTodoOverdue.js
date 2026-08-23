function toLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isTodoOverdue(todo, today = new Date()) {
  if (!todo || !todo.dueDate || todo.completed) {
    return false;
  }

  const todayString = today instanceof Date ? toLocalDateString(today) : String(today).slice(0, 10);
  return todo.dueDate < todayString;
}

export default isTodoOverdue;
