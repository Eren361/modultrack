import mongoose from 'mongoose';

const moduleSchema = new mongoose.Schema(
  {
    // Modul Name
    name: { type: String, required: true, index: true },

    // Status (z.B. geplant, belegt, abgeschlossen)
    status: {
      type: String,
      enum: ['geplant', 'belegt', 'abgeschlossen'],
      default: 'geplant',
      index: true,
    },

    // LP (Leistungspunkte)
    lp: { type: Number, default: 6 },

    // Note (1.0 - 5.0) oder null
    note: { type: Number, default: null },

    // Benotet oder unbenotet
    graded: {
      type: String,
      enum: ['benotet', 'unbenotet'],
      default: 'benotet',
    },

    // Ortalamayı etkiliyor mu (ja/nein)
    countsInAverage: {
      type: String,
      enum: ['ja', 'nein'],
      default: 'ja',
    },
  },
  { timestamps: true }
);

export const UniModule = mongoose.model('UniModule', moduleSchema);

