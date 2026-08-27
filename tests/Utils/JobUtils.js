const RESUME_TEXT = `
KUMAR AMAN
Quality Engineering Analyst
Pune, MH 411033

PROFESSIONAL SUMMARY
Quality Engineer with 4+ years of experience in web and API test automation. Skilled in building and
maintaining automation frameworks using Selenium WebDriver, TestCafe, REST Assured, and JMeter with
Java and JavaScript. Experienced in end-to-end testing, CI/CD integration using Jenkins, and improving test
coverage through scalable automation solutions. Leverages AI tools including GitHub Copilot and Generative
AI to accelerate test development and enhance productivity. Proven track record of reducing manual testing
effort by up to 60% while ensuring high-quality releases in Agile environments.

SKILLS
Automation Frameworks: Selenium WebDriver, TestNG, Cucumber, TestCafe, Page Object Model
API Automation: REST Assured, Postman, Swagger
Programming: Core Java, JavaScript, OOPs
Performance Testing: JMeter
CI/CD & Build Tools: Jenkins, Maven
Version Control: Git, GitHub
Test Management: Jira
AI Skills: GitHub Copilot, Generative AI
Software: Eclipse, Jira, Postman, Git, Jenkins
Languages: English, Hindi
Certifications: AWS Certified Developer – Associate

WORK HISTORY
Quality Engineering Analyst, 06/2025 - Current
Infosys - Pune, India
- Developed positive working relationships with stakeholders to effectively coordinate work activities.
- Led end-to-end automation for the Field Representative application using Selenium WebDriver (UI) and
JMeter (API), leveraging Swagger for API validation and workflow understanding.
- Quickly ramped up as a new team member, delivering high-quality automation scripts within sprint
timelines, and improving overall automation coverage.
- Presented automation progress and outcomes to business stakeholders during bi-weekly review meetings.

Quality Engineering Associate/Analyst, 12/2021 - 06/2025
Accenture - Pune, India
- Gathered requirements and designed automation solutions for outage management and backend workflow
applications.
- Developed end-to-end automation frameworks using Selenium (Java) and TestCafe (JavaScript) from
scratch.
- Implemented UI and API testing using Selenium, Postman, and REST Assured validation to ensure
consistency between UI and backend responses.
- Integrated UI, API, and database automation to improve overall test coverage, and reduce manual testing
effort.
- Prepared test plans, test cases, and automation scripts, while reviewing peer automation code, and
maintaining the framework.
- Collaborated with cross-functional teams in Agile/Scrum, supporting releases, analyzing automation
coverage, and mentoring team members on automation practices.

EDUCATION
Bachelor of Technology: Electronics And Communications Engineering, 07/2021
Dr. BC Roy Engineering College - Durgapur

ACHIEVEMENTS
- Saved ~60% of manual testing effort through automation.
- Recognized by clients for outstanding automation contributions.
- Conducted upskilling sessions for teammates in automation.
- Supported team's production releases and knowledge transitions.
- Enhanced test coverage by effectively identifying defects.
`;

// Your actual experience — update this as time passes
const MY_EXPERIENCE_YEARS = 4.8; // ~4 years 8 months as of Aug 2026

// =========================================================
// TIERED KEYWORDS
// CORE = defines the role's identity. A miss here is a dealbreaker, not a "gap".
// SECONDARY = matters but not disqualifying.
// SOFT = generic hygiene terms (git, jira, agile) — present in almost every JD, barely differentiates fit.
// =========================================================

const CORE_KEYWORDS = [
    'java', 'python',                                    // primary language — mismatch here is major
    'selenium webdriver', 'selenium library', 'seleniumlibrary',
    'robot framework', 'testng', 'cucumber', 'playwright'
];

const SECONDARY_KEYWORDS = [
    'rest assured', 'postman', 'swagger', 'api testing',
    'jmeter', 'performance testing',
    'jenkins', 'maven', 'ci/cd',
    'sql', 'database', 'unix', 'linux', 'shell scripting',
    'docker', 'kubernetes', 'aws', 'azure', 'bdd', 'appium', 'typescript'
];

const SOFT_KEYWORDS = [
    'git', 'github', 'jira', 'agile', 'scrum', 'test cases',
    'test plans', 'automation framework', 'end-to-end testing', 'eclipse'
];

// =========================================================
// CORE STACK CONFLICT RULES
// Flags when the JD's primary language/framework directly contradicts your stack.
// This is the piece pure keyword-overlap can't do — mutually exclusive tech, not "missing" tech.
// Add new rules here as you encounter new mismatch patterns.
// =========================================================

const STACK_CONFLICTS = [
    {
        jdSignal: ['robot framework', 'seleniumlibrary', 'selenium library'],
        yourStack: ['selenium webdriver', 'testng'],
        message: 'JD is Python/Robot Framework based — your stack is Java/Selenium WebDriver. Different ecosystem, not a transferable gap.'
    },
    {
        jdSignal: ['python'],
        yourStack: ['java'],
        conditional: true, // only flag if JD treats Python as PRIMARY (see below), not just "nice to have"
        message: 'JD requires Python as primary language — your core language is Java.'
    },
    {
        jdSignal: ['cypress'],
        yourStack: ['selenium webdriver'],
        message: 'JD wants Cypress — your automation experience is Selenium-based.'
    }
];

module.exports = {
    RESUME_TEXT,
    MY_EXPERIENCE_YEARS,
    CORE_KEYWORDS,
    SECONDARY_KEYWORDS,
    SOFT_KEYWORDS,
    STACK_CONFLICTS
};