import { z } from 'zod';
import Character from '../models/Character.js';

const upsertSchema = z.object({
  name: z.string().min(2),
  avatarUrl: z.string().url().optional().or(z.literal('')),
  systemPrompt: z.string().min(10),
  tags: z.array(z.string()).optional()
});

export const listCharacters = async (req, res) => {
  const userId = req.userId;
  const chars = await Character.find({ $or: [{ creator: null }, { creator: userId }] }).sort('-createdAt');
  res.json(chars);
};

export const createCharacter = async (req, res) => {
  try {
    const data = upsertSchema.parse(req.body);
    const char = await Character.create({ ...data, creator: req.userId });
    res.status(201).json(char);
  } catch (e) {
    res.status(400).json({ error: 'Invalid input', details: e.issues || e.message });
  }
};

export const updateCharacter = async (req, res) => {
  try {
    const data = upsertSchema.partial().parse(req.body);
    const char = await Character.findOneAndUpdate(
      { _id: req.params.id, creator: req.userId },
      data,
      { new: true }
    );
    if (!char) return res.status(404).json({ error: 'Not found' });
    res.json(char);
  } catch (e) {
    res.status(400).json({ error: 'Invalid input', details: e.issues || e.message });
  }
};

export const deleteCharacter = async (req, res) => {
  const deleted = await Character.findOneAndDelete({ _id: req.params.id, creator: req.userId });
  if (!deleted) return res.status(404).json({ error: 'Not found' });
  res.json({ success: true });
};
