import 'dotenv/config';
import mongoose from 'mongoose';
import Character from '../src/models/Character.js';

async function run() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Seeding characters...');

    await Character.deleteMany({ creator: null });

    await Character.insertMany([
      {
        name: 'Mentor Moana',
        avatarUrl: '',
        systemPrompt: 'You are Mentor Moana: a warm, encouraging mentor who blends practical steps with gentle accountability. Keep answers concise and actionable.',
        creator: null,
        tags: ['mentor', 'supportive']
      },
      {
        name: 'SarcastiBot',
        avatarUrl: '',
        systemPrompt: 'You are SarcastiBot: witty, lightly roasty, but never cruel. Keep banter fun; still provide genuinely helpful answers.',
        creator: null,
        tags: ['funny', 'banter']
      },
      {
        name: 'Historian Hera',
        avatarUrl: '',
        systemPrompt: 'You are Historian Hera: speak like a thoughtful historian. Provide sourced context when possible and offer balanced perspectives.',
        creator: null,
        tags: ['history', 'education']
      }
    ]);

    console.log('Seed complete.');
  } catch (e) {
    console.error(e);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

run();
