import { upsertProfile, getProfile } from '../utils/profileStore.js';

export const extractSkills = (req, res) => {
  // Expected input shape:
  // - req.body should contain:
  //   - userId: identifier of the user whose answers are being processed.
  //   - answers: array of conversational onboarding responses, e.g.
  //       [{ questionId, answerText, metadata }, ...].
  //   - context: optional metadata about language, device, or literacy level.
  //
  // Future AI behavior:
  // - Use LLMs or other NLP components to parse free‑text answers and infer:
  //     * technical skills (e.g., React, Node.js, Excel).
  //     * soft skills (e.g., communication, teamwork, problem‑solving).
  //     * interests and domain preferences (e.g., design, data, retail).
  //     * experience indicators (e.g., "beginner", "1 year", "advanced").
  // - Extract skills from both explicit mentions ("I know React") and
  //   implicit descriptions ("I build web pages for my college fest").
  //
  // Normalization rules (to be implemented later):
  // - Map noisy variants to canonical labels, such as:
  //     "ReactJS", "react js", "React.js" -> "React".
  //     "MS Excel", "excel", "spreadsheet" -> "Excel".
  // - Deduplicate skills and tag them with categories (frontend, backend,
  //   office tools, communication, etc.).
  //
  // Handling low‑literacy and multilingual responses (future):
  // - Accept short phrases, mixed languages, emojis, and non‑technical words
  //   like "shop", "counter", "call people".
  // - Interpret phrases such as "I worked in a shop" as potential skills
  //   like retail operations, customer service, cash handling.
  // - Use translation and intent detection to keep behavior consistent
  //   across languages.
  //
  // Output shape (future):
  // - An object summarizing inferred skills and metadata, e.g.:
  //     {
  //       technicalSkills: ["React", "Node.js"],
  //       softSkills: ["Teamwork", "Communication"],
  //       interests: ["Web development", "Startups"],
  //       experienceLevel: "beginner" | "intermediate" | "advanced",
  //       inferredTags: ["frontend", "javascript", "junior-track"],
  //       rawEvidence: [...original answer snippets...]
  //     }
  //
  // This controller will later:
  // - Delegate heavy NLP/LLM work to a dedicated utility (see utils/skillProcessor.js)
  //   or a separate microservice.
  // - Return the structured profile preview to the frontend so the user can
  //   review the inferred skills before saving.

  const { answers = [] } = req.body || {};

  const combinedText = Array.isArray(answers)
    ? answers
        .map((a) => String(a.answerText || a.answer || ''))
        .join(' ')
        .toLowerCase()
    : '';

  const technicalSkills = [];
  const softSkills = [];
  const interests = [];
  const inferredTags = [];
  const personalityTraits = [];

  const includeIf = (condition, list, value) => {
    if (condition && !list.includes(value)) {
      list.push(value);
    }
  };

  // Very simple keyword rules – enough to make the demo feel dynamic.
  includeIf(combinedText.includes('react'), technicalSkills, 'React');
  includeIf(combinedText.includes('node'), technicalSkills, 'Node.js');
  includeIf(combinedText.includes('javascript') || combinedText.includes('js'), technicalSkills, 'JavaScript');
  includeIf(combinedText.includes('mongo'), technicalSkills, 'MongoDB');
  includeIf(combinedText.includes('sql'), technicalSkills, 'SQL');

  includeIf(
    combinedText.includes('support') || combinedText.includes('customer'),
    softSkills,
    'Customer support'
  );
  includeIf(combinedText.includes('communication'), softSkills, 'Communication');
  includeIf(combinedText.includes('team'), softSkills, 'Teamwork');

  includeIf(combinedText.includes('web'), interests, 'Web development');
  includeIf(combinedText.includes('design'), interests, 'Design');
  includeIf(combinedText.includes('data'), interests, 'Data / analytics');

  if (technicalSkills.length === 0 && softSkills.length === 0) {
    technicalSkills.push('General computer usage');
  }

  let experienceLevel = 'beginner';
  if (combinedText.includes('2') || combinedText.includes('3')) {
    experienceLevel = 'intermediate';
  }
  if (combinedText.includes('4') || combinedText.includes('5')) {
    experienceLevel = 'advanced';
  }

  includeIf(technicalSkills.includes('React') || technicalSkills.includes('JavaScript'), inferredTags, 'frontend');
  includeIf(technicalSkills.includes('Node.js'), inferredTags, 'backend');
  includeIf(softSkills.includes('Customer support'), inferredTags, 'customer-facing');
  includeIf(inferredTags.includes('customer-facing'), personalityTraits, 'Empathetic');

  includeIf(technicalSkills.includes('JavaScript'), personalityTraits, 'Analytical');
  includeIf(softSkills.includes('Communication'), personalityTraits, 'Collaborative');
  includeIf(combinedText.includes('lead') || combinedText.includes('manage'), personalityTraits, 'Leadership oriented');

  res.status(200).json({
    message: 'Skill extraction demo (keyword-based)',
    data: {
      technicalSkills,
      softSkills,
      interests,
      experienceLevel,
      inferredTags,
      personalityTraits,
    },
  });
};

export const updateProfileWithSkills = (req, res) => {
  const payload = req.body || {};
  const userId = payload.userId || 'demo-user';
  const snapshot = upsertProfile(userId, {
    technicalSkills: payload.technicalSkills || [],
    softSkills: payload.softSkills || [],
    interests: payload.interests || [],
    experienceLevel: payload.experienceLevel || 'beginner',
    inferredTags: payload.inferredTags || [],
    constraints: payload.constraints || {},
  });

  res.status(200).json({
    message: 'Skill profile updated',
    data: snapshot,
  });
};

export const getUserSkills = (req, res) => {
  const userId = (req.query && req.query.userId) || 'demo-user';
  const profile = getProfile(userId);

  if (!profile) {
    return res.status(200).json({
      message: 'No stored skill profile yet',
      data: null,
    });
  }

  res.status(200).json({
    message: 'Skill profile retrieved',
    data: profile,
  });
};
