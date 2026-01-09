import React from 'react';
import { Worker, Viewer } from "@react-pdf-viewer/core";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import { profileData } from '../data';
import { Download, Briefcase, Award, Trophy, Zap, TrendingUp, Shield, Cpu, Database, Layers } from 'lucide-react';

export default function Resume() {
  const experiences = [
    {
      id: 0, // Newest role at the top
      company: "Commonwealth Cyber Initiative (CCI)",
      role: "Software Development Intern",
      project: "Web Platform & Documentation Architecture", 
      location: "Arlington, Virginia, USA",
      duration: "Jan 2026 – Present",
      type: "Internship",
      icon: <Layers className="text-indigo-500" size={24} />,
      highlights: [
        {
          text: "Engineered a full-stack web solution integrating Python backend services",
          metric: "Active Development",
          icon: <Cpu size={16} className="text-blue-500" />
        },
        {
          text: "Orchestrated backend infrastructure and containerization using OpenStack and Docker",
          metric: "Cloud & DevOps",
          icon: <Database size={16} className="text-purple-500" />
        },
        {
          text: "Implemented automated technical documentation pipelines using Sphinx",
          metric: "Doc Management",
          icon: <Shield size={16} className="text-green-500" />
        },
        {
          text: "Managed version control and CI/CD workflows via GitHub",
          metric: "Code Integrity",
          icon: <Zap size={16} className="text-yellow-500" />
        }
      ],
      tech: ["Full-Stack", "Python", "OpenStack", "Docker", "Sphinx", "GitHub"]
    },
    {
      id: 1,
      company: "Boeing",
      role: "Software Developer",
      project: "Confidence Scoring Framework for AI Outputs",
      location: "Remote, USA",
      duration: "Aug 2025 – May 2026",
      type: "Project Mentored by Boeing",
      icon: <Cpu className="text-blue-500" size={24} />,
      highlights: [
        {
          text: "Architected a confidence-scoring framework validating AI-generated answers against ground-truth data",
          metric: "35% reliability boost",
          icon: <TrendingUp size={16} className="text-green-500" />
        },
        {
          text: "Built a full-stack system with React.js and FastAPI, integrating LLaMA 3.1, ChromaDB, and Sentence-Transformers",
          metric: "End-to-end solution",
          icon: <Database size={16} className="text-purple-500" />
        },
        {
          text: "Executed a vector-similarity pipeline with scikit-learn and NLTK, generating 0.0–1.0 confidence scores with evidence citations",
          metric: "40% better interpretability",
          icon: <Zap size={16} className="text-yellow-500" />
        },
        {
          text: "Applied Layered, SOA, and MVC design patterns for modularity",
          metric: "50% faster testing",
          icon: <Shield size={16} className="text-blue-500" />
        }
      ],
      tech: ["React.js", "FastAPI", "LLaMA 3.1", "ChromaDB", "Sentence-Transformers", "scikit-learn", "NLTK", "SOA", "MVC"]
    },
    {
      id: 2,
      company: "Samsung Prism",
      role: "Machine Learning Intern",
      project: "Multi-Keyword Spotting System (RNNs)",
      location: "Remote, India",
      duration: "Jun 2023 – Dec 2023",
      type: "Internship",
      icon: <Briefcase className="text-purple-500" size={24} />,
      highlights: [
        {
          text: "Developed a multi-keyword spotting system using RNNs",
          metric: "22% lower false-acceptance",
          icon: <TrendingUp size={16} className="text-green-500" />
        },
        {
          text: "Optimized LSTM, GRU, and CRNN variants",
          metric: "88% validation accuracy",
          icon: <Cpu size={16} className="text-blue-500" />
        },
        {
          text: "Integrated a CRNN model improving inference speed",
          metric: "30% faster",
          icon: <Zap size={16} className="text-yellow-500" />
        },
        {
          text: "Crafted an audio-augmentation pipeline expanding data",
          metric: "1K → 5K+ samples, 18% better generalization",
          icon: <Database size={16} className="text-purple-500" />
        },
        {
          text: "Benchmarked models on latency and footprint",
          metric: "35% model size reduction",
          icon: <Shield size={16} className="text-green-500" />
        }
      ],
      tech: ["Python", "RNN", "LSTM", "GRU", "CRNN", "Audio Processing", "TensorFlow", "Model Optimization"]
    }
  ];

  const achievements = [
    {
      id: 1,
      title: "Financial AI Hackathon Championship 2025 - Finalist",
      organization: "LandingAI & Amazon Web Services (AWS)",
      location: "New York City",
      date: "2025",
      icon: <Trophy className="text-yellow-500" size={28} />,
      description: "Selected as finalist among top teams for building an agentic data ingestion pipeline for financial documents. Automated complex enterprise data with AI intelligence and efficiency.",
      highlights: [
        "Met Andrew Ng, Founder of DeepLearning.AI and Co-founder of Coursera",
        "Presented solution to AI and data ecosystem experts",
        "Collaborated with Sudip Manchare on innovative financial AI solution",
        "Showcased expertise in Agentic AI and enterprise workflows"
      ],
      bgGradient: "from-yellow-500/10 to-orange-500/10",
      borderColor: "border-yellow-500/30"
    },
    {
      id: 2,
      title: "5 Research Publications",
      organization: "IEEE & Taylor & Francis",
      location: "International Conferences",
      date: "2024-2025",
      icon: <Award className="text-blue-500" size={28} />,
      description: "Published 5 peer-reviewed papers in prestigious international conferences covering federated learning, differential privacy, AI security, and biometric authentication.",
      highlights: [
        "IEEE SILCON 2024 - Brain Tumor Detection (97% accuracy)",
        "IEEE ICNGCS 2025 - Drone Surveillance Architecture",
        "IEEE ICDSIS 2025 - FL & Differential Privacy (72-85% accuracy)",
        "IEEE ICECCC 2025 - Bio Secure Authentication Framework",
        "Taylor & Francis 2025 - RONI & TRIM Defense Methods"
      ],
      bgGradient: "from-blue-500/10 to-purple-500/10",
      borderColor: "border-blue-500/30"
    }
  ];

  return (
    <div className="py-12 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
          <div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent mb-2">
              Experience
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Professional journey and technical expertise
            </p>
          </div>
          <a
            href={profileData.resume.pdf}
            download
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all font-medium flex items-center gap-2 group"
          >
            <Download size={18} className="group-hover:animate-bounce" />
            Download Resume
          </a>
        </div>

        {/* Experience Cards */}
        <div className="space-y-8 mb-12">
          {experiences.map((exp) => (
            <div 
              key={exp.id}
              className="bg-white/5 dark:bg-gray-900/30 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] transition-all duration-300"
            >
              {/* Company Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center border border-white/10 shrink-0">
                  {exp.icon}
                </div>
                <div className="flex-1 w-full">
                  {/* Top Row: Company & Type */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-3">
                      <h2 className="text-2xl font-bold text-white">
                        {exp.company}
                      </h2>
                      <span className="hidden sm:inline-block px-3 py-1 text-xs font-medium rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                        {exp.type}
                      </span>
                    </div>
                    <div className="text-sm text-gray-400">
                      {exp.duration}
                    </div>
                  </div>
                  
                  {/* Role */}
                  <h3 className="text-lg text-blue-400 font-semibold mb-2">
                    {exp.role}
                  </h3>

                  {/* PROJECT HIGHLIGHT SECTION */}
                  <div className="flex items-center gap-2 mb-3 bg-white/5 w-fit px-3 py-1.5 rounded-lg border border-white/10">
                    <Layers size={16} className="text-yellow-500" />
                    <span className="text-gray-400 text-sm font-medium">Project:</span>
                    <span className="text-gray-200 font-semibold text-sm">
                        {exp.project}
                    </span>
                  </div>

                  {/* Location Mobile / Extra Info */}
                  <div className="text-sm text-gray-500">
                    📍 {exp.location}
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-4 mb-6">
                {exp.highlights.map((highlight, idx) => (
                  <div 
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-blue-500/30 transition-all group"
                  >
                    <div className="mt-1 group-hover:scale-110 transition-transform">
                      {highlight.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-300 mb-1">{highlight.text}</p>
                      <p className="text-sm font-semibold text-blue-400">
                        ✨ {highlight.metric}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div>
                <p className="text-sm font-semibold text-gray-400 mb-3">Technologies Used:</p>
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((tech, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1 text-xs rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-gray-300 border border-white/10 hover:border-blue-500/50 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent mb-8 flex items-center gap-3">
            <Trophy size={36} className="text-yellow-500" />
            Achievements
          </h2>
          
          <div className="grid gap-6">
            {achievements.map((achievement) => (
              <div 
                key={achievement.id}
                className={`bg-gradient-to-br ${achievement.bgGradient} backdrop-blur-md border ${achievement.borderColor} rounded-2xl p-8 hover:shadow-[0_0_30px_rgba(234,179,8,0.2)] transition-all duration-300`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center border border-yellow-500/30">
                    {achievement.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {achievement.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 text-sm text-gray-400 mb-2">
                      <span className="flex items-center gap-1">
                        <Award size={14} />
                        {achievement.organization}
                      </span>
                      <span>📍 {achievement.location}</span>
                      <span>📅 {achievement.date}</span>
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>

                {/* Highlights */}
                <div className="grid sm:grid-cols-2 gap-3 mt-4">
                  {achievement.highlights.map((highlight, idx) => (
                    <div 
                      key={idx}
                      className="flex items-start gap-2 p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                    >
                      <span className="text-yellow-500 mt-0.5">⭐</span>
                      <p className="text-sm text-gray-300">{highlight}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="bg-white/5 dark:bg-gray-900/30 backdrop-blur-md border border-white/10 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Briefcase size={24} className="text-blue-500" />
            Full Resume
          </h2>
          <div className="h-[500px] sm:h-[600px] md:h-[800px] bg-white dark:bg-gray-800 rounded-xl overflow-hidden overflow-y-auto custom-scrollbar">
            <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js">
              <Viewer fileUrl={profileData.resume.pdf} />
            </Worker>
          </div>
        </div>
      </div>
    </div>
  );
}