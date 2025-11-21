import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import modulesRouter from './routes/modules.js';
import { errorMiddleware } from './middleware/error.js';
import { UniModule } from './models/Module'; // varsa zaten skip


const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({ ok: true }));

app.use('/api/modules', modulesRouter);;
app.use(errorMiddleware);

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/roomtrack';

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Mongo connected');
    app.listen(PORT, () => console.log(`API on :${PORT}`));
  })
  .catch((err) => {
    console.error('Mongo connect error', err);
    process.exit(1);
  });


app.get("/endnote", async (req, res) => {
  const modules = await UniModule.find({});
  const affecting = modules.filter(m => m.countsInAverage === 'ja' && m.note != null);

  if (affecting.length === 0) {
    return res.json({ endnote: null });
  }

  const totalWeighted = affecting.reduce((sum, m) => sum + (m.note * m.lp), 0);
  const totalLP = affecting.reduce((sum, m) => sum + m.lp, 0);

  const endnote = totalWeighted / totalLP;

  res.json({ endnote: endnote.toFixed(2) });
});
