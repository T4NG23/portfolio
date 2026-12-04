"use client";

import Image from "next/image";

import { Typewriter } from "react-simple-typewriter";
import { LinkPreview } from "@/components/ui/link-preview";
import { ThemeToggle } from "@/components/theme-toggle";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { InlineWidget } from "react-calendly";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { Link as ScrollLink, Element } from "react-scroll";

const projects = [
  {
    title: "ERA | Enterprise Research Assistant",
    description: "Built at Oracle - A privacy-focused AI research assistant (Scholar Flow) that turns an author's own research materials, manuscripts, and notes into a reviewable paper package: a structured draft, LaTeX source, an optional compiled PDF, figure and table placement suggestions, and a rule-by-rule venue checklist. Engineered a model-agnostic pipeline that extracts, chunks, and ranks relevant research evidence before passing traceable context to locally hosted Ollama models, so author data stays on-device by default (with an opt-in OCI Generative AI provider for cloud testing). Implemented schema-validated outputs, source traceability, HMAC-signed venue contracts, and document-aware processing for reliable analysis of existing research. Added automated manuscript formatting that reflows and restyles a paper to match a target publication venue's submission guidelines, compiled through a sandboxed, loopback-only LaTeX compiler.",
    date: "05/2026 - 08/2026",
    image: "/images/ERA.svg",
    github: "https://github.com/T4NG23/ERA-Enterprise-Research-Assistant",
    skills: ["Next.js", "TypeScript", "Node.js", "Ollama", "RAG", "LaTeX", "OCI Generative AI", "Local LLMs"],
  },
  {
    title: "O-Resolve",
    description: "Built at Oracle - A troubleshooting triage and reporting copilot for Technical Account Managers, adopted by Oracle's CSS Transition Management organization. O-Resolve turns structured intake and diagnostic notes into triage plans, clarifying questions, evidence summaries, escalation handoffs, customer updates, and weekly reports. Includes Excel BOM validation for OCI provisioning readiness, multicloud onboarding checklists, and a redaction helper that masks emails, URLs, IPs, IDs, and token-shaped text before anything is shared. Runs entirely locally: a FastAPI backend drives a local Ollama model, and the Oracle JET frontend falls back to deterministic templates when no model is available, so no API key, cloud account, or customer data upload is required.",
    date: "05/2026 - 08/2026",
    image: "/images/Oracle Logo.png",
    github: "https://github.com/T4NG23/O-Resolve",
    skills: ["Oracle JET", "JavaScript", "Python", "FastAPI", "Ollama", "OCI", "Local LLMs"],
  },
  {
    title: "RescueNet Mask2Former",
    description: "Bina Lab Research - A high-performance Mask2Former (Swin-Large) semantic segmentation pipeline for post-disaster damage assessment on the RescueNet UAV dataset, identifying granular classes such as Building-Total-Destruction, Road-Blocked, and Flood Water. Reached 71.91% mIoU with a 'Highest Ceiling' strategy: 1024x1024 high-resolution training to preserve debris and roof-damage textures, Smart Copy-Paste augmentation that synthesizes thousands of rare 'Blocked Road' samples, and a reweighted loss (4.0x for blocked roads, 3.0x for building damage) to fix class imbalance. Engineered training-aligned sliding-window inference for 3000x4000px imagery, replacing distorted 'squashed' predictions with sharp, pixel-accurate segmentation maps. Fully reproducible in Docker.",
    date: "01/2026",
    image: "/images/RescueNet.webp",
    github: "https://github.com/T4NG23/RescueNet-Mask2Former",
    skills: ["Python", "PyTorch", "Mask2Former", "Hugging Face Transformers", "Computer Vision", "Docker"],
  },
  {
    title: "Phenomitor",
    description: "Computer Vision Interviewee Detection - An AI-powered interview monitoring system that detects cheating behaviors during remote interviews using real-time computer vision and Google Gemini AI analysis. Phenomitor monitors webcam streams, detects suspicious eye movements (reading scripts, looking at notes), identifies physical cheating indicators (devices, notes, other people), and captures audio transcripts for comprehensive behavioral analysis. Features a 3-strike warning system before alerting the interviewer, with timestamped evidence and detailed behavioral analysis. Supports multiple analysis modes (Demo/Normal/Conservative) optimized for free-tier API constraints. Built with Next.js 15, React 19, TypeScript, Tailwind CSS, TensorFlow.js with MediaPipe for real-time face and pose detection, Web Speech API for transcription, and Google Gemini 2.5 Flash API for intelligent behavioral analysis.",
    date: "12/2025",
    image: "/images/phenom-applied-ai.webp",
    github: "https://github.com/T4NG23/PhenomAI-CV-MVP",
    skills: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Google Gemini API", "TensorFlow.js", "MediaPipe", "Web Speech API", "Computer Vision", "AI/ML"],
  },
  {
    title: "DormDealz",
    description: "Cisco and Redbull Sponsored 'Enhancing Student Life Through Innovation' Hackathon - Awarded 'Best Overall'. DormDealz: Study Hard. Spend Smart. An academic marketplace platform designed exclusively for Lehigh University students. Buy and sell textbooks, electronics, dorm essentials, and class-required items directly with fellow Mountain Hawks in a secure, monitored environment. Features include secure in-app messaging with reactions and threaded replies, AI-powered content moderation, smart filtering system, multi-image galleries, and Lehigh-branded design. Built with Flask backend, Jinja2 templating, and vanilla JavaScript for a seamless student-to-student marketplace experience.",
    date: "11/2025",
    image: "/images/DormDealz.png",
    github: "https://github.com/T4NG23/DormDealz",
    skills: ["Flask", "Python", "JavaScript", "Jinja2", "AI/ML", "REST API"],
  },
  {
    title: "MaestroBot",
    description: "Specialized Music Theory Tutor (Node.js CLI) - Conversational tutoring system using Node.js and OpenAI API. Developed a conversational tutoring system using Node.js and the OpenAI API, utilizing a System Role to establish the consistent 'MaestroBot' persona and managing conversation state via full history arrays for contextual, long-running discussions.",
    date: "10/2025",
    image: "/images/Maestrobot Logo.png",
    github: "https://github.com/T4NG23/Maestro_Bot_NodeJS",
    skills: ["Node.js", "OpenAI API", "JavaScript"],
  },
  {
    title: "Memento",
    description: "AI-powered web application supporting dementia patients through personalized reminders, event scheduling, and task tracking. Built frontend with React + TypeScript + Vite and backend with FastAPI, integrating OpenAI Realtime API and WebRTC for a two-way voice assistant. Expanding project roadmap to include multilingual support, mobile deployment, and wearable integration.",
    date: "10/2025",
    image: "/images/MementoLogoPic.png",
    github: "https://github.com/T4NG23/AWS-Hackathon-App/tree/main",
    skills: ["React", "TypeScript", "Vite", "FastAPI", "OpenAI Realtime API", "WebRTC"],
  },
  {
    title: "LexiLens",
    description: "Google Hack for Justice Winner - Awarded 'Most Likely to Be Venture Capital Funded'. A web platform that helps immigrants navigate complex legal documents by providing simplified translations in their preferred language and an AI-powered chatbot for assistance. Users can upload legal documents, store them in a personal project list, and receive simplified translations to make legal forms more accessible for non-native English speakers. The AI does not just translate—it also guides users on how to fill out forms, what information to put into specific lines, and where they&apos;re likely to find that information. Developed backend with FastAPI + SQLAlchemy; deployed on Google Cloud Compute, Cloud SQL, and Cloud Storage. Integrated OpenAI GPT-01 for NLU-based bias detection and context analysis.",
    date: "03/2025",
    image: "/images/Lexilens.png",
    github: "https://github.com/T4NG23/Nautica-Hackathon25-Win-",
    skills: ["FastAPI", "SQLAlchemy", "Google Cloud Platform", "OpenAI GPT", "Python"],
  },
  {
    title: "AI Gift Recommendation Model",
    description: "Designed and implemented an AI-based gift recommendation system using LinkedIn profile data. Created a dynamic, branded UI with Revsend-themed backgrounds and engaging animations. Built feedback capture tools and AI-generated personalized notes, delivering a seamless end-to-end gifting experience. Improved recommendation accuracy and user retention through iterative testing and cross-functional collaboration.",
    date: "01/2025 - 05/2025",
    image: "/images/Revsend Logo.png",
    skills: ["React", "JavaScript", "LinkedIn API", "AI/ML", "Node.js"],
  },
];

