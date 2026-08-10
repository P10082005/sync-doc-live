const mongoose = require('mongoose');
const { Schema } = mongoose;

const AstNodeSchema = new Schema({
nodeId: { type: String, required: true }, // stable ID used by client/CRDT
type: { type: String, required: true, enum: ['paragraph', 'heading', 'code_block', 'list', 'list_item'] },
content: { type: String, default: '' },
props: { type: Schema.Types.Mixed, default: {} },
}, { _id: false, timestamps: false });

// Replace children with recursive typed schema
AstNodeSchema.add({
children: [AstNodeSchema]
});
module.exports = AstNodeSchema;