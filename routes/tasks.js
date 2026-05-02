const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Task = require('../models/Task');
router.get('/', auth, async (req, res) => {
  try {
    const filter = req.query.project ? { project: req.query.project } : {};
    const tasks = await Task.find(filter)
      .populate('assignedTo', 'name email')
      .populate('project', 'name');
    res.json(tasks);
  } catch (err) { res.status(500).json({ msg: 'Server error' }); }
});
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'Admin') return res.status(403).json({ msg: 'Admins only' });
  try {
    const task = new Task({ ...req.body, createdBy: req.user.id });
    await task.save();
    res.json(task);
  } catch (err) { res.status(500).json({ msg: 'Server error' }); }
});
router.put('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ msg: 'Task not found' });
    if (req.user.role === 'Member') {
      if (String(task.assignedTo) !== req.user.id)
        return res.status(403).json({ msg: 'Not authorized' });
      task.status = req.body.status || task.status;
    } else {
      Object.assign(task, req.body);
    }
    await task.save();
    res.json(task);
  } catch (err) { res.status(500).json({ msg: 'Server error' }); }
});
router.delete('/:id', auth, async (req, res) => {
  if (req.user.role !== 'Admin') return res.status(403).json({ msg: 'Admins only' });
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Task deleted' });
  } catch (err) { res.status(500).json({ msg: 'Server error' }); }
});
module.exports = router;