const experience = [
  {
    title: "SWE/AI Engineer",
    description: "Merck (Lehigh CSB Capstone)",
    date: "01/2026 - 12/2026",
    image: "/images/Merck Logo.svg",
    skills: ["Next.js", "React", "TypeScript", "MUI", "R Shiny", "GitHub Copilot", "Jest", "Puppeteer", "YAML"],
    details: [
      "Modernizing Merck's legacy R Shiny applications into faster, maintainable Next.js apps on a five-person team, working directly inside Merck's VM and credential environment with a Merck software engineer as sponsor",
      "Spring 2026: prototyped an AI pipeline to convert any R Shiny app to Next.js, then pivoted to AI-assisted, screen-by-screen conversion after hitting context loss on large files and Shiny's stateful reactive model",
      "Fall 2026: rebuilt Merck's Rubicon Stability report-generation app in Next.js on live Merck API data - a five-step workflow from product and batch selection, chart settings, and chart preview to data table selection and a schema-validated YAML report editor",
      "Added English/Japanese localization, editable chart titles and axis labels, one-click copy-chart-as-PNG, and per-lot slope and trendline details for shelf-life analysis",
      "Sped up loading with caching, prefetching, and lazy YAML import; split the code into focused, tested modules with Jest and Puppeteer"
    ]
  },
  {
    title: "TAM Software Intern",
    description: "Oracle",
    date: "05/2026 - 08/2026",
    image: "/images/Oracle Logo.png",
    skills: ["Oracle JET", "Python", "Oracle SQL", "Oracle Autonomous Database", "OCI", "FastAPI", "Ollama"],
    details: [
      "Engineered O-Resolve, a full-stack Oracle JET platform for OCI provisioning readiness, adopted by Oracle's CSS Transition Management organization",
      "Built deterministic Python and Oracle SQL pipelines to parse Excel BOMs, normalize resource specifications, and reconcile expected configurations against OCI Resource Analytics inventory",
      "Developed CSS360, an Oracle JET and Oracle Autonomous Database application that consolidates customer lifecycle, support, commercial, security, and operational signals",
      "Implemented explainable customer-health scoring and intervention workflows that generate category scores, risk drivers, prioritized recommendations, and append-only audit trails for TAMs",
      "Built ERA (Enterprise Research Assistant), a privacy-first AI research assistant running on local Ollama models"
    ]
  },
  {
    title: "Accounting and Database Intern",
    description: "City of Norwalk Comptroller's Office",
    date: "06/2025 - 08/2025",
    image: "/images/Norwalk Logo.jpg",
    skills: ["T-SQL", "Excel", "UKG/NovaTime", "ERP Systems", "GASB Compliance"],
    details: [
      "Automated IRS Form 941 Schedule B with T-SQL, joining and validating ERP data to reduce reconciliation time by 90%",
      "Validated FY26 Budget Book and FY25 Fixed Assets datasets under GASB compliance, increasing data reliability",
      "Processed payroll for 200+ employees through UKG/NovaTime; built Excel macros for automated discrepancy detection"
    ]
  },
  {
    title: "Full Stack UI/UX Developer Intern",
    description: "RevSend (El Segundo, California - Remote)",
    date: "01/2025 - 05/2025",
    image: "/images/Revsend Logo.png",
    skills: ["React", "JavaScript", "LinkedIn API", "AI/ML", "Node.js", "UI/UX"],
    details: [
      "Built and deployed an AI-driven gifting recommendation engine using LinkedIn data; improved feature adoption by 75%",
      "Created internal automation tools for feedback integration and content delivery, reducing manual QA cycles",
      "Partnered with ML and design teams to optimize application performance and front-end usability"
    ]
  },
  {
    title: "Technology Intern",
    description: "CaiXiaoMi",
    date: "08/2023",
    image: "/images/CaiXiaoMi.png",
    skills: ["Python", "Web Development", "Data Analysis"],
    details: [
      "Contributed to the development of a web-based reporting platform using Python",
      "Collaborated with the Production team to enhance software capabilities for local farmer-consumer connections",
      "Supported efforts to minimize food waste and carbon footprint by optimizing logistics"
    ]
  },
];

