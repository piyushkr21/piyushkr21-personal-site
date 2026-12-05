export const identity = {
  name: 'Piyush Kumar', brand: 'PIYUSH', role: 'CLOUD & DEVOPS ENGINEER',
  eyebrow: 'CLOUD ENGINEER / BUILDER', focus: 'INFRASTRUCTURE · AUTOMATION · DELIVERY',
  availability: 'OPEN TO INTERNSHIPS', location: 'INDIA',
  intro: 'I’m Piyush Kumar, a Cloud & DevOps Engineer who enjoys making applications easier to build, deploy, and run reliably. I’m interested in cloud infrastructure, automation, and the work that helps teams ship with confidence.',
  email: 'piyushkumar5220@gmail.com', github: 'https://github.com/piyushkr21',
  linkedin: 'https://www.linkedin.com/in/piyush-kumar-354265356/'
};

export const metrics = [
  { value: '3+', label: 'CLOUD / DEVOPS PROJECTS' },
  { value: '70%', label: 'FEWER MANUAL STEPS' },
  { value: '150+', label: 'DEVELOPER COMMUNITY' }
];

export const projects = [
  { slug: 'skillbridge', title: 'SkillBridge', category: 'Cloud', kind: 'AWS PRODUCT PLATFORM', number: '01',
    summary: 'A student platform that turns project work into career evidence and study material into a focused exam plan.',
    role: 'Developer', tags: ['AWS', 'React', 'TypeScript', 'CDK'], repo: 'https://github.com/piyushkr21/AWS-SkillBridge-PROJECT',
    live: 'https://d2jf84xfst7f2n.cloudfront.net/',
    detail: 'SkillBridge brings project evidence, skill gaps, and exam preparation into one student experience. Its public demo keeps progress in the browser, while the deployed signed-in journey uses Amazon Cognito, API Gateway, Lambda, DynamoDB, and private S3 storage.',
    bullets: ['Built a React and TypeScript interface for exploring skills, project evidence, and study priorities.', 'Connected the deployed journey to AWS services including Cognito, API Gateway, Lambda, DynamoDB, and S3.', 'Documented a guest demo and a signed-in path so visitors can inspect the product without an account.'], cover: 'skillbridge' },
  { slug: 'two-tier', title: 'Two-Tier Application', category: 'Cloud', kind: 'AWS INFRASTRUCTURE', number: '02',
    summary: 'A web application and MySQL database deployed in separate public and private AWS network tiers.',
    role: 'Cloud infrastructure and deployment', tags: ['AWS VPC', 'EC2', 'MySQL', 'Networking'], repo: 'https://github.com/piyushkr21/Two--Tier-Application-Deployment',
    detail: 'This deployment separates the public web server from the private database. The repository documents VPC networking, route tables, security groups, EC2 setup, and an end-to-end registration flow across the two tiers.',
    bullets: ['Configured a VPC with public and private subnets for network separation.', 'Deployed the web tier on public EC2 and MySQL on private EC2.', 'Documented routing, security groups, deployment steps, and an application demo with screenshots.'], cover: 'twotier' },
  { slug: 'gainwell', title: 'GainWell CAT Dashboard', category: 'Web', kind: 'OPERATIONS DASHBOARD', number: '03',
    summary: 'A machine management dashboard for fleet monitoring, inventory, service schedules, and analytics.',
    role: 'Application development', tags: ['React', 'Supabase', 'Tailwind', 'Recharts'], repo: 'https://github.com/piyushkr21/GainWellCatDashbord',
    detail: 'GainWell CAT Dashboard organizes machinery, inventory, service activity, and analytics in a single web interface. The repository describes a React frontend with Supabase-backed data and charts for operational visibility.',
    bullets: ['Built a dashboard layout for fleet, inventory, and service workflows.', 'Used React, Tailwind CSS, Supabase, and Recharts for an interactive application.', 'Included a demo mode so the dashboard can be explored without credentials.'], cover: 'gainwell' },
  { slug: 'haven', title: 'Haven Hostel Intelligence', category: 'AI', kind: 'AI OPERATIONS TOOL', number: '04',
    summary: 'A local hostel operations app with records, room matching, incident monitoring, and a tool-using AI assistant.',
    role: 'Application development', tags: ['Node.js', 'SQLite', 'AI Agent', 'Operations'], repo: 'https://github.com/piyushkr21/API-AGENT-PROJECT',
    detail: 'Haven combines operational records with deterministic room matching and an assistant that can call tools. The repository describes local workflows for incidents, services, decisions, and source-linked policy lookup.',
    bullets: ['Designed views for rooms, incidents, services, and administrator decisions.', 'Connected local SQLite records to operations workflows and an AI assistant.', 'Separated draft external notifications from saved in-app notices.'], cover: 'haven' }
];

export const labs = [
  { title: 'Scalable Java Application on AWS', category: 'AUTOSCALING / CI-CD', summary: 'A documented AWS architecture for a Java Spring Boot app using Terraform, ALB, Auto Scaling, RDS, Jenkins, Packer, and Ansible.', tags: ['Terraform', 'AWS', 'Jenkins'], repo: 'https://github.com/piyushkr21/scalable-java-app' },
  { title: 'High Availability Jenkins Setup', category: 'CI-CD INFRASTRUCTURE', summary: 'Notes and an architecture reference for running Jenkins with AWS Auto Scaling and infrastructure tooling.', tags: ['Jenkins', 'AWS', 'Terraform'], repo: 'https://github.com/piyushkr21/jenkins-setup' },
  { title: 'Generic Infrastructure as Code', category: 'AUTOMATION NOTES', summary: 'Terraform and Ansible commands for repeatable EC2 provisioning and configuration.', tags: ['Terraform', 'Ansible', 'EC2'], repo: 'https://github.com/piyushkr21/generic-infra-code' }
];

export const skills = [
  { name: 'Cloud Infrastructure', items: ['AWS EC2', 'S3', 'IAM', 'ALB', 'Auto Scaling', 'Oracle Cloud', 'Azure'] },
  { name: 'DevOps & Automation', items: ['Terraform', 'Ansible', 'Packer', 'Jenkins', 'GitHub Actions', 'Bash', 'Git'] },
  { name: 'Containers & Monitoring', items: ['Docker', 'Kubernetes', 'Prometheus', 'Grafana', 'CloudWatch'] },
  { name: 'Languages & Systems', items: ['Java', 'Python', 'C++', 'SQL', 'Linux', 'System Design'] }
];

export const recognitions = [
  { title: 'Oracle Cloud Infrastructure 2025', subtitle: 'Generative AI Professional certification' },
  { title: 'Oracle Data Science', subtitle: 'Certification in data science methodologies and applied ML tooling' },
  { title: 'Google Campus Ambassador', subtitle: 'Organized 6+ events and workshops for a community of 150+ developers and enthusiasts' }
];

export const experience = [
  { dates: 'AUG 2025 — FEB 2026', title: 'Campus Ambassador', organization: 'Google', location: 'Rajahmundry, India', bullets: ['Organized 6+ events and workshops for a campus community of 150+ developers and technology enthusiasts.', 'Shared learning resources, toolkits, and career opportunities with a student audience of 500+.'] }
];

export const education = { university: 'Aditya University', degree: 'B.Tech in Computer Science', specialization: 'Data Science', dates: 'AUG 2024 — MAY 2028 (EXPECTED)', location: 'Surampalem, India', cgpa: '7.67/10', minor: 'Cloud Infrastructure minor across Cisco, Red Hat, Oracle, AWS, and Microsoft courses.' };
