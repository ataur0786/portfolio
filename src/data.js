// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Ataur Rehman",
  role: "Full Stack .NET Developer",
  location: "New Delhi, India",
  experience: "3 Years",
  email: "arrehman158@gmail.com",
  phone: "+91-9639875988",
  // Add your links here. Leave empty ("") to hide the button.
  linkedin: "https://www.linkedin.com/in/ataur-rehman-b34305252/",
  github: "https://github.com/ataur0786",
  resume: "/Ataur_Rehman_Resume.pdf",
  // Put your photo in the public folder as profile.jpg. Leave "" to hide it.
  photo: "/profile.jpg",
  tagline:
    "I build scalable enterprise web applications with C#, ASP.NET Core, SQL Server, Angular and React.js, and take them all the way to production on IIS.",
  about: [
    "Full Stack .NET Developer with 3 years of experience building, deploying and maintaining scalable, high-performance web applications at SCANDI Tech Solutions.",
    "I design RESTful APIs, optimize SQL queries and stored procedures, and automate background processing with Windows Services and SQL Server Agent Jobs. I also handle server-side work end to end: IIS hosting, domains and DNS, SSL certificates and IP security.",
    "I use AI coding agents like Claude Code every day to move faster, while reviewing and testing everything that ships.",
  ],
};

export const stats = [
  { value: "3", label: "Years experience" },
  { value: "3", label: "Enterprise projects" },
  { value: "6 → 1", label: "Databases consolidated" },
  { value: "6", label: "Months with Claude Code" },
];

export const skills = [
  { group: "Languages", items: ["C#", "SQL", "JavaScript", "TypeScript", "HTML5", "CSS3"] },
  {
    group: "Backend",
    items: [".NET Core", "ASP.NET Core MVC", "ASP.NET MVC", "ASP.NET Core Web API", "RESTful APIs", "Entity Framework Core", "ADO.NET", "LINQ"],
  },
  { group: "Frontend", items: ["Angular", "React.js", "jQuery", "Bootstrap"] },
  {
    group: "Database",
    items: ["SQL Server", "Stored Procedures", "Views", "Functions", "Query Optimization", "SQL Server Agent Jobs"],
  },
  {
    group: "Server & Deployment",
    items: ["IIS", "Website Hosting", "Domain & DNS", "SSL/TLS Certificates", "IP Security", "Windows Server", "Windows Services"],
  },
  { group: "Tools & AI", items: ["Git", "GitHub", "Jira", "Postman", "Swagger", "Visual Studio", "Claude Code", "ChatGPT"] },
];

export const experience = [
  {
    title: "Full Stack .NET Developer",
    company: "SCANDI Tech Solutions Pvt. Ltd",
    period: "Jan 2024 – Present",
    points: [
      "Developed and maintained enterprise web applications using C#, ASP.NET Core, ASP.NET MVC, Web API, Entity Framework Core, Angular and React.js.",
      "Implemented invoice automation, timesheet validation, project budgeting and reporting dashboards.",
      "Consolidated six separate databases into one unified SQL Server database with region-based data identification.",
      "Automated recurring processes with Windows Services and SQL Server Agent Jobs, such as agreement extension and cleanup.",
      "Handled end-to-end server setup: IIS hosting, domains and DNS records, SSL certificates for HTTPS, and IP restrictions and firewall rules.",
      "Built and tested RESTful APIs with Postman and Swagger; worked in Agile/Scrum with Git, GitHub and Jira.",
    ],
  },
  {
    title: ".NET Full Stack Development Intern",
    company: "Ducat India, Noida",
    period: "6 Months",
    points: [
      "Hands-on projects in C#, ADO.NET, SQL Server, ASP.NET MVC, ASP.NET Core, JavaScript, React.js, Bootstrap, HTML and CSS.",
    ],
  },
];

export const projects = [
  {
    name: "Company Organizer",
    subtitle: "Time Reporting and Invoicing System",
    period: "Jun 2025 – Present",
    stack: ["C#", "ASP.NET Core", "Web API", "SQL Server", "ADO.NET", "LINQ", "React.js", "Claude Code"],
    points: [
      "Web platform to manage project budgets, employee hours and client billing in one place.",
      "Project module with Information and Economy tabs for budget (cost and selling price), prognosis and actual results.",
      "Dynamic invoice generation, timesheet validation, HR, mileage and expense modules with role-based access control.",
      "Time reminders and automatic project sync running as scheduled background Windows Services.",
      "Merged six databases into one centralized SQL Server database.",
      "Built for 6 months with Claude Code as an AI coding agent, reviewing and testing all generated code.",
    ],
  },
  {
    name: "FEDS",
    subtitle: "Fire and Insulation Calculation Application",
    period: "Dec 2024 – May 2025",
    stack: ["C#", "ASP.NET Core", "SQL Server", "Angular"],
    points: [
      "Core calculation engine that determines duct type, insulation type, insulation thickness and fire rating.",
      "License module to issue and manage software licenses for users.",
      "Finance module to generate and manage invoices.",
      "User Management with secure login, user roles and role-based permissions.",
      "RESTful APIs in ASP.NET Core connected to Angular components and services.",
    ],
  },
  {
    name: "System Organizer",
    subtitle: "Enterprise Planning and Document Management",
    period: "Jan 2024 – Nov 2024",
    stack: ["C#", "ASP.NET MVC", "ADO.NET", "LINQ", "SQL Server", "jQuery", "Bootstrap"],
    points: [
      "Enterprise solution for time planning, activity management and secure storage of large-scale data.",
      "Document access rights and role-based project access for view and edit permissions.",
      "RESTful APIs for real-time messaging, collaboration and project invitations.",
      "Agreement extension service automated with a SQL Server Agent Job.",
    ],
  },
];

export const education = [
  { year: "2016", title: "B.Tech, Electronics and Telecommunication Engineering", place: "Govind Ballabh Pant Engineering College" },
  { year: "Cert", title: ".NET Full Stack Development", place: "Ducat India" },
];