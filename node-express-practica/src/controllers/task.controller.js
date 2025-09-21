let tasks = [{ id: 1, title: 'Aprender Node.js', done: false }];
let nextId = 2;

const findTask = id => tasks.find(t => t.id === Number(id));
const validateTitle = title => typeof title === 'string' && title.trim().length > 0;

export const createTasksController = (bus) => {
  const list = (req, res) => res.json(tasks);

  const get = (req, res) => {
    const task = findTask(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  };

  const create = (req, res) => {
    const { title } = req.body;
    if (!validateTitle(title)) return res.status(400).json({ error: 'Title is required' });
    const task = { id: nextId++, title: title.trim(), done: false };
    tasks.push(task);
    bus.emit('task:created', { id: task.id, title: task.title });
    res.status(201).json(task);
  };

  const update = (req, res) => {
    const task = findTask(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    const { title, done } = req.body;
    if (title !== undefined) {
      if (!validateTitle(title)) return res.status(400).json({ error: 'Invalid title' });
      task.title = title.trim();
    }
    if (done !== undefined) task.done = Boolean(done);

    bus.emit('task:updated', { id: task.id, title: task.title, done: task.done });
    res.json(task);
  };

  const remove = (req, res) => {
    const id = Number(req.params.id);
    const idx = tasks.findIndex(t => t.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Task not found' });
    const [deleted] = tasks.splice(idx, 1);
    bus.emit('task:deleted', { id: deleted.id });
    res.status(204).send();
  };

  return { list, get, create, update, remove };
};
