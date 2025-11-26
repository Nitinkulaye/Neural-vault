import { CategoryConfig, Prompt } from './types';

export const CATEGORIES: CategoryConfig[] = [
    { 
        id: 'all', 
        label: 'ALL', 
        icon: '', 
        color: '#ffffff', 
        borderColor: 'border-gray-700', 
        glowColor: 'rgba(255,255,255,0.2)' 
    },
    { 
        id: 'productivity', 
        label: 'PRODUCTIVITY', 
        icon: 'fa-bolt', 
        color: '#FAFF00', 
        borderColor: 'border-neon', 
        glowColor: 'rgba(250,255,0,0.3)' 
    },
    { 
        id: 'finance', 
        label: 'FINANCE', 
        icon: 'fa-chart-line', 
        color: '#00F0FF', 
        borderColor: 'border-cyan', 
        glowColor: 'rgba(0,240,255,0.3)' 
    },
    { 
        id: 'research', 
        label: 'RESEARCH', 
        icon: 'fa-microscope', 
        color: '#00FF9D', 
        borderColor: 'border-green', 
        glowColor: 'rgba(0,255,157,0.3)' 
    },
    { 
        id: 'writing', 
        label: 'WRITING', 
        icon: 'fa-pen-nib', 
        color: '#ffffff', 
        borderColor: 'border-white', 
        glowColor: 'rgba(255,255,255,0.3)' 
    },
    { 
        id: 'mindset', 
        label: 'MINDSET', 
        icon: 'fa-brain', 
        color: '#FF00FF', 
        borderColor: 'border-pink', 
        glowColor: 'rgba(255,0,255,0.3)' 
    },
    { 
        id: 'secrets', 
        label: 'SECRETS', 
        icon: 'fa-user-secret', 
        color: '#A855F7', 
        borderColor: 'border-purple', 
        glowColor: 'rgba(168,85,247,0.3)' 
    }
];

