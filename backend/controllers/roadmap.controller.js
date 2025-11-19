const ROADMAP_TEMPLATES = {
  'Customer Support Executive': {
    focus: 'Customer empathy, clarity, and customer service tools',
    coreSkills: ['Active listening', 'CRM basics', 'Conflict resolution'],
    weeks: [
      {
        title: 'Foundations of customer empathy',
        modules: ['Understand the role and customer journey', 'Active listening fundamentals'],
        tasks: [
          { title: 'Observe two live customer interactions and note pain points', type: 'practice' },
          { title: 'Write a short reflection on how you can demonstrate empathy', type: 'reflection' },
        ],
        milestones: ['Can describe the impact of empathy in customer support'],
        resources: [{ label: 'Harvard Business Review on empathy in service', url: 'https://hbr.org/2018/09/the-business-case-for-empathy' }],
      },
      {
        title: 'Handling everyday conversations',
        modules: ['Structuring conversations', 'Positive language and tone'],
        tasks: [
          { title: 'Role-play greeting and query-solving scripts with a peer', type: 'practice' },
          { title: 'Tell a customer story using STAR to highlight communication', type: 'storytelling' },
        ],
        milestones: ['Comfortable with structured, polite customer conversations'],
        resources: [{ label: 'Short video on tone and clarity', url: 'https://www.youtube.com/watch?v=VxI5bI5nfLY' }],
      },
      {
        title: 'Tools, tickets, and documentation',
        modules: ['CRM ticket lifecycle', 'Troubleshooting common issues'],
        tasks: [
          { title: 'Practice logging 3 mock tickets in a spreadsheet', type: 'practice' },
          { title: 'Draft knowledge-article style replies for FAQs', type: 'project' },
        ],
        milestones: ['Can open, classify, and resolve a support ticket independently'],
        resources: [{ label: 'Zendesk ticket workflow guide', url: 'https://support.zendesk.com/hc/en-us/articles/4408837423882-Ticket-lifecycle' }],
      },
      {
        title: 'Soft skills for tough moments',
        modules: ['De-escalation', 'Managing expectations'],
        tasks: [
          { title: 'Practice de-escalation phrases with a partner', type: 'practice' },
          { title: 'Create a template for handling unhappy customers', type: 'project' },
        ],
        milestones: ['Can stay calm and positive under pressure'],
        resources: [{ label: 'Article on handling difficult calls', url: 'https://www.thebalancecareers.com/how-to-handle-difficult-customers-2061593' }],
      },
      {
        title: 'Voice of the customer insights',
        modules: ['Collecting feedback', 'Using customer sentiment'],
        tasks: [
          { title: 'Listen to recordings of 3 calls and note improvement ideas', type: 'practice' },
          { title: 'Summarize insights into a quick checklist', type: 'project' },
        ],
        milestones: ['Can turn customer feedback into tangible actions'],
        resources: [{ label: 'Guide on customer experience metrics', url: 'https://www.qualtrics.com/experience-management/customer/customer-experience-metrics/' }],
      },
      {
        title: 'Interview-ready preparation',
        modules: ['Storytelling', 'Mock interactions'],
        tasks: [
          { title: 'Record & share a 2-minute customer call walkthrough', type: 'project' },
          { title: 'Practice answers to 5 common support interview questions', type: 'practice' },
        ],
        milestones: ['Ready to demonstrate your readiness to hiring teams'],
        resources: [{ label: 'List of customer support interview questions', url: 'https://www.indeed.com/career-advice/interviewing/customer-service-interview-questions' }],
      },
    ],
  },
  'Retail Associate': {
    focus: 'Retail operations, merchandising, and customer friendliness',
    coreSkills: ['Customer service', 'Cash handling', 'Visual merchandising'],
    weeks: [
      {
        title: 'Retail basics and environment',
        modules: ['Store roles and responsibilities', 'Customer-first mindset'],
        tasks: [
          { title: 'Visit a store and observe layout + customer flow', type: 'observation' },
        ],
        milestones: ['Can explain a retail floor plan and customer touchpoints'],
        resources: [{ label: 'Retail Fundamentals primer', url: 'https://www.salesforce.com/resources/articles/retail-best-practices/' }],
      },
      {
        title: 'Product knowledge & inventory',
        modules: ['Categorizing items', 'Stock checks'],
        tasks: [
          { title: 'Count and record inventory for 10 items', type: 'practice' },
        ],
        milestones: ['Comfortable with stock tracking routines'],
        resources: [{ label: 'Inventory explanation blog', url: 'https://www.shopify.in/blog/inventory-management-techniques' }],
      },
      {
        title: 'Merchandising & store presentation',
        modules: ['Visual displays', 'Signage basics'],
        tasks: [
          { title: 'Redesign a small shelf display with attention to color & flow', type: 'project' },
        ],
        milestones: ['Understands the effect of presentation on sales'],
        resources: [{ label: 'Merchandising tips article', url: 'https://www.shopify.in/blog/visual-merchandising-ideas' }],
      },
      {
        title: 'Sales conversations & closing',
        modules: ['Greeting customers', 'Handling objections'],
        tasks: [
          { title: 'Run 3 mock sales conversations using FAB (features/advantages/benefits)', type: 'practice' },
        ],
        milestones: ['Can guide customers toward a confident purchase'],
        resources: [{ label: 'Guide to retail selling', url: 'https://www.interaction-design.org/literature/article/how-to-conduct-a-sales-presentation' }],
      },
      {
        title: 'Checkout, payments, and aftercare',
        modules: ['Cash handling', 'Returns process'],
        tasks: [
          { title: 'Simulate a full checkout cycle including discounts & returns', type: 'practice' },
        ],
        milestones: ['Can close sales confidently and handle simple returns'],
        resources: [{ label: 'Cash handling checklist', url: 'https://www.sba.gov/business-guide/manage-your-business/run-day-day-operations' }],
      },
      {
        title: 'Retail growth & soft skills',
        modules: ['Upselling', 'Team coordination'],
        tasks: [
          { title: 'Share a quick improvement idea with a mentor or peer', type: 'presentation' },
        ],
        milestones: ['Shows initiative and teamwork in a retail setting'],
        resources: [{ label: 'Retail teamwork article', url: 'https://hbr.org/2019/05/how-to-build-a-strong-team-in-a-retail-store' }],
      },
    ],
  },
  'Data Analyst (Insights)': {
    focus: 'Data literacy, reporting, and SQL fluency',
    coreSkills: ['SQL', 'Visualization', 'Storytelling'],
    weeks: [
      {
        title: 'Data fundamentals & curiosity',
        modules: ['Understanding KPIs', 'Asking the right questions'],
        tasks: [
          { title: 'Review a business dashboard and identify 3 actionable insights', type: 'analysis' },
        ],
        milestones: ['Can translate metrics into business levers'],
        resources: [{ label: 'Guide to analytics thinking', url: 'https://www.analyticsvidhya.com/blog/2020/06/5-ways-to-think-like-data-scientist/' }],
      },
      {
        title: 'SQL basics & querying',
        modules: ['SELECT, FROM, WHERE', 'Data filtering'],
        tasks: [
          { title: 'Write 5 SQL queries over sample sales data', type: 'practice' },
        ],
        milestones: ['Comfortable writing basic queries'],
        resources: [{ label: 'SQLZoo practice exercises', url: 'https://sqlzoo.net/' }],
      },
      {
        title: 'Joins & aggregations',
        modules: ['Combining tables', 'Group by & having'],
        tasks: [
          { title: 'Create a report joining customers + orders', type: 'project' },
        ],
        milestones: ['Can build reports spanning multiple tables'],
        resources: [{ label: 'Mode SQL tutorial', url: 'https://mode.com/sql-tutorial/' }],
      },
      {
        title: 'Visualization & storytelling',
        modules: ['Chart choice', 'Narrating insights'],
        tasks: [
          { title: 'Design a short dashboard storyboard', type: 'project' },
        ],
        milestones: ['Can match charts to insights'],
        resources: [{ label: 'Tableau storytelling guide', url: 'https://www.tableau.com/learn/articles/storytelling-data' }],
      },
      {
        title: 'Business context & stakeholder communication',
        modules: ['Presentation structure', 'Executive summaries'],
        tasks: [
          { title: 'Explain a data story in under 2 minutes to a peer', type: 'presentation' },
        ],
        milestones: ['Can translate insights into decisions'],
        resources: [{ label: 'Harvard Business Review on data storytelling', url: 'https://hbr.org/2016/06/what-every-manager-should-know-about-data-science' }],
      },
      {
        title: 'Polish & interview prep',
        modules: ['Portfolio building', 'Mock case studies'],
        tasks: [
          { title: 'Solve a short case study dataset and share the write-up', type: 'project' },
        ],
        milestones: ['Prepared to showcase real insights to employers'],
        resources: [{ label: 'Case study checklist', url: 'https://www.lever.co/blog/how-to-succeed-in-a-case-study-interview' }],
      },
    ],
  },
  'Field Sales Representative': {
    focus: 'Field readiness, relationship building, and persistence',
    coreSkills: ['Territory management', 'Objection handling', 'Follow-up'],
    weeks: [
      {
        title: 'Role clarity & territory knowledge',
        modules: ['Understanding quotas', 'Map the assigned territory'],
        tasks: [
          { title: 'Walk a local area and note 5 potential clients', type: 'field' },
        ],
        milestones: ['Knows who to visit and why'],
        resources: [{ label: 'Field sales essentials', url: 'https://www.saleshacker.com/field-sales-training/' }],
      },
      {
        title: 'Customer conversations',
        modules: ['Opening pitch', 'Listening & uncovering needs'],
        tasks: [
          { title: 'Deliver 3 short pitches focusing on value', type: 'practice' },
        ],
        milestones: ['Can land the core message clearly'],
        resources: [{ label: 'Cold outreach scripting', url: 'https://blog.hubspot.com/sales/cold-calling-tips' }],
      },
      {
        title: 'Objection handling & persistence',
        modules: ['Handling "maybe later"', 'Follow-up cadence'],
        tasks: [
          { title: 'Practice responses to 5 real objections', type: 'practice' },
        ],
        milestones: ['Able to keep momentum during rejection'],
        resources: [{ label: 'Objection handling guide', url: 'https://blog.hubspot.com/sales/objection-handling' }],
      },
      {
        title: 'Negotiation basics',
        modules: ['Discussing price & value', 'Contract awareness'],
        tasks: [
          { title: 'Simulate a negotiation with a teammate', type: 'practice' },
        ],
        milestones: ['Confident to talk budgets and terms'],
        resources: [{ label: 'Negotiation techniques', url: 'https://www.nobledesktop.com/blog/what-is-negotiation' }],
      },
      {
        title: 'Reporting & CRM hygiene',
        modules: ['Logging visits', 'Updating forecasts'],
        tasks: [
          { title: 'Update a CRM entry after a mock visit', type: 'practice' },
        ],
        milestones: ['Can keep dashboards accurate'],
        resources: [{ label: 'CRM best practices', url: 'https://www.salesforce.com/consulting/service/crm-adoption/' }],
      },
      {
        title: 'Field-ready showcase',
        modules: ['Case study delivery', 'Confidence rituals'],
        tasks: [
          { title: 'Present a short field plan and next steps', type: 'presentation' },
        ],
        milestones: ['Ready for first ten client visits'],
        resources: [{ label: 'Sales presentation tips', url: 'https://www.hubspot.com/sales/sales-presentation' }],
      },
    ],
  },
  'Frontend Associate': {
    focus: 'Frontend skills, React fundamentals, and customer experience',
    coreSkills: ['HTML/CSS', 'React & component thinking', 'Accessibility'],
    weeks: [
      {
        title: 'Web foundations & HTML',
        modules: ['Building blocks of the web', 'Semantic HTML'],
        tasks: [
          { title: 'Create a responsive landing page layout', type: 'project' },
        ],
        milestones: ['Understands structure of modern web pages'],
        resources: [{ label: 'Mozilla HTML guide', url: 'https://developer.mozilla.org/en-US/docs/Learn/HTML' }],
      },
      {
        title: 'CSS & design systems',
        modules: ['Box model', 'Utility classes'],
        tasks: [
          { title: 'Style the landing page with gradients and spacing', type: 'practice' },
        ],
        milestones: ['Can apply consistent styling patterns'],
        resources: [{ label: 'CSS fundamentals', url: 'https://css-tricks.com/' }],
      },
      {
        title: 'JavaScript & interactivity',
        modules: ['DOM manipulation', 'Events'],
        tasks: [
          { title: 'Add interactive dropdown and modal to the page', type: 'project' },
        ],
        milestones: ['Can wire user interactions end-to-end'],
        resources: [{ label: 'JavaScript guide', url: 'https://javascript.info/' }],
      },
      {
        title: 'React core concepts',
        modules: ['Components', 'Props & state'],
        tasks: [
          { title: 'Build a mini React component library', type: 'project' },
        ],
        milestones: ['Can explain React component lifecycle'],
        resources: [{ label: 'React docs overview', url: 'https://react.dev/learn' }],
      },
      {
        title: 'Testing & accessibility',
        modules: ['Storybook or component previews', 'a11y basics'],
        tasks: [
          { title: 'Audit a page for contrast and landmarks', type: 'practice' },
        ],
        milestones: ['Can ensure accessible components'],
        resources: [{ label: 'Accessibility checklist', url: 'https://www.a11yproject.com/checklist/' }],
      },
      {
        title: 'Portfolio polish & interview prep',
        modules: ['Deploying a demo', 'Storytelling'],
        tasks: [
          { title: 'Publish the mini project with live link and write a reflection', type: 'project' },
        ],
        milestones: ['Portfolio ready for recruiters'],
        resources: [{ label: 'Frontend interview prep', url: 'https://frontendmasters.com/books/front-end-handbook/2023/' }],
      },
    ],
  },
  default: {
    focus: 'General job readiness',
    coreSkills: ['Communication', 'Growth mindset'],
    weeks: [
      {
        title: 'Role clarity & setting goals',
        modules: ['Understanding the target role', 'Setting measurable goals'],
        tasks: [{ title: 'Create 3 SMART goals for the next six weeks', type: 'planning' }],
        milestones: ['Clear roadmap objectives'],
        resources: [{ label: 'SMART goals worksheet', url: 'https://www.mindtools.com/pages/article/smart-goals.htm' }],
      },
      {
        title: 'Core skills and reliability',
        modules: ['Time management', 'Basic workplace tools'],
        tasks: [{ title: 'Track and reflect on how you spend your day for 3 days', type: 'reflection' }],
        milestones: ['Better time awareness'],
        resources: [{ label: 'Time management tips', url: 'https://www.toggl.com/time-management-tips/' }],
      },
      {
        title: 'Practice & feedback',
        modules: ['Mock tasks', 'Peer review'],
        tasks: [{ title: 'Complete one mock task and ask for feedback', type: 'practice' }],
        milestones: ['Feedback loop established'],
        resources: [{ label: 'Giving & receiving feedback', url: 'https://www.mindtools.com/pages/article/newLDR_98.htm' }],
      },
      {
        title: 'Interview readiness',
        modules: ['Storytelling', 'Confidence'],
        tasks: [{ title: 'Answer 5 role-specific interview questions', type: 'practice' }],
        milestones: ['Can narrate relevant examples'],
        resources: [{ label: 'Interview prep playbook', url: 'https://www.indeed.com/career-advice/interviewing' }],
      },
      {
        title: 'Applying & follow-up',
        modules: ['Tailored resume', 'Job tracking'],
        tasks: [{ title: 'Apply to 3 roles and log the outreach', type: 'project' }],
        milestones: ['Active job search underway'],
        resources: [{ label: 'Resume and follow-up guide', url: 'https://resume.io/blog/resume-templates' }],
      },
      {
        title: 'Reflect & iterate',
        modules: ['Review progress', 'Adjust goals'],
        tasks: [{ title: 'Update roadmap based on learnings', type: 'planning' }],
        milestones: ['Roadmap is flexible and user-owned'],
        resources: [{ label: 'Roadmap journal template', url: 'https://www.notion.so/templates/roadmap' }],
      },
    ],
  },
};

