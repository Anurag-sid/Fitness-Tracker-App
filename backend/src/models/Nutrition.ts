import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IFood {
  name: string;
  quantity: number;
  unit: string; // grams, pieces, cups, etc.
  calories: number;
  protein?: number; // in grams
  carbs?: number; // in grams
  fat?: number; // in grams
  fiber?: number; // in grams
  sugar?: number; // in grams
  sodium?: number; // in mg
}

export interface INutrition extends Document {
  userId: Types.ObjectId;
  date: Date;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  foods: IFood[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  waterIntake?: number; // in ml
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const foodSchema = new Schema<IFood>({
  name: {
    type: String,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 0,
  },
  unit: {
    type: String,
    required: true,
  },
  calories: {
    type: Number,
    required: true,
    min: 0,
  },
  protein: {
    type: Number,
    min: 0,
    default: 0,
  },
  carbs: {
    type: Number,
    min: 0,
    default: 0,
  },
  fat: {
    type: Number,
    min: 0,
    default: 0,
  },
  fiber: {
    type: Number,
    min: 0,
    default: 0,
  },
  sugar: {
    type: Number,
    min: 0,
    default: 0,
  },
  sodium: {
    type: Number,
    min: 0,
    default: 0,
  },
});

const nutritionSchema = new Schema<INutrition>({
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
  mealType: {
    type: String,
    enum: ['breakfast', 'lunch', 'dinner', 'snack'],
    required: true,
  },
  foods: [foodSchema],
  totalCalories: {
    type: Number,
    required: true,
    min: 0,
  },
  totalProtein: {
    type: Number,
    min: 0,
    default: 0,
  },
  totalCarbs: {
    type: Number,
    min: 0,
    default: 0,
  },
  totalFat: {
    type: Number,
    min: 0,
    default: 0,
  },
  waterIntake: {
    type: Number,
    min: 0,
  },
  notes: String,
}, {
  timestamps: true,
});

// Index for efficient querying
nutritionSchema.index({ userId: 1, date: -1 });

// Pre-save hook to calculate totals
nutritionSchema.pre('save', function(next) {
  this.totalCalories = this.foods.reduce((sum, food) => sum + food.calories, 0);
  this.totalProtein = this.foods.reduce((sum, food) => sum + (food.protein || 0), 0);
  this.totalCarbs = this.foods.reduce((sum, food) => sum + (food.carbs || 0), 0);
  this.totalFat = this.foods.reduce((sum, food) => sum + (food.fat || 0), 0);
  next();
});

export const Nutrition = mongoose.model<INutrition>('Nutrition', nutritionSchema);