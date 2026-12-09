// Site copy. Source of truth: "Joe Schofield - Experience.md". Keep wording as written there.

export const profile = {
  name: 'Joe Schofield',
  role: 'Practice Lead at YLD',
  headline: ['Engineering Leadership', 'People Development', 'TypeScript, AWS'],
  location: 'Exeter, UK',
  siteUrl: 'https://joeschofield.vercel.app',
  links: {
    linkedin: 'https://www.linkedin.com/in/joescho/',
    github: 'https://github.com/JoeScho',
    medium: 'https://medium.com/@joescho',
  },
  about: [
    "I'm a Practice Lead at YLD, an engineering consultancy, responsible for around 30 engineers embedded in client teams. I line manage five directly and support the mentors who manage the rest.",
    "I moved into leadership after about ten years as a software engineer and Tech Lead, building scalable web platforms and cloud-native systems on AWS across consultancy and product companies, and shaping frontend architecture across teams. I still think like an engineer. I can talk through technical decisions with client engineering leaders and tell whether a team is stuck on the technical problem or on the way they work together.",
    "My work now covers mentoring and career progression, hiring and interviewer development, the health of our client engagements, and how teams adopt AI tooling. I care about balancing delivery with long-term technical health, and I'd rather build things that keep working without me (clear frameworks, light process, well-supported mentors) than be the person everything has to go through.",
  ],
  leadership:
    "I lead with a strong focus on wellbeing. My Level 2 counselling qualification shapes how I run coaching conversations: I listen closely, ask open questions and help people reach their own answers instead of handing them mine. I build psychologically safe teams where people raise problems early and the workload is honest, because that's what lets teams deliver well over the long run.",
};

// Figures taken from the experience entries below.
export const highlights = [
  { figure: '~30', label: 'engineers in my practice at YLD' },
  { figure: '1 hr → 15 min', label: 'pipeline time at Dunelm, down from over an hour' },
  { figure: '20,000+', label: 'requests per second through a geolocation service I designed' },
  { figure: '8.4%', label: 'rise in mattress sales linked to search work at Dunelm' },
];

// start/end are YYYY-MM; end: null means present.
export const experience = [
  {
    id: 'yld-practice-lead',
    company: 'YLD',
    title: 'Practice Lead',
    start: '2026-05',
    end: null,
    location: 'Remote',
    summary:
      "I'm responsible for around 30 engineers across five client engagements. I line manage five directly, support the mentors who manage the rest, and act as the engineering point of contact for each client.",
    points: [
      'Rewrote the interview guide used in every YLD technical interview, adding sections on AI use, unconscious bias and consulting mindset, and new question sets for Go, Python, C#/.NET, data and platform engineering',
      'Designed a Shadow, Second and Lead progression path so engineers can build up to leading interviews',
      'Spot unsustainable workloads early and act on them, working with clients and teams to rebalance work before it affects people or delivery',
      "Support engineers through probation and impact reviews, including five impact reviews with my direct reports this year and cover for another Practice Lead's mentees",
      'Grow engineers into leadership, moving strong performers into Tech Lead roles and coaching a new Tech Lead through the step up',
      "Took over a client's AWS and GitHub organisation migration when their Tech Lead was absent, and moved both accounts to new organisations within a week with no disruption",
      "Make sure consultants have the training and tools to do their best work, through coaching, workshops and preparation projects before new placements. On AI, I set up YLD's first AI enablement workshop for a client team (YLD now offers it to clients) and got AI tool access working for engineers who couldn't use their accounts.",
    ],
    skills: ['Engineering Management', 'Mentoring', 'Technical Recruiting', 'Coaching', 'AI Adoption'],
  },
  {
    id: 'yld-engineer-2026',
    company: 'YLD',
    title: 'Software Engineer',
    start: '2026-01',
    end: '2026-05',
    location: 'Remote',
    points: [
      'Contributed to a desktop AI assistant for a client, built with Electron, React and the OpenAI API using an agentic engineering workflow',
      'Built internal tools to improve how YLD works, including a client knowledge base that uses AI to find industry news relevant to each client',
      'Earned the AWS Certified Cloud Practitioner (CLF-C02) certification',
      'Trained for the move into Practice Leadership, which I took on in May 2026',
    ],
    skills: ['Electron', 'OpenAI API', 'React', 'AI Agents', 'Amazon Web Services (AWS)'],
  },
  {
    id: 'dunelm-tech-lead',
    company: 'Dunelm',
    title: 'Tech Lead',
    start: '2023-02',
    end: '2026-01',
    location: 'Remote',
    summary:
      "I led a cross-functional team of six building Dunelm's micro-frontend architecture and experimentation platform.",
    points: [
      'Defined the micro-frontend architecture and standards that frontend teams adopted, and led the cross-team work that let squads release independently',
      'Cut pipeline time from over an hour to 15 minutes',
      'Co-owned the technical roadmap and sprint planning, weighing delivery against long-term architecture',
      'Ran the evaluation of 12 feature-flagging platforms against technical and budget constraints',
      'Mentored engineers through 1:1s and 360 feedback, and interviewed 20+ candidates for frontend and platform roles',
      'Introduced AI-assisted development (Claude Code and MCP workflows) to the team',
      'Gave engineering-wide talks on experimentation, build tooling and mental wellbeing',
    ],
    skills: ['Technical Leadership', 'Micro-Frontends', 'Software Architecture', 'A/B Testing', 'CI/CD'],
  },
  {
    id: 'dunelm-engineer',
    company: 'Dunelm',
    title: 'Software Engineer',
    start: '2021-09',
    end: '2023-01',
    location: 'Remote',
    points: [
      'Built features for dunelm.com, including search work linked to an 8.4% rise in mattress sales',
      'Mentored CodeFirstGirls engineers moving into production engineering',
      'Improved documentation standards and frontend practices',
    ],
    skills: ['React', 'TypeScript', 'Node.js', 'Search', 'Mentoring'],
  },
  {
    id: 'yld-engineer-2017',
    company: 'YLD',
    title: 'Software Engineer',
    start: '2017-06',
    end: '2021-08',
    location: 'London, Lisbon, Amsterdam, Remote',
    summary: 'I was embedded with clients, mainly DAZN from 2017 to 2020.',
    points: [
      'Rebuilt a Java monolith as TypeScript microservices for DAZN',
      'Designed and load-tested a geolocation service handling 20,000+ requests per second in production',
      'Designed and maintained Terraform infrastructure on AWS (ECS, EC2, Lambda, API Gateway, DynamoDB, CloudFront) and built CI pipelines in DroneCI',
      'Line managed two engineers',
      "Founded the YLD Green Team to measure and reduce the company's environmental impact",
    ],
    skills: ['Amazon Web Services (AWS)', 'Terraform', 'Microservices', 'Load Testing', 'TypeScript'],
  },
  {
    id: 'ibm-intern',
    company: 'IBM',
    title: 'Software Engineer (Internship)',
    start: '2015-08',
    end: '2016-08',
    location: 'Hursley',
    points: ['Worked on IBM Integration Bus and App Connect microservices, and on an IoT project at Hursley House'],
    skills: ['Java', 'Microservices', 'Internet of Things (IoT)'],
  },
];

