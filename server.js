const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const seedJobs = [
  { id: 'job1', title:'Senior UI/UX Designer', company:'Google', location:'New York, NY', type:'Full-time', salary:'₹28L PA', description:'Design world-class user experiences for web and mobile platforms.', skills:'Figma, UX, Prototyping', createdAt: new Date(), applicants: [] },
  { id: 'job2', title:'Frontend Developer', company:'Amazon', location:'Seattle, WA', type:'Full-time', salary:'₹26L PA', description:'Develop responsive React applications for e-commerce products.', skills:'React, JS, CSS', createdAt: new Date(), applicants: [] },
  { id: 'job3', title:'Data Scientist', company:'Microsoft', location:'Redmond, WA', type:'Full-time', salary:'₹33L PA', description:'Build ML models and data pipelines for enterprise analytics.', skills:'Python, ML, SQL', createdAt: new Date(), applicants: [] },
  { id: 'job4', title:'DevOps Engineer', company:'Netflix', location:'Los Angeles, CA', type:'Full-time', salary:'₹30L PA', description:'Manage cloud infrastructure and CI/CD for streaming services.', skills:'AWS, Docker, Kubernetes', createdAt: new Date(), applicants: [] },
  { id: 'job5', title:'Product Manager', company:'Tesla', location:'Austin, TX', type:'Full-time', salary:'₹32L PA', description:'Lead cross-functional teams for next-gen automotive products.', skills:'Roadmapping, Agile, Communication', createdAt: new Date(), applicants: [] },
  { id: 'job6', title:'Mobile Developer', company:'Meta', location:'Menlo Park, CA', type:'Full-time', salary:'₹25L PA', description:'Build scalable mobile apps on iOS and Android platforms.', skills:'Flutter, Kotlin, Swift', createdAt: new Date(), applicants: [] },
  { id: 'job7', title:'Backend Engineer', company:'Adobe', location:'San Jose, CA', type:'Full-time', salary:'₹27L PA', description:'Build APIs and microservices for creative cloud solutions.', skills:'Node.js, Java, REST', createdAt: new Date(), applicants: [] },
  { id: 'job8', title:'Cloud Architect', company:'IBM', location:'Remote', type:'Contract', salary:'₹29L PA', description:'Design fault-tolerant architectures in hybrid cloud environments.', skills:'Azure, AWS, GCP', createdAt: new Date(), applicants: [] },
  { id: 'job9', title:'Quality Analyst', company:'Oracle', location:'Boston, MA', type:'Full-time', salary:'₹18L PA', description:'Plan and execute software quality test cases.', skills:'Selenium, Manual Testing', createdAt: new Date(), applicants: [] },
  { id: 'job10', title:'Full Stack Developer', company:'Stripe', location:'Remote', type:'Full-time', salary:'₹34L PA', description:'Implement full-stack fintech applications.', skills:'Node, React, PostgreSQL', createdAt: new Date(), applicants: [] },
  { id: 'job11', title:'Business Analyst', company:'Salesforce', location:'San Francisco, CA', type:'Full-time', salary:'₹24L PA', description:'Analyze business processes and produce reports.', skills:'Excel, SQL, Communication', createdAt: new Date(), applicants: [] },
  { id: 'job12', title:'Systems Engineer', company:'Cisco', location:'Denver, CO', type:'Full-time', salary:'₹22L PA', description:'Maintain networking systems and security operations.', skills:'Networking, Linux, Security', createdAt: new Date(), applicants: [] },
  { id: 'job13', title:'Technical Writer', company:'HubSpot', location:'Remote', type:'Part-time', salary:'₹16L PA', description:'Create technical documentation for developer APIs.', skills:'Writing, Markdown, APIs', createdAt: new Date(), applicants: [] },
  { id: 'job14', title:'AI Researcher', company:'OpenAI', location:'San Francisco, CA', type:'Full-time', salary:'₹45L PA', description:'Research and implement advanced AI models.', skills:'Deep Learning, Python, Research', createdAt: new Date(), applicants: [] },
  { id: 'job15', title:'Marketing Coordinator', company:'Uber', location:'San Francisco, CA', type:'Full-time', salary:'₹20L PA', description:'Coordinate marketing campaigns and social media strategy.', skills:'Marketing, Content, Analytics', createdAt: new Date(), applicants: [] },
  { id: 'job16', title:'Customer Success Manager', company:'Zoom', location:'San Jose, CA', type:'Full-time', salary:'₹21L PA', description:'Manage key enterprise accounts and satisfaction.', skills:'Communication, CRM', createdAt: new Date(), applicants: [] },
  { id: 'job17', title:'Cybersecurity Analyst', company:'Palo Alto', location:'Santa Clara, CA', type:'Full-time', salary:'₹28L PA', description:'Monitor and protect security systems and logs.', skills:'SIEM, Incident Response', createdAt: new Date(), applicants: [] },
  { id: 'job18', title:'Data Engineer', company:'Spotify', location:'New York, NY', type:'Full-time', salary:'₹29L PA', description:'Build data pipelines and ETL workflows.', skills:'Python, Spark, SQL', createdAt: new Date(), applicants: [] },
  { id: 'job19', title:'Game Developer', company:'EA Games', location:'Los Angeles, CA', type:'Full-time', salary:'₹24L PA', description:'Develop game features using Unity and C#.', skills:'Unity, C#, GameDev', createdAt: new Date(), applicants: [] },
  { id: 'job20', title:'HR Partner', company:'General Electric', location:'Chicago, IL', type:'Full-time', salary:'₹19L PA', description:'Support hiring and employee onboarding.', skills:'HR, Communication, Recruiting', createdAt: new Date(), applicants: [] },
  { id: 'job21', title:'Sales Executive', company:'Zoho', location:'Austin, TX', type:'Full-time', salary:'₹18L PA', description:'Drive enterprise sales and client relations.', skills:'Sales, CRM, Communication', createdAt: new Date(), applicants: [] }
];

