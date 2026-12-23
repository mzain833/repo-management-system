import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: true,
    },

    requiredVolunteers: {
      type: Number,
      required: true,
      min: 1,
    },

    skillsRequired: {
      type: [String],
      default: [],
    },

    projectImage: {
      type: String,
      default: '',
    },

    manager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],

    status: {
      type: String,
      enum: ['pending', 'approved', 'active', 'completed', 'rejected'],
      default: 'pending',
    },

    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    impactScore: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Project', projectSchema);