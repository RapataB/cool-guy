import mongoose from 'mongoose';

const characterSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    avatarUrl: { type: String },
    systemPrompt: { type: String, required: true },
    creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // null = preset
    tags: [{ type: String }]
  },
  { timestamps: true }
);

export default mongoose.model('Character', characterSchema);
