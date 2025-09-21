const $ = (s) => document.querySelector(s);
const list = $('#list');
const form = $('#new-task-form');
const input = $('#title');
const tpl = $('#item-template');

const API = {
  async all() {
    const r = await fetch('/api/tasks');
    return r.json();
  },
  async create(title) {
    const r = await fetch('/api/tasks', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ title })
    });
    if (!r.ok) throw new Error('Error creando tarea');
    return r.json();
  },
  async update(id, data) {
    const r = await fetch(`/api/tasks/${id}`, {
      method: 'PUT',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(data)
    });
    if (!r.ok) throw new Error('Error actualizando tarea');
    return r.json();
  },
  async remove(id) {
    const r = await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
    if (!r.ok && r.status !== 204) throw new Error('Error eliminando tarea');
  }
};

function renderItem(task) {
  const node = tpl.content.firstElementChild.cloneNode(true);
  const chk = node.querySelector('.chk');
  const txt = node.querySelector('.txt');
  const del = node.querySelector('.del');

  node.dataset.id = task.id;
  chk.checked = !!task.done;
  txt.textContent = task.title;

  chk.addEventListener('change', async () => {
    try {
      await API.update(task.id, { done: chk.checked });
    } catch (e) {
      chk.checked = !chk.checked; // revertir si falló
      alert(e.message);
    }
  });

  del.addEventListener('click', async () => {
    if (!confirm('¿Eliminar esta tarea?')) return;
    try {
      await API.remove(task.id);
      node.remove();
    } catch (e) {
      alert(e.message);
    }
  });

  return node;
}

async function renderList() {
  list.innerHTML = '';
  const tasks = await API.all();
  tasks.forEach(t => list.appendChild(renderItem(t)));
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  try {
    const task = await API.create(title);
    list.appendChild(renderItem(task));
    form.reset();
    input.focus();
  } catch (e) {
    alert(e.message);
  }
});

renderList();
