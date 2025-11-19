import React, { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSkill } from '../context/SkillContext';
import { useOnboarding } from '../context/OnboardingContext';
import { useRole } from '../context/RoleContext';
import RoleCard from '../components/roles/RoleCard';
import SelectedRoleBox from '../components/roles/SelectedRoleBox';

const RoleRecommendation = () => {
  const { technicalSkills, softSkills, inferredInterests, experienceLevel, inferredTags, personalityTraits, profileSnapshot } = useSkill();
  const { constraints: onboardingConstraints } = useOnboarding();
  const { recommendedRoles, selectedRole, fetchRecommendations, chooseRole } =
    useRole();
  const navigate = useNavigate();

  const buildPayload = () => {
    const snapshot =
      profileSnapshot || {
        technicalSkills,
        softSkills,
        interests: inferredInterests,
        experienceLevel,
        inferredTags,
        personalityTraits,
        constraints: onboardingConstraints,
      };
    return {
      ...snapshot,
      personalityTraits: snapshot.personalityTraits || personalityTraits,
      constraints: snapshot.constraints || onboardingConstraints,
    };
  };

  useEffect(() => {
    if (technicalSkills && technicalSkills.length) {
      fetchRecommendations(buildPayload());
    }
  }, [technicalSkills, softSkills, inferredInterests, experienceLevel, inferredTags, onboardingConstraints, fetchRecommendations]);

  const handleGenerate = () => {
    // TODO: Call fetchRecommendations with the current skill profile once the
    // backend endpoint POST /api/roles/recommend is fully wired.
    // For now, this will simply invoke the placeholder RoleContext logic.
    fetchRecommendations(buildPayload());
  };

  const handleSelect = (roleName) => {
    // TODO: Persist the chosen role via POST /api/roles/select once the
    // backend and RoleContext are integrated.
    chooseRole(roleName);
    navigate('/roadmap');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">
          Role Recommendation (Placeholder)
        </h1>
        <p className="text-sm text-gray-600">
          This screen will eventually show AI-powered job role suggestions based
          on your skills, interests, and constraints. For now, it uses static
          placeholder data so we can wire the full flow.
        </p>
      </header>

      <section className="bg-white border rounded-lg p-4 space-y-2">
        <h2 className="text-lg font-medium">Your extracted skill snapshot</h2>
        {/* TODO: Replace dummy lists with real data from SkillContext once skill extraction is wired end-to-end. */}
        <p className="text-xs text-gray-500">
          This summary comes from the Skill Extraction module (Part 3) and will
          be the main input to the Role Recommendation Engine.
        </p>
        <div className="grid gap-4 md:grid-cols-2 text-sm">
          <div>
            <h3 className="font-semibold">Technical skills</h3>
            <ul className="list-disc list-inside text-gray-700">
              {(technicalSkills && technicalSkills.length
                ? technicalSkills
                : ['React (placeholder)', 'Excel (placeholder)']
              ).map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">Soft skills & interests</h3>
            <ul className="list-disc list-inside text-gray-700">
              {(softSkills && softSkills.length
                ? softSkills
                : ['Communication (placeholder)']
              ).map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
              {(inferredInterests && inferredInterests.length
                ? inferredInterests
                : ['Customer-facing roles (placeholder)']
              ).map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-gray-500">
              Experience level:{' '}
              <span className="font-medium">
                {experienceLevel || 'beginner (placeholder)'}
              </span>
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Personality traits:{' '}
              <span className="font-medium text-gray-700">
                {personalityTraits && personalityTraits.length > 0
                  ? personalityTraits.join(', ')
                  : 'Empathetic (placeholder)'}
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-medium">Suggested roles</h2>
            <p className="text-xs text-gray-500">
              {/* TODO: Explain how fitScore and reasoning are computed once AI logic exists. */}
              These roles are placeholders. Later, they will be ranked by a
              hybrid AI + rules engine that considers your skills, interests,
              and constraints.
            </p>
          </div>
          <button
            type="button"
            onClick={handleGenerate}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700"
          >
            Generate Role Recommendations
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {/* TODO: Replace dummy mapping with recommendedRoles from RoleContext once backend integration is complete. */}
          {(recommendedRoles && recommendedRoles.length
            ? recommendedRoles
            : [
                {
                  roleName: 'Customer Support Executive (placeholder)',
                  category: 'Customer Service',
                  fitScore: 0.9,
                  fitBucket: 'Best Fit',
                  reasoning:
                    'You mentioned facing customers daily and handling calls (placeholder).',
                },
                {
                  roleName: 'Data Entry Operator (placeholder)',
                  category: 'Back Office',
                  fitScore: 0.75,
                  fitBucket: 'Good Fit',
                  reasoning:
                    'You are comfortable with basic computer usage and typing (placeholder).',
                },
                {
                  roleName: 'Marketing Manager (placeholder)',
                  category: 'Marketing',
                  fitScore: 0.85,
                  fitBucket: 'Good Fit',
                  reasoning:
                    'You have experience with social media and content creation (placeholder).',
                },
              ]
          ).map((role) => (
            <RoleCard
              key={role.roleName}
              role={role}
              isSelected={selectedRole === role.roleName}
              onSelect={handleSelect}
            />
          ))}
        </div>
      </section>

      <section>
        <SelectedRoleBox selectedRole={selectedRole} />
      </section>
    </div>
  );
};

export default RoleRecommendation;

//
