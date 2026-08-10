const mongoose = require('mongoose');
const AstNodeSchema = require('./AstNode');
const { Schema } = mongoose;

const DocumentSchema = new Schema({
  title: { type: String, required: true },
  content: { type: String, default: "" },
  nodes: { type: [AstNodeSchema], default: [] },
}, { timestamps: true });

function validateNodes(nodes, path = 'root') {
  if (!Array.isArray(nodes)) throw new Error(`${path} must be an array`);

  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    const nodePath = `${path}.${node.nodeId || i}`;

    if (!node || typeof node.type !== 'string' || node.type.trim() === '') {
      throw new Error(`Invalid or missing type at ${nodePath}`);
    }

    if (node.type === 'heading') {
      const level = node.props && node.props.level;
      if (typeof level !== 'number' || level < 1 || level > 6) {
        throw new Error(`Heading at ${nodePath} requires props.level in 1..6`);
      }
    }

    if (node.type === 'list') {
      if (!Array.isArray(node.children)) {
        throw new Error(`List at ${nodePath} must have children`);
      }
      for (const child of node.children) {
        if (child.type !== 'list_item') {
          throw new Error(`List children at ${nodePath} must be list_item`);
        }
      }
    }

    if (node.children && node.children.length > 0) {
      validateNodes(node.children, `${nodePath}.children`);
    }
  }
}

DocumentSchema.pre('save', function () {
  validateNodes(this.nodes);
});

module.exports = mongoose.model('Document', DocumentSchema);
