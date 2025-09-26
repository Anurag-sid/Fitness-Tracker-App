import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

export interface IAIConversation extends Document {
  userId: Types.ObjectId;
  sessionId: string;
  messages: IMessage[];
  context: {
    lastWorkout?: Date;
    lastMeal?: Date;
    currentGoals?: string[];
    userPreferences?: Record<string, any>;
    healthMetrics?: {
      weight?: number;
      bmi?: number;
      bodyFat?: number;
    };
  };
  summary?: string;
  lastActive: Date;
  createdAt: Date;
  updatedAt: Date;
}

const messageSchema = new Schema<IMessage>({
  role: {
    type: String,
    enum: ['user', 'assistant', 'system'],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const aiConversationSchema = new Schema<IAIConversation>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  sessionId: {
    type: String,
    required: true,
    unique: true,
  },
  messages: [messageSchema],
  context: {
    lastWorkout: Date,
    lastMeal: Date,
    currentGoals: [String],
    userPreferences: {
      type: Map,
      of: Schema.Types.Mixed,
    },
    healthMetrics: {
      weight: Number,
      bmi: Number,
      bodyFat: Number,
    },
  },
  summary: String,
  lastActive: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

// Index for efficient querying
aiConversationSchema.index({ userId: 1, lastActive: -1 });
aiConversationSchema.index({ sessionId: 1 });

// Method to add a new message
aiConversationSchema.methods.addMessage = function(role: string, content: string) {
  this.messages.push({
    role,
    content,
    timestamp: new Date(),
  });
  this.lastActive = new Date();
  return this.save();
};

// Method to get recent context
aiConversationSchema.methods.getRecentContext = function(messageCount = 10) {
  const recentMessages = this.messages.slice(-messageCount);
  return {
    messages: recentMessages,
    context: this.context,
  };
};

// Static method to find or create session
aiConversationSchema.statics.findOrCreateSession = async function(userId: string, sessionId: string) {
  let conversation = await this.findOne({ userId, sessionId });
  
  if (!conversation) {
    conversation = new this({
      userId,
      sessionId,
      messages: [],
      context: {},
    });
    await conversation.save();
  }
  
  return conversation;
};

export const AIConversation = mongoose.model<IAIConversation>('AIConversation', aiConversationSchema);