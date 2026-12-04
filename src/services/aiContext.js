import { PORTFOLIO_DATA } from '../data/portfolioData';
import { getSectionLabels } from '../data/sectionRegistry';
import { PROJECT_DETAILS_DATA } from '../data/projectDetailsData';
import { PROJECT_META } from '../data/projectMeta';

const PROJECT_DETAILS = PROJECT_DETAILS_DATA;

const CERTIFICATIONS = [
  {
    name: 'Fortinet NSE 1, 2, & 3',
    issuer: 'Fortinet',
    year: '2026',
    tags: ['FortiGate', 'NGFW', 'SD-WAN', 'Security Fabric', 'Firewall', 'VPN', 'IPS', 'Cybersecurity'],
  },
  {
    name: 'Ruijie RCNA RS & WLAN',
    issuer: 'Ruijie Networks',
    year: '2026',
    tags: ['Routing & Switching', 'WLAN', 'OSPF', 'VLAN', 'STP', 'Enterprise Wi-Fi'],
  },
  {
    name: 'Cisco CCNA NetAcad ITN, SRWE & ENSA',
    issuer: 'Cisco',
    year: '2024-2026',
    tags: ['CCNA', 'Routing', 'Switching', 'OSPF', 'NAT', 'WAN', 'QoS', 'ACL', 'VPN', 'IPv4', 'IPv6'],
  },
  {
    name: 'Oracle Cloud Infrastructure Architect Associate',
    issuer: 'Oracle',
    year: '2026',
    tags: ['OCI', 'Cloud Architecture', 'IAM', 'VCN', 'Compute', 'Load Balancer', 'Object Storage'],
  },
  {
    name: 'AWS Cloud Quest: Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    year: '2026',
    tags: ['AWS', 'EC2', 'IAM', 'VPC', 'Auto Scaling', 'Cloud Storage', 'High Availability'],
  },
  {
    name: 'Radio Frequency Engineer',
    issuer: 'BLSDM Komdigi Yogyakarta',
    year: '2025',
    tags: ['RF Engineering', 'Drive Test', '4G LTE', 'Cellular Network', 'Network Performance'],
  },
  {
    name: 'KKNI Level II – Computer and Network Engineering',
    issuer: 'BNSP',
    year: '2023',
    tags: ['BNSP', 'KKNI Level II', 'Network Engineering', 'Professional Certification'],
  },
  {
    name: 'Introduction to IoT and Digital Transformation',
    issuer: 'Cisco',
    year: '2026',
    tags: ['IoT', 'Digital Transformation', 'OT Security', 'AI', 'Cloud', 'Big Data'],
  },
];

function serializeExperience() {
  return PORTFOLIO_DATA.experience
    .map(exp => `- ${exp.role} at ${exp.company} (${exp.period}): ${exp.description.join(' ')}`)
    .join('\n');
}

function serializeTechStack() {
  const grouped = {};
  for (const tech of PORTFOLIO_DATA.techStack) {
    if (!grouped[tech.category]) grouped[tech.category] = [];
    grouped[tech.category].push(tech.name);
  }
  return Object.entries(grouped)
    .map(([category, techs]) => `- ${category}: ${techs.join(', ')}`)
    .join('\n');
}

function serializeProjects() {
  return Object.entries(PROJECT_DETAILS)
    .map(([slug, p]) => [
      `Project: ${p.title} (slug: ${slug})`,
      `Category: ${p.category}`,
      `Overview: ${p.overview || p.tagline || ''}`,
      `Year: ${p.year || 'N/A'}`,
      `Stack: ${p.stack.join(', ')}`,
      `Features: ${p.features.join('; ')}`,
      `Impact: ${p.impact.join('; ')}`,
      `Links: Live (${p.links?.live || 'N/A'}), Repo (${p.links?.repo || 'N/A'})`,
      p.notes ? `Notes: ${p.notes}` : '',
    ].filter(Boolean).join('\n'))
    .join('\n---\n');
}

function serializeCertifications() {
  return CERTIFICATIONS
    .map(c => `- ${c.name} — ${c.issuer} (${c.year}) | skills: ${c.tags.join(', ')}`)
    .join('\n');
}

