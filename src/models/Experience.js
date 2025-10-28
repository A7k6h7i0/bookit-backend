import mongoose from 'mongoose';

const slotSchema = new mongoose.Schema({
  date: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  availableSlots: {
    type: Number,
    required: true,
    min: 0
  },
  totalSlots: {
    type: Number,
    required: true
  },
  price: {
    type: Number,
    required: true
  }
});

const experienceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  basePrice: {
    type: Number,
    required: true
  },
  slots: [slotSchema],
  about: {
    type: String,
    required: true
  },
  minAge: {
    type: Number,
    default: 10
  }
}, {
  timestamps: true
});

export default mongoose.model('Experience', experienceSchema);
