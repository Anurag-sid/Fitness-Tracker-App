import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IGoal extends Document {
  userId: Types.ObjectId;
  type: 'weight_loss' | 'weight_gain' | 'muscle_gain' | 'endurance' | 'strength' | 'custom';
  title: string;
  description: string;
  targetValue: number;
  currentValue: number;
  unit: string; // kg, lbs, minutes, reps, etc.
  startDate: Date;
  targetDate: Date;
  status: 'active' | 'completed' | 'paused' | 'failed';
  progress: number; // percentage
  milestones: {
    value: number;
    date: Date;
    achieved: boolean;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const goalSchema = new Schema<IGoal>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
    type: String,
    enum: ['weight_loss', 'weight_gain', 'muscle_gain', 'endurance', 'strength', 'custom'],
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  targetValue: {
    type: Number,
    required: true,
  },
  currentValue: {
    type: Number,
    required: true,
  },
  unit: {
    type: String,
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
    default: Date.now,
  },
  targetDate: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    enum: ['active', 'completed', 'paused', 'failed'],
    default: 'active',
  },
  progress: {
    type: Number,
    default: 0,
    min: 0,
    max: 100,
  },
  milestones: [{
    value: {
      type: Number,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    achieved: {
      type: Boolean,
      default: false,
    },
  }],
}, {
  timestamps: true,
});

// Index for efficient querying
goalSchema.index({ userId: 1, status: 1 });

// Pre-save hook to calculate progress
goalSchema.pre('save', function(next) {
  const totalChange = Math.abs(this.targetValue - this.startValue);
  const currentChange = Math.abs(this.currentValue - this.startValue);
  
  if (totalChange === 0) {
    this.progress = 100;
  } else {
    this.progress = Math.min(Math.round((currentChange / totalChange) * 100), 100);
  }
  
  // Check if goal is completed
  if (this.progress >= 100) {
    this.status = 'completed';
  }
  
  // Update milestone achievements
  this.milestones.forEach(milestone => {
    if (this.type === 'weight_loss') {
      milestone.achieved = this.currentValue <= milestone.value;
    } else {
      milestone.achieved = this.currentValue >= milestone.value;
    }
  });
  
  next();
});

// Add virtual for startValue
goalSchema.virtual('startValue').get(function() {
  return this.milestones[0]?.value || this.currentValue;
});

export const Goal = mongoose.model<IGoal>('Goal', goalSchema);