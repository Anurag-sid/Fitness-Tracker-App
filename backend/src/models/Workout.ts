import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IExercise {
  name: string;
  sets: number;
  reps: number;
  weight?: number; // in kg
  duration?: number; // in minutes
  distance?: number; // in km
  restTime?: number; // in seconds
  notes?: string;
}

export interface IWorkout extends Document {
  userId: Types.ObjectId;
  date: Date;
  name: string;
  exercises: IExercise[];
  totalDuration: number; // in minutes
  caloriesBurned?: number;
  notes?: string;
  mood?: 'great' | 'good' | 'okay' | 'tired' | 'exhausted';
  createdAt: Date;
  updatedAt: Date;
}

const exerciseSchema = new Schema<IExercise>({
  name: {
    type: String,
    required: true,
  },
  sets: {
    type: Number,
    required: true,
    min: 1,
  },
  reps: {
    type: Number,
    required: true,
    min: 1,
  },
  weight: {
    type: Number,
    min: 0,
  },
  duration: {
    type: Number,
    min: 0,
  },
  distance: {
    type: Number,
    min: 0,
  },
  restTime: {
    type: Number,
    min: 0,
  },
  notes: String,
});

const workoutSchema = new Schema<IWorkout>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: {
    type: Date,
    required: true,
    default: Date.now,
  },
  name: {
    type: String,
    required: true,
  },
  exercises: [exerciseSchema],
  totalDuration: {
    type: Number,
    required: true,
    min: 0,
  },
  caloriesBurned: {
    type: Number,
    min: 0,
  },
  notes: String,
  mood: {
    type: String,
    enum: ['great', 'good', 'okay', 'tired', 'exhausted'],
  },
}, {
  timestamps: true,
});

// Index for efficient querying
workoutSchema.index({ userId: 1, date: -1 });

export const Workout = mongoose.model<IWorkout>('Workout', workoutSchema);