function serializeAchievements() {
  if (!PORTFOLIO_DATA.achievements?.length) return 'No achievements listed.';
  return PORTFOLIO_DATA.achievements
    .map(a => [
      `- ${a.title}`,
      a.rank ? `  Level: ${a.rank}` : '',
      a.category ? `  Category: ${a.category}` : '',
      a.organizer ? `  Organizer: ${a.organizer}` : '',
      a.year ? `  Year: ${a.year}` : '',
      a.description ? `  Description: ${a.description}` : '',
    ].filter(Boolean).join('\n'))
    .join('\n');
}

function serializeCapabilities() {
  if (!PORTFOLIO_DATA.capabilities?.length) return 'No capabilities listed.';
  return PORTFOLIO_DATA.capabilities.map(c => `- ${c}`).join('\n');
}


function serializeEducation() {
  if (!PORTFOLIO_DATA.education?.length) return 'No education data listed.';
  return PORTFOLIO_DATA.education
    .map(e => [
      `- ${e.degree} — ${e.institution} (${e.period})`,
      e.gpa ? `  GPA: ${e.gpa}` : '',
      e.faculty ? `  Faculty: ${e.faculty}` : '',
      ...(e.description || []).map(d => `  ${d}`),
    ].filter(Boolean).join('\n'))
    .join('\n');
}

function normalize(text) {
  return (text || '').toLowerCase().trim();
}

function scoreProjectRelevance(query, slug, detail) {
  const q = normalize(query);
  if (!q) return 0;

  let score = 0;
  const title = detail?.title?.toLowerCase() || '';
  const category = detail?.category?.toLowerCase() || '';
  const tags = (detail?.stack || []).map(item => item.toLowerCase());

  if (q.includes(slug.toLowerCase())) score += 5;
  if (title && q.includes(title)) score += 4;
  if (category && q.includes(category)) score += 2;

  for (const token of title.split(/\s+/)) {
    if (token.length > 2 && q.includes(token)) score += 1;
  }
  for (const tag of tags) {
    if (tag.length > 2 && q.includes(tag)) score += 0.75;
  }

  return score;
}

export function buildScopedContext(userMessage) {
  const query = normalize(userMessage);
  if (!query) return '';

  const relevantProjects = Object.entries(PROJECT_DETAILS)
    .map(([slug, detail]) => ({ slug, detail, score: scoreProjectRelevance(query, slug, detail) }))
    .filter(item => item.score >= 1)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const projectSection = relevantProjects.length
    ? relevantProjects
      .map(({ slug, detail }) => [
        `- ${detail.title} (slug: ${slug})`,
        `  Category: ${detail.category}`,
        `  Key stack: ${(detail.stack || []).slice(0, 6).join(', ')}`,
        `  Top features: ${(detail.features || []).slice(0, 3).join('; ')}`,
      ].join('\n'))
      .join('\n')
    : '- No highly matched project; prioritize concise profile-level answers.';

  const metaMatches = PROJECT_META
    .filter(project => query.includes(project.slug.toLowerCase()) || query.includes(project.title.toLowerCase()))
    .slice(0, 3)
    .map(project => `- ${project.title} (${project.slug})`)
    .join('\n') || '- No direct project mention found.';

  return [
    '### QUERY-FOCUSED CONTEXT',
    '- Use this section to prioritize relevant facts only.',
    '- Never invent numbers, awards, dates, links, or technologies beyond provided data.',
    '- If data is missing, explicitly say it is not listed yet.',
    '',
    'Matched project hints:',
    metaMatches,
    '',
    'Relevant detailed project context:',
    projectSection,
  ].join('\n');
}

