"use client";

import Link from "next/link";
import {
  GitBranchIcon as Github,
  Mail,
  ArrowRight,
  Download,
  BriefcaseBusiness,
  Code2,
  Database,
  ExternalLink,
  Check,
} from "lucide-react";

import { motion } from "framer-motion";

export default function Portfolio() {
  const skills = {
    Backend: [
      "Node.js",
      "NestJS",
      "Express.js",
      // "REST APIs",
      "MySQL",
      "MongoDB",
      "TypeScript",
    ],
    Frontend: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
    Tools: ["AWS EC2", "Git", "GitHub", "Postman", "VS Code"],
  };

  const experiences = [
    {
      company: "GemsNY",
      role: "Backend Developer",
      duration: "Dec 2024 - Present",
      points: [
        "Developing scalable REST APIs using NestJS and MySQL for GemsNY.com.",
        "Worked on jewelry product customization, pricing, cart, and order workflows.",
        "Optimized backend queries and improved API performance.",
        "Implemented scalable modular backend architecture.",
      ],
    },
    {
      company: "Appz Global Tech Pvt. Ltd.",
      role: "Full Stack Developer",
      duration: "Sep 2023 - Dec 2024",
      points: [
        "Built scalable applications using React.js, Node.js, and MongoDB.",
        "Developed REST APIs and responsive frontend systems.",
        "Managed deployments using AWS EC2.",
      ],
    },
    {
      company: "Kiezen Soft Tech",
      role: "Full Stack Developer",
      duration: "Jun 2021 - Sep 2023",
      points: [
        "Developed backend APIs and frontend modules.",
        "Worked with MongoDB and MySQL for optimized database management.",
        "Implemented authentication systems and notifications.",
      ],
    },
  ];

  const projects = [
    {
      title: "GemsNY E-Commerce Platform",
      stack: "NestJS • Node.js • MySQL • TypeScript",
      description:
        "Developed backend APIs for pricing, certificates, product customization, cart workflows, and order processing.",
    },
    {
      title: "Field Tracking System",
      stack: "Node.js • React.js • MongoDB • AWS",
      description:
        "Built a field tracking system with attendance and live location tracking.",
    },
    {
      title: "College ERP System",
      stack: "Node.js • React.js • MongoDB",
      description:
        "Developed ERP modules for admissions, analytics, and communication.",
    },
    {
      title: "Krizaar E-Commerce",
      stack: "Node.js • MongoDB • AWS",
      description:
        "Built e-commerce platform with payment integration and inventory management.",
    },
  ];

  return (
    <main className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-blue-50/30 to-slate-100 text-slate-900">
      {/* Background Effects - Subtle Premium Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-indigo-200/80 via-blue-200/40 to-transparent blur-3xl rounded-full opacity-60" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-gradient-to-tl from-blue-200/60 via-cyan-200/30 to-transparent blur-3xl rounded-full opacity-50" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.08),rgba(59,130,246,0.04),transparent_80%)]" />
      </div>

      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/60 border-b border-indigo-100/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            {/* <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-lg">RS</span>
            </div> */}
            <div className="flex flex-col">
              <h2 className="text-lg font-bold gradient-text leading-none">Ranjit Singh</h2>
              <span className="text-md font-semibold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">Backend Developer</span>
            </div>
          </motion.div>

          <nav className="hidden md:flex items-center gap-12 text-sm">
            {[
              { label: "Skills", href: "#skills" },
              { label: "Experience", href: "#experience" },
              { label: "Projects", href: "#projects" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-slate-700 hover:gradient-text transition duration-300 font-semibold relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-500 to-blue-600 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-48 pb-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-block mb-8">
              <div className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-100 to-blue-100 border border-indigo-200 inline-flex items-center gap-2">
                <span className="relative w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <p className="text-indigo-700 font-bold tracking-wide text-sm">Available for Work</p>
              </div>
            </div>

            <h2 className="text-7xl lg:text-8xl font-black tracking-tight leading-[1.1] mb-8 text-slate-900">
              Building <span className="gradient-text">Scalable</span> Backend Systems
            </h2>

            <p className="text-xl text-slate-700 leading-relaxed mb-12 max-w-2xl font-light">
              Backend-focused Software Engineer with 4+ years of experience building production-grade REST APIs, scalable e-commerce systems, and enterprise applications using NestJS, Node.js, MySQL, React.js, and AWS.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <Link
                href="mailto:singhkvns1@gmail.com"
                className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold flex items-center gap-2 overflow-hidden shadow-lg hover:shadow-xl hover:shadow-indigo-400/30 transition-all duration-300 hover:scale-105"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get In Touch <ArrowRight size={20} />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              </Link>

              <Link
                href="/Ranjit_Singh_Final_Resume.pdf"
                className="px-8 py-4 rounded-full border-2 border-indigo-600 bg-white hover:bg-indigo-50 transition-all duration-300 font-semibold text-indigo-600 flex items-center gap-2 hover:shadow-lg hover:shadow-indigo-200/50"
              >
                <Download size={20} />
                Download Resume
              </Link>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="https://linkedin.com/in/ranjit-singh-079936245"
                target="_blank"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-blue-400/40 transition-all duration-300 hover:scale-105"
              >
                <span>💼 LinkedIn</span>
              </Link>
              <Link
                href="https://github.com/"
                target="_blank"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-gray-700 to-gray-800 text-white font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-gray-600/40 transition-all duration-300 hover:scale-105"
              >
                <Code2 size={20} />
                <span>GitHub</span>
              </Link>
              <Link
                href="mailto:singhkvns1@gmail.com"
                target="_blank"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-white font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-amber-400/40 transition-all duration-300 hover:scale-105"
              >
                <Mail size={20} />
                <span>Gmail</span>
              </Link>
            </div>

          </motion.div>

          {/* Right Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-400/20 to-blue-400/20 blur-2xl rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative bg-gradient-to-br from-white via-blue-50/30 to-slate-50 border border-slate-200/60 rounded-3xl p-12 shadow-xl hover:shadow-2xl transition-all duration-500 backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-blue-500/5 rounded-3xl" />
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-10 text-slate-900">Professional Summary</h3>

                <div className="space-y-8">
                  {[
                    { icon: BriefcaseBusiness, label: "Current Role", value: "Backend Developer", company: "GemsNY", color: "from-indigo-600 to-blue-600" },
                    { icon: Code2, label: "Experience", value: "4+ Years", detail: "Full Stack Development", color: "from-blue-600 to-cyan-600" },
                    { icon: Database, label: "Specialization", value: "Scalable Systems", detail: "APIs & Architecture", color: "from-purple-600 to-indigo-600" },
                  ].map(({ icon: Icon, label, value, company, detail, color }, idx) => (
                    <div key={idx} className="flex items-start gap-4 group/item">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover/item:shadow-xl transition-shadow duration-300`}>
                        <Icon className="text-white" size={24} />
                      </div>
                      <div>
                        <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">{label}</p>
                        <p className="text-xl font-bold text-slate-900 mt-1">{value}</p>
                        {company && <p className="text-indigo-600 font-semibold text-sm mt-0.5">{company}</p>}
                        {detail && <p className="text-slate-600 text-sm mt-0.5">{detail}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      {/* <section className="px-6 py-24 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { value: "4+", label: "Years of Experience", icon: "📈", color: "from-indigo-600 to-blue-600" },
              { value: "10+", label: "Projects Completed", icon: "💼", color: "from-blue-600 to-cyan-600" },
              { value: "15+", label: "Tools & Technologies", icon: "🛠️", color: "from-purple-600 to-indigo-600" },
            ].map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} blur-xl rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                <div className="relative bg-gradient-to-br from-white to-slate-50 border border-slate-200/80 rounded-2xl p-10 text-center hover:border-indigo-300 transition-all duration-500 group-hover:shadow-xl group-hover:shadow-indigo-200/50">
                  <div className="text-5xl mb-3">{item.icon}</div>
                  <h3 className={`text-5xl font-black bg-gradient-to-br ${item.color} bg-clip-text text-transparent`}>
                    {item.value}
                  </h3>
                  <p className="text-slate-700 mt-4 font-semibold text-lg">{item.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Skills */}
      <section id="skills" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-indigo-600 font-semibold tracking-widest uppercase mb-4">Skills & Expertise</p>
            <h2 className="text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6">
              Technical <span className="gradient-text">Proficiency</span>
            </h2>
            <p className="text-xl text-slate-700 max-w-3xl mx-auto leading-relaxed font-light">
              Comprehensive toolkit for building enterprise-grade backend systems, scalable APIs, and modern web applications.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, items], idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-400/20 to-blue-400/20 blur-2xl rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-gradient-to-br from-white via-blue-50/40 to-slate-50 border border-slate-200/60 rounded-2xl p-8 hover:border-indigo-300/60 transition-all duration-500 backdrop-blur-sm">
                <h3 className="text-2xl font-bold mb-8 gradient-text">{category}</h3>
                <div className="flex flex-wrap gap-3">
                  {items.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      viewport={{ once: true }}
                      className="px-4 py-2.5 rounded-lg bg-gradient-to-br from-indigo-100 to-blue-100 border border-indigo-300/60 hover:from-indigo-200 hover:to-blue-200 hover:border-indigo-500/60 text-slate-900 text-sm font-semibold transition-all duration-300 cursor-default hover:shadow-md hover:shadow-indigo-300/30"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-indigo-600 font-semibold tracking-widest uppercase mb-4">Professional Journey</p>
            <h2 className="text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6">
              Work <span className="gradient-text">Experience</span>
            </h2>
          </motion.div>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-400/20 to-blue-400/20 blur-xl rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-gradient-to-r from-white via-blue-50/20 to-slate-50 border border-slate-200/60 rounded-2xl p-8 hover:border-indigo-300/60 transition-all duration-500">
                <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">{exp.role}</h3>
                    <p className="gradient-text font-bold text-lg mt-2">{exp.company}</p>
                  </div>
                  <span className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-100 to-blue-100 border border-indigo-300 text-indigo-700 font-semibold text-sm whitespace-nowrap">{exp.duration}</span>
                </div>
                <ul className="space-y-4 mt-6">
                  {exp.points.map((point, i) => (
                    <li key={i} className="flex gap-4 text-slate-700 text-base leading-relaxed">
                      <Check size={22} className="text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* <p className="text-indigo-600 font-semibold tracking-widest uppercase mb-4">Portfolio</p> */}
            <h2 className="text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-xl text-slate-700 max-w-3xl mx-auto leading-relaxed font-light">
              Showcase of key projects that demonstrate expertise in building scalable backend systems and full-stack applications.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-400/20 to-blue-400/20 blur-2xl rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-gradient-to-br from-white via-blue-50/40 to-slate-50 border border-slate-200/60 rounded-2xl p-8 hover:border-indigo-300/60 transition-all duration-500 h-full flex flex-col">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:gradient-text transition-all duration-300">{project.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.stack.split("•").map((tech) => (
                      <span key={tech} className="px-3 py-1 rounded-full bg-gradient-to-r from-indigo-100 to-blue-100 border border-indigo-300 text-indigo-700 text-xs font-semibold whitespace-nowrap">
                        {tech.trim()}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-slate-700 text-base leading-relaxed mb-8 flex-grow">{project.description}</p>
                <div className="flex items-center gap-2 text-indigo-600 font-bold group-hover:gap-4 transition-all duration-300 cursor-pointer">
                  <span>View Project</span>
                  <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="max-w-7xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-400/30 via-blue-400/30 to-indigo-400/30 blur-2xl rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative bg-gradient-to-br from-white via-indigo-50/40 to-blue-50/40 border border-slate-200/60 rounded-3xl p-16 backdrop-blur-sm hover:border-indigo-300/60 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-blue-500/5 rounded-3xl" />
            <div className="relative z-10">
              <h2 className="text-5xl lg:text-6xl font-black text-slate-900 mb-6">
                Ready to <span className="gradient-text">Collaborate?</span>
              </h2>
              <p className="text-xl text-slate-700 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                I'm always interested in hearing about new projects and opportunities. Let's work together to build something amazing.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <Link
                  href="mailto:singhkvns1@gmail.com"
                  className="group/btn relative px-10 py-4 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-indigo-400/50 transition-all duration-300 hover:scale-105"
                >
                  <span className="relative z-10">Send Email</span>
                </Link>
                <Link
                  href="https://linkedin.com/in/ranjit-singh-079936245"
                  target="_blank"
                  className="px-10 py-4 rounded-full border-2 border-indigo-600 bg-white hover:bg-indigo-50 hover:shadow-lg hover:shadow-indigo-200/50 transition-all duration-300 font-semibold text-indigo-600 hover:scale-105"
                >
                  Connect on LinkedIn
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-indigo-200/50 mt-10 py-6 px-6 bg-gradient-to-b from-transparent to-slate-100/50">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex flex-col items-center justify-center gap-4">
            <p className="text-slate-600 text-sm">© 2026 Ranjit Singh. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}