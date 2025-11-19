// Intent classifier (placeholder).
//
// This utility will be responsible for turning a free-text user question into
// a high-level intent label that guides the AI mentor and function calling.
//
// Example intents:
// - 'update-goals'      -> user wants to change their learning or job goals.
// - 'show-jobs'         -> user wants job recommendations.
// - 'generate-roadmap'  -> user wants a new or refreshed roadmap.
// - 'learn-skill'       -> user wants advice on learning a specific skill.
// - 'general-question'  -> generic guidance, no action required.
//
// Possible strategies (future):
// - Simple keyword/phrase heuristics for MVP.
// - LLM-based classification given the full context.
// - Hybrid approach: quick heuristics first, then LLM fallback.
//
// The askMentor controller may eventually call something like:
//   classifyIntent(question, context) -> { intent, confidence }
// and then decide whether to call mentorFunctionCall or just respond.

//