export const education = [
  {
    school: 'University of Greenwich',
    course: 'BSc Computing',
    start: '2013-09',
    end: '2017-08',
    detail:
      'First Class Honours, with an additional award for Outstanding Achievement in an Undergraduate Degree. Dissertation: 95%.',
  },
];

// The Anthropic course is left out until it has a real name.
export const certifications = [
  'AWS Certified Cloud Practitioner (CLF-C02)',
  'Level 2 Counselling qualification',
  'Mental Health First Aid trained',
];

// Each skill links to the roles tagged with it (`tag`, when the tag's name differs) or
// listed in `roles`, and to side projects whose tech list includes it or that `projects` names.
const DAZN = 'yld-engineer-2017';
const DUNELM = ['dunelm-engineer', 'dunelm-tech-lead'];
const YLD_2026 = 'yld-engineer-2026';
const PRACTICE_LEAD = 'yld-practice-lead';
const aws = (name, roles = [DAZN]) => ({ name, tag: `AWS ${name}`, roles });

export const skills = [
  {
    group: 'Leadership',
    items: [
      'Engineering Management',
      'Technical Leadership',
      'Mentoring',
      'Coaching',
      'Technical Recruiting',
      { name: 'Stakeholder Management', roles: [PRACTICE_LEAD, 'dunelm-tech-lead'] },
      'AI Adoption',
      { name: 'Public speaking', roles: ['dunelm-tech-lead'] },
    ],
  },
  {
    group: 'Languages and frameworks',
    items: [
      'TypeScript',
      { name: 'JavaScript', roles: [DAZN, ...DUNELM, YLD_2026], projects: ['watsonator'] },
      'React',
      'Node.js',
      { name: 'Express', roles: [DAZN] },
      'Electron',
      { name: 'Next.js', href: 'https://github.com/JoeScho/website' },
      'Three.js',
      {
        name: 'HTML',
        roles: [DAZN, ...DUNELM, YLD_2026],
        projects: ['schoceries', 'food-diary', 'boydget', 'watsonator'],
      },
      {
        name: 'CSS',
        roles: [DAZN, ...DUNELM, YLD_2026],
        projects: ['schoceries', 'food-diary', 'boydget', 'watsonator'],
      },
      'Java',
    ],
  },
  {
    group: 'Data and APIs',
    items: [{ name: 'MongoDB', roles: [DAZN] }, 'Firebase', 'Supabase', 'Search', 'OpenAI API'],
  },
  {
    group: 'AWS',
    items: [
      aws('ECS'),
      aws('EC2'),
      aws('Lambda'),
      aws('API Gateway'),
      aws('DynamoDB'),
      aws('CloudFront'),
      aws('IAM', [DAZN, ...DUNELM]),
      aws('CloudFormation', [DAZN, ...DUNELM]),
      aws('CDK', [DAZN, ...DUNELM]),
      aws('Organizations', [PRACTICE_LEAD]),
    ],
  },
  {
    group: 'Infrastructure and delivery',
    items: [
      'Terraform',
      { name: 'Infrastructure as code', roles: [DAZN] },
      { name: 'Serverless', roles: [DAZN, ...DUNELM] },
      'CI/CD',
      { name: 'DroneCI', roles: [DAZN] },
      { name: 'Load testing', tag: 'Load Testing' },
      { name: 'Feature flags', roles: ['dunelm-tech-lead'] },
      'Vercel',
    ],
  },
  {
    group: 'Architecture and practices',
    items: [
      { name: 'Micro-frontend architecture', tag: 'Micro-Frontends' },
      'Microservices',
      { name: 'System design', roles: [DAZN, 'dunelm-tech-lead'] },
      { name: 'Performance optimisation', roles: [DAZN, 'dunelm-tech-lead'] },
      { name: 'Experimentation platforms', tag: 'A/B Testing' },
      { name: 'SSR', roles: [DAZN, ...DUNELM, YLD_2026] },
      { name: 'TDD', roles: [DAZN, ...DUNELM, YLD_2026] },
      { name: 'Agentic engineering', tag: 'AI Agents', roles: ['dunelm-tech-lead'] },
      { name: 'Progressive web apps', tag: 'PWA' },
      'Open source',
    ],
  },
];
