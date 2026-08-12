const bcrypt = require('bcryptjs');
const User = require('../models/User');

exports.getTeamMembers = async (req, res, next) => {
  try {
    const members = await User.find({ teamId: req.user.teamId }).select('-password').lean();
    res.json(members);
  } catch (err) {
    next(err);
  }
};

exports.inviteMember = async (req, res, next) => {
  try {
    if (req.user.role !== 'Owner') {
      return res.status(403).json({ error: 'Only team owners can invite members' });
    }

    const { name, email, role } = req.body || {};
    if (!name || !email || !role) {
      return res.status(400).json({ error: 'Name, email, and role are required' });
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({ error: 'A user with that email already exists' });
    }

    const invited = new User({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      role,
      status: 'invited',
      teamId: req.user.teamId,
    });

    await invited.save();
    res.status(201).json({
      id: invited._id,
      name: invited.name,
      email: invited.email,
      role: invited.role,
      status: invited.status,
      createdAt: invited.createdAt,
      updatedAt: invited.updatedAt,
    });
  } catch (err) {
    next(err);
  }
};

exports.updateMemberRole = async (req, res, next) => {
  try {
    if (req.user.role !== 'Owner') {
      return res.status(403).json({ error: 'Only team owners can update roles' });
    }

    const { role } = req.body || {};
    if (!role) {
      return res.status(400).json({ error: 'Role is required' });
    }

    const member = await User.findOne({ _id: req.params.id, teamId: req.user.teamId });
    if (!member) return res.status(404).json({ error: 'Member not found' });
    if (member._id.equals(req.user._id)) {
      return res.status(400).json({ error: 'Cannot change owner role' });
    }

    member.role = role;
    await member.save();
    res.json({ id: member._id, role: member.role });
  } catch (err) {
    next(err);
  }
};

exports.removeMember = async (req, res, next) => {
  try {
    if (req.user.role !== 'Owner') {
      return res.status(403).json({ error: 'Only team owners can remove members' });
    }

    const member = await User.findOne({ _id: req.params.id, teamId: req.user.teamId });
    if (!member) return res.status(404).json({ error: 'Member not found' });
    if (member._id.equals(req.user._id)) {
      return res.status(400).json({ error: 'Cannot remove the owner' });
    }

    await member.deleteOne();
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};
