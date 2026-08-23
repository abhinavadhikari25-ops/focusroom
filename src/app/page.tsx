"use client";

import { useEffect, useState } from "react";

type Task = {
  id: number;
  title: string;
  tag: string;
  done: boolean;
};

const initialTasks: Task[] = [
  { id: 1, title: "Outline the homepage flow", tag: "Product", done: true },
  { id: 2, title: "Write the first project brief", tag: "Deep work", done: false },
  { id: 3, title: "Review open design questions", tag: "Planning", done: false },
];

const modes = [
  { label: "Focus", minutes: 25 },
  { label: "Short break", minutes: 5 },
  { label: "Long break", minutes: 15 },
];

export default function Home() {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState("");
  const [mode, setMode] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [activeNav, setActiveNav] = useState("Today");

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((current) => {
        if (current <= 1) {
          setIsRunning(false);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  const minutes = Math.floor(secondsLeft / 60).toString().padStart(2, "0");
  const seconds = (secondsLeft % 60).toString().padStart(2, "0");
  const completedTasks = tasks.filter((task) => task.done).length;

  function chooseMode(index: number) {
    setMode(index);
    setSecondsLeft(modes[index].minutes * 60);
    setIsRunning(false);
  }

  function resetTimer() {
    setSecondsLeft(modes[mode].minutes * 60);
    setIsRunning(false);
  }

  function addTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = newTask.trim();
    if (!title) return;
    setTasks((current) => [...current, { id: Date.now(), title, tag: "Inbox", done: false }]);
    setNewTask("");
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">f</span><span>focusroom</span></div>
        <div className="workspace"><span className="avatar">AR</span><span><strong>Alex Rivera</strong><small>Personal space</small></span><span className="chevron">v</span></div>
        <nav className="main-nav" aria-label="Main navigation">
          {["Today", "Tasks", "Analytics"].map((item) => (
            <button className={activeNav === item ? "nav-item active" : "nav-item"} key={item} onClick={() => setActiveNav(item)}>
              <span className={`nav-icon ${item.toLowerCase()}`} aria-hidden="true">{item === "Today" ? "o" : item === "Tasks" ? "=" : "~"}</span>{item}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom"><button className="nav-item"><span className="nav-icon">?</span>Help & feedback</button><button className="nav-item"><span className="nav-icon">[ ]</span>Settings</button></div>
      </aside>

      <main className="content">
        <header className="topbar"><div><p className="eyebrow">Sunday, August 23, 2026</p><h1>Good morning, Alex <span className="sun">*</span></h1></div><div className="top-actions"><button className="icon-button" aria-label="Notifications">bell</button><button className="profile-button"><span className="avatar">AR</span><span className="profile-name">Alex Rivera</span><span className="chevron">v</span></button></div></header>

        <section className="welcome-row"><div><p className="section-kicker">Your day at a glance</p><h2>Make space for what matters.</h2></div><button className="primary-button" onClick={() => { setMode(0); setSecondsLeft(1500); setIsRunning(true); }}>Start a focus session <span aria-hidden="true">-&gt;</span></button></section>

        <section className="dashboard-grid">
          <div className="timer-panel panel">
            <div className="panel-heading"><div><p className="section-kicker">Focus timer</p><h3>{modes[mode].label} time</h3></div><span className="session-count">Session 04</span></div>
            <div className="timer-ring"><div className="timer-inner"><span className="timer-time">{minutes}:{seconds}</span><span className="timer-caption">{isRunning ? "In progress" : "Ready when you are"}</span></div></div>
            <div className="mode-tabs" role="tablist">{modes.map((item, index) => <button key={item.label} className={mode === index ? "mode-tab selected" : "mode-tab"} onClick={() => chooseMode(index)}>{item.label}</button>)}</div>
            <div className="timer-controls"><button className="reset-button" onClick={resetTimer}>Reset</button><button className="play-button" onClick={() => setIsRunning((current) => !current)}>{isRunning ? "Pause" : "Start"}<span aria-hidden="true">{isRunning ? "||" : ">"}</span></button></div>
          </div>

          <div className="tasks-panel panel"><div className="panel-heading"><div><p className="section-kicker">Today&apos;s focus</p><h3>{completedTasks} of {tasks.length} tasks complete</h3></div><button className="more-button" aria-label="More task options">...</button></div><div className="progress-bar"><span style={{ width: `${tasks.length ? (completedTasks / tasks.length) * 100 : 0}%` }} /></div><div className="task-list">{tasks.map((task) => <label className={task.done ? "task completed" : "task"} key={task.id}><input type="checkbox" checked={task.done} onChange={() => setTasks((current) => current.map((item) => item.id === task.id ? { ...item, done: !item.done } : item))} /><span className="checkmark" /><span className="task-copy"><strong>{task.title}</strong><small>{task.tag}</small></span></label>)}</div><form className="add-task" onSubmit={addTask}><span aria-hidden="true">+</span><input value={newTask} onChange={(event) => setNewTask(event.target.value)} placeholder="Add a task" aria-label="New task" /></form></div>
        </section>

        <section className="lower-grid"><div className="stat-panel panel"><div className="panel-heading"><div><p className="section-kicker">This week</p><h3>Your rhythm</h3></div><button className="text-button">View analytics -&gt;</button></div><div className="stat-content"><div className="big-stat">8.5<span>h</span><small>focused this week</small></div><div className="bar-chart" aria-label="Focus hours by day">{[42, 68, 54, 82, 58, 91, 35].map((height, index) => <div className="chart-day" key={index}><div className="chart-bar" style={{ height: `${height}%` }} /><small>{["M", "T", "W", "T", "F", "S", "S"][index]}</small></div>)}</div></div></div><div className="streak-panel panel"><div className="streak-icon">7</div><div><p className="section-kicker">Current streak</p><h3>7 days in a row</h3><p className="muted">You&apos;re building a habit that lasts.</p></div><span className="streak-arrow">-&gt;</span></div></section>
        <footer><span>Focusroom</span><span>One focused day at a time.</span></footer>
      </main>
    </div>
  );
}
