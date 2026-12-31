import { memo } from 'react';
import { m } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  Bug,
  ClipboardCheck,
  Eye,
  FileText,
  Languages,
  MessageSquareText,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Volume2,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa6';
import accessai from './accessai.png';
import codecraft from './codecraft.jpg';

interface ProjectFeature {
  icon: LucideIcon;
  title?: string;
  description: string;
}

interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  features: ProjectFeature[];
  tech: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  imageBackdropClass: string;
  liveUrl: string;
  githubUrl: string;
}

const projects: Project[] = [
  {
    id: 'access-ai',
    index: '01',
    title: 'Access AI',
    subtitle: 'AI-Powered Browser Assistant',
    description:
      'An AI-powered browser assistant that works across webpages, helping users understand, simplify, summarize, translate, and interact with webpage content through contextual AI assistance.',
    features: [
      {
        icon: Sparkles,
        description: 'AI-powered assistance on any webpage.',
      },
      {
        icon: MessageSquareText,
        description: 'Ask This Page for contextual questions and answers.',
      },
      {
        icon: FileText,
        description: 'Summarize and simplify webpage content.',
      },
      {
        icon: Languages,
        description: 'Translate content into 150+ languages.',
      },
      {
        icon: Volume2,
        description: 'Text-to-speech functionality.',
      },
      {
        icon: Zap,
        description: 'Instant contextual explanations and assistance.',
      },
    ],
    tech: ['React.js', 'Tailwind CSS', 'Supabase', 'Groq API', 'Chrome Extension API'],
    image: accessai,
    imageWidth: 522,
    imageHeight: 462,
    imageAlt: 'Access AI Chrome extension popup displaying page summary, translate, speak, and Ask This Page controls',
    imageBackdropClass: 'from-[#16181f] via-[#0d0e12] to-[#08080a]',
    liveUrl: 'https://accessai-frontend.vercel.app/',
    githubUrl: 'https://github.com/aribtaiyab/ACCESSAI',
  },
  {
    id: 'codecraft',
    index: '02',
    title: 'CodeCraft',
    subtitle: 'AI-Powered Python Learning & Practice Platform',
    description:
      'An interactive platform that helps students learn Python, practice programming, understand coding errors, and improve their coding skills with AI assistance.',
    features: [
      {
        icon: Terminal,
        title: 'Online Python Compiler',
        description: 'Write and execute Python code directly on the platform.',
      },
      {
        icon: Bot,
        title: 'AI Mentor',
        description: 'Get code explanations, programming assistance, and automatically generated MCQs.',
      },
      {
        icon: Bug,
        title: 'Smart Debugging',
        description: 'Identify coding errors and receive suggestions to fix them.',
      },
      {
        icon: Eye,
        title: 'Output Prediction & Code Visualization',
        description: 'Understand program execution and how code produces results.',
      },
      {
        icon: SlidersHorizontal,
        title: 'CodeRefine',
        description: 'Improve code performance, readability, and simplicity.',
      },
      {
        icon: ClipboardCheck,
        title: 'AI Test Lab',
        description: 'Take customized coding tests and timed assessments with performance analysis.',
      },
    ],
    tech: [
      'React.js',
      'JavaScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'Supabase',
      'PostgreSQL',
      'Gemini API',
      'Piston API',
      'Monaco Editor',
      'REST APIs',
      'Git',
      'GitHub',
    ],
    image: codecraft,
    imageWidth: 1905,
    imageHeight: 870,
    imageAlt: 'CodeCraft Python 3.12 Developer Studio landing page showing binary search execution and memory trace visualizer',
    imageBackdropClass: 'from-[#1a1510] via-[#0e0c09] to-[#080706]',
    liveUrl: 'https://code-craft-21.vercel.app/',
    githubUrl: 'https://github.com/aribtaiyab/CodeCraft',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: index * 0.1,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

export const Projects = memo(function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-[#050505] py-16 md:py-20 lg:py-24"
    >
      {/* Restrained ambient lighting */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.06),transparent_55%)]" />
      <div className="pointer-events-none absolute left-0 top-0 h-[1px] w-full bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

      <div className="container relative z-10 mx-auto px-5 sm:px-6 md:px-10 lg:px-12">
        <div className="mx-auto max-w-6xl">
          {/* Section Header */}
          <m.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10 md:mb-12"
          >
            <div className="flex w-full select-none items-center gap-4 md:gap-5">
              <div className="relative flex h-3 w-3 shrink-0 items-center justify-center">
                <div className="h-2 w-2 rotate-45 bg-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.6)]" />
              </div>

              <h2
                id="projects-heading"
                className="whitespace-nowrap bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] bg-clip-text font-serif text-xl font-bold uppercase tracking-[0.18em] text-transparent md:text-2xl"
              >
                Featured Projects
              </h2>

              <div className="h-[1px] flex-grow bg-gradient-to-r from-[#D4AF37]/45 via-[#D4AF37]/15 to-transparent" />
            </div>

            <p className="mt-3 max-w-2xl pl-7 text-sm font-light leading-relaxed text-zinc-400 md:pl-8">
              Two flagship AI-powered projects built to solve real-world problems in web productivity and programming education.
            </p>
          </m.div>

          {/* Balanced Two-Column Project Grid */}
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-7">
            {projects.map((project, index) => (
              <m.article
                key={project.id}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#0A0A0C]/90 shadow-[0_14px_38px_rgba(0,0,0,0.55)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/45 hover:shadow-[0_20px_48px_rgba(0,0,0,0.7),0_0_0_1px_rgba(212,175,55,0.12)]"
              >
                {/* Top edge hairline highlight */}
                <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Project Preview Frame */}
                <div
                  className={`relative aspect-[16/9] w-full shrink-0 overflow-hidden border-b border-[#D4AF37]/15 bg-gradient-to-br ${project.imageBackdropClass}`}
                >
                  {/* Subtle blurred backdrop so both portrait-ish and ultrawide screenshots stay uncropped */}
                  <img
                    src={project.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-2xl"
                  />
                  <div className="absolute inset-0 z-10 flex items-center justify-center p-2.5 sm:p-3">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width={project.imageWidth}
                      height={project.imageHeight}
                      loading="lazy"
                      decoding="async"
                      className="h-auto max-h-full w-auto max-w-full rounded-lg border border-white/[0.08] object-contain shadow-[0_10px_28px_rgba(0,0,0,0.65)] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  {/* Title & Subtitle */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-serif text-xl font-bold tracking-wide text-[#FFF7DE] transition-colors duration-300 group-hover:text-[#F3E5AB] sm:text-[22px]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-[12px] font-medium tracking-[0.04em] text-[#D4AF37]/90 sm:text-[12.5px]">
                        {project.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md border border-[#D4AF37]/20 bg-[#D4AF37]/[0.06] px-2 py-0.5 font-mono text-[11px] font-medium text-[#E8C96A]/85">
                      {project.index}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="mt-3.5 text-[13px] font-light leading-relaxed text-zinc-300 sm:text-[13.5px]">
                    {project.description}
                  </p>

                  {/* Key Features */}
                  <div className="mt-5">
                    <div className="mb-2.5 flex items-center gap-3">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]/85">
                        Key Features
                      </span>
                      <div className="h-[1px] flex-grow bg-gradient-to-r from-[#D4AF37]/25 to-transparent" />
                    </div>

                    <ul className="grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2">
                      {project.features.map((feature, featureIndex) => {
                        const Icon = feature.icon;
                        return (
                          <li key={featureIndex} className="flex items-start gap-2.5 text-[12px] leading-[1.45] text-zinc-300/95">
                            <span className="mt-[2px] flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#D4AF37]/20 bg-[#D4AF37]/[0.07] text-[#E8C96A]">
                              <Icon size={11} strokeWidth={2} aria-hidden="true" />
                            </span>
                            <span className="min-w-0">
                              {feature.title && (
                                <strong className="font-semibold text-zinc-100">
                                  {feature.title}
                                  {' — '}
                                </strong>
                              )}
                              <span className="font-light text-zinc-400">
                                {feature.description}
                              </span>
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Tech Stack & Action Links anchored to shared bottom baseline */}
                  <div className="mt-auto pt-5">
                    {/* Tech Stack */}
                    <div>
                      <div className="mb-2 flex items-center gap-3">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]/85">
                          Tech Stack
                        </span>
                        <div className="h-[1px] flex-grow bg-gradient-to-r from-[#D4AF37]/25 to-transparent" />
                      </div>
                      <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} technology stack`}>
                        {project.tech.map((item) => (
                          <li
                            key={item}
                            className="rounded-md border border-[#D4AF37]/20 bg-[#D4AF37]/[0.05] px-2.5 py-1 text-[10.5px] font-medium tracking-[0.02em] text-[#E8C96A]/90 transition-colors duration-200 hover:border-[#D4AF37]/45 hover:bg-[#D4AF37]/[0.1]"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Links */}
                    <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/[0.07] pt-4">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live demo for ${project.title}`}
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#E8C96A] px-4 py-2 text-[12px] font-semibold tracking-[0.04em] text-[#070707] shadow-[0_4px_14px_rgba(212,175,55,0.2)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] sm:flex-initial sm:min-w-[136px]"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight size={15} strokeWidth={2.25} aria-hidden="true" />
                      </a>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View GitHub repository for ${project.title}`}
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#D4AF37]/30 bg-white/[0.02] px-4 py-2 text-[12px] font-semibold tracking-[0.04em] text-[#F3E5AB] transition-all duration-200 hover:border-[#D4AF37]/65 hover:bg-[#D4AF37]/[0.1] active:scale-[0.98] sm:flex-initial sm:min-w-[136px]"
                      >
                        <Github size={15} aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </div>
              </m.article>
            ))}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
    </section>
  );
});