const users = [
  { id: 'u1', name: 'Admin', email: 'admin@jobsplanet.com', password: '$2a$10$eB1fFsM5CjrWY8qbf9TX..3Dkja6EY0jShXzt6lyQ8Fc9BbDuw6rK', role: 'admin' },
  { id: 'u2', name: 'Acme HR', email: 'hr@acme.com', password: '$2a$10$eB1fFsM5CjrWY8qbf9TX..3Dkja6EY0jShXzt6lyQ8Fc9BbDuw6rK', role: 'employer' },
  { id: 'u3', name: 'Candidate', email: 'candidate@jobsplanet.com', password: '$2a$10$eB1fFsM5CjrWY8qbf9TX..3Dkja6EY0jShXzt6lyQ8Fc9BbDuw6rK', role: 'candidate' }
];

function generateId(prefix) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role) return res.status(400).json({ message: 'All fields required' });
    if (users.find((u) => u.email === email)) return res.status(400).json({ message: 'Email already exists' });
    const hashed = await bcrypt.hash(password, 10);
    const user = { id: generateId('u'), name, email, password: hashed, role };
    users.push(user);
    res.json({ message: 'Registered', user: { _id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
    const user = users.find((u) => u.email === email);
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: 'Invalid credentials' });
    res.json({ message: 'Login success', user: { _id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

app.get('/api/jobs', async (req, res) => {
  try {
    const sorted = [...seedJobs].sort((a,b) => b.createdAt - a.createdAt);
    res.json(sorted);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/jobs', async (req, res) => {
  try {
    const { title, company, location, type, salary, description, skills, userId } = req.body;
    if (!title || !company || !location || !type || !salary || !description || !skills || !userId) return res.status(400).json({ message: 'All fields required' });
    const job = { id: generateId('j'), title, company, location, type, salary, description, skills, createdBy: userId, createdAt: new Date(), applicants: [] };
    seedJobs.unshift(job);
    res.json({ message: 'Job posted', job });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/jobs/:jobId/apply', async (req, res) => {
  try {
    const { jobId } = req.params;
    const { userId, name, email } = req.body;
    if (!userId || !name || !email) return res.status(400).json({ message: 'User data required' });
    const job = seedJobs.find((j) => j.id === jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (job.applicants.some((a) => a.userId === userId)) return res.status(400).json({ message: 'Already applied' });
    job.applicants.push({ userId, name, email });
    res.json({ message: 'Application submitted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

app.get('/api/employer-jobs/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const jobs = seedJobs.filter((j) => j.createdBy === userId);
    res.json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

app.get('/api/admin/summary', async (req, res) => {
  try {
    const companies = users.filter((u) => u.role === 'employer').map((u) => ({ name: u.name, email: u.email, createdAt: new Date() }));
    const employees = users.filter((u) => u.role === 'candidate').map((u) => ({ name: u.name, email: u.email, createdAt: new Date() }));
    const jobs = seedJobs;
    const feedbacks = [
      { source: 'Google', text: 'Amazing platform for candidates and companies!' },
      { source: 'Meta', text: 'Our hiring speed improved by 3x.' },
      { source: 'Uber', text: 'Great UI and easy to manage applicants.' }
    ];
    res.json({ companies, employees, jobs, feedbacks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Server running on port ' + PORT));