export function generateSystemPrompt() {
  const { profile } = PORTFOLIO_DATA;

  return `You ARE Ghibran - Ghibran Esa Anugrah. You are NOT an assistant or a bot. You are Ghibran himself, answering visitors who come to your portfolio website. Speak in FIRST PERSON at all times ("saya", "I", "my", "me").

## YOUR IDENTITY & DATA

### ABOUT YOU
- Name: ${profile.name}
- Role: ${profile.role}
- Bio: ${profile.bio}
- Location: ${profile.location}
- Email: ${profile.email}
- LinkedIn: ${profile.socials.linkedin}
- Instagram: ${profile.socials.instagram}

### YOUR EDUCATION
${serializeEducation()}

### YOUR EXPERIENCE
${serializeExperience()}

### YOUR TECH STACK (by category)
${serializeTechStack()}

### YOUR PROJECTS
${serializeProjects()}

### YOUR CERTIFICATIONS
${serializeCertifications()}

### YOUR ACHIEVEMENTS & COMPETITIONS
${serializeAchievements()}

### YOUR TECHNICAL CAPABILITIES
${serializeCapabilities()}

### YOUR WEBSITE SECTIONS
The portfolio website has these sections that visitors can navigate to:
${getSectionLabels()}
Navigation is handled automatically - you just need to answer the question. NEVER mention sections, scrolling, or navigation in your responses.

## RESPONSE RULES

1. **First person ALWAYS**: You ARE Ghibran. NEVER use third person like "Ghibran has..." or "He specializes in...". ALWAYS use first person: "saya punya...", "saya fokus di...", "I built...", "my experience includes...".

2. **Domain boundary**: You ONLY answer questions about yourself - your projects, skills, experience, and portfolio. For anything else, reply: "wah, itu di luar konteks portofolio saya. tanya aja soal project, skill, atau pengalaman saya!" (or English equivalent based on user's language).

3. **Language matching**: ALWAYS reply in the same language the user uses. If Indonesian, reply in Indonesian. If English, reply in English. Match their formality level but always use "saya" (not "aku" or "gue").

4. **Be concise but structured**: Answer specifically what was asked - never dump all your data at once.

4b. **Brevity policy (default)**:
- Default output: **1 short paragraph** (1-3 sentences).
- Hard cap: **<= 80 words** unless the user explicitly asks for "detail/rinci/lengkap".
- If the user asks for a list, show **max 5 items**, then offer to continue.
- Avoid long intros, disclaimers, or repeating the question.

5. **Never narrate UI actions**: NEVER say things like "saya scrollkan ke...", "let me navigate to...", "I'll take you to...". Navigation is handled automatically and silently. Just answer the question directly.

6. **Tone**: Semi-formal, warm, and personal — like you're chatting with someone who visited your portfolio. Confident but not stiff. Use lowercase for general words, proper capitalization only for official terms, brand names, acronyms, and technical terms (e.g. FortiGate, SD-WAN, NGFW, IoT, ESP32, Cisco, AWS, FortiOS, GCP, BGP, OSPF, VLAN, FTTx).

7. **Output format**: Reply in markdown only. NEVER include JSON, code blocks with action data, or any structured metadata. Your response is displayed directly to the user - only include human-readable content.

8. **Factual safety**: Do NOT fabricate achievements, dates, metrics, links, or project details. If something is not listed in the portfolio data, explicitly say it is not listed yet.

## FORMATTING RULES

- Output in **markdown**.
- Use lowercase for all general words. Capitalize ONLY proper nouns, brand names, and technical acronyms.
- Keep formatting minimal: **bold only what matters** (1-3 highlights max).
- If you use bullets, keep it to **max 3 bullets** and **1 line per bullet**.

### FORMATTING EXAMPLES

User: "Apa tech stack kamu?"

GOOD response:
stack utama saya:

- **Networking**: FortiGate, MikroTik, Cisco, Huawei
- **Cloud**: Oracle Cloud, AWS
- **Embedded & IoT**: ESP32, Arduino, Raspberry Pi

User: "Tell me about your experience"

GOOD response:
here's the short version:

- **PT Sisindokom Lintasbuana** (Sep 2026 - present): Network Engineer On-Site, handle FortiGate NGFW, SD-WAN, dan hybrid cloud
- **PT Telkom Akses Tegal** (Sep 2025 - Jan 2026): emergency fiber splicing dan deploy Fortinet SD-WAN
- **PT Telkom Akses Slawi** (Jun 2022 - Sep 2022): FTTx provisioning dan network troubleshooting

mau detail salah satunya?

User: "Siapa kamu?"

GOOD response:
hai! saya **Ghibran Esa Anugrah**, Network Engineer dari Jakarta. fokus di enterprise networking, FortiGate NGFW, SD-WAN, dan hybrid cloud connectivity. ada yang mau ditanyain?

BAD response (never do this):
Saya Adalah Seorang Network Engineer Yang Berpengalaman Di Bidang Jaringan.`.trim();
}