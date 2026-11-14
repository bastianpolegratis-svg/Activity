'use client';

import { useState } from 'react';
import { Sora } from 'next/font/google';

const font = Sora({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
});

const styles = `
  .tv-page {
    min-height: 100vh;
    display: grid;
    grid-template-columns: minmax(300px, 400px) 1fr;
    background: #F4F8FA;
    color: #12303A;
  }

  .tv-side {
    background: #0F4C5C;
    color: #FFFFFF;
    padding: 56px 40px;
    display: flex;
    flex-direction: column;
    gap: 28px;
  }
  .tv-title { font-size: 28px; font-weight: 700; margin: 0; letter-spacing: -0.02em; }
  .tv-big {
    font-size: clamp(88px, 14vw, 144px);
    font-weight: 700;
    line-height: 0.9;
    letter-spacing: -0.05em;
    margin: 0;
  }
  .tv-big-label { margin: 8px 0 0; font-size: 16px; color: #BFE0E8; }

  .tv-form { display: flex; flex-direction: column; gap: 12px; margin-top: auto; }
  .tv-input {
    border: 2px solid #5E98A6;
    border-radius: 12px;
    background: #0B3C49;
    color: #FFFFFF;
    font: inherit;
    font-size: 16px;
    padding: 14px 16px;
    outline: none;
  }
  .tv-input::placeholder { color: #8FB8C2; }
  .tv-input:focus { border-color: #FFFFFF; }
  .tv-input.has-error { border-color: #FFB4A2; }
  .tv-add {
    border: none;
    border-radius: 12px;
    background: #FB8B24;
    color: #1A1204;
    font: inherit;
    font-size: 16px;
    font-weight: 700;
    padding: 14px 16px;
    cursor: pointer;
  }
  .tv-error { margin: 0; color: #FFB4A2; font-size: 15px; font-weight: 600; }

  .tv-main { padding: 56px 48px; max-width: 760px; }
  .tv-empty { font-size: 20px; max-width: 28ch; line-height: 1.4; margin: 0; }

  .tv-list { list-style: none; margin: 0; padding: 0; }
  .tv-row {
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 20px 0;
    border-bottom: 1px solid #D5E2E7;
  }
  .tv-check {
    flex: none;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    border: 2px solid #0F4C5C;
    background: transparent;
    color: #FFFFFF;
    font-size: 18px;
    line-height: 1;
    cursor: pointer;
    display: grid;
    place-items: center;
  }
  .tv-check[aria-pressed='true'] { background: #0F4C5C; }
  .tv-text { flex: 1; font-size: 20px; font-weight: 600; overflow-wrap: anywhere; }
  .tv-row.done .tv-text { text-decoration: line-through; color: #8AA3AB; font-weight: 400; }
  .tv-del {
    border: none;
    background: transparent;
    color: #5F7B84;
    font: inherit;
    font-size: 15px;
    text-decoration: underline;
    cursor: pointer;
  }

  .tv-page button:focus-visible,
  .tv-page input:focus-visible {
    outline: 3px solid #FB8B24;
    outline-offset: 2px;
  }

  @media (max-width: 760px) {
    .tv-page { grid-template-columns: 1fr; }
    .tv-side { padding: 32px 20px; gap: 20px; }
    .tv-form { margin-top: 0; }
    .tv-main { padding: 28px 20px 64px; }
  }
`;

export default function TaskTracker() {
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const remaining = tasks.filter((task) => !task.completed).length;

  const handleTitleChange = (e) => {
    setTaskTitle(e.target.value);
    if (errorMessage) setErrorMessage('');
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmedTitle = taskTitle.trim();

    if (trimmedTitle === '') {
      setErrorMessage('Task title cannot be empty.');
      return;
    }

    const newTask = {
      id: Date.now(),
      title: trimmedTitle,
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setTaskTitle('');
    setErrorMessage('');
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <div className={`tv-page ${font.className}`}>
      <style>{styles}</style>

      <aside className="tv-side">
        <h1 className="tv-title">Task tracker</h1>

        <div>
          <p className="tv-big">{remaining}</p>
          <p className="tv-big-label">
            {remaining === 1 ? 'task left to do' : 'tasks left to do'}
          </p>
        </div>

        <form className="tv-form" onSubmit={handleAddTask}>
          <input
            className={`tv-input${errorMessage ? ' has-error' : ''}`}
            type="text"
            value={taskTitle}
            onChange={handleTitleChange}
            placeholder="Write a task"
            aria-label="Task title"
            aria-invalid={errorMessage ? 'true' : 'false'}
          />
          {errorMessage && (
            <p className="tv-error" role="alert">
              {errorMessage}
            </p>
          )}
          <button className="tv-add" type="submit">
            Add task
          </button>
        </form>
      </aside>

      <main className="tv-main">
        {tasks.length === 0 ? (
          <p className="tv-empty">
            No tasks added yet. Start by creating one above!
          </p>
        ) : (
          <ul className="tv-list">
            {tasks.map((task) => (
              <li
                key={task.id}
                className={`tv-row${task.completed ? ' done' : ''}`}
              >
                <button
                  className="tv-check"
                  onClick={() => toggleTask(task.id)}
                  aria-pressed={task.completed}
                  aria-label={
                    task.completed
                      ? `Mark "${task.title}" as not done`
                      : `Mark "${task.title}" as done`
                  }
                >
                  {task.completed ? '✓' : ''}
                </button>
                <span className="tv-text">{task.title}</span>
                <button className="tv-del" onClick={() => deleteTask(task.id)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