const researchExperience = [
  {
    title: "Computer Vision Research Lead",
    description: "Lehigh University Bina Lab",
    date: "11/2024 - Present",
    image: "/images/Bina Labs Logo.jpg",
    skills: ["Python", "Deep Learning", "Computer Vision", "Detectron2", "PyTorch", "Machine Learning"],
    details: [
      "Leading a 10-person team developing AI-based flood, hurricane, and wildfire damage assessment tools for Arch Insurance, Moody's, and United Healthcare, achieving 74.67% accuracy and outperforming standard benchmarks by 30%",
      "Co-authored research papers for IGARSS 2025 and 2026, training computer vision models on 100,000+ satellite images using cloud computing and Docker",
      "Boosted major building-damage detection by 10% through custom image processing that corrected errors in 4K satellite photos and improved training balance",
      "Designed ML pipelines processing 40,000+ UAV frames using Detectron2, DVIS++, and TMaNNet, improving segmentation accuracy over baseline CNNs",
      "Built a Mask2Former Swin-Large segmentation pipeline for the RescueNet dataset reaching 71.91% mIoU with copy-paste augmentation and class-reweighted loss"
    ]
  },
];

const leadership = [
  {
    title: "Eagle Scout",
    description: "Boy Scouts of America, Troop 70",
    image: "/images/Eagle Scout Logo.jpg",
    details: []
  },
  {
    title: "AI Research Chair",
    description: "Lehigh AI - Executive Board Member",
    image: "/images/lehighAI.jpg",
    details: []
  },
  {
    title: "Secretary",
    description: "Lehigh Blockchain Club - Executive Board Member",
    image: "/images/lehighblockchain.jpg",
    details: []
  },
];

