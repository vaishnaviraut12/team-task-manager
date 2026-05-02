const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Project = require('../models/Project');
router.get('/', auth, async (req, res) => {
  try {
    const projects = await Project.find({
      $or: [{ owner: req.user.id }, { members: req.user.id }]
    }).populate('owner', 'name email').populate('members', 'name email');
    res.json(projects);
  } catch (err) { res.status(500).json({ msg: 'Server error' }); }
});
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'Admin') return res.status(403).json({ msg: 'Admins only' });
  try {
    const project = new Project({ ...req.body, owner: req.user.id });
    await project.save();
    res.json(project);
  } catch (err) { res.status(500).json({ msg: 'Server error' }); }
});
router.post('/:id/members', auth, async (req, res) => {
  if (req.user.role !== 'Admin') return res.status(403).json({ msg: 'Admins only' });
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { members: req.body.userId } },
      { new: true }
    );
    res.json(project);
  } catch (err) { res.status(500).json({ msg: 'Server error' }); }
});
router.delete('/:id', auth, async (req, res) => {
  if (req.user.role !== 'Admin') return res.status(403).json({ msg: 'Admins only' });
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Project deleted' });
  } catch (err) { res.status(500).json({ msg: 'Server error' }); }
});
module.exports = router;
