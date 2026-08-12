const express = require('express');
const router = express.Router();
const teamController = require('../controllers/teamController');

router.get('/', teamController.getTeamMembers);
router.post('/', teamController.inviteMember);
router.put('/:id/role', teamController.updateMemberRole);
router.delete('/:id', teamController.removeMember);

module.exports = router;