const applyExperience = (weeks, experienceLevel) => {
  if (experienceLevel === 'advanced') {
    return weeks.map((week) => ({
      ...week,
      tasks: [
        ...week.tasks,
        { title: 'Lead a knowledge share session for peers', type: 'project' },
      ],
      resources: [
        ...week.resources,
        { label: 'Advanced read / case study', url: 'https://hbr.org/2019/05/what-you-need-to-know-about-teams' },
      ],
    }));
  }
  if (experienceLevel === 'intermediate') {
    return weeks.map((week) => ({
      ...week,
      tasks: [
        ...week.tasks,
        { title: 'Document one thing you taught yourself this week', type: 'reflection' },
      ],
    }));
  }
  return weeks;
};

const applyRemoteFocus = (weeks, preferredLocation) => {
  if (preferredLocation === 'Remote') {
    return weeks.map((week, index) => ({
      ...week,
      modules:
        index === 0
          ? [...week.modules, 'Remote collaboration basics']
          : week.modules,
    }));
  }
  return weeks;
};

const buildRoadmapWeeks = ({ selectedRole, experienceLevel, constraints }) => {
  const normalizedRole = selectedRole || 'Customer Support Executive';
  const blueprint = ROADMAP_TEMPLATES[normalizedRole] || ROADMAP_TEMPLATES.default;
  let weeks = blueprint.weeks.map((week, index) => ({
    ...week,
    weekNumber: index + 1,
  }));
  weeks = applyExperience(weeks, experienceLevel);
  weeks = applyRemoteFocus(weeks, constraints?.preferredLocation);
  return { weeks, blueprint };
};

