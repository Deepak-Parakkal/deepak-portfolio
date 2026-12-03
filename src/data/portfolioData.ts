export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  category: 'web-security' | 'tools' | 'ctf' | 'crypto' | 'all';
  githubUrl: string;
  liveDemoUrl: string;
  image: string;
  isFeatured?: boolean;
  highlights: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  iconName: string;
  skills: { name: string; level?: string; icon?: string; tag?: string }[];
}

export interface Certification {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  link?: string;
  badge?: string;
  category: 'internship' | 'ctf' | 'course' | 'cert';
}

export interface ExperienceItem {
  id: string;
  badge?: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  bulletPoints: string[];
  skillsUsed: string[];
}

export interface EducationItem {
  degree: string;
  specialization: string;
  institution: string;
  period: string;
  cgpa: string;
  coursework: string[];
}

export interface SecurityActivity {
  id: string;
  title: string;
  type: string;
  date: string;
  description: string;
  tags: string[];
}

export const PORTFOLIO_DATA = {
  personalInfo: {
    name: "Deepak P",
    title: "SOC Analyst",
    shortBio:
      "Passionate Cybersecurity enthusiast focused on SOC operations, penetration testing, and defensive security. Hands-on experience with Splunk, Wazuh, Kali Linux, Wireshark, Nmap, Burp Suite, Metasploit, and Postman.",
    fullBio:
      "I am a passionate Cybersecurity enthusiast with a strong interest in SOC operations, network security, and defensive security. I enjoy exploring real-world security challenges, working with industry-standard tools, and continuously developing my technical and analytical skills to build a career in cybersecurity.",
    resumeSummary:
      "Entry-level cybersecurity professional with a BCA in Cybersecurity, Cyber Forensics and Data Analytics with IBM. Skilled in threat detection, penetration testing, and incident response, with hands-on experience in web application and network security. Proficient in Nmap, Wireshark, Burp Suite, Splunk, and Python. Seeking a SOC Analyst or Penetration Tester role to apply strong problem-solving skills in detecting, analyzing, and mitigating security threats.",
    email: "deepakparakkal123@gmail.com",
    phone: "+91 97461 53263",
    github: "https://github.com/Deepak-Parakkal",
    linkedin: "https://www.linkedin.com/in/deepak~p",
    linkedinDisplay: "linkedin.com/in/deepak~p",
    location: "Malappuram, Kerala, India",
    availability: "Open for SOC Analyst (L1) & Junior Security Analyst Roles",
    resumeUrl: "/resume.pdf",
  },

  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      specialization: "Cybersecurity, Cyber Forensics and Data Analytics with IBM",
      institution: "Yenepoya University, Mangalore",
      period: "2021 – 2024",
      cgpa: "7.41/10",
      coursework: ["Network Security", "Ethical Hacking", "Digital Forensics"],
    },
  ] as EducationItem[],

  aboutMe: {
    interests: [
      {
        title: "SOC Operations & SIEM",
        description:
          "Monitoring security events, correlating alerts, and analyzing logs using Splunk and Wazuh for incident response.",
        icon: "ShieldAlert",
      },
      {
        title: "Network Traffic Analysis",
        description:
          "Inspecting PCAP captures with Wireshark and Scapy, analyzing network protocols, and investigating traffic anomalies.",
        icon: "Search",
      },
      {
        title: "Penetration Testing & Vulnerability Assessment",
        description:
          "Performing reconnaissance, enumeration, and vulnerability testing across networks and web applications.",
        icon: "Globe",
      },
      {
        title: "Network & Web Application Security",
        description:
          "Evaluating HTTP traffic, APIs, SSL/TLS sessions, and OWASP vulnerabilities using Burp Suite, Nmap, SQLMap, and Postman.",
        icon: "Network",
      },
      {
        title: "Security Tooling & Automation",
        description:
          "Building Python utilities for packet parsing, cryptography, steganography, and automated security workflows.",
        icon: "Code",
      },
    ],
    quickStats: [
      {
        label: "Online Cybersecurity Module",
        value: "Skillogic Professional Training Institute",
        detail: "Nov 2025 – Feb 2026, Bangalore",
      },
      {
        label: "Online Internship",
        value: "DigitDefense",
        detail: "May – Sep 2026, Bangalore",
      },
      {
        label: "Cyber Security Student Trainee",
        value: "Offenso Hackers Academy",
        detail: "Jun – Ongoing, Kozhikode",
      },
    ],
    tools: [
      { name: "Splunk", category: "SIEM" },
      { name: "Wazuh", category: "SIEM / XDR" },
      { name: "Kali Linux", category: "OS" },
      { name: "Wireshark", category: "Packet Analysis" },
      { name: "Nmap", category: "Network Scanner" },
      { name: "Burp Suite", category: "Web Proxy" },
      { name: "Metasploit", category: "Exploitation" },
      { name: "SQLMap", category: "SQLi Testing" },
      { name: "Postman", category: "API Testing" },
    ],
  },

  skillCategories: [
    {
      title: "Technical Skills",
      description: "Core defensive, offensive, and analytical security domains",
      iconName: "Shield",
      skills: [
        { name: "Penetration Testing", tag: "Offensive" },
        { name: "Vulnerability Assessment", tag: "Assessment" },
        { name: "Web Application Security", tag: "OWASP" },
        { name: "Network Security", tag: "Infrastructure" },
        { name: "Threat Detection", tag: "SOC / SIEM" },
        { name: "Network Traffic Analysis", tag: "PCAP" },
        { name: "Incident Analysis", tag: "Response" },
        { name: "Phishing Analysis", tag: "Email Triage" },
        { name: "Python", tag: "Scripting" },
      ],
    },
    {
      title: "Tools",
      description: "SIEM platforms, network analyzers, and testing utilities",
      iconName: "Terminal",
      skills: [
        { name: "Splunk", tag: "SIEM" },
        { name: "Wazuh", tag: "SIEM / XDR" },
        { name: "Linux (Kali Linux)", tag: "OS" },
        { name: "Wireshark", tag: "Packet Analysis" },
        { name: "Nmap", tag: "Network Scanner" },
        { name: "Burp Suite", tag: "Web Proxy" },
        { name: "Metasploit", tag: "Exploitation" },
        { name: "SQLMap", tag: "SQLi Testing" },
        { name: "Postman", tag: "API Testing" },
      ],
    },
    {
      title: "Programming & Stack",
      description: "Languages, frameworks, and databases used in security projects",
      iconName: "Code",
      skills: [
        { name: "Python", tag: "Primary Language" },
        { name: "Flask", tag: "Web Backend" },
        { name: "Scapy", tag: "Packet Parsing" },
        { name: "MySQL", tag: "Database" },
      ],
    },
  ] as SkillCategory[],

  resumeTechnicalSkills: [
    "Penetration Testing",
    "Network Security",
    "Incident Analysis",
    "Vulnerability Assessment",
    "Threat Detection",
    "Phishing Analysis",
    "Web Application Security",
    "Network Traffic Analysis",
    "Python",
  ],

  resumeTools: [
    "Linux",
    "Wireshark",
    "Wazuh",
    "Nmap",
    "Metasploit",
    "Splunk",
    "Burp Suite",
    "SQLMap",
    "Postman",
  ],

  projects: [
    {
      id: "net-probe",
      title: "Net-Probe – Network Traffic Analyzer",
      shortDescription:
        "College Group Project that analyzes PCAP files and extracts credentials, DNS queries, HTTP traffic, SSL/TLS sessions, and open ports.",
      fullDescription:
        "Built a network traffic analysis tool as a college group project to inspect PCAP capture files. Net-Probe parses packet streams to extract plaintext credentials, DNS queries, HTTP traffic, SSL/TLS session details, and open ports, storing structured findings for rapid forensic and SOC investigation.",
      technologies: ["Python", "Flask", "Scapy", "MySQL"],
      category: "tools",
      githubUrl: "https://github.com/Deepak-Parakkal/Net-Probe",
      liveDemoUrl: "#",
      image: "network-traffic",
      isFeatured: true,
      highlights: [
        "Analyzes PCAP files for forensic and traffic inspection",
        "Extracts credentials, DNS queries, and HTTP traffic",
        "Identifies SSL/TLS sessions and open ports",
        "Built with Python, Flask, Scapy, and MySQL",
      ],
    },
    {
      id: "caesar-cipher-web-app",
      title: "Caesar Cipher Encryption & Decryption Tool",
      shortDescription:
        "Python-based security utility and interactive web solver supporting Caesar cipher encryption, decryption, and shift analysis.",
      fullDescription:
        "Developed a Caesar cipher encryption/decryption utility during my DigitDefense internship alongside an interactive web demonstration supporting custom shift parameters, letter-case preservation, and brute-force key analysis.",
      technologies: ["Python", "HTML", "CSS", "JavaScript"],
      category: "crypto",
      githubUrl: "https://github.com/Deepak-Parakkal",
      liveDemoUrl: "#",
      image: "caesar-cipher",
      isFeatured: false,
      highlights: [
        "Interactive shift key adjustment (1 to 25)",
        "Instant client-side encryption & decryption pipeline",
        "Preserves punctuation, whitespace, and case formatting",
        "Built as part of Python security utility development",
      ],
    },
    {
      id: "steganography-utility",
      title: "Quick Steganography Data Hiding Tool",
      shortDescription:
        "Python-based steganography utility built during the DigitDefense internship for hiding and extracting data inside media files.",
      fullDescription:
        "Created a lightweight Python steganography tool during my internship at DigitDefense, Bangalore to embed and extract hidden payloads cleanly while learning practical data hiding and forensic detection concepts.",
      technologies: ["Python", "Digital Forensics", "CLI"],
      category: "tools",
      githubUrl: "https://github.com/Deepak-Parakkal",
      liveDemoUrl: "#",
      image: "stego-tool",
      isFeatured: false,
      highlights: [
        "Encodes and extracts hidden messages reliably",
        "Lightweight Python CLI workflow",
        "Developed during DigitDefense cybersecurity internship",
      ],
    },
    {
      id: "ctf-security-writeups",
      title: "Cybersecurity & CTF Challenge Repository",
      shortDescription:
        "Documented writeups and labs across Web Security, Cryptography, Steganography, OSINT, and SOC investigations.",
      fullDescription:
        "A structured knowledge base containing writeups and lab notes from hands-on training at Offenso Hackers Academy, TryHackMe, and event-based CTF competitions focusing on vulnerability mechanics and defensive remediation.",
      technologies: ["Kali Linux", "Python", "Burp Suite", "Nmap"],
      category: "ctf",
      githubUrl: "https://github.com/Deepak-Parakkal",
      liveDemoUrl: "#",
      image: "ctf-repository",
      isFeatured: false,
      highlights: [
        "Hands-on web exploitation and network enumeration labs",
        "OSINT and digital forensics investigation notes",
        "Custom Python scripts for rapid challenge solving",
      ],
    },
  ] as Project[],

  certifications: [
    {
      id: "ocsp-offenso",
      title: "Offenso Certified Security Professional (OCSP)",
      organization: "Offenso Hackers Academy",
      date: "In Progress (Exp. Jan 2027)",
      description:
        "Professional security certification program focused on hands-on ethical hacking, penetration testing, and real-world cybersecurity challenges.",
      badge: "In Progress",
      category: "cert",
    },
    {
      id: "ibm-cybersecurity-advanced",
      title: "Cyber Security Advanced Certificate",
      organization: "IBM (through college)",
      date: "2024",
      description:
        "Completed IBM's Cybersecurity and Data Analytics coursework through Yenepoya University covering SIEM, log analysis, and threat detection fundamentals.",
      badge: "IBM Certificate",
      category: "course",
    },
    {
      id: "digitdefense-internship-cert",
      title: "Cybersecurity Internship",
      organization: "DigitDefense, Bangalore (Remote)",
      date: "May 2026 – Sep 2026",
      description:
        "Completed remote internship building Python-based security utilities including a Caesar cipher encryption/decryption tool and a quick steganography tool.",
      badge: "Internship",
      category: "internship",
    },
    {
      id: "event-horizon-ctf",
      title: "Event Horizon 15-Hour Midnight CTF",
      organization: "Event Horizon Security CTF",
      date: "2025",
      description:
        "Participated in an intensive 15-hour overnight team CTF competition solving web security, OSINT, and cryptography challenges.",
      badge: "CTF Competition",
      category: "ctf",
    },
  ] as Certification[],

  experiences: [
    {
      id: "offenso-trainee",
      badge: "CYBERSECURITY TRAINING",
      role: "Cyber Security Student Trainee",
      company: "Offenso Hackers Academy",
      location: "Kozhikode",
      period: "July 2026 – Present",
      description:
        "Completing the Cybersecurity Professional Course with hands-on training in ethical hacking, vulnerability assessment, and real-world security challenges.",
      bulletPoints: [
        "Built practical ethical hacking skills through hands-on training and real-world cybersecurity challenges, strengthening problem-solving ability.",
      ],
      skillsUsed: [
        "Ethical Hacking",
        "Penetration Testing",
        "Vulnerability Assessment",
        "Kali Linux",
        "Burp Suite",
        "Metasploit",
      ],
    },
    {
      id: "digitdefense-intern",
      badge: "CYBERSECURITY INTERNSHIP",
      role: "Cybersecurity Intern",
      company: "DigitDefense",
      location: "Bangalore (Remote)",
      period: "May 2026 – Sep 2026",
      description:
        "Developed Python-based security utilities and gained practical exposure to core cybersecurity concepts through hands-on remote work.",
      bulletPoints: [
        "Developed Python-based security utilities, including a Caesar cipher encryption/decryption tool and a quick steganography tool for hiding and extracting data.",
        "Gained practical exposure to core cybersecurity concepts through hands-on work.",
      ],
      skillsUsed: [
        "Python",
        "Cryptography",
        "Steganography",
        "Security Tooling",
      ],
    },
  ] as ExperienceItem[],

  securityActivities: [
    {
      id: "act-1",
      title: "15-Hour Midnight CTF Marathon",
      type: "CTF Competition",
      date: "Event Horizon 2025",
      description:
        "Engaged in an intensive 15-hour overnight Capture The Flag competition solving web security, cipher, and OSINT challenges under time pressure.",
      tags: ["Web Security", "Cryptography", "OSINT", "Teamwork"],
    },
    {
      id: "act-2",
      title: "The Beginning CTF",
      type: "CTF Competition",
      date: "Offenso Hackers Academy",
      description:
        "Participated in The Beginning CTF organized by Offenso Hackers Academy, solving practical cybersecurity challenges across reconnaissance, web, and analysis tracks.",
      tags: ["Offenso Hackers Academy", "CTF", "Reconnaissance", "Web Security"],
    },
    {
      id: "act-3",
      title: "Sage of Six Paths",
      type: "CTF Competition",
      date: "Offenso Hackers Academy",
      description:
        "Competed in the Sage of Six Paths CTF hosted by Offenso Hackers Academy, tackling multi-stage security challenges and flag extraction tasks.",
      tags: ["Offenso Hackers Academy", "CTF", "Enumeration", "Problem Solving"],
    },
    {
      id: "act-4",
      title: "Case-84/302: Unresolved (OSINT CTF Event)",
      type: "OSINT CTF",
      date: "Offenso Hackers Academy",
      description:
        "Investigated open-source intelligence clues, digital footprints, and case artifacts in the Case-84/302: Unresolved OSINT CTF event at Offenso Hackers Academy.",
      tags: ["Offenso Hackers Academy", "OSINT", "Investigation", "CTF"],
    },
    {
      id: "act-5",
      title: "The Lost Half",
      type: "CTF Competition",
      date: "Offenso Hackers Academy",
      description:
        "Participated in The Lost Half CTF event by Offenso Hackers Academy, applying analytical and security techniques to solve challenge stages.",
      tags: ["Offenso Hackers Academy", "CTF", "Security Analysis", "Teamwork"],
    },
  ] as SecurityActivity[],
};
