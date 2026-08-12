const mongoose = require('mongoose');
const { Schema } = mongoose;

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String },
  role: { type: String, enum: ['Owner', 'Editor', 'Viewer'], default: 'Viewer' },
  status: { type: String, enum: ['active', 'invited'], default: 'active' },
  teamId: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