export const generateRoadmap = (req, res) => {
  const {
    userId = 'demo-user',
    selectedRole = 'Customer Support Executive',
    experienceLevel = 'beginner',
    constraints = {},
  } = req.body || {};

  const { weeks, blueprint } = buildRoadmapWeeks({ selectedRole, experienceLevel, constraints });

  res.status(200).json({
    message: 'AI-inspired roadmap generated',
    userId,
    selectedRole,
    summary: {
      focus: blueprint.focus,
      coreSkills: blueprint.coreSkills,
      experienceLevel,
      constraintsSummary:
        constraints?.preferredLocation === 'Remote'
          ? 'Emphasises remote collaboration skills'
          : 'No special delivery constraints',
    },
    weeks,
  });
};

export const getRoadmap = (req, res) => {
  // Purpose:
  // - In the full implementation, this endpoint will fetch the latest saved
  //   roadmap for a user from the database.
  // - It allows the user to return to the portal and continue from where they
  //   left off (e.g., week 3 out of 8).
  //
  // Input (future):
  // - userId from auth context (preferred) or from query params for early
  //   testing.
  //
  // Output:
  // - A roadmap document matching the structure returned by generateRoadmap.

  res.status(200).json({
    message: 'Get roadmap placeholder',
    data: {
      userId: 'demo-user',
      selectedRole: 'Customer Support Executive (placeholder)',
      weeks: [
        {
          weekNumber: 1,
          title: 'Week 1: Placeholder roadmap from DB',
          modules: [],
          tasks: [],
          milestones: [],
          resources: [],
        },
      ],
    },
  });
};

export const updateRoadmap = (req, res) => {
  // Purpose:
  // - Allow users (or mentors) to customize and update the roadmap, such as:
  //     * marking tasks as completed,
  //     * reordering or skipping weeks,
  //     * adding custom tasks or local resources.
  //
  // Expected input shape (later implementation):
  // - req.body = {
  //     userId,
  //     selectedRole,
  //     weeks: [...updated roadmap structure...],
  //   }
  //
  // Future behavior:
  // - Validate the structure of the incoming roadmap.
  // - Persist changes to the Roadmap document in the database.
  // - Optionally log changes for analytics and coaching.
  //
  // Output:
  // - For now, just echo back a confirmation with the provided payload.

  res.status(200).json({
    message: 'Update roadmap placeholder',
    payloadEcho: req.body || null,
  });
};

