const list = document.getElementById('list');
const form = document.getElementById('form');
const input = document.getElementById('text');
const message = document.getElementById('message');

// Load saved tasks (supplied helper)
let tasks = [];
try {
  const saved = JSON.parse(localStorage.getItem('practice-tasks') || '[]');
  if (Array.isArray(saved)) tasks = saved.filter(x => typeof x === 'string');
} catch {}

function save() {
  localStorage.setItem('practice-tasks', JSON.stringify(tasks));
}

// Save, and tell the user if the browser refuses
function trySave(successText) {
  try {
    save();
    message.textContent = successText;
  } catch {
    message.textContent = 'Could not save. This change will be lost on refresh.';
  }
}

function render() {
  list.replaceChildren();
  tasks.forEach((text, index) => {
    const row = document.createElement('li');
    const label = document.createElement('span');
    label.textContent = text; // textContent shows HTML as plain text

    const button = document.createElement('button');
    button.textContent = 'Delete';
    button.setAttribute('aria-label', 'Delete ' + text);
    button.onclick = () => {
      tasks.splice(index, 1);
      render();
      trySave('Task deleted.');
      input.focus();
    };

    row.append(label, button);
    list.append(row);
  });
}

form.onsubmit = e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) {
    message.textContent = 'Type a task before adding it.';
    input.focus();
    return;
  }
  tasks.push(text);
  render();
  trySave('Task added.');
  input.value = '';
  input.focus();
};

render();
