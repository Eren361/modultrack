import { Router } from 'express';
import { z } from 'zod';
import { UniModule } from '../models/Module.js';

const router = Router();

// create / update schema
const moduleSchema = z.object({
  name: z.string().min(1),
  status: z.enum(['geplant', 'belegt', 'abgeschlossen']).default('geplant'),
  lp: z.number().int().nonnegative().default(6),
  note: z.number().min(1).max(5).nullable().optional(), // 1.0-5.0 noten
  graded: z.enum(['benotet', 'unbenotet']).default('benotet'),
  countsInAverage: z.enum(['ja', 'nein']).default('ja'),
});

// LIST + FILTER
router.get('/', async (req, res, next) => {
  try {
    const { status, q } = req.query as Record<string, string>;
    const query: any = {};
    if (status) query.status = status;
    if (q) query.name = { $regex: q, $options: 'i' };

    const items = await UniModule.find(query).sort({ updatedAt: -1 });
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

// CREATE
router.post('/', async (req, res, next) => {
  try {
    const parsed = moduleSchema.parse(req.body);
    const created = await UniModule.create(parsed);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});
router.put('/:id', async (req, res) => {
  const updated = await UniModule.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(updated)
})

// UPDATE
router.patch('/:id', async (req, res, next) => {
  try {
    const parsed = moduleSchema.partial().parse(req.body);
    const updated = await UniModule.findByIdAndUpdate(req.params.id, parsed, { new: true });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// DELETE
router.delete('/:id', async (req, res, next) => {
  try {
    await UniModule.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;

