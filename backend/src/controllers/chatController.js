import { z } from 'zod';
import Character from '../models/Character.js';
import Message from '../models/Message.js';
import { chatWithLLM } from '../utils/llmProvider.js';

const chatSchema = z.object({
  characterId: z.string(),
  message: z.string().min(1)
});

export const sendMessage = async (req, res) => {
  try {
    const { characterId, message } = chatSchema.parse(req.body);
    const character = await Character.findById(characterId);
    if (!character) return res.status(404).json({ error: 'Character not found' });

    // Store user message
    await Message.create({ user: req.userId, character: character._id, role: 'user', content: message });

    // Collect last 20 messages for context
    const history = await Message.find({ user: req.userId, character: character._id })
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();

    const ordered = history.reverse().map(m => ({ role: m.role, content: m.content }));

    const reply = await chatWithLLM({
      systemPrompt: character.systemPrompt,
      messages: ordered
    });

    await Message.create({ user: req.userId, character: character._id, role: 'assistant', content: reply });

    res.json({ reply });
  } catch (e) {
    if (e?.issues) return res.status(400).json({ error: 'Invalid input', details: e.issues });
    res.status(500).json({ error: 'Server error' });
  }
};
