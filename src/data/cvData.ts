export const cvData = {
  name: "Md Manjur Rahman",
  title: "Full Stack Developer",
  location: "Dhaka, Bangladesh",
  phone: "+880-1632480646",
  email: "shuvo.eco15@gmail.com",
  github: "https://github.com/manjur-97",
  linkedin: "https://www.linkedin.com/in/md-manjur-rahman/",
  website: "http://manjur.xyx",
  
  objective: `Passionate Full Stack Developer specializing in PHP, Laravel, MySQL, React and modern JavaScript technologies. Demonstrated experience in designing and developing scalable, high-performance web applications, implementing modular Laravel architectures, and delivering clean, maintainable backend solutions.

Alongside strong backend expertise, I also bring solid frontend capabilities—building modern, responsive, and user-focused interfaces using React, Angular, and well-structured JavaScript to ensure seamless user experiences. Skilled in code optimization, clean architecture, and best practices to enhance performance and maintainability.`,

  experiences: [
    {
      id: 1,
      company: "Grameenphone (Augmented by eGeneration Ltd)",
      role: "Software Engineer",
      period: "July 2025 – Current",
      projects: [
        {
          name: "Fixed Asset Management System",
          description: "Developed and enhanced a robust Fixed Asset Management System featuring item transactions, on-air item tracking, asset movement history, and comprehensive stock management. Implemented automated report generation, optimized performance for large-scale data operations.",
          techStack: ["Laravel", "Vue.js", "MySQL", "Bootstrap"]
        }
      ]
    },
    {
      id: 2,
      company: "Trust Innovation Limited (Bangladesh Army)",
      role: "Software Developer",
      period: "Aug 2023 – June 2025",
      projects: [
        {
          name: "DGMS Tender and Store Management System",
          description: "Web-based application to digitalize and streamline tender process and store operations. Ensures end-to-end automation, transparency, and efficient workflow management.",
          techStack: ["Laravel", "MySQL", "React", "Bootstrap"]
        },
        {
          name: "Inspectorate Office Automation System",
          description: "Led a team to develop an office automation system for the Bangladesh Army, enhancing tracking, accessibility, and security of inspection documents.",
          techStack: ["Laravel", "React", "MySQL", "Bootstrap"]
        },
        {
          name: "AWT Hall Booking System",
          description: "Online hall booking system for Army Welfare Trust, allowing seamless booking of venues like Senamalancha, Senakunja, Trust Milonayaton, and Senaprangan.",
          techStack: ["Laravel", "Blade", "MySQL", "Bootstrap"]
        }
      ]
    },
    {
      id: 3,
      company: "Intellect Software Ltd",
      role: "Junior Software Developer",
      period: "Sep 2022 – Jul 2023",
      projects: [
        {
          name: "Cross-Platform Features",
          description: "Developed features allowing users to seamlessly switch between web and mobile versions of the application.",
          techStack: ["PHP", "JavaScript"]
        },
        {
          name: "Point of Sale (POS) System",
          description: "Developed a POS system to manage product storage, sales, and dues efficiently.",
          techStack: ["PHP", "MySQL", "JavaScript"]
        }
      ]
    }
  ],

  skills: {
    languages: ["PHP", "Laravel", "JavaScript", "React", "Vue", "jQuery"],
    databases: ["MySQL", "MongoDB"],
    frontend: ["HTML5", "CSS3", "Bootstrap5", "Tailwind"],
    tools: ["Git", "GitHub", "Docker", "Figma", "Photoshop", "Linux", "cPanel", "VM Server"]
  },

  education: [
    {
      degree: "Diploma in Web Application Development",
      institution: "IsDB-BISEW IT Scholarship Programme",
      year: "2022",
      grade: "Certified"
    },
    {
      degree: "Master of Social Science",
      institution: "Mirpur University College, Dhaka",
      year: "2020",
      grade: "CGPA: 3.28/4.00"
    },
    {
      degree: "Bachelor of Social Science",
      institution: "Mirpur University College, Dhaka",
      year: "2019",
      grade: "CGPA: 3.24/4.00"
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Kalaroa Govt. College (Science), Jessore Board",
      year: "2014",
      grade: "GPA: 4.80/5.00"
    }
  ],

  awards: ["Best Employee of the Month (multiple times)"],

  references: [
    {
      name: "Mohammad Towhidul Islam",
      position: "CEO",
      company: "Intellect Software Ltd",
      email: "towhid1@outlook.com",
      phone: "+880-1715785434"
    },
    {
      name: "Mohammad Moshaidul Islam",
      position: "Consultant",
      company: "IsDB-BISEW IT Scholarship Project",
      email: "moshaidul@gmail.com",
      phone: "+88-01711071219"
    }
  ]
};

export const terminalCommands = {
  help: `Available commands:
  whoami      - Display basic info
  skills      - List technical skills
  experience  - Show work experience
  education   - Education background
  projects    - View projects
  contact     - Contact information
  clear       - Clear terminal
  neofetch    - System info style display
  ls          - List sections
  cat <file>  - Read specific section`,
  
  whoami: (data: typeof cvData) => `
${data.name}
${data.title}
Location: ${data.location}
Contact: ${data.phone}
`,

  neofetch: (data: typeof cvData) => `
       .--.           ${data.name}@developer
      |o_o |          ---------------------
      |:_/ |          OS: Full Stack Dev
     //   \\ \\         Host: ${data.location}
    (|     | )        Kernel: Laravel + React
   /'\\_   _/\`\\        Uptime: 3+ years
   \\___)=(___/        Packages: PHP, JS, Vue, React
                      Shell: bash
                      Terminal: manjur-term
                      CPU: Problem Solving @ 100%
                      Memory: Always Learning
`,

  ls: `
drwxr-xr-x  skills/
drwxr-xr-x  experience/
drwxr-xr-x  education/
drwxr-xr-x  projects/
-rw-r--r--  contact.txt
-rw-r--r--  about.md
`
};
