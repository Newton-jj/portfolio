// Edit this file to update portfolio text, skills, projects, links, and credentials.
export const portfolio = {
  name: 'Newton Mwenda', monogram: 'NM',
  headline: 'Full-Stack Developer | Computer Science Student | Cybersecurity Enthusiast',
  intro: 'I build practical web applications, work with databases and operating systems, and explore cybersecurity through hands-on learning and technical projects.',
  about: 'I’m a Computer Science and Mathematics student at Multimedia University in Kenya. I enjoy building practical software, learning through projects and technical labs, and understanding the systems behind the applications we use. My interests span full-stack development, databases, networking, operating systems, and cybersecurity—with a focus on technology that is useful, reliable, and secure.',
  status: { enabled: true, text: 'Open to work' }, location: 'Nairobi, Kenya', email: 'newtonmwenda05@example.com',
  socials: { github: 'https://github.com/Newton-jj', linkedin: 'https://www.linkedin.com/in/newton-mwenda-289101357?utm_source=share_via&utm_content=profile&utm_medium=member_android' }, cvPath: `${import.meta.env.BASE_URL}documents/Newton-Mwenda-CV.pdf`,
  education: { institution: 'Multimedia University', program: 'Computer Science and Mathematics', expectedGraduation: 'May 2027 (expected; please confirm)', areas: ['Software engineering', 'Databases', 'Networking', 'Operating systems', 'Mathematics'] },
  skills: [
    { name: 'Frontend', icon: 'bi-window', description: 'Building accessible, responsive web interfaces.', items: [['HTML5','Working knowledge'],['CSS3','Working knowledge'],['JavaScript','Working knowledge'],['React','Developing'],['Bootstrap 5','Working knowledge']] },
    { name: 'Backend', icon: 'bi-braces', description: 'Application logic, APIs, and authentication patterns.', items: [['Node.js','Working knowledge'],['Express.js','Working knowledge'],['REST APIs','Developing'],['Authentication & sessions','Developing']] },
    { name: 'Databases', icon: 'bi-database', description: 'Relational data modeling and application integration.', items: [['PostgreSQL','Working knowledge'],['MySQL','Developing']] },
    { name: 'Programming', icon: 'bi-code-slash', description: 'Programming for projects and academic work.', items: [['JavaScript','Working knowledge'],['Java','Developing'],['C/C++','Academic use']] },
    { name: 'Systems & tools', icon: 'bi-terminal', description: 'Foundations across operating systems and development tools.', items: [['Linux','Practical learning'],['Windows','Working knowledge'],['Networking fundamentals','Developing'],['Git & GitHub','Working knowledge'],['Troubleshooting & CLI','Practical learning']] },
    { name: 'Cybersecurity', icon: 'bi-shield-lock', description: 'Learning and practice in authorized labs.', items: [['Nmap & reconnaissance','Authorized lab learning'],['Linux security','Developing'],['Web application security','Developing'],['SIEM & Wazuh','Home-lab learning'],['TryHackMe','Hands-on learning']] }
  ],
  projects: [
    { title:'Employee Management & Appraisal System', category:'Web Development', status:'In Progress', summary:'Managing employee information and performance appraisal in one web application.', detail:'Starting point: role-based access, dashboards, database integration, and appraisal scoring across core mandate, cross-cutting duties, and values or soft skills. Update this summary to match the current implementation.', stack:['React','JavaScript','Node.js','Express','PostgreSQL','Bootstrap'], repo:'', demo:'', icon:'bi-people' },
    { title:'InboxPilot AI', category:'AI & Data', status:'In Development', summary:'An email monitoring and event-management concept for turning messages into useful reminders.', detail:'The planned flow identifies event details from Gmail messages, creates Google Calendar events, and notifies users. Keep this marked in development until those features are implemented.', stack:['JavaScript','Node.js','Express','Gmail API','Google Calendar API','PostgreSQL (where applicable)'], repo:'', demo:'', icon:'bi-inbox' },
    { title:'BookNotes', category:'Web Development', status:'In Progress', summary:'A book tracker for keeping a reading list and personal notes together.', detail:'Starting point: CRUD book records, database integration, and book cover information. Edit as the implementation evolves.', stack:['Node.js','Express','EJS','PostgreSQL','Bootstrap','Open Library Covers API'], repo:'', demo:'', icon:'bi-book' },
    { title:'Electricity Bill Analysis for Kenyan Households', category:'AI & Data', status:'Concept', summary:'Exploring how retrieval-augmented generation could make electricity bills easier to understand.', detail:'The concept may explain tariff components, adjustments, and consumption patterns using suitable official information and bill calculations. Technologies remain planned until implemented.', stack:['RAG (planned)','Data analysis (planned)','JavaScript / Python (TBD)','Database (TBD)'], repo:'', demo:'', icon:'bi-lightning-charge' },
    { title:'Cybersecurity Home Lab', category:'Cybersecurity', status:'Learning', summary:'A place to document authorized security labs, system exercises, and investigation write-ups.', detail:'Add labs.', stack:['Linux','Nmap','Wazuh','Wireshark (if used)'], repo:'', demo:'', icon:'bi-shield-check' }
  ],
  labs: [],
  certifications: [{ title:'CompTIA Security+', issuer:'CompTIA', status:'In Progress', note:'Update' }]
};
export const projectCategories = ['All','Web Development','AI & Data','Cybersecurity'];