const navbar = [
  {
    title: "About",
    link: "about",
  },
  {
    title: "Projects",
    link: "projects",
  },
  {
    title: "Research",
    link: "research",
  },
  {
    title: "Work Experience",
    link: "work",
  },
  {
    title: "Leadership",
    link: "leadership",
  },
];




export default function Home() {

  const [isHidden, setIsHidden] = useState(false);
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [expandedWork, setExpandedWork] = useState<string | null>(null);
  const [expandedResearch, setExpandedResearch] = useState<string | null>(null);
  const { scrollY } = useScroll();
  const lastYRef = useRef(0);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const difference = y - lastYRef.current;
    if (Math.abs(difference) > 50) {
      setIsHidden(difference > 0);
      lastYRef.current = y;
    }
  })



  return (
    <div>
      <motion.div
      initial={{ y:0, opacity:0 }}
      animate={{ y:0, opacity:10 }}
      transition={{ duration: 2 }}
        className="min-h-screen w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#374151_1px,transparent_1px)]
     [background-size:16px_16px] 
     [mask-image:radial-gradient(ellipse_100%_100%_at_50%_50%,#000_70%,transparent_100%)] bg-background"
      >

        <motion.div
        animate={isHidden ? 'hidden' : 'visible'} 
        whileHover='visible'
        onFocusCapture={() => setIsHidden(false)}
        variants={{
          hidden : {
            y: '-90%'
          },
          visible : {
            y: '0%'
          }
        }}
        transition={{ duration: 0.2 }}
        className="fixed top-0 z-10 md:flex w-full justify-center pt-3 hidden"
        >
          <div className="flex bg-white dark:bg-card gap-x-4 p-4 items-center rounded-xl border border-border">
            {navbar.map((item) => (
              <ScrollLink
              key={item.title}
              to={item.link}
              smooth={true}
              duration={500}
              className='border px-4 py-3 rounded-xl text-center flex
               items-center justify-center
                cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800'>
                {item.title}
                </ScrollLink>
            ))}

            <Dialog>
              <DialogTrigger className="border px-4 py-3 rounded-xl 
              text-center flex items-center justify-center
               cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800">
                Contact
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <div className="mb-4 space-y-2">
                  <p className="text-muted-foreground">
                    <strong>Phone:</strong> 203-820-0983
                  </p>
                  <p className="text-muted-foreground">
                    <strong>Email:</strong>{" "}
                    <a href="mailto:williamhudsontang@gmail.com" className="font-bold text-rose-500 underline">
                      williamhudsontang@gmail.com
                    </a>
                  </p>
                </div>
                <InlineWidget url="https://calendly.com/williamhudsontang/30min" />
              </DialogContent>
            </Dialog>

            <ThemeToggle />   

          </div>

        </motion.div>



        <div className="md:w-3/5 mx-auto px-6 md:px-0 pb-20 ">
          <div className="pt-10 justify-end items-center flex gap-4 md:hidden">
            <Dialog>
              <DialogTrigger className="underline">Contact</DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <div className="mb-4 space-y-2">
                  <p className="text-muted-foreground">
                    <strong>Phone:</strong> 203-820-0983
                  </p>
                  <p className="text-muted-foreground">
                    <strong>Email:</strong>{" "}
                    <a href="mailto:williamhudsontang@gmail.com" className="font-bold text-rose-500 underline">
                      williamhudsontang@gmail.com
                    </a>
                  </p>
                </div>
                <InlineWidget url="https://calendly.com/williamhudsontang/30min" />
              </DialogContent>
            </Dialog>
            <ThemeToggle />
          </div>

          <div className="md:flex md:gap-x-10 items-center md:pt-28">
            <Image
              src={"/images/Me.jpg"}
              alt="William Hudson Tang"
              width={400}
              height={400}
              priority
              quality={100}
              className="rounded-full w-40 h-40 mt-4 object-cover object-center"
            />

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <motion.div
                  style={{
                    display: "inline-block",
                  }}
                  animate={{ rotate: [0, 20, 0] }}
                  transition={{
                    duration: 1,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatDelay: 0,
                  }}
                  className="text-4xl"
                >
                  👋
                </motion.div>
                <h1 className="text-xl lg:text-4xl font-semibold">
                  <Typewriter
                    words={["Hi, I am William Hudson Tang! Welcome to my portfolio!"]}
                    cursor
                  />
                </h1>
              </div>

              <p className="text-muted-foreground text-lg ">
                Connect with me on{" "}
                <a
                  href="https://www.linkedin.com/in/williamhudsontang"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-indigo-500 underline hover:text-indigo-600"
                >
                  LinkedIn
                </a>{" "}
                or{" "}
                <a
                  href="https://github.com/T4NG23"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-indigo-500 underline hover:text-indigo-600"
                >
                  GitHub
                </a>
              </p>
            </div>
          </div>


          <Element
          name="about"
          >
            <h2 className="text-xl pt-10 font-semibold">About Me</h2>
            <div className="border rounded-2xl p-4 bg-white dark:bg-card my-4">
              <p className="text-muted-foreground text-sm leading-relaxed">
                I&apos;m a Senior at Lehigh University studying under the interdisciplinary Computer Science and Business Honors Program, graduating in May 2027.
                This past summer I was a TAM Software Intern at Oracle, and throughout 2026 I modernized Merck&apos;s legacy applications with AI as a SWE/AI Engineer for my capstone.
                I&apos;m also a research lead at Bina Labs, where I work on cutting-edge computer vision and machine learning projects.
                A fun fact about me: I&apos;ve been playing the cello for over 10 years!
              </p>
            </div>
          </Element>

          <Element
          name="projects"
          
          >
            <h2 className="text-xl pt-10 font-semibold">Projects</h2>
            <div className="mt-5 space-y-4">
              {projects.map((project, index) => (
                <motion.div
                  key={`${project.title}-${index}`}
                  className="border rounded-2xl p-4 bg-white dark:bg-card cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={(e) => {
                    e.stopPropagation();
                    setExpandedProject(expandedProject === project.title ? null : project.title);
                  }}
                  initial={false}
                  animate={{ height: "auto" }}
                >
                  <div className="md:flex items-center gap-x-4">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={150}
                      height={100}
                      className="rounded-md w-24 h-16 flex-shrink-0"
                    />
                    
                    <div className="flex flex-col flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <h2 className="text-md font-semibold">
                            {project.title}
                          </h2>
                          <span className="text-muted-foreground text-lg">...</span>
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-indigo-500 hover:text-indigo-600 text-sm underline"
                              onClick={(e) => e.stopPropagation()}
                            >
                              View on GitHub →
                            </a>
                          )}
                        </div>
                        <p className="text-muted-foreground text-sm">
                          {project.date}
                        </p>
                      </div>
                      
                      {project.skills && (
                        <div className="flex flex-wrap gap-2">
                          {project.skills.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-800 rounded-md text-muted-foreground"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {expandedProject === project.title && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-4 border-t border-border"
                    >
                      <p className="text-muted-foreground text-sm">
                        {project.description}
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </Element>

          <Element
          name="work"
          
          >
            <h2 className="text-xl pt-10 font-semibold">Work Experience</h2>
            <div className="mt-5 space-y-4">
              {experience.map((item, index) => (
                <motion.div
                  key={`${item.title}-${index}`}
                  className="border rounded-2xl p-4 bg-white dark:bg-card cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={(e) => {
                    e.stopPropagation();
                    setExpandedWork(expandedWork === item.title ? null : item.title);
                  }}
                  initial={false}
                  animate={{ height: "auto" }}
                >
                  <div className="md:flex items-center gap-x-4">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={100}
                      height={100}
                      className="rounded-md w-16 h-16 flex-shrink-0 p-2"
                    />
                    
                    <div className="flex flex-col flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <h2 className="text-md font-semibold">
                            {item.title}
                          </h2>
                          <span className="text-muted-foreground text-lg">...</span>
                        </div>
                        <p className="text-muted-foreground text-sm">
                          {item.date}
                        </p>
                      </div>
                      
                      <p className="text-muted-foreground text-sm mb-2">
                        {item.description}
                      </p>
                      
                      {item.skills && (
                        <div className="flex flex-wrap gap-2">
                          {item.skills.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-800 rounded-md text-muted-foreground"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {expandedWork === item.title && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-4 border-t border-border"
                    >
                      {item.details && (
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          {item.details.map((detail, index) => (
                            <li key={index}>{detail}</li>
                          ))}
                        </ul>
                      )}
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </Element>


          <Element
          name="research"
          >
            <h2 className="text-xl pt-10 font-semibold">Research Experience</h2>
            <div className="mt-5 space-y-4">
              {researchExperience.map((item, index) => (
                <motion.div
                  key={`${item.title}-${index}`}
                  className="border rounded-2xl p-4 bg-white dark:bg-card cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={(e) => {
                    e.stopPropagation();
                    setExpandedResearch(expandedResearch === item.title ? null : item.title);
                  }}
                  initial={false}
                  animate={{ height: "auto" }}
                >
                  <div className="md:flex items-center gap-x-4">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={60}
                      height={60}
                      className="rounded-md w-16 h-16 flex-shrink-0 object-contain"
                    />
                    
                    <div className="flex flex-col flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <h2 className="text-md font-semibold">
                            {item.title}
                          </h2>
                          <span className="text-muted-foreground text-lg">...</span>
                        </div>
                        <p className="text-muted-foreground text-sm">
                          {item.date}
                        </p>
                      </div>
                      
                      <p className="text-muted-foreground text-sm mb-2">
                        {item.description}
                      </p>
                      
                      {item.skills && (
                        <div className="flex flex-wrap gap-2">
                          {item.skills.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-800 rounded-md text-muted-foreground"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {expandedResearch === item.title && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-4 border-t border-border"
                    >
                      {item.details && (
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          {item.details.map((detail, index) => (
                            <li key={index}>{detail}</li>
                          ))}
                        </ul>
                      )}
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </Element>

          <Element
          name="leadership"
          >
            <h2 className="text-xl pt-10 font-semibold">Leadership</h2>
            {leadership.map((item) => (
              <div key={item.title} className="my-4">
                <div
                  className="border rounded-2xl p-4 bg-white dark:bg-card"
                >
                  <div className="md:flex items-center gap-x-4 mb-3">
                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={100}
                        height={100}
                        className="rounded-md w-20 h-20 object-contain"
                      />
                    )}
                    <div>
                      <h2 className="text-md font-semibold">
                        {item.title}
                      </h2>
                      <p className="text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  {item.details && (
                    <ul className="list-disc list-inside space-y-1 ml-4 text-sm text-muted-foreground">
                      {item.details.map((detail, index) => (
                        <li key={index}>{detail}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </Element>
        </div>
      </motion.div>
    </div>
  );
}