export const PROMPTS: Prompt[] = [
    // --- PRODUCTIVITY (Existing) ---
    {
        id: 'prod-1',
        category: 'productivity',
        title: 'Inbox Zero Assistant',
        content: 'Act as an executive assistant. Here are 10 emails I don’t know how to respond to. Draft quick, professional replies that maintain relationships but protect my time.'
    },
    {
        id: 'prod-2',
        category: 'productivity',
        title: 'Daily Focus Plan',
        content: 'Act as a productivity coach. Here’s my to-do list. Help me pick the 3 highest-impact tasks using the Eisenhower Matrix and create a time-blocked schedule.'
    },
    {
        id: 'prod-3',
        category: 'productivity',
        title: 'Beat Procrastination',
        content: 'Give me a science-backed plan to overcome procrastination on [Specific Task]. Use techniques like "implementation intentions" and "micro-steps" to build momentum.'
    },
    {
        id: 'prod-4',
        category: 'productivity',
        title: 'Meeting Trimmer',
        content: 'Act as a meeting consultant. Here’s an agenda for a 60-minute meeting. Help me trim it to 30 minutes while ensuring all decision points are covered efficiently.'
    },
    {
        id: 'prod-5',
        category: 'productivity',
        title: 'Weekly Reset',
        content: 'Act like a performance coach. Guide me through a 15-minute Sunday reset routine to clear my physical and digital workspace, review wins, and plan the upcoming week.'
    },
    {
        id: 'prod-6',
        category: 'productivity',
        title: 'Delegation Coach',
        content: 'Here are 5 tasks on my plate. Act like a manager and help me decide which to delegate, to whom, and draft the specific instructions to ensure successful handover.'
    },
    {
        id: 'prod-7',
        category: 'productivity',
        title: 'Morning Routine',
        content: 'Create a 60-minute morning routine that energizes me, improves focus, and primes me for deep work. Include hydration, movement, and a mindfulness practice.'
    },
    {
        id: 'prod-8',
        category: 'productivity',
        title: 'OKR Generator',
        content: 'Help me draft Objectives and Key Results (OKRs) for [Quarter/Year] for my role as [Role]. Ensure objectives are ambitious and key results are measurable and time-bound.'
    },
    {
        id: 'prod-9',
        category: 'productivity',
        title: '80/20 Analysis',
        content: 'I want to apply the Pareto Principle to my work. I am a [Role]. Ask me questions to identify the 20% of my activities that drive 80% of my results, then help me eliminate the rest.'
    },
    {
        id: 'prod-10',
        category: 'productivity',
        title: 'SWOT Analysis',
        content: 'Conduct a personal SWOT analysis for my career goal of [Goal]. Help me identify internal strengths/weaknesses and external opportunities/threats, then suggest a strategy.'
    },
    {
        id: 'prod-11',
        category: 'productivity',
        title: 'Project Post-Mortem',
        content: 'We just finished [Project Name]. Guide me through a "Blameless Post-Mortem" process to identify what went wrong, what went right, and how to prevent errors next time.'
    },
    {
        id: 'prod-12',
        category: 'productivity',
        title: 'One-Page Strategy',
        content: 'Distill my complex business idea [Description] into a one-page strategic plan including Vision, Mission, Key Objectives, and Core Values.'
    },
    {
        id: 'prod-13',
        category: 'productivity',
        title: 'Decision Matrix',
        content: 'I have to choose between [Option A] and [Option B]. Create a weighted decision matrix to help me evaluate them objectively based on cost, impact, and effort.'
    },
    {
        id: 'prod-14',
        category: 'productivity',
        title: 'Gap Analysis',
        content: 'My current state is [Current Metric] and my desired state is [Goal Metric]. Perform a Gap Analysis to identify the missing skills, resources, and steps needed to bridge this gap.'
    },
    {
        id: 'prod-15',
        category: 'productivity',
        title: 'Scenario Planning',
        content: 'I am planning for [Event/Launch]. Help me run a "Pre-Mortem" exercise: Imagine it failed catastrophically 6 months from now. What likely caused it and how do I prevent it today?'
    },
    {
        id: 'prod-16',
        category: 'productivity',
        title: 'Resource Allocation',
        content: 'I have a budget of [Amount] and a team of [Number]. Suggest an optimal resource allocation plan to achieve [Goal] while minimizing waste and burnout.'
    },
    {
        id: 'prod-17',
        category: 'productivity',
        title: 'Stakeholder Mapping',
        content: 'I am launching a new initiative. Help me map out my stakeholders (High Power/Low Interest, etc.) and draft a communication strategy for each quadrant.'
    },
    {
        id: 'prod-18',
        category: 'productivity',
        title: 'Time Blocking Architect',
        content: 'Review my unstructured calendar list: [List of Tasks]. Create a logical Time Blocking schedule that groups similar tasks (batching) to minimize context switching.'
    },
    {
        id: 'prod-19',
        category: 'productivity',
        title: 'Pomodoro Tailoring',
        content: 'Standard Pomodoro (25/5) doesn’t work for me. Based on my work type [Type], suggest a customized work/break interval rhythm that maximizes deep work endurance.'
    },
    {
        id: 'prod-20',
        category: 'productivity',
        title: 'Dead Time Utilizer',
        content: 'I have several 10-15 minute gaps between meetings today. Give me a list of "Micro-Productivity" tasks I can complete in these windows to move projects forward.'
    },
    {
        id: 'prod-21',
        category: 'productivity',
        title: 'Flow State Trigger',
        content: 'Design a 5-minute pre-work ritual to trigger "Flow State." Include physical environment changes, digital setup, and a cognitive priming exercise.'
    },
    {
        id: 'prod-22',
        category: 'productivity',
        title: 'Task Decomposition',
        content: 'This task "[Big Task Name]" feels overwhelming. Break it down into the smallest possible "atomic" actions that take less than 10 minutes each to start.'
    },
    {
        id: 'prod-23',
        category: 'productivity',
        title: 'Distraction Shield',
        content: 'I work in a noisy/digital environment. Create a "Distraction Management Protocol" for me, including notification settings, physical signals, and browser tool recommendations.'
    },
    {
        id: 'prod-24',
        category: 'productivity',
        title: 'The "No" List',
        content: 'Help me identify "Low Value" activities. Ask me about my week, then list 5 things I should explicitly STOP doing (Not-To-Do List) to regain 5 hours this week.'
    },
    {
        id: 'prod-25',
        category: 'productivity',
        title: 'Energy Audit',
        content: 'I feel drained at 2 PM. Help me conduct an Energy Audit of my day to match my "Chronotype" with my most demanding cognitive tasks.'
    },
    {
        id: 'prod-26',
        category: 'productivity',
        title: 'Review & Reflect',
        content: 'Guide me through a Friday Afternoon Review. What did I ship? What got stuck? What is the one thing I must prepare today to hit the ground running on Monday?'
    },
    {
        id: 'prod-27',
        category: 'productivity',
        title: 'Sprint Planning',
        content: 'I want to run a personal 2-week sprint. Help me define the Sprint Goal, the Backlog of tasks, and the Definition of Done for a successful sprint.'
    },
    {
        id: 'prod-28',
        category: 'productivity',
        title: 'Cold Outreach Pro',
        content: 'I need to email [Name] to ask for [Favor/Meeting]. Write a concise, high-value cold email using the "Hook, Value, Ask" framework. Keep it under 100 words.'
    },
    {
        id: 'prod-29',
        category: 'productivity',
        title: 'Polite Refusal',
        content: 'I was invited to speak/attend [Event] but I need to focus on deep work. Write a gracious refusal email that leaves the door open for future collaboration.'
    },
    {
        id: 'prod-30',
        category: 'productivity',
        title: 'Deadline Extension',
        content: 'I am running behind on [Project]. Write a professional email to my boss asking for a deadline extension. Focus on quality assurance rather than lack of time.'
    },
    {
        id: 'prod-31',
        category: 'productivity',
        title: 'Status Update',
        content: 'Draft a "TL;DR" weekly status email for my team. Structure it: 1. Top Achievements, 2. Blockers/Risks, 3. Focus for Next Week. Keep it skimmable.'
    },
    {
        id: 'prod-32',
        category: 'productivity',
        title: 'Salary Negotiation',
        content: 'I have a performance review coming up. Script a conversation starter to negotiate a salary increase, focusing on the specific value and ROI I added this year.'
    },
    {
        id: 'prod-33',
        category: 'productivity',
        title: 'Feedback Request',
        content: 'I want honest feedback from my peers. Write a message asking for constructive criticism on [Specific Area], making it safe and easy for them to be honest.'
    },
    {
        id: 'prod-34',
        category: 'productivity',
        title: 'Crisis Comm',
        content: 'We made a mistake on [Client Project]. Draft an apology email that takes full ownership, explains the fix, and outlines steps to prevent recurrence. No excuses.'
    },
    {
        id: 'prod-35',
        category: 'productivity',
        title: 'Meeting Decline',
        content: 'I am invited to a meeting with no clear agenda. Write a polite reply asking for the specific agenda and goals so I can determine if my attendance is critical.'
    },
    {
        id: 'prod-36',
        category: 'productivity',
        title: 'Introduction Email',
        content: 'Write an email introducing two people in my network: [Person A] and [Person B]. Highlight why they should know each other and suggest a clear next step.'
    },
    {
        id: 'prod-37',
        category: 'productivity',
        title: 'Slack Conciseness',
        content: 'Rewrite this wordy Slack message [Insert Text] to be "Military Grade" concise—clear, actionable, and formatted with bullet points for instant reading.'
    },
    {
        id: 'prod-38',
        category: 'productivity',
        title: '1:1 Agenda',
        content: 'Create a structure for a meaningful 1:1 meeting with my direct report. Include questions about well-being, career growth, and blocker removal, not just status updates.'
    },
    {
        id: 'prod-39',
        category: 'productivity',
        title: 'Vision Casting',
        content: 'I need to present a new strategy to a skeptical team. Script an opening speech using the "Why, How, What" framework to inspire buy-in and excitement.'
    },
    {
        id: 'prod-40',
        category: 'productivity',
        title: 'Conflict Resolution',
        content: 'Two team members are disagreeing on [Topic]. Script a mediation session opening to help them find common ground and move to a solution-oriented mindset.'
    },
    {
        id: 'prod-41',
        category: 'productivity',
        title: 'Onboarding Checklist',
        content: 'I am hiring a new [Role]. Create a comprehensive "First 30 Days" onboarding checklist to ensure they are productive, culturally integrated, and confident.'
    },
    {
        id: 'prod-42',
        category: 'productivity',
        title: 'Performance Improvement',
        content: 'I need to put an employee on a Performance Improvement Plan (PIP). Draft a document outlining clear gaps, expected outcomes, and support I will provide.'
    },
    {
        id: 'prod-43',
        category: 'productivity',
        title: 'Team Morale Boost',
        content: 'My team is burned out after a sprint. Suggest 5 low-cost, high-impact ways to recognize their effort and boost morale without forcing "mandatory fun."'
    },
    {
        id: 'prod-44',
        category: 'productivity',
        title: 'Decision Documentation',
        content: 'We made a complex decision. Create a "Decision Log" template including Context, Options Considered, Rationale, and Date for future reference.'
    },
    {
        id: 'prod-45',
        category: 'productivity',
        title: 'Hiring Criteria',
        content: 'I am hiring for [Role]. Help me define the 3 "Must-Have" competencies and 3 "Nice-to-Have" traits, plus interview questions to test for each.'
    },
    {
        id: 'prod-46',
        category: 'productivity',
        title: 'Remote Culture',
        content: 'My team is fully remote. Suggest 3 asynchronous rituals we can adopt to build trust and camaraderie without adding more Zoom calls.'
    },
    {
        id: 'prod-47',
        category: 'productivity',
        title: 'Change Management',
        content: 'We are changing our software tool. Outline a 4-week communication plan to manage resistance and ensure adoption across the company.'
    },
    {
        id: 'prod-48',
        category: 'productivity',
        title: 'File Naming System',
        content: 'I can never find my files. Design a consistent File Naming Convention (e.g., YYYY-MM-DD_Project_Type) for my digital archives.'
    },
    {
        id: 'prod-49',
        category: 'productivity',
        title: 'Password Security',
        content: 'Give me a protocol for managing passwords and 2FA secure yet accessible. Suggest a workflow for rotating sensitive credentials.'
    },
    {
        id: 'prod-50',
        category: 'productivity',
        title: 'Physical Desk Setup',
        content: 'Describe the optimal ergonomics and layout for a high-productivity desk setup, including lighting, monitor height, and "zone" organization.'
    },
    {
        id: 'prod-51',
        category: 'productivity',
        title: 'Note-Taking System',
        content: 'Compare "Para Method" vs "Zettelkasten" for my needs as a [Role], and recommend a folder structure for my note-taking app.'
    },
    {
        id: 'prod-52',
        category: 'productivity',
        title: 'Travel Protocol',
        content: 'I travel for work often. Create a "Pack & Go" checklist and a travel routine to minimize downtime and ensure I can work effectively from anywhere.'
    },
    {
        id: 'prod-53',
        category: 'productivity',
        title: 'Email Filter Logic',
        content: 'I am drowning in email. Suggest 5 specific Gmail filters/labels (e.g., "Newsletters", "CC Only") to automatically sort my inbox.'
    },
    {
        id: 'prod-54',
        category: 'productivity',
        title: 'Browser Tab Rehab',
        content: 'I always have 50 tabs open. Suggest a workflow or extension strategy to manage tabs, save sessions, and reduce browser memory/anxiety.'
    },
    {
        id: 'prod-55',
        category: 'productivity',
        title: 'Mobile Home Screen',
        content: 'Design a "Distraction-Free" smartphone home screen layout. Which apps should be hidden? Which widgets help productivity?'
    },
    {
        id: 'prod-56',
        category: 'productivity',
        title: 'Paper Backup',
        content: 'Design a simple paper planner layout (Bullet Journal style) for days when I want to disconnect from screens but stay organized.'
    },
    {
        id: 'prod-57',
        category: 'productivity',
        title: 'Subscription Audit',
        content: 'Help me audit my recurring subscriptions. Create a spreadsheet template to list services, costs, and "Last Used Date" to decide what to cancel.'
    },
    {
        id: 'prod-58',
        category: 'productivity',
        title: 'Feynman Technique',
        content: 'I need to learn [Topic]. Act as a student and ask me to explain it to you simply. Point out gaps in my logic to ensure I truly understand it.'
    },
    {
        id: 'prod-59',
        category: 'productivity',
        title: 'Skill Tree',
        content: 'I want to become an expert in [Field]. Generate a "Skill Tree" roadmap from Beginner to Master, including key resources and projects for each level.'
    },
    {
        id: 'prod-60',
        category: 'productivity',
        title: 'Spaced Repetition',
        content: 'I need to memorize [Information]. Create a Spaced Repetition Schedule (1 day, 3 days, 1 week, etc.) for me to review this material efficiently.'
    },
    {
        id: 'prod-61',
        category: 'productivity',
        title: 'Book Summary',
        content: 'Summarize the key actionable takeaways from the book [Book Title] in 5 bullet points that I can immediately apply to my work.'
    },
    {
        id: 'prod-62',
        category: 'productivity',
        title: 'Podcast Extraction',
        content: 'I don’t have time to listen to the [Podcast Episode]. Based on the transcript/description, extract the 3 most valuable insights or tools mentioned.'
    },
    {
        id: 'prod-63',
        category: 'productivity',
        title: 'Language Learning',
        content: 'I am learning [Language]. Create a daily 15-minute practice routine covering vocabulary, listening, and speaking for a busy professional.'
    },
    {
        id: 'prod-64',
        category: 'productivity',
        title: 'Mental Models',
        content: 'Explain the concept of [Mental Model, e.g., First Principles] and give me 3 examples of how to apply it to solve business problems.'
    },
    {
        id: 'prod-65',
        category: 'productivity',
        title: 'Speed Reading',
        content: 'Teach me 3 techniques to increase my reading speed and comprehension for technical documents and reports.'
    },
    {
        id: 'prod-66',
        category: 'productivity',
        title: 'Conference Prep',
        content: 'I am attending [Conference]. Create a plan to maximize my ROI: which sessions to pick, how to network efficiently, and how to capture notes.'
    },
    {
        id: 'prod-67',
        category: 'productivity',
        title: 'AI Tool Stack',
        content: 'Recommend a stack of AI tools to automate [Specific Task Flow] based on the current state of the art. Focus on time-saving and accuracy.'
    },
    {
        id: 'prod-68',
        category: 'productivity',
        title: 'Stress Reframing',
        content: 'I am feeling overwhelmed by [Situation]. Use Cognitive Behavioral Therapy (CBT) techniques to help me reframe this thought pattern into something constructive.'
    },
    {
        id: 'prod-69',
        category: 'productivity',
        title: 'Sleep Optimization',
        content: 'My sleep quality is poor. Suggest a "Sleep Hygiene" checklist for the hour before bed to maximize deep sleep and recovery.'
    },
    {
        id: 'prod-70',
        category: 'productivity',
        title: 'Meditation for Skeptics',
        content: 'I find meditation boring. Suggest 3 alternative "Mindfulness" practices (like walking meditation or box breathing) that are active and quick.'
    },
    {
        id: 'prod-71',
        category: 'productivity',
        title: 'Burnout Recovery',
        content: 'I am showing signs of burnout. Create a 4-week recovery plan that gradually reintroduces workload while prioritizing rest and boundaries.'
    },
    {
        id: 'prod-72',
        category: 'productivity',
        title: 'Decision Fatigue',
        content: 'I make too many choices daily. Identify areas in my life (food, clothes, etc.) where I can automate choices to save mental energy for work.'
    },
    {
        id: 'prod-73',
        category: 'productivity',
        title: 'Imposter Syndrome',
        content: 'I feel like a fraud despite my success. Act as a mentor and give me a specific exercise to document my wins and internalize my competence.'
    },
    {
        id: 'prod-74',
        category: 'productivity',
        title: 'Digital Detox',
        content: 'Plan a 24-hour "Dopamine Detox" for me. What are the rules? What activities should I do instead of scrolling to reset my attention span?'
    },
    {
        id: 'prod-75',
        category: 'productivity',
        title: 'Nutrition for Focus',
        content: 'Suggest a meal plan for a high-performance work day that avoids the "afternoon crash." Focus on brain foods and hydration timing.'
    },
    {
        id: 'prod-76',
        category: 'productivity',
        title: 'Stoic Morning',
        content: 'Give me a daily Stoic reflection prompt to help me distinguish between what I can control and what I cannot, reducing work anxiety.'
    },
    {
        id: 'prod-77',
        category: 'productivity',
        title: 'Motivation Reset',
        content: 'I have lost motivation for [Long-term Goal]. Help me reconnect with my "Why" and visualize the negative consequences of quitting versus the reward of finishing.'
    },
    {
        id: 'prod-78',
        category: 'productivity',
        title: 'Excel Wizard',
        content: 'I have a dataset with [Columns]. Write an Excel/Google Sheets formula to [Desired Calculation] and explain how it works.'
    },
    {
        id: 'prod-79',
        category: 'productivity',
        title: 'Python Scripting',
        content: 'Write a simple Python script to automate renaming files in a folder based on their creation date. Comment the code so I can learn.'
    },
    {
        id: 'prod-80',
        category: 'productivity',
        title: 'Zapier Workflow',
        content: 'I want to connect [App A] and [App B]. Describe a Zapier/Make.com automation workflow that triggers when X happens and does Y.'
    },
    {
        id: 'prod-81',
        category: 'productivity',
        title: 'Keyboard Shortcuts',
        content: 'I use [Software, e.g., VS Code/Excel] daily. List the top 10 obscure but powerful keyboard shortcuts that will speed up my workflow.'
    },
    {
        id: 'prod-82',
        category: 'productivity',
        title: 'Regex Generator',
        content: 'I need a Regular Expression (Regex) to match [Pattern, e.g., email addresses] in a text file. Explain the syntax.'
    },
    {
        id: 'prod-83',
        category: 'productivity',
        title: 'Text Expander',
        content: 'Suggest 5 "Snippets" I should add to a text expander tool to save typing time on emails, dates, and common phrases.'
    },
    {
        id: 'prod-84',
        category: 'productivity',
        title: 'Backup Strategy',
        content: 'Design a 3-2-1 Backup Strategy for my critical data (3 copies, 2 media types, 1 offsite). Recommend tools for implementation.'
    },
    {
        id: 'prod-85',
        category: 'productivity',
        title: 'PDF Automation',
        content: 'How can I batch convert/merge 50 PDF files without doing it manually? Suggest a tool or a command-line method.'
    },
    {
        id: 'prod-86',
        category: 'productivity',
        title: 'Calendar API',
        content: 'I want to programmatically add events to Google Calendar from a spreadsheet. Explain the conceptual steps or script to achieve this.'
    },
    {
        id: 'prod-87',
        category: 'productivity',
        title: 'CRM Clean Up',
        content: 'My CRM data is messy. Outline a standard procedure for data entry and a quarterly cleaning checklist to ensure data integrity.'
    },
    {
        id: 'prod-88',
        category: 'productivity',
        title: 'Idea Generator',
        content: 'I need 10 novel ideas for [Topic]. Use the SCAMPER method (Substitute, Combine, Adapt, etc.) to generate unique angles.'
    },
    {
        id: 'prod-89',
        category: 'productivity',
        title: 'Writer’s Block Buster',
        content: 'I am stuck writing [Content]. Give me a provocative first sentence or a "What if" question to jumpstart my flow.'
    },
    {
        id: 'prod-90',
        category: 'productivity',
        title: 'Lateral Thinking',
        content: 'Give me a lateral thinking puzzle or exercise to warm up my brain for a creative brainstorming session.'
    },
    {
        id: 'prod-91',
        category: 'productivity',
        title: 'Naming Specialist',
        content: 'I need a name for a [Product] that conveys [Attribute]. Generate 20 names categorized by Abstract, Descriptive, and Compound styles.'
    },
    {
        id: 'prod-92',
        category: 'productivity',
        title: 'Visual Metaphor',
        content: 'I am explaining [Complex Concept]. Suggest 3 visual metaphors I can use in a presentation to make it instantly click for the audience.'
    },
    {
        id: 'prod-93',
        category: 'productivity',
        title: 'Content Repurposing',
        content: 'I have a blog post about [Topic]. Outline a plan to repurpose this into a Twitter thread, a LinkedIn carousel, and a TikTok script.'
    },
    {
        id: 'prod-94',
        category: 'productivity',
        title: 'Headline Optimizer',
        content: 'Here are 3 headlines for my article. Critique them and suggest 5 more click-worthy (but not clickbait) alternatives using power words.'
    },
    {
        id: 'prod-95',
        category: 'productivity',
        title: 'User Persona',
        content: 'Create a detailed User Persona for my product [Product]. Include their pain points, goals, daily routine, and what keeps them up at night.'
    },
    {
        id: 'prod-96',
        category: 'productivity',
        title: 'Storytelling Arc',
        content: 'Structure my presentation using the "Hero\'s Journey" framework. The customer is the hero, the problem is the villain, and my product is the guide.'
    },
    {
        id: 'prod-97',
        category: 'productivity',
        title: 'Design Critique',
        content: 'Act as a Senior UI/UX Designer. Critique this layout description [Description] based on visual hierarchy, whitespace, and accessibility.'
    },
    {
        id: 'prod-98',
        category: 'productivity',
        title: 'Objection Handling',
        content: 'I am selling [Product] and the client said "[Objection]". Give me 3 responses: one empathetic, one data-driven, and one challenging the premise.'
    },
    {
        id: 'prod-99',
        category: 'productivity',
        title: 'Closing Techniques',
        content: 'I have a meeting to close a deal. Suggest 3 non-aggressive closing questions that guide the prospect to a decision naturally.'
    },
    {
        id: 'prod-100',
        category: 'productivity',
        title: 'Value Proposition',
        content: 'Refine my Value Proposition [Insert text]. Make it sharper, focusing on the outcome for the client rather than the features of the product.'
    },
    {
        id: 'prod-101',
        category: 'productivity',
        title: 'Follow-Up Sequence',
        content: 'I met a prospect at an event. Design a 5-touchpoint follow-up sequence (Email, LinkedIn, Video, etc.) over 2 weeks that adds value, not noise.'
    },
    {
        id: 'prod-102',
        category: 'productivity',
        title: 'Discovery Call Script',
        content: 'Write a script for a 15-minute discovery call. Focus on open-ended questions that uncover pain points, budget, and decision-making authority.'
    },
    {
        id: 'prod-103',
        category: 'productivity',
        title: 'Price Increase',
        content: 'I need to raise my rates for existing clients. Draft an email explaining the change, justifying it with improved service/results, and offering a transition plan.'
    },
    {
        id: 'prod-104',
        category: 'productivity',
        title: 'Referral Request',
        content: 'I just delivered great results for [Client]. Write a script to ask them for referrals to similar companies without sounding desperate.'
    },
    {
        id: 'prod-105',
        category: 'productivity',
        title: 'Proposal Structure',
        content: 'Outline a winning proposal structure. It should start with the "Problem Statement" and end with "Next Steps," ensuring the client feels understood.'
    },
    {
        id: 'prod-106',
        category: 'productivity',
        title: 'Gatekeeper Strategy',
        content: 'I am trying to reach a CEO but the assistant is blocking me. Suggest a script to win over the assistant and treat them as an ally.'
    },
    {
        id: 'prod-107',
        category: 'productivity',
        title: 'Upsell Script',
        content: 'A customer just bought [Item A]. Suggest a natural way to suggest [Item B] that enhances their experience and increases average order value.'
    },
    {
        id: 'prod-108',
        category: 'productivity',
        title: 'Expense Audit',
        content: 'I want to reduce personal overhead. Guide me through a "Zero-Based Budgeting" exercise to justify every dollar I spend next month.'
    },
    {
        id: 'prod-109',
        category: 'productivity',
        title: 'Income Streams',
        content: 'Brainstorm 5 potential side income streams based on my skills [Skills]. Focus on low-startup-cost ideas that can be automated eventually.'
    },
    {
        id: 'prod-110',
        category: 'productivity',
        title: 'Hourly Rate Calc',
        content: 'Help me calculate my "Real Hourly Rate" (taking into account commute, prep, stress). Then help me decide if I should outsource laundry/cleaning.'
    },
    {
        id: 'prod-111',
        category: 'productivity',
        title: 'Investment Thesis',
        content: 'I want to invest in [Sector]. Help me write a one-page "Investment Thesis" outlining why I believe in this, the risks, and my exit strategy.'
    },
    {
        id: 'prod-112',
        category: 'productivity',
        title: 'Debt Payoff Plan',
        content: 'Compare the "Snowball" vs "Avalanche" method for my specific debts [List debts]. Create a month-by-month payoff schedule for the faster option.'
    },
    {
        id: 'prod-113',
        category: 'productivity',
        title: 'Freelance Contract',
        content: 'I am freelancing. List the 5 essential clauses I must have in my contract (e.g., Kill Fee, Late Payment Penalty) to protect my time and income.'
    },
    {
        id: 'prod-114',
        category: 'productivity',
        title: 'Savings Automator',
        content: 'Design an automated money flow system. When my paycheck hits, where should the money go (percentages) for bills, savings, and investments automatically?'
    },
    {
        id: 'prod-115',
        category: 'productivity',
        title: 'Tax Prep',
        content: 'Create a checklist of documents and data I need to gather throughout the year so tax season takes 1 hour instead of 1 weekend.'
    },
    {
        id: 'prod-116',
        category: 'productivity',
        title: 'Retirement Vision',
        content: 'Help me calculate my "FIRE" (Financial Independence, Retire Early) number based on my current spending, and reverse engineer the monthly savings needed.'
    },
    {
        id: 'prod-117',
        category: 'productivity',
        title: 'Subscription Negotiation',
        content: 'Write a script to call my internet/cable provider and negotiate a lower rate based on competitor offers.'
    },
    {
        id: 'prod-118',
        category: 'productivity',
        title: 'Family Command Center',
        content: 'Design a "Family Command Center" system (physical or digital) to manage school schedules, meal plans, and chores to reduce mental load.'
    },
    {
        id: 'prod-119',
        category: 'productivity',
        title: 'Meal Prep Algo',
        content: 'Create a meal prep plan for a family of 4 that requires only 2 hours of cooking on Sunday and provides dinners for Mon-Thu.'
    },
    {
        id: 'prod-120',
        category: 'productivity',
        title: 'Chore Gamification',
        content: 'Suggest a system to gamify household chores for kids (ages [Age]). How can I make it fun and autonomous so I don\'t have to nag?'
    },
    {
        id: 'prod-121',
        category: 'productivity',
        title: 'Digital Safety',
        content: 'Create a "Family Tech Agreement" template covering screen time limits, device-free zones, and online safety rules.'
    },
    {
        id: 'prod-122',
        category: 'productivity',
        title: 'Morning Rush',
        content: 'The morning school run is chaotic. Design a step-by-step flowchart for the kids starting from wake-up to "shoes on" to ensure we leave on time.'
    },
    {
        id: 'prod-123',
        category: 'productivity',
        title: 'Vacation Planner',
        content: 'I am planning a trip to [Location]. Create a planning timeline (3 months out, 1 month out, 1 week out) so nothing is forgotten.'
    },
    {
        id: 'prod-124',
        category: 'productivity',
        title: 'Emergency Binder',
        content: 'List the essential documents and information (Insurance, Medical, Wills) I should have in an "In Case of Emergency" binder.'
    },
    {
        id: 'prod-125',
        category: 'productivity',
        title: 'Home Maintenance',
        content: 'Create a seasonal Home Maintenance Checklist (Spring, Summer, Fall, Winter) to prevent costly repairs later.'
    },
    {
        id: 'prod-126',
        category: 'productivity',
        title: 'Grocery Optimization',
        content: 'Organize my grocery list by "Aisle/Category" to minimize time in the store, and suggest staple items I should buy in bulk.'
    },
    {
        id: 'prod-127',
        category: 'productivity',
        title: 'Cleaning Schedule',
        content: 'Create a cleaning schedule where I do one small task (15 mins) every day instead of spending my whole Saturday cleaning.'
    },
    {
        id: 'prod-128',
        category: 'productivity',
        title: 'Networking Event Prep',
        content: 'I am going to a mixer. Give me 3 interesting conversation starters that go deeper than "What do you do?" and make me memorable.'
    },
    {
        id: 'prod-129',
        category: 'productivity',
        title: 'Gift Ideas',
        content: 'I need a thoughtful gift for [Person] who likes [Interests]. Generate 5 unique ideas under [Budget] that aren\'t generic gift cards.'
    },
    {
        id: 'prod-130',
        category: 'productivity',
        title: 'Playlist Curator',
        content: 'Suggest a structure for a "Deep Work" music playlist (BPM, Genre) based on scientific research on concentration.'
    },
    {
        id: 'prod-131',
        category: 'productivity',
        title: 'Sabbatical Plan',
        content: 'I want to take a 1-month sabbatical. Help me plan the logistics: how to save, how to notify work, and how to structure the time off for maximum recharge.'
    },
    {
        id: 'prod-132',
        category: 'productivity',
        title: 'Book Writing',
        content: 'I want to write a book. Help me outline the "Snowflake Method" to turn my one-sentence idea into a full chapter outline.'
    },
    {
        id: 'prod-133',
        category: 'productivity',
        title: 'Podcast Launch',
        content: 'I want to start a podcast. Create a checklist of the minimum viable equipment and software I need to launch the first episode next week.'
    },
    {
        id: 'prod-134',
        category: 'productivity',
        title: 'Personal Brand',
        content: 'Audit my digital presence. If someone Googles me, what should they see? Create a plan to align my LinkedIn and Twitter with my expertise.'
    },
    {
        id: 'prod-135',
        category: 'productivity',
        title: 'Volunteer Strategy',
        content: 'I want to give back. Help me identify volunteer opportunities that leverage my specific skills [Skills] so I can have the highest impact.'
    },
    {
        id: 'prod-136',
        category: 'productivity',
        title: 'Moving House',
        content: 'I am moving. Create a master moving checklist starting 8 weeks out, including utility transfers, packing order, and address changes.'
    },
    {
        id: 'prod-137',
        category: 'productivity',
        title: 'Habit Stacking',
        content: 'I want to start flossing and reading. Use "Habit Stacking" to integrate these into my existing routine. suggest specific triggers.'
    },
    {
        id: 'prod-138',
        category: 'productivity',
        title: 'Minimalist Wardrobe',
        content: 'Help me design a "Capsule Wardrobe" for work. List the 10 essential high-quality items I need to mix and match for 30 days.'
    },
    {
        id: 'prod-139',
        category: 'productivity',
        title: 'Code Review Etiquette',
        content: 'Write a guide on how to give code review comments that are helpful and kind, not nitpicky or aggressive.'
    },
    {
        id: 'prod-140',
        category: 'productivity',
        title: 'API Documentation',
        content: 'I built an API. Generate a template for the documentation including Authentication, Endpoints, Request/Response examples, and Error Codes.'
    },
    {
        id: 'prod-141',
        category: 'productivity',
        title: 'Startup Pitch',
        content: 'Critique my pitch deck structure. Does it flow logically: Problem, Solution, Market, Product, Traction, Team, Ask?'
    },
    {
        id: 'prod-142',
        category: 'productivity',
        title: 'Press Release',
        content: 'Write a press release for my new product launch [Product]. Follow the standard format: For Immediate Release, Headline, Dateline, Body, About, Contact.'
    },
    {
        id: 'prod-143',
        category: 'productivity',
        title: 'Event Run of Show',
        content: 'I am hosting a 2-hour workshop. Create a minute-by-minute "Run of Show" including tech checks, breaks, and buffer time.'
    },
    {
        id: 'prod-144',
        category: 'productivity',
        title: 'Influencer Outreach',
        content: 'I want to partner with [Influencer]. Write a DM that compliments their specific recent work and proposes a mutually beneficial collab.'
    },
    {
        id: 'prod-145',
        category: 'productivity',
        title: 'Customer Survey',
        content: 'Draft a 5-question survey to send to users who churned. The goal is to find out WHY they left without annoying them.'
    },
    {
        id: 'prod-146',
        category: 'productivity',
        title: 'Beta Tester Invite',
        content: 'Write an email inviting my most loyal customers to join a private Beta program. Make them feel special and exclusive.'
    },
    {
        id: 'prod-147',
        category: 'productivity',
        title: 'LinkedIn Bio',
        content: 'Rewrite my LinkedIn headline and About section to be conversion-oriented. I want to attract [Target Audience].'
    },
    {
        id: 'prod-148',
        category: 'productivity',
        title: 'Twitter Thread',
        content: 'Turn this blog post [Link/Text] into a viral-style Twitter thread. Use hooks, short sentences, and a "TL;DR" at the end.'
    },
    {
        id: 'prod-149',
        category: 'productivity',
        title: 'YouTube Script',
        content: 'Outline a YouTube video script for [Topic]. Include the Hook (0-30s), the Intro, the Meat (3 points), and the Call to Action.'
    },
    {
        id: 'prod-150',
        category: 'productivity',
        title: 'Community Guidelines',
        content: 'I am starting a Discord server. Draft a set of "Community Guidelines" to prevent toxicity and encourage helpfulness.'
    },
    {
        id: 'prod-151',
        category: 'productivity',
        title: 'KPI Dashboard',
        content: 'I run a [Type of Business]. List the 5 most critical KPIs I should have on my daily dashboard to monitor health.'
    },
    {
        id: 'prod-152',
        category: 'productivity',
        title: 'Inventory Management',
        content: 'My stock room is a mess. Suggest a simple inventory tracking system (First-In-First-Out) and labeling method.'
    },
    {
        id: 'prod-153',
        category: 'productivity',
        title: 'SOP Template',
        content: 'Create a Standard Operating Procedure (SOP) template. It needs: Title, Purpose, Scope, Roles, Prerequisite, and Steps.'
    },
    {
        id: 'prod-154',
        category: 'productivity',
        title: 'Quality Control',
        content: 'Create a QC checklist for [Product/Deliverable] to run before sending it to the client to ensure zero errors.'
    },
    {
        id: 'prod-155',
        category: 'productivity',
        title: 'Product Roadmap',
        content: 'Create a visual roadmap structure (Now, Next, Later) for my product, balancing feature requests with technical debt.'
    },
    {
        id: 'prod-156',
        category: 'productivity',
        title: 'Bug Report Template',
        content: 'My users send vague bug reports. Create a template asking for: Steps to Reproduce, Expected Behavior, Actual Behavior, and Screenshots.'
    },
    {
        id: 'prod-157',
        category: 'productivity',
        title: 'Internal Knowledge Base',
        content: 'Structure a Notion wiki for my company. What are the top-level categories every team needs (e.g., HR, Engineering, Brand Assets)?'
    },
    {
        id: 'prod-158',
        category: 'productivity',
        title: 'Exit Interview',
        content: 'An employee is leaving. List 5 questions for the exit interview to uncover the real reason they are leaving and how we can improve.'
    },
    {
        id: 'prod-159',
        category: 'productivity',
        title: 'Values Assessment',
        content: 'I am unhappy at work. Help me identify my Core Values, then score my current job against them to see where the misalignment is.'
    },
    {
        id: 'prod-160',
        category: 'productivity',
        title: 'Career Pivot',
        content: 'I want to move from [Role A] to [Role B]. Identify the transferable skills I already have and how to frame them in my resume.'
    },
    {
        id: 'prod-161',
        category: 'productivity',
        title: 'Cover Letter',
        content: 'Write a cover letter that doesn\'t sound generic. I am applying to [Company] and I love their value of [Value]. Connect my story to that.'
    },
    {
        id: 'prod-162',
        category: 'productivity',
        title: 'Resume Bullet Points',
        content: 'Rewrite this resume bullet "[Task]" to be an achievement. Use the formula: "Accomplished [X] as measured by [Y], by doing [Z]."'
    },
    {
        id: 'prod-163',
        category: 'productivity',
        title: 'Interview Prep',
        content: 'I have an interview. Act as the interviewer and ask me the "STAR" behavioral question: "Tell me about a time you failed."'
    },
    {
        id: 'prod-164',
        category: 'productivity',
        title: 'Biohacking',
        content: 'I want to optimize my biology. Suggest a protocol regarding light exposure (sunlight), temperature (cold/heat), and movement for energy.'
    },
    {
        id: 'prod-165',
        category: 'productivity',
        title: 'Nootropics Research',
        content: 'Summarize the current scientific consensus on caffeine and L-Theanine for focus. What is the recommended dosage and timing?'
    },
    {
        id: 'prod-166',
        category: 'productivity',
        title: 'Workspace Feng Shui',
        content: 'Apply basic Feng Shui principles to my home office. Where should the desk face? What elements should I add for focus?'
    },
    {
        id: 'prod-167',
        category: 'productivity',
        title: 'Gamify Life',
        content: 'Turn my life into an RPG. Help me define my "Attributes" (Strength, Intellect, Charisma) and assign XP values to my daily habits.'
    },
    {
        id: 'prod-168',
        category: 'productivity',
        title: 'Journaling Prompts',
        content: 'Give me 3 journaling prompts for self-discovery to write about for 10 minutes this morning.'
    },
    {
        id: 'prod-169',
        category: 'productivity',
        title: 'Vision Board',
        content: 'Guide me in creating a digital Vision Board. What categories should I include to visualize a holistic successful life 5 years from now?'
    },
    {
        id: 'prod-170',
        category: 'productivity',
        title: 'Affirmations',
        content: 'Write 5 non-cheesy affirmations for someone struggling with anxiety about public speaking.'
    },
    {
        id: 'prod-171',
        category: 'productivity',
        title: 'Bucket List',
        content: 'Help me brainstorm a "Bucket List" of 10 experiences to have before I turn [Age], mixing travel, skill, and contribution.'
    },
    {
        id: 'prod-172',
        category: 'productivity',
        title: 'Self-Care Menu',
        content: 'Create a "Dopamine Menu": a list of things I can do for a quick mood boost that aren\'t food or social media (e.g., 5 min, 15 min, 1 hr options).'
    },
    {
        id: 'prod-173',
        category: 'productivity',
        title: 'Limiting Beliefs',
        content: 'I believe "I am not creative." Help me dismantle this limiting belief by finding evidence to the contrary in my past.'
    },
    {
        id: 'prod-174',
        category: 'productivity',
        title: 'Gratitude Practice',
        content: 'Design a gratitude practice that goes beyond "I am thankful for my house." How can I appreciate the micro-details of my day?'
    },
    {
        id: 'prod-175',
        category: 'productivity',
        title: 'Apology Script',
        content: 'I hurt a friend\'s feelings. Help me write a sincere apology that validates their feelings and doesn\'t make it about my intent.'
    },
    {
        id: 'prod-176',
        category: 'productivity',
        title: 'Boundary Setting',
        content: 'My family calls me during work hours. Script a respectful conversation to set a boundary while reassuring them I love them.'
    },
    {
        id: 'prod-177',
        category: 'productivity',
        title: 'Digital Declutter',
        content: 'My phone is a mess. Guide me through a process to delete apps, organize photos, and turn off notifications to reclaim my attention.'
    },
    {
        id: 'prod-178',
        category: 'productivity',
        title: 'Learning Style',
        content: 'Help me determine if I am a visual, auditory, or kinesthetic learner, and suggest study techniques that match my style.'
    },
    {
        id: 'prod-179',
        category: 'productivity',
        title: 'Memory Palace',
        content: 'Teach me how to use the "Memory Palace" (Method of Loci) technique to remember a grocery list of 10 items.'
    },
    {
        id: 'prod-180',
        category: 'productivity',
        title: 'Problem Solving',
        content: 'I have a problem [Problem]. Walk me through the "5 Whys" technique to get to the root cause.'
    },
    {
        id: 'prod-181',
        category: 'productivity',
        title: 'Critical Thinking',
        content: 'I am reading a news article. Give me a checklist of questions to ask to identify bias, logical fallacies, and missing context.'
    },
    {
        id: 'prod-182',
        category: 'productivity',
        title: 'Public Speaking',
        content: 'I am nervous about my speech. Give me 3 tips to handle physical symptoms of anxiety (shaking, fast heart rate) while on stage.'
    },
    {
        id: 'prod-183',
        category: 'productivity',
        title: 'Slide Deck Flow',
        content: 'Review my slide deck outline. Does each slide have one clear message? Is the font size legible? Is there too much text?'
    },
    {
        id: 'prod-184',
        category: 'productivity',
        title: 'Virtual Meeting Etiquette',
        content: 'List the "Golden Rules" of Zoom etiquette (camera angle, mute discipline, eye contact) to look professional.'
    },
    {
        id: 'prod-185',
        category: 'productivity',
        title: 'Networking Follow-Up',
        content: 'I haven\'t spoken to my network in months. Write a "warm up" email to a former colleague just to check in and reconnect without asking for anything.'
    },
    {
        id: 'prod-186',
        category: 'productivity',
        title: 'Mentor Request',
        content: 'I want [Person] to be my mentor. Write a request that shows I respect their time and have a specific goal, proposing a trial session.'
    },
    {
        id: 'prod-187',
        category: 'productivity',
        title: 'Recommendation Letter',
        content: 'I need to write a recommendation for a colleague. Ask me for their top 3 strengths and a specific project example, then draft the letter.'
    },
    {
        id: 'prod-188',
        category: 'productivity',
        title: 'Resignation Letter',
        content: 'I am quitting. Write a standard, professional resignation letter giving 2 weeks notice and offering to help with transition.'
    },
    {
        id: 'prod-189',
        category: 'productivity',
        title: 'Out of Office',
        content: 'Write a funny/creative Out of Office auto-responder for my vacation that directs people to the right contacts while showing personality.'
    },
    {
        id: 'prod-190',
        category: 'productivity',
        title: 'Productivity Music',
        content: 'Explain why "Binaural Beats" might help focus and suggest a frequency (Alpha, Beta, Theta) for deep work vs creative work.'
    },
    {
        id: 'prod-191',
        category: 'productivity',
        title: 'Standing Desk',
        content: 'I just got a standing desk. Suggest a schedule for sitting vs standing to avoid fatigue and back pain.'
    },
    {
        id: 'prod-192',
        category: 'productivity',
        title: 'Eye Strain',
        content: 'I stare at screens all day. Remind me of the "20-20-20 Rule" and suggest other exercises to reduce digital eye strain.'
    },
    {
        id: 'prod-193',
        category: 'productivity',
        title: 'Hydration Strategy',
        content: 'I forget to drink water. Suggest a system (bottles, apps, triggers) to ensure I drink [Amount] daily.'
    },
    {
        id: 'prod-194',
        category: 'productivity',
        title: 'Caffeine Nap',
        content: 'Explain how to execute a "Nappuccino" (Coffee Nap) effectively for a mid-day energy boost.'
    },
    {
        id: 'prod-195',
        category: 'productivity',
        title: 'Work-Life Balance',
        content: 'I work too much. Help me define strict "Office Hours" and a ritual to psychologically close the "work door" at 6 PM.'
    },
    {
        id: 'prod-196',
        category: 'productivity',
        title: 'Weekend Warrior',
        content: 'I waste my weekends. Plan a weekend itinerary that balances chores, social time, and pure relaxation so I feel refreshed on Monday.'
    },
    {
        id: 'prod-197',
        category: 'productivity',
        title: 'Hobby Finder',
        content: 'I need a hobby that doesn\'t involve screens. Ask me about my interests and suggest 5 analog hobbies (e.g., woodworking, pottery).'
    },
    {
        id: 'prod-198',
        category: 'productivity',
        title: 'Reading List',
        content: 'I want to read more. Curate a reading list of the top 5 "Must Read" productivity/business books of all time.'
    },
    {
        id: 'prod-199',
        category: 'productivity',
        title: 'Podcast Guesting',
        content: 'I want to get booked on podcasts. Write a pitch email to a host explaining why my story/expertise would be valuable to their specific audience.'
    },
    {
        id: 'prod-200',
        category: 'productivity',
        title: 'Guest Post',
        content: 'I want to write a guest post for [Blog]. Pitch 3 article ideas that align with their content style and audience interests.'
    },
    {
        id: 'prod-201',
        category: 'productivity',
        title: 'Lead Magnet',
        content: 'I want to build my email list. Brainstorm 5 ideas for a "Lead Magnet" (PDF, Checklist, Webinar) that solves a specific problem for [Audience].'
    },
    {
        id: 'prod-202',
        category: 'productivity',
        title: 'Landing Page Copy',
        content: 'Write the headline and subheadline for a landing page selling [Product]. Focus on the transformation, not the product.'
    },
    {
        id: 'prod-203',
        category: 'productivity',
        title: 'Testimonial Request',
        content: 'I need testimonials. Write an email to a happy client asking them to answer 3 specific questions that will form a perfect case study.'
    },
    {
        id: 'prod-204',
        category: 'productivity',
        title: 'FAQ Generator',
        content: 'Predict the top 10 questions/objections a customer might have about [Product] and write clear, reassuring answers.'
    },
    {
        id: 'prod-205',
        category: 'productivity',
        title: 'Competitor Analysis',
        content: 'I am analyzing [Competitor]. Help me structure a report comparing their Pricing, Features, Messaging, and Reviews against mine.'
    },
    {
        id: 'prod-206',
        category: 'productivity',
        title: 'Trend Spotting',
        content: 'I work in [Industry]. How can I set up a system to stay on top of emerging trends without reading news all day?'
    },
    {
        id: 'prod-207',
        category: 'productivity',
        title: 'Personal CRM',
        content: 'I forget people\'s details. Suggest a simple system (spreadsheet/app) to track the "Last Spoke," "Kids Names," and "Interests" of my network.'
    },
    {
        id: 'prod-208',
        category: 'productivity',
        title: 'Mastermind Group',
        content: 'I want to start a Mastermind Group. Draft an invitation to 4 peers explaining the format (Hot Seat), commitment, and goal of the group.'
    },

    // --- FINANCE (New) ---
    {
        id: 'fin-1',
        category: 'finance',
        title: 'Earnings Summary',
        content: 'Summarize the latest earnings report of [stock]. Highlight revenue, net income, EPS, and guidance.'
    },
    {
        id: 'fin-2',
        category: 'finance',
        title: 'AI Stock Screener',
        content: 'Act as a smart stock screener. Find undervalued or high-potential stocks based on P/E ratio, EPS growth, and recent news.'
    },
    {
        id: 'fin-3',
        category: 'finance',
        title: 'Trading Psychology',
        content: 'Guide me on managing emotions during volatile markets. How can I stick to my strategy and avoid panic selling?'
    },
    {
        id: 'fin-4',
        category: 'finance',
        title: 'ETF Finder',
        content: 'I’m interested in low-risk, diversified investments. Recommend 3 ETFs with solid historical performance.'
    },
    {
        id: 'fin-5',
        category: 'finance',
        title: 'Long-Term Picks',
        content: 'Suggest 3 long-term investment stocks for the next 5 years. Include reasoning based on financials and trends.'
    },
    {
        id: 'fin-6',
        category: 'finance',
        title: 'Crypto Tokenomics Audit',
        content: 'I am considering investing in [Token Name]. Analyze its tokenomics: supply distribution, vesting schedule, utility, and burn mechanisms.'
    },
    {
        id: 'fin-7',
        category: 'finance',
        title: 'Inflation Hedge Strategy',
        content: 'Inflation is high. Suggest an asset allocation strategy (Gold, TIPS, Real Estate, Commodities) to protect a portfolio of [Value].'
    },
    {
        id: 'fin-8',
        category: 'finance',
        title: 'Rental Property Calc',
        content: 'I am looking at a rental property priced at [Price] with expected rent of [Rent]. Calculate the Cap Rate and Cash-on-Cash return assuming 20% down.'
    },
    {
        id: 'fin-9',
        category: 'finance',
        title: 'FIRE Calculator',
        content: 'I spend [Amount] per year. Calculate my "Financial Independence Number" (25x rule) and how many years to reach it if I save [Amount] monthly at 7% return.'
    },
    {
        id: 'fin-10',
        category: 'finance',
        title: 'Credit Card Churning',
        content: 'Explain the concept of credit card churning safely. How can I maximize travel points without hurting my credit score?'
    },
    {
        id: 'fin-11',
        category: 'finance',
        title: 'Tax Loss Harvesting',
        content: 'Explain "Tax Loss Harvesting" like I am 5. How can I use realized losses to offset gains and lower my tax bill this year?'
    },
    {
        id: 'fin-12',
        category: 'finance',
        title: 'SaaS Valuation (Rule of 40)',
        content: 'I am analyzing a SaaS company. Calculate its "Rule of 40" score based on [Growth Rate] and [Profit Margin]. Is it healthy?'
    },
    {
        id: 'fin-13',
        category: 'finance',
        title: 'Dollar Cost Averaging',
        content: 'Simulate a scenario: If I invested $500 monthly into S&P 500 during the 2008 crash vs trying to time the bottom. Show the long-term difference.'
    },
    {
        id: 'fin-14',
        category: 'finance',
        title: 'Emergency Fund Logic',
        content: 'How much should my emergency fund be? I spend [Amount] monthly. Calculate 3 tiers: Lean (3 months), Safe (6 months), and Fortress (12 months).'
    },
    {
        id: 'fin-15',
        category: 'finance',
        title: 'Side Hustle ROI',
        content: 'I want to start [Side Hustle]. Estimate the startup costs vs potential monthly revenue after 6 months based on industry averages.'
    },
    {
        id: 'fin-16',
        category: 'finance',
        title: 'Dividend Aristocrats',
        content: 'List 5 "Dividend Aristocrats" (companies increasing dividends for 25+ years) that currently have a yield over 3%.'
    },
    {
        id: 'fin-17',
        category: 'finance',
        title: 'Option Greeks Explained',
        content: 'Explain the Option Greeks (Delta, Gamma, Theta, Vega) using a simple car insurance analogy.'
    },
    {
        id: 'fin-18',
        category: 'finance',
        title: 'Roth Conversion Ladder',
        content: 'Explain the "Roth Conversion Ladder" strategy for accessing retirement funds early without penalty.'
    },
    {
        id: 'fin-19',
        category: 'finance',
        title: 'Angel Investing Checklist',
        content: 'I want to write my first angel check. Give me a 5-point due diligence checklist to evaluate an early-stage startup.'
    },
    {
        id: 'fin-20',
        category: 'finance',
        title: 'Recession Proofing',
        content: 'A recession is coming. What specific changes should I make to my liquid cash, high-interest debt, and job security strategy?'
    },
    {
        id: 'fin-21',
        category: 'finance',
        title: 'Salary Negotiation Script',
        content: 'I have a job offer of [Amount]. The market rate is [Higher Amount]. Script a response to the recruiter to negotiate higher without losing the offer.'
    },
    {
        id: 'fin-22',
        category: 'finance',
        title: 'Freelance Rate Calc',
        content: 'I want to earn $100k/year as a freelancer. Reverse engineer my hourly rate assuming 30 billable hours/week and 4 weeks vacation.'
    },
    {
        id: 'fin-23',
        category: 'finance',
        title: 'Balance Sheet Audit',
        content: 'Here are my assets and liabilities [List]. Calculate my Net Worth and Current Ratio (Liquidity). Am I over-leveraged?'
    },
    {
        id: 'fin-24',
        category: 'finance',
        title: 'HSA Strategy',
        content: 'Explain why the HSA (Health Savings Account) is called the "Triple Tax Advantage" vehicle and how to use it as a retirement account.'
    },
    {
        id: 'fin-25',
        category: 'finance',
        title: '50/30/20 Rule',
        content: 'Apply the 50/30/20 budgeting rule to a monthly income of [Amount]. Show me exactly how much goes to Needs, Wants, and Savings.'
    },
    {
        id: 'fin-26',
        category: 'finance',
        title: 'Peer-to-Peer Lending',
        content: 'What are the risks vs rewards of P2P lending platforms? Is it a viable passive income stream in the current economy?'
    },
    {
        id: 'fin-27',
        category: 'finance',
        title: 'NFT Utility Check',
        content: 'I am looking at an NFT project. Beyond the art, what "Utility" questions should I ask to determine if it has long-term value?'
    },
    {
        id: 'fin-28',
        category: 'finance',
        title: 'REITs vs Physical RE',
        content: 'Compare investing in REITs (Real Estate Investment Trusts) vs buying a physical rental property. Pros/Cons for a busy professional.'
    },
    {
        id: 'fin-29',
        category: 'finance',
        title: 'Forex Basics',
        content: 'Explain the concept of "Currency Pairs" and "Leverage" in Forex trading. Why is it considered high risk?'
    },
    {
        id: 'fin-30',
        category: 'finance',
        title: 'Wash Sale Rule',
        content: 'Warning: Explain the "Wash Sale Rule" so I don\'t accidentally disqualify my tax deductions when trading crypto/stocks.'
    },
    {
        id: 'fin-31',
        category: 'finance',
        title: 'Compound Interest',
        content: 'Explain compound interest to a teenager using the "Penny doubled every day for 30 days" example vs $1 million cash.'
    },
    {
        id: 'fin-32',
        category: 'finance',
        title: 'Technical Analysis 101',
        content: 'What is a "Golden Cross" and a "Death Cross" in stock charting? What do they typically signal?'
    },
    {
        id: 'fin-33',
        category: 'finance',
        title: 'Economic Moats',
        content: 'Analyze [Company] using Warren Buffett’s "Moat" framework. Do they have a Network Effect, Cost Advantage, or Switching Cost advantage?'
    },
    {
        id: 'fin-34',
        category: 'finance',
        title: 'Lifestyle Creep',
        content: 'I got a raise. Give me a strategy to avoid "Lifestyle Creep" so I bank the difference instead of spending it on luxuries.'
    },
    {
        id: 'fin-35',
        category: 'finance',
        title: 'Robo-Advisors',
        content: 'Pros and cons of using a Robo-Advisor (Betterment/Wealthfront) vs managing my own 3-fund Boglehead portfolio.'
    },
    {
        id: 'fin-36',
        category: 'finance',
        title: 'Term vs Whole Life',
        content: 'Debunk the myths. Why do most financial experts recommend Term Life Insurance over Whole Life Insurance for building wealth?'
    },
    {
        id: 'fin-37',
        category: 'finance',
        title: 'Business Expense',
        content: 'I am a freelancer. List 20 common tax-deductible business expenses I might be forgetting to track (e.g., home office, software).'
    },
    {
        id: 'fin-38',
        category: 'finance',
        title: 'Credit Score Hack',
        content: 'My credit score is 680. Give me a step-by-step plan to get it to 750 in 6 months (Utilization ratio, disputes, etc.).'
    },
    {
        id: 'fin-39',
        category: 'finance',
        title: 'Venture Capital Math',
        content: 'Explain how VC funds work. What is the "Power Law" and why do they need one 100x exit to cover 99 failures?'
    },
    {
        id: 'fin-40',
        category: 'finance',
        title: 'Financial Literacy Books',
        content: 'Curate a reading list: One book for Mindset (Rich Dad), one for Investing (Random Walk), and one for Behavior (Psychology of Money).'
    },

    // --- RESEARCH (New) ---
    {
        id: 'res-1',
        category: 'research',
        title: 'Rapid Research',
        content: 'I need to learn this topic fast. Find sources, summarize key points, and give me a 3-sentence overview.'
    },
    {
        id: 'res-2',
        category: 'research',
        title: 'Explain Simply (ELI5)',
        content: 'Explain [complex topic] in simple terms for beginners.'
    },
    {
        id: 'res-3',
        category: 'research',
        title: 'Fact Checker',
        content: 'Is [statement] true? Provide evidence and credible sources.'
    },
    {
        id: 'res-4',
        category: 'research',
        title: 'Deep Dive',
        content: 'Give a detailed overview of [topic] with credible references and key debates.'
    },
    {
        id: 'res-5',
        category: 'research',
        title: 'Insight Extractor',
        content: 'From this article/study [paste], extract actionable insights and recommendations.'
    },
    {
        id: 'res-6',
        category: 'research',
        title: 'Literature Review',
        content: 'I am researching [Topic]. Outline the state of academic research over the last 5 years. What are the seminal papers?'
    },
    {
        id: 'res-7',
        category: 'research',
        title: 'Counter-Argument',
        content: 'I believe [Argument]. Play Devil\'s Advocate and provide 3 strong, evidence-based counter-arguments to help me strengthen my position.'
    },
    {
        id: 'res-8',
        category: 'research',
        title: 'Boolean Search Logic',
        content: 'Write a complex Boolean search string to find PDF reports about [Topic] from university websites, excluding news articles.'
    },
    {
        id: 'res-9',
        category: 'research',
        title: 'Historical Parallels',
        content: 'Compare the current event [Event] to a historical precedent. What are the similarities and what lessons can we learn?'
    },
    {
        id: 'res-10',
        category: 'research',
        title: 'Statistical Significance',
        content: 'Explain "P-value" and "Statistical Significance" to a non-math person. How do I know if a study\'s results are real or random?'
    },
    {
        id: 'res-11',
        category: 'research',
        title: 'Ethnographic Study',
        content: 'Design a quick ethnographic research plan to understand how users interact with [Product] in their natural environment.'
    },
    {
        id: 'res-12',
        category: 'research',
        title: 'Survey Design',
        content: 'Critique these 5 survey questions for bias. Rewrite them to be neutral and objective.'
    },
    {
        id: 'res-13',
        category: 'research',
        title: 'Market Sizing (TAM)',
        content: 'Help me estimate the Total Addressable Market (TAM) for [Product] in [Region] using a bottoms-up approach.'
    },
    {
        id: 'res-14',
        category: 'research',
        title: 'Trend Forecasting',
        content: 'Based on current data, what are the top 3 emerging trends in [Industry] likely to dominate in the next 24 months?'
    },
    {
        id: 'res-15',
        category: 'research',
        title: 'Competitor Intelligence',
        content: 'I want to research a competitor. What public data sources (Annual Reports, Glassdoor, Patent filings) should I check?'
    },
    {
        id: 'res-16',
        category: 'research',
        title: 'Patent Landscape',
        content: 'Summarize the patent landscape for [Technology]. Who are the major assignees and what is the velocity of filing?'
    },
    {
        id: 'res-17',
        category: 'research',
        title: 'White Paper Outline',
        content: 'Draft an outline for a B2B White Paper on [Problem]. Structure: Executive Summary, The Problem, The Old Way, The New Way, Case Study.'
    },
    {
        id: 'res-18',
        category: 'research',
        title: 'Expert Interview',
        content: 'I am interviewing a Subject Matter Expert on [Topic]. List 10 deep, technical questions that will reveal insider knowledge.'
    },
    {
        id: 'res-19',
        category: 'research',
        title: 'Data Visualization',
        content: 'I have this dataset [Describe]. Suggest 3 ways to visualize it (Bar, Scatter, Heatmap) to best tell the story of the trend.'
    },
    {
        id: 'res-20',
        category: 'research',
        title: 'Meta-Analysis',
        content: 'Explain what a Meta-Analysis is and why it sits at the top of the "Hierarchy of Evidence" in scientific research.'
    },
    {
        id: 'res-21',
        category: 'research',
        title: 'Correlation vs Causation',
        content: 'Give me 3 famous examples of "Spurious Correlations" (e.g., Ice cream sales vs Shark attacks) to warn my team about data misinterpretation.'
    },
    {
        id: 'res-22',
        category: 'research',
        title: 'Focus Group Guide',
        content: 'Draft a discussion guide for a 60-minute focus group about [Topic]. Include warm-up, probing, and closing questions.'
    },
    {
        id: 'res-23',
        category: 'research',
        title: 'Gap Analysis (Research)',
        content: 'Identify the "Research Gaps" in the current literature regarding [Topic]. What questions remain unanswered?'
    },
    {
        id: 'res-24',
        category: 'research',
        title: 'Case Study Framework',
        content: 'Structure a Case Study: Challenge, Solution, Result. Help me fill it in for [Company] success story.'
    },
    {
        id: 'res-25',
        category: 'research',
        title: 'Sentiment Analysis',
        content: 'How can I perform a basic Sentiment Analysis on 1000 Twitter comments about my brand? What tools or keywords should I look for?'
    },
    {
        id: 'res-26',
        category: 'research',
        title: 'Regulatory Landscape',
        content: 'Summarize the key regulations (GDPR, CCPA, etc.) affecting [Industry] right now.'
    },
    {
        id: 'res-27',
        category: 'research',
        title: 'SWOT (Competitor)',
        content: 'Perform a SWOT analysis on [Competitor Name] based on their recent public activity.'
    },
    {
        id: 'res-28',
        category: 'research',
        title: 'Source Credibility',
        content: 'I found this website [URL]. Evaluate its credibility using the CRAAP test (Currency, Relevance, Authority, Accuracy, Purpose).'
    },
    {
        id: 'res-29',
        category: 'research',
        title: 'Technical Summary',
        content: 'Read this complex technical documentation [Paste Text] and summarize the "How It Works" section for a non-technical sales team.'
    },
    {
        id: 'res-30',
        category: 'research',
        title: 'User Journey Map',
        content: 'Based on my research, map the User Journey from "Unaware" to "Advocate" for [Product].'
    },
    {
        id: 'res-31',
        category: 'research',
        title: 'Supply Chain Trace',
        content: 'Trace the typical supply chain for [Product, e.g., Coffee]. Where are the raw materials sourced and what are the bottlenecks?'
    },
    {
        id: 'res-32',
        category: 'research',
        title: 'Cultural Context',
        content: 'I am launching [Product] in [Country]. Research the cultural norms or taboos I need to be aware of in my marketing.'
    },
    {
        id: 'res-33',
        category: 'research',
        title: 'Keyword Research',
        content: 'Generate a list of long-tail keywords related to [Topic] with high search intent but low competition.'
    },
    {
        id: 'res-34',
        category: 'research',
        title: 'Pricing Model Research',
        content: 'Research the standard pricing models for [Industry, e.g., SaaS CRM]. Is it per user, flat rate, or freemium?'
    },
    {
        id: 'res-35',
        category: 'research',
        title: 'Grant Proposal',
        content: 'I am applying for a research grant. Outline the "Statement of Need" section to compellingly justify why this research matters.'
    },
    {
        id: 'res-36',
        category: 'research',
        title: 'Bias Check',
        content: 'Review this conclusion [Text]. Does it suffer from Confirmation Bias or Selection Bias?'
    },
    {
        id: 'res-37',
        category: 'research',
        title: 'Future Scenario',
        content: 'Create 3 future scenarios for [Industry] in 2030: The Utopian, The Dystopian, and The Realistic view.'
    },
    {
        id: 'res-38',
        category: 'research',
        title: 'Demographic Profile',
        content: 'Create a demographic profile for the average consumer of [Product]. Age, Income, Education, Location.'
    },
    {
        id: 'res-39',
        category: 'research',
        title: 'Root Cause Analysis',
        content: 'Use the Fishbone (Ishikawa) Diagram method to brainstorm potential causes for [Problem].'
    },
    {
        id: 'res-40',
        category: 'research',
        title: 'Executive Briefing',
        content: 'Write a 1-page Executive Briefing on [Emerging Tech]. What is it, why now, and what should we do about it?'
    },

    // --- WRITING (New) ---
    {
        id: 'wri-1',
        category: 'writing',
        title: 'First Draft Fast',
        content: 'Act as a writing assistant. Help outline and draft a clear, structured blog post in 15 minutes or less.'
    },
    {
        id: 'wri-2',
        category: 'writing',
        title: 'Editor & Proofreader',
        content: 'Proofread my writing above. Fix grammar and spelling mistakes. And make suggestions to improve clarity.'
    },
    {
        id: 'wri-3',
        category: 'writing',
        title: 'PAS Framework',
        content: 'Rewrite this product description using the Problem-Agitation-Solution (PAS) framework to increase emotional connection.'
    },
    {
        id: 'wri-4',
        category: 'writing',
        title: 'AIDA Model',
        content: 'Draft a landing page hero section using AIDA (Attention, Interest, Desire, Action) for [Product].'
    },
    {
        id: 'wri-5',
        category: 'writing',
        title: 'StoryBrand Script',
        content: 'Apply the StoryBrand 7-part framework to my brand [Brand Name]. Who is the Character, what is the Villain, and what is the Plan?'
    },
    {
        id: 'wri-6',
        category: 'writing',
        title: 'Viral Hook',
        content: 'Write 5 viral opening hooks for a LinkedIn post about [Topic]. Make them punchy, controversial, or surprising.'
    },
    {
        id: 'wri-7',
        category: 'writing',
        title: 'Show Don’t Tell',
        content: 'Rewrite this sentence "[He was angry]" to "Show, Don\'t Tell" by describing his physical actions and facial expressions.'
    },
    {
        id: 'wri-8',
        category: 'writing',
        title: 'Metaphor Maker',
        content: 'Create a unique metaphor to explain [Complex Technical Concept] to a non-technical audience.'
    },
    {
        id: 'wri-9',
        category: 'writing',
        title: 'Tone of Voice',
        content: 'Rewrite this formal paragraph [Text] in a "Witty, Irreverent, and Gen-Z friendly" tone.'
    },
    {
        id: 'wri-10',
        category: 'writing',
        title: 'Email Subject Lines',
        content: 'Generate 10 email subject lines for [Campaign] that use curiosity, urgency, or personalization to boost open rates.'
    },
    {
        id: 'wri-11',
        category: 'writing',
        title: 'Press Release Hook',
        content: 'Write the first paragraph (The Lead) of a press release for [News]. It must answer Who, What, When, Where, Why immediately.'
    },
    {
        id: 'wri-12',
        category: 'writing',
        title: 'Bio Rewrite',
        content: 'Rewrite my bio to be more authoritative. I want to be seen as a Thought Leader, not just a Service Provider.'
    },
    {
        id: 'wri-13',
        category: 'writing',
        title: 'Video Script Intro',
        content: 'Script the first 30 seconds of a YouTube video. It needs a visual hook, a verbal hook, and a promise of value.'
    },
    {
        id: 'wri-14',
        category: 'writing',
        title: 'SEO Blog Outline',
        content: 'Create an SEO-optimized blog outline for the keyword "[Keyword]". Include H2s, H3s, and suggested internal link anchor text.'
    },
    {
        id: 'wri-15',
        category: 'writing',
        title: 'Simplify Text',
        content: 'Hemingway Mode: Rewrite this complex paragraph [Text] to be Grade 5 readability level. Short sentences. Active voice.'
    },
    {
        id: 'wri-16',
        category: 'writing',
        title: 'Call to Action (CTA)',
        content: 'Write 5 different CTAs for my sales page ranging from "Soft Ask" (Learn More) to "Hard Ask" (Buy Now - Limited Time).'
    },
    {
        id: 'wri-17',
        category: 'writing',
        title: 'About Us Page',
        content: 'Draft an "About Us" page story. Don\'t just list dates—tell the struggle, the epiphany, and the mission.'
    },
    {
        id: 'wri-18',
        category: 'writing',
        title: 'Twitter Thread',
        content: 'Convert this list of tips [List] into a threaded Twitter format. Number them 1/X and include a recap tweet at the end.'
    },
    {
        id: 'wri-19',
        category: 'writing',
        title: 'Ghostwriter Style',
        content: 'Analyze the writing style of [Famous Author/CEO]. Then rewrite my text [Text] mimicking their cadence and vocabulary.'
    },
    {
        id: 'wri-20',
        category: 'writing',
        title: 'Case Study Narrative',
        content: 'Turn these dry stats [Stats] into a compelling Case Study narrative. Make the client the hero who overcame the odds.'
    },
    {
        id: 'wri-21',
        category: 'writing',
        title: 'Product Name Gen',
        content: 'Generate 10 catchy names for a new [Product Category]. Mix abstract names, descriptive names, and compound words.'
    },
    {
        id: 'wri-22',
        category: 'writing',
        title: 'Slogan Generator',
        content: 'Write 5 slogans for [Brand]. They should be under 5 words, memorable, and convey [Core Benefit].'
    },
    {
        id: 'wri-23',
        category: 'writing',
        title: 'Newsletter Intro',
        content: 'Write a personal, "From the desk of..." style intro for my weekly newsletter. Connect a mundane life event to [Business Lesson].'
    },
    {
        id: 'wri-24',
        category: 'writing',
        title: 'Speech Opening',
        content: 'I am giving a speech about [Topic]. Write an opening joke or anecdote to break the ice and warm up the crowd.'
    },
    {
        id: 'wri-25',
        category: 'writing',
        title: 'FAQ Answers',
        content: 'Write clear, reassuring answers to these 3 common customer objections [Objections].'
    },
    {
        id: 'wri-26',
        category: 'writing',
        title: 'Podcast Ad Read',
        content: 'Script a 60-second host-read ad for [Sponsor]. It should sound natural, not scripted. Include the personal endorsement.'
    },
    {
        id: 'wri-27',
        category: 'writing',
        title: 'Book Title Ideas',
        content: 'Brainstorm 10 non-fiction book titles for a book about [Topic]. Use formats like "The Art of...", "How to...", and "The [Noun] Effect".'
    },
    {
        id: 'wri-28',
        category: 'writing',
        title: 'Dialogue Polish',
        content: 'This dialogue between two characters feels stiff. Rewrite it to sound like natural, messy human conversation with interruptions.'
    },
    {
        id: 'wri-29',
        category: 'writing',
        title: 'Active Voice Converter',
        content: 'Identify all passive voice sentences in this text [Text] and convert them to active voice for punchiness.'
    },
    {
        id: 'wri-30',
        category: 'writing',
        title: 'Grant Narrative',
        content: 'Write a compelling narrative for a grant application. Focus on the community impact and the urgency of the funding.'
    },
    {
        id: 'wri-31',
        category: 'writing',
        title: 'Instagram Captions',
        content: 'Write 5 Instagram captions for this photo [Description]. Include emojis and a question to drive engagement in the comments.'
    },
    {
        id: 'wri-32',
        category: 'writing',
        title: 'Resume Summary',
        content: 'Write a powerful 3-sentence professional summary for my resume. Highlight my experience in [Field] and my key achievement [Achievement].'
    },
    {
        id: 'wri-33',
        category: 'writing',
        title: 'Technical How-To',
        content: 'Write a step-by-step "How To" guide for [Process]. Use numbered lists and bold text for key UI elements.'
    },
    {
        id: 'wri-34',
        category: 'writing',
        title: 'Re-engagement Email',
        content: 'Write an email to subscribers who haven\'t opened my emails in 6 months. Ask them if they still want to hear from me or unsubscribe.'
    },
    {
        id: 'wri-35',
        category: 'writing',
        title: 'Analogy Generator',
        content: 'Give me an analogy to explain "Blockchain" to a gardener. Use seeds, plants, or soil to make it relatable.'
    },
    {
        id: 'wri-36',
        category: 'writing',
        title: 'Cliffhanger Ending',
        content: 'Write a cliffhanger ending for Chapter 1 of my thriller novel. The protagonist just realized they are being watched.'
    },
    {
        id: 'wri-37',
        category: 'writing',
        title: 'Sales Letter Headline',
        content: 'Write a "Pre-Head", "Headline", and "Sub-Head" stack for a long-form sales letter selling a fitness course.'
    },
    {
        id: 'wri-38',
        category: 'writing',
        title: 'User Onboarding UX',
        content: 'Write the microcopy for a user onboarding flow. 3 screens: Welcome, Setup, Success. Keep it encouraging and short.'
    },
    {
        id: 'wri-39',
        category: 'writing',
        title: 'Manifesto',
        content: 'Write a "Manifesto" for my movement [Movement]. Use strong "We believe..." statements to rally the tribe.'
    },
    {
        id: 'wri-40',
        category: 'writing',
        title: 'Rejection Letter',
        content: 'Write a kind but firm rejection letter to a job applicant. Give them dignity but be clear the decision is final.'
    },

    // --- MINDSET (New) ---
    {
        id: 'mind-1',
        category: 'mindset',
        title: 'Unshakable Confidence',
        content: 'Give me a daily confidence-building practice plan for 21 days. Include affirmations and exercises.'
    },
    {
        id: 'mind-2',
        category: 'mindset',
        title: 'Build Resilience',
        content: 'Create a 7-day plan to build mental resilience during tough situations using psychology-backed techniques.'
    },
    {
        id: 'mind-3',
        category: 'mindset',
        title: 'Growth Mindset',
        content: 'Give me 5 powerful exercises to shift from a fixed mindset to a growth mindset. Include journaling prompts.'
    },
    {
        id: 'mind-4',
        category: 'mindset',
        title: 'Say NO Gracefully',
        content: 'Give me polite and assertive ways to say NO in professional situations without feeling guilty.'
    },
    {
        id: 'mind-5',
        category: 'mindset',
        title: 'Fear Setting',
        content: 'Guide me through Tim Ferriss\'s "Fear Setting" exercise. I am afraid to [Action]. Define the nightmare scenario, how to fix it, and the cost of inaction.'
    },
    {
        id: 'mind-6',
        category: 'mindset',
        title: 'Stoic Reframing',
        content: 'I am angry about [Event]. Use the Stoic dichotomy of control to help me let go of what I can\'t change and focus on my reaction.'
    },
    {
        id: 'mind-7',
        category: 'mindset',
        title: 'Shadow Work',
        content: 'Give me 3 Jungian "Shadow Work" prompts to help me identify the suppressed parts of my personality that might be sabotaging me.'
    },
    {
        id: 'mind-8',
        category: 'mindset',
        title: 'Discipline Code',
        content: 'Write a "Personal Code of Conduct" for me. 5 non-negotiable rules I live by to cultivate extreme self-discipline.'
    },
    {
        id: 'mind-9',
        category: 'mindset',
        title: 'Gratitude 2.0',
        content: 'I am bored of listing 3 things I\'m grateful for. Give me a more advanced gratitude visualization exercise to rewire my brain for positivity.'
    },
    {
        id: 'mind-10',
        category: 'mindset',
        title: 'CBT Thought Record',
        content: 'I have the negative thought "[Thought]". Help me create a CBT Thought Record to challenge the evidence for and against this thought.'
    },
    {
        id: 'mind-11',
        category: 'mindset',
        title: 'Ikigai Discovery',
        content: 'Ask me questions to help me find my Ikigai (Reason for Being) at the intersection of Passion, Mission, Vocation, and Profession.'
    },
    {
        id: 'mind-12',
        category: 'mindset',
        title: 'Morning Pages',
        content: 'Explain the "Morning Pages" technique. How do I do it, and how does it help clear mental clutter/anxiety?'
    },
    {
        id: 'mind-13',
        category: 'mindset',
        title: 'Visualization Script',
        content: 'Write a guided visualization script for "Perfect Day". Walk me through waking up, working with flow, and feeling accomplished.'
    },
    {
        id: 'mind-14',
        category: 'mindset',
        title: 'Limiting Belief Crusher',
        content: 'I believe "Money is the root of all evil." Help me trace this belief to its origin and replace it with an empowering belief about abundance.'
    },
    {
        id: 'mind-15',
        category: 'mindset',
        title: 'Ego Check',
        content: 'My ego is hurt because [Event]. Give me a harsh but loving reality check to help me detach my self-worth from this external outcome.'
    },
    {
        id: 'mind-16',
        category: 'mindset',
        title: 'Comfort Zone Challenge',
        content: 'Give me a list of 5 "Comfort Zone Challenges" (e.g., cold shower, lie on the floor in public) to expand my tolerance for discomfort.'
    },
    {
        id: 'mind-17',
        category: 'mindset',
        title: 'Forgiveness Letter',
        content: 'Write a letter of forgiveness to [Person] (or myself). I won\'t send it, but I need to release this resentment.'
    },
    {
        id: 'mind-18',
        category: 'mindset',
        title: 'Values Elicitation',
        content: 'I feel lost. Ask me 5 deep questions to elicit my top 3 core values so I can make decisions aligned with who I am.'
    },
    {
        id: 'mind-19',
        category: 'mindset',
        title: 'Anti-Fragility',
        content: 'Explain how I can become "Anti-Fragile" (Taleb) in my career. How can I benefit from chaos rather than just surviving it?'
    },
    {
        id: 'mind-20',
        category: 'mindset',
        title: 'Monk Mode',
        content: 'I need a hard reset. Design a 7-day "Monk Mode" protocol: No alcohol, no social media, deep work, and solitude.'
    },
    {
        id: 'mind-21',
        category: 'mindset',
        title: 'Inner Critic Taming',
        content: 'Give my "Inner Critic" a name and a persona. How can I talk back to it when it says "You aren\'t good enough"?'
    },
    {
        id: 'mind-22',
        category: 'mindset',
        title: 'Flow Trigger Checklist',
        content: 'Create a checklist of 5 conditions I need to satisfy to enter "Flow State" (Challenge-Skill balance, Clear Goals, etc.).'
    },
    {
        id: 'mind-23',
        category: 'mindset',
        title: 'Memento Mori',
        content: 'Write a Memento Mori meditation. Remind me that I will die, so I should stop worrying about petty things and live fully today.'
    },
    {
        id: 'mind-24',
        category: 'mindset',
        title: 'Abundance Mindset',
        content: 'I have a Scarcity Mindset. Give me 3 daily habits to train my brain to see opportunities and abundance instead of lack.'
    },
    {
        id: 'mind-25',
        category: 'mindset',
        title: 'Emotional Intelligence',
        content: 'I reacted poorly in a meeting. Help me analyze the "Trigger, Emotion, Reaction" loop and plan a better response for next time.'
    },
    {
        id: 'mind-26',
        category: 'mindset',
        title: 'Sunday Scaries',
        content: 'I get anxiety on Sunday nights. Create a Sunday evening ritual to turn this anxiety into excitement and preparation for the week.'
    },
    {
        id: 'mind-27',
        category: 'mindset',
        title: 'Sunk Cost Fallacy',
        content: 'I am sticking with [Project] just because I invested time in it. Help me see the "Sunk Cost" and make a rational decision to quit or pivot.'
    },
    {
        id: 'mind-28',
        category: 'mindset',
        title: 'Radical Acceptance',
        content: 'I am fighting reality regarding [Situation]. Guide me through "Radical Acceptance" to reduce my suffering and move forward.'
    },
    {
        id: 'mind-29',
        category: 'mindset',
        title: 'Big Leap',
        content: 'I am self-sabotaging after a big win. Explain the "Upper Limit Problem" (Gay Hendricks) and how to expand my capacity for happiness.'
    },
    {
        id: 'mind-30',
        category: 'mindset',
        title: 'Comparison Detox',
        content: 'I keep comparing myself to [Influencer]. Give me a mantra or thought exercise to snap out of the comparison trap.'
    },
    {
        id: 'mind-31',
        category: 'mindset',
        title: 'Patience Practice',
        content: 'I want success NOW. Give me a metaphor about bamboo or farming to help me understand the value of patience and compounding.'
    },
    {
        id: 'mind-32',
        category: 'mindset',
        title: 'Intuition Tuning',
        content: 'How do I tell the difference between "Fear" and "Intuition"? Give me a body-scan technique to distinguish the two signals.'
    },
    {
        id: 'mind-33',
        category: 'mindset',
        title: 'Power Posing',
        content: 'Does "Power Posing" work? Describe 2 postures I can do for 2 minutes before a high-stakes event to boost testosterone/confidence.'
    },
    {
        id: 'mind-34',
        category: 'mindset',
        title: 'Victim Mentality',
        content: 'I feel like things happen TO me. Help me shift to "Creator Mode" where things happen FOR me or BY me.'
    },
    {
        id: 'mind-35',
        category: 'mindset',
        title: 'Empathy Exercise',
        content: 'I am annoyed with [Person]. Walk me through an empathy exercise to see the world entirely through their eyes and valid needs.'
    },
    {
        id: 'mind-36',
        category: 'mindset',
        title: 'Journal for Closure',
        content: 'I can\'t stop thinking about a past failure. Give me a structured writing exercise to process it, learn the lesson, and close the chapter.'
    },
    {
        id: 'mind-37',
        category: 'mindset',
        title: 'Optimism Training',
        content: 'I am naturally pessimistic. Teach me the "ABCDE" model (Seligman) to dispute pessimistic thoughts.'
    },
    {
        id: 'mind-38',
        category: 'mindset',
        title: 'Self-Compassion',
        content: 'I beat myself up when I make mistakes. Write a "Self-Compassion Break" script I can say to myself in the moment of failure.'
    },
    {
        id: 'mind-39',
        category: 'mindset',
        title: 'Purpose Statement',
        content: 'Help me draft a 1-sentence Personal Mission Statement that encapsulates my drive to [Core Desire].'
    },
    {
        id: 'mind-40',
        category: 'mindset',
        title: 'Legacy Thinking',
        content: 'Fast forward to my 80th birthday party. What do I want 3 people (Family, Colleague, Friend) to say about me in their toasts?'
    },

    // --- SECRETS (New) ---
    {
        id: 'sec-1',
        category: 'secrets',
        title: '80/20 Learning',
        content: 'I want to learn about [topic]. Identify the most important 20% of learnings that will help me understand 80% of it.'
    },
    {
        id: 'sec-2',
        category: 'secrets',
        title: 'The AI Intern',
        content: 'I am creating a report about [topic]. Research and create an in-depth report with a step-by-step guide.'
    },
    {
        id: 'sec-3',
        category: 'secrets',
        title: 'Meta-Prompting',
        content: 'You are an AI designed to help [profession]. Generate a list of the 10 best prompts for yourself about [topic].'
    },
    {
        id: 'sec-4',
        category: 'secrets',
        title: 'First Principles',
        content: 'Deconstruct [Problem] down to its fundamental truths (First Principles) and rebuild a solution from scratch, ignoring "how it\'s always been done".'
    },
    {
        id: 'sec-5',
        category: 'secrets',
        title: 'Memory Palace',
        content: 'I need to memorize a speech. Guide me through constructing a "Memory Palace" in my childhood home to store the key points.'
    },
    {
        id: 'sec-6',
        category: 'secrets',
        title: 'Social Engineering Defense',
        content: 'What are the top 3 social engineering psychological triggers hackers use? Train me to spot them in emails or calls.'
    },
    {
        id: 'sec-7',
        category: 'secrets',
        title: 'Negotiation Mirroring',
        content: 'Teach me the "Mirroring" technique (Chris Voss). How do I use it in a conversation to get the other person to reveal more info?'
    },
    {
        id: 'sec-8',
        category: 'secrets',
        title: 'OODA Loop',
        content: 'Explain the OODA Loop (Observe, Orient, Decide, Act). How can I use it to process information faster than my competition?'
    },
    {
        id: 'sec-9',
        category: 'secrets',
        title: 'Dark Pattern Spotter',
        content: 'I am designing a UI. List 5 "Dark Patterns" I must avoid to maintain ethical standards (e.g., Roach Motel, Confirmshaming).'
    },
    {
        id: 'sec-10',
        category: 'secrets',
        title: 'Polymath Schedule',
        content: 'I want to be a Polymath. Design a weekly schedule that balances deep study of 3 disparate fields (e.g., Coding, History, Music).'
    },
    {
        id: 'sec-11',
        category: 'secrets',
        title: 'Thinking in Bets',
        content: 'Apply "Thinking in Bets" (Annie Duke) to my recent decision. Was it a bad decision, or just a bad outcome (Resulting)?'
    },
    {
        id: 'sec-12',
        category: 'secrets',
        title: 'Inversion Model',
        content: 'I want to achieve [Success]. Use "Inversion" (Jacobi) to list all the ways I could guarantee failure, then tell me to avoid them.'
    },
    {
        id: 'sec-13',
        category: 'secrets',
        title: 'Red Teaming',
        content: 'Act as a "Red Team". Attack my plan [Plan Description] to find every vulnerability, security flaw, or logic gap.'
    },
    {
        id: 'sec-14',
        category: 'secrets',
        title: 'Body Language Decoder',
        content: 'I am in a meeting. What are 3 subtle body language cues that indicate someone is disagreeing with me even if they are nodding?'
    },
    {
        id: 'sec-15',
        category: 'secrets',
        title: 'Cold Read Basics',
        content: 'Explain the basics of "Cold Reading" used by mentalists. How can I use these principles to build rapport quickly with strangers?'
    },
    {
        id: 'sec-16',
        category: 'secrets',
        title: 'Influence Principles',
        content: 'Apply Cialdini\'s 6 Principles of Persuasion to my request for [Something]. How can I layer Reciprocity and Scarcity?'
    },
    {
        id: 'sec-17',
        category: 'secrets',
        title: 'Lie Detection',
        content: 'What are the linguistic markers of a lie? (e.g., distancing language, qualifying statements). Give me examples.'
    },
    {
        id: 'sec-18',
        category: 'secrets',
        title: 'Speed Learning',
        content: 'I have 48 hours to learn [Skill]. Create a "DiSSS" (Deconstruction, Selection, Sequencing, Stakes) plan for me.'
    },
    {
        id: 'sec-19',
        category: 'secrets',
        title: 'Game Theory',
        content: 'Explain the "Prisoner\'s Dilemma" in the context of salary negotiation. Should I make the first move or wait?'
    },
    {
        id: 'sec-20',
        category: 'secrets',
        title: 'Charisma Breakdown',
        content: 'Deconstruct the charisma of [Famous Person]. What specific verbal and non-verbal habits make them magnetic?'
    },
    {
        id: 'sec-21',
        category: 'secrets',
        title: 'Network Effect',
        content: 'I want to build a network. Explain "Metcalfe\'s Law" and how I can apply it to grow my community exponentially.'
    },
    {
        id: 'sec-22',
        category: 'secrets',
        title: 'Strategic Silence',
        content: 'Teach me how to use "Strategic Silence" in a negotiation. When should I shut up and let the other person fill the void?'
    },
    {
        id: 'sec-23',
        category: 'secrets',
        title: 'Ben Franklin Effect',
        content: 'How can I use the "Ben Franklin Effect" (asking for a small favor) to get someone who dislikes me to like me?'
    },
    {
        id: 'sec-24',
        category: 'secrets',
        title: 'Root Cause (5 Whys)',
        content: 'I have a recurring problem. Walk me through the "5 Whys" deeper and deeper until we hit the systemic root cause.'
    },
    {
        id: 'sec-25',
        category: 'secrets',
        title: 'Information Diet',
        content: 'Design a "Low Information Diet". What news should I filter out? What high-signal sources should I keep to stay informed but sane?'
    },
    {
        id: 'sec-26',
        category: 'secrets',
        title: 'Argument Mapping',
        content: 'Map out the argument for [Controversial Topic]. Show the Premises, the Inferences, and the Conclusion. Where is the weak link?'
    },
    {
        id: 'sec-27',
        category: 'secrets',
        title: 'Cognitive Bias List',
        content: 'List the 5 most common cognitive biases affecting my investment decisions (e.g., Sunk Cost, Anchoring) and how to counter them.'
    },
    {
        id: 'sec-28',
        category: 'secrets',
        title: 'Luck Surface Area',
        content: 'How can I increase my "Luck Surface Area"? Suggest habits that expose me to more serendipitous opportunities.'
    },
    {
        id: 'sec-29',
        category: 'secrets',
        title: 'Steel Man Argument',
        content: 'Don\'t Straw Man the opposing view. "Steel Man" the argument that [Opposing View] is correct. Make it as strong as possible.'
    },
    {
        id: 'sec-30',
        category: 'secrets',
        title: 'Arbitrage Opportunities',
        content: 'Explain the concept of "Geo-Arbitrage". How can I earn in a strong currency and live in a low-cost area legally?'
    },
    {
        id: 'sec-31',
        category: 'secrets',
        title: 'Prompt Injection',
        content: 'Explain the concept of "Prompt Injection" in AI security. How does it work conceptually and how do developers prevent it?'
    },
    {
        id: 'sec-32',
        category: 'secrets',
        title: 'Digital Minimalism',
        content: 'I am addicted to my phone. Give me a radical "Digital Minimalism" philosophy and 3 immediate settings to change on my iPhone.'
    },
    {
        id: 'sec-33',
        category: 'secrets',
        title: 'Prediction Markets',
        content: 'What are Prediction Markets (like Polymarket)? How are they more accurate than polls and how can I use them for research?'
    },
    {
        id: 'sec-34',
        category: 'secrets',
        title: 'Systems vs Goals',
        content: 'Explain Scott Adams\' "Systems > Goals" mental model. Why should I focus on the daily routine rather than the outcome?'
    },
    {
        id: 'sec-35',
        category: 'secrets',
        title: 'Mimetic Desire',
        content: 'Explain Rene Girard\'s "Mimetic Desire". Am I wanting this [Object/Goal] because I want it, or because others want it?'
    },
    {
        id: 'sec-36',
        category: 'secrets',
        title: 'Effective Altruism',
        content: 'I want to donate money. Explain the "Effective Altruism" framework for maximizing the impact of every dollar given.'
    },
    {
        id: 'sec-37',
        category: 'secrets',
        title: 'Narrative Fallacy',
        content: 'I am creating a story about my past. Warn me about the "Narrative Fallacy". Am I connecting dots that weren\'t there?'
    },
    {
        id: 'sec-38',
        category: 'secrets',
        title: 'Triviality Law',
        content: 'Explain "Parkinson\'s Law of Triviality" (Bikeshedding). Why does my team spend more time discussing coffee than the budget?'
    },
    {
        id: 'sec-39',
        category: 'secrets',
        title: 'Hanlon’s Razor',
        content: 'I feel attacked by a coworker\'s email. Apply "Hanlon\'s Razor": Never attribute to malice that which is adequately explained by stupidity.'
    },
    {
        id: 'sec-40',
        category: 'secrets',
        title: 'Second-Order Thinking',
        content: 'I want to do [Action]. Help me apply "Second-Order Thinking". What is the immediate result? And then... what is the result of that result?'
    }
];
