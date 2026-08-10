const Document = require('../models/Document');
const { findNodeById, removeNodeById } = require('../services/astService');
const { sanitizeContent } = require('../services/sanitize');

function sanitizeDocumentContent(body) {
  if (typeof body.content === 'string') body.content = sanitizeContent(body.content);
  return body;
}

// Create document
exports.createDocument = async (req, res, next) => {
  try {
    const doc = new Document(sanitizeDocumentContent({ ...req.body }));
    const saved = await doc.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400);
    next(err); // uses global error handler
  }
};

// Get all documents
exports.getDocuments = async (req, res, next) => {
  try {
    const docs = await Document.find().lean();
    res.json(docs);
  } catch (err) {
    next(err);
  }
};

// Get document by id
exports.getDocumentById = async (req, res, next) => {
  try {
    const doc = await Document.findById(req.params.id).lean();
    if (!doc) return res.status(404).json({ error: 'Not found' });
    res.json(doc);
  } catch (err) {
    next(err);
  }
};

// Update whole document
exports.updateDocument = async (req, res, next) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Not found' });
    doc.set(sanitizeDocumentContent({ ...req.body }));
    await doc.save();
    res.json(doc);
  } catch (err) {
    res.status(400);
    next(err);
  }
};

// Delete document
exports.deleteDocument = async (req, res, next) => {
  try {
    const deleted = await Document.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Document not found' });
    }
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};

// Patch a single node
exports.patchNode = async (req, res, next) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Document not found' });

    const nodeId = req.params.nodeId;
    const node = findNodeById(doc.nodes, nodeId);

    if (!node) {
      return res.status(404).json({ error: `Node ${nodeId} not found` });
    }

    if (req.body.type !== undefined) node.type = req.body.type;
    if (req.body.content !== undefined) node.content = req.body.content;
    if (req.body.props !== undefined) node.props = req.body.props;
    if (req.body.children !== undefined) node.children = req.body.children;

    await doc.save();
    res.json(doc);
  } catch (err) {
    res.status(400);
    next(err);
  }
};

// Delete a single node
exports.deleteNode = async (req, res, next) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Document not found' });

    const nodeId = req.params.nodeId;
    const removed = removeNodeById(doc.nodes, nodeId);

    if (!removed) {
      return res.status(404).json({ error: `Node ${nodeId} not found` });
    }

    await doc.save();
    res.status(204).end();
  } catch (err) {
    res.status(400);
    next(err);
  }
};
