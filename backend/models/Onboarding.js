import mongoose from 'mongoose';

const responseSchema = new mongoose.Schema(
  {
    questionId: { type: String, required: true },
    questionText: { type: String, required: true },
    answer: { type: String, required: true },
  },
  { _id: false }
);

const onboardingSchema = new mongoose.Schema(
  {
    userId: { type: String },
    sessionId: { type: String, required: true, unique: true },
    conversationState: {
      type: String,
      enum: ['idle', 'active', 'completed'],
      default: 'active',
    },
    responses: {
      type: [responseSchema],
      default: [],
    },
    currentQuestion: {
      id: { type: String },
      text: { type: String },
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Onboarding = mongoose.model('Onboarding', onboardingSchema);

export default Onboarding;
