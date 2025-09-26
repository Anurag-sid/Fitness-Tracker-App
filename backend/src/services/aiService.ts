import OpenAI from 'openai';
import { AIConversation } from '../models/AIConversation';
import { User } from '../models/User';
import { Workout } from '../models/Workout';
import { Nutrition } from '../models/Nutrition';
import { Goal } from '../models/Goal';

interface CalorieEstimation {
  calories: number;
  explanation: string;
  factors: {
    bmr: number;
    exerciseCalories: number;
    neatCalories: number;
  };
}

interface AIRecommendation {
  type: 'workout' | 'nutrition' | 'recovery' | 'general';
  title: string;
  description: string;
  actionItems: string[];
}

class AIService {
  private openai: OpenAI;

  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || '',
    });
  }

  /**
   * Calculate BMR (Basal Metabolic Rate)
   */
  private calculateBMR(user: any): number {
    const age = new Date().getFullYear() - new Date(user.dateOfBirth).getFullYear();
    
    if (user.gender === 'male') {
      // Mifflin-St Jeor Equation for men
      return (10 * user.weight) + (6.25 * user.height) - (5 * age) + 5;
    } else {
      // Mifflin-St Jeor Equation for women
      return (10 * user.weight) + (6.25 * user.height) - (5 * age) - 161;
    }
  }

  /**
   * Get activity multiplier based on activity level
   */
  private getActivityMultiplier(activityLevel: string): number {
    const multipliers: Record<string, number> = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9,
    };
    return multipliers[activityLevel] || 1.55;
  }

  /**
   * Estimate calories burned for a specific workout
   */
  async estimateWorkoutCalories(
    userId: string,
    workoutData: any
  ): Promise<CalorieEstimation> {
    try {
      const user = await User.findById(userId);
      if (!user) throw new Error('User not found');

      const bmr = this.calculateBMR(user);
      const activityMultiplier = this.getActivityMultiplier(user.activityLevel);

      // Create a detailed prompt for the AI
      const prompt = `
        Based on the following workout data, estimate the calories burned:
        
        User Profile:
        - Age: ${new Date().getFullYear() - new Date(user.dateOfBirth).getFullYear()} years
        - Gender: ${user.gender}
        - Weight: ${user.weight} kg
        - Height: ${user.height} cm
        - Activity Level: ${user.activityLevel}
        - BMR: ${bmr.toFixed(0)} calories/day
        
        Workout Details:
        - Name: ${workoutData.name}
        - Duration: ${workoutData.totalDuration} minutes
        - Exercises: ${JSON.stringify(workoutData.exercises)}
        
        Please provide a JSON response with:
        1. estimated_calories: number
        2. explanation: brief explanation of the calculation
        3. exercise_intensity: 'low', 'moderate', 'high', or 'very_high'
      `;

      const response = await this.openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: 'You are a fitness expert specializing in exercise physiology and calorie estimation. Provide accurate, science-based estimates.',
          },
          { role: 'user', content: prompt },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.3,
        max_tokens: 500,
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');

      return {
        calories: result.estimated_calories || 0,
        explanation: result.explanation || '',
        factors: {
          bmr: bmr,
          exerciseCalories: result.estimated_calories || 0,
          neatCalories: (bmr * activityMultiplier - bmr) / 24 * (workoutData.totalDuration / 60),
        },
      };
    } catch (error) {
      console.error('Error estimating calories:', error);
      throw error;
    }
  }

  /**
   * Get personalized recommendations based on user data
   */
  async getPersonalizedRecommendations(
    userId: string,
    sessionId: string
  ): Promise<AIRecommendation[]> {
    try {
      const user = await User.findById(userId);
      const recentWorkouts = await Workout.find({ userId })
        .sort({ date: -1 })
        .limit(7);
      const recentNutrition = await Nutrition.find({ userId })
        .sort({ date: -1 })
        .limit(7);
      const activeGoals = await Goal.find({ userId, status: 'active' });
      
      // Get or create conversation
      const conversation = await AIConversation.findOrCreateSession(userId, sessionId);

      const prompt = `
        Based on the following user data, provide personalized fitness recommendations:
        
        User Profile:
        - Age: ${new Date().getFullYear() - new Date(user!.dateOfBirth).getFullYear()} years
        - Gender: ${user!.gender}
        - Weight: ${user!.weight} kg
        - Height: ${user!.height} cm
        - Activity Level: ${user!.activityLevel}
        
        Recent Activity (Last 7 days):
        - Workouts: ${recentWorkouts.length} sessions
        - Average calories consumed: ${recentNutrition.length > 0 ? 
            recentNutrition.reduce((sum, n) => sum + n.totalCalories, 0) / recentNutrition.length : 
            'No data'}
        
        Active Goals:
        ${activeGoals.map(g => `- ${g.title}: ${g.progress}% complete`).join('\n')}
        
        Please provide 3-4 specific, actionable recommendations in JSON format.
        Each recommendation should have: type, title, description, and actionItems array.
      `;

      const response = await this.openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: 'You are a certified personal trainer and nutritionist. Provide evidence-based, personalized fitness and nutrition recommendations.',
          },
          ...conversation.messages.slice(-5), // Include last 5 messages for context
          { role: 'user', content: prompt },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.7,
        max_tokens: 1000,
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      
      // Save the interaction to conversation history
      await conversation.addMessage('user', prompt);
      await conversation.addMessage('assistant', response.choices[0].message.content || '');

      return result.recommendations || [];
    } catch (error) {
      console.error('Error getting recommendations:', error);
      throw error;
    }
  }

  /**
   * Chat with AI assistant
   */
  async chat(
    userId: string,
    sessionId: string,
    message: string
  ): Promise<string> {
    try {
      const user = await User.findById(userId);
      const conversation = await AIConversation.findOrCreateSession(userId, sessionId);
      
      // Update conversation context
      const recentWorkout = await Workout.findOne({ userId }).sort({ date: -1 });
      const recentMeal = await Nutrition.findOne({ userId }).sort({ date: -1 });
      const activeGoals = await Goal.find({ userId, status: 'active' });
      
      conversation.context = {
        lastWorkout: recentWorkout?.date,
        lastMeal: recentMeal?.date,
        currentGoals: activeGoals.map(g => g.title),
        healthMetrics: {
          weight: user!.weight,
          bmi: user!.weight / Math.pow(user!.height / 100, 2),
        },
      };
      await conversation.save();

      const systemMessage = `
        You are a knowledgeable fitness and nutrition AI assistant. 
        You have access to the user's fitness data and should provide personalized, 
        evidence-based advice. Be supportive, motivating, and professional.
        
        Current user context:
        - Weight: ${user!.weight} kg
        - Height: ${user!.height} cm
        - BMI: ${(user!.weight / Math.pow(user!.height / 100, 2)).toFixed(1)}
        - Activity Level: ${user!.activityLevel}
        - Active Goals: ${activeGoals.map(g => g.title).join(', ')}
      `;

      const response = await this.openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          { role: 'system', content: systemMessage },
          ...conversation.messages.slice(-10), // Include last 10 messages for context
          { role: 'user', content: message },
        ],
        temperature: 0.8,
        max_tokens: 500,
      });

      const aiResponse = response.choices[0].message.content || '';
      
      // Save the interaction
      await conversation.addMessage('user', message);
      await conversation.addMessage('assistant', aiResponse);

      return aiResponse;
    } catch (error) {
      console.error('Error in AI chat:', error);
      throw error;
    }
  }
}

export default new AIService();