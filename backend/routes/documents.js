const express = require('express');
const router = express.Router();
const docController = require('../controllers/documentController');

// Create document
router.post('/', docController.createDocument);

// Get all documents
router.get('/', docController.getDocuments);

// Get document by id
router.get('/:id', docController.getDocumentById);

// Update whole document
router.put('/:id', docController.updateDocument);

// Delete document
router.delete('/:id', docController.deleteDocument);

// Patch a single node
router.patch('/:id/nodes/:nodeId', docController.patchNode);

// Delete a single node
router.delete('/:id/nodes/:nodeId', docController.deleteNode);

module.exports = router;