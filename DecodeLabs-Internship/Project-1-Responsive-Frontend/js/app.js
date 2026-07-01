/* ===========================================================
   GreenDesk — app.js
   Basic state management + interactive functionality
   Pure JavaScript, no frameworks or libraries.
   =========================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'greendesk.tasks.v1';

  /** @type {{id: string, text: string, done: boolean}[]} */
  let tasks = loadTasks();
  let currentFilter = 'all'; // 'all' | 'active' | 'completed'

  // ----- DOM references -----
  const taskForm = document.getElementById('taskForm');
  const taskInput = document.getElementById('task-input');
  const taskList = document.getElementById('taskList');
  const taskCount = document.getElementById('taskCount');
  const emptyState = document.getElementById('emptyState');
  const formHint = document.getElementById('formHint');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const ringProgress = document.getElementById('ringProgress');
  const ringText = document.getElementById('ringText');
  const ringCaption = document.getElementById('ringCaption');
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  const yearSpan = document.getElementById('year');

  const RING_CIRCUMFERENCE = 2 * Math.PI * 52; // matches r=52 in the SVG

  init();

  function init() {
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();

    taskForm.addEventListener('submit', handleAddTask);
    filterButtons.forEach((btn) =>
      btn.addEventListener('click', () => setFilter(btn.dataset.filter))
    );
    navToggle.addEventListener('click', toggleNav);

    // Close mobile nav after a link is chosen
    primaryNav.querySelectorAll('a').forEach((link) =>
      link.addEventListener('click', () => {
        if (window.innerWidth < 768) closeNav();
      })
    );

    render();
  }

  // ----- State mutations -----

  function handleAddTask(event) {
    event.preventDefault();
    const value = taskInput.value.trim();

    if (!value) {
      showHint('Type something before adding a task.');
      taskInput.focus();
      return;
    }

    tasks.push({ id: createId(), text: value, done: false });
    taskInput.value = '';
    showHint('');
    persistAndRender();
    taskInput.focus();
  }

  function toggleTask(id) {
    tasks = tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    );
    persistAndRender();
  }

  function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    persistAndRender();
  }

  function setFilter(filter) {
    currentFilter = filter;
    filterButtons.forEach((btn) => {
      const isActive = btn.dataset.filter === filter;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
    render();
  }

  // ----- Rendering -----

  function persistAndRender() {
    saveTasks(tasks);
    render();
  }

  function render() {
    const visibleTasks = tasks.filter((task) => {
      if (currentFilter === 'active') return !task.done;
      if (currentFilter === 'completed') return task.done;
      return true;
    });

    taskList.innerHTML = '';
    visibleTasks.forEach((task) => taskList.appendChild(buildTaskElement(task)));

    emptyState.classList.toggle('is-visible', visibleTasks.length === 0);

    const total = tasks.length;
    const completed = tasks.filter((t) => t.done).length;
    taskCount.textContent = `${total} ${total === 1 ? 'task' : 'tasks'}`;

    updateRing(total, completed);
  }

  function buildTaskElement(task) {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.done ? ' is-done' : '');

    const checkBtn = document.createElement('button');
    checkBtn.className = 'task-check';
    checkBtn.type = 'button';
    checkBtn.setAttribute(
      'aria-label',
      task.done ? `Mark "${task.text}" as not done` : `Mark "${task.text}" as done`
    );
    checkBtn.innerHTML =
      '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6l3 3 5-6" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    checkBtn.addEventListener('click', () => toggleTask(task.id));

    const label = document.createElement('span');
    label.className = 'task-label';
    label.textContent = task.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'task-delete';
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Remove';
    deleteBtn.setAttribute('aria-label', `Remove "${task.text}"`);
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    li.append(checkBtn, label, deleteBtn);
    return li;
  }

  function updateRing(total, completed) {
    const ratio = total === 0 ? 0 : completed / total;
    const offset = RING_CIRCUMFERENCE * (1 - ratio);

    ringProgress.style.strokeDashoffset = String(offset);
    ringText.textContent = `${Math.round(ratio * 100)}%`;

    if (total === 0) {
      ringCaption.textContent = 'No tasks yet — add one to begin';
    } else if (completed === total) {
      ringCaption.textContent = 'All done for today. Nice work.';
    } else {
      ringCaption.textContent = `${completed} of ${total} complete`;
    }
  }

  function showHint(message) {
    formHint.textContent = message;
  }

  // ----- Nav toggle (mobile) -----

  function toggleNav() {
    const isOpen = primaryNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  }

  function closeNav() {
    primaryNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  // ----- Persistence -----

  function loadTasks() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      console.warn('GreenDesk: could not read saved tasks, starting fresh.', err);
      return [];
    }
  }

  function saveTasks(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (err) {
      console.warn('GreenDesk: could not save tasks.', err);
    }
  }

  function createId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }
})();
