"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FaJava, FaBootstrap, FaHtml5, FaCss3Alt, FaGitAlt, FaAws, FaDatabase, FaLeaf,
} from "react-icons/fa";
import { skills } from "@/data/portfolio";

const iconMap: Record<string, React.ReactNode> = {
  java: <FaJava />,
  spring: <FaLeaf />,
  bootstrap: <FaBootstrap />,
  html: <FaHtml5 />,
  css: <FaCss3Alt />,
  git: <FaGitAlt />,
  mongodb: <FaDatabase />,
  mysql: <FaDatabase />,
  aws: <FaAws />,
};

function CodeBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Server room + code photo from Unsplash */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=1600&q=80')`,
          filter: "blur(3px) brightness(0.45)",
          transform: "scale(1.05)",
        }}
      />
      {/* Dark blue overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#050d1a]/75 via-[#0a1628]/65 to-[#050d1a]/75" />
      {/* Subtle teal + blue glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-900/25 via-transparent to-blue-900/30" />
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="skills" className="py-24 relative overflow-hidden" ref={ref}>
      <CodeBackground />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-blue-400 uppercase tracking-wider">What I know</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 text-white">
            Technical <span className="gradient-text">Skills</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((category, catIdx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-500/30 transition-all duration-300 group"
            >
              <h3 className="text-lg font-semibold mb-6 text-white flex items-center gap-2">
                <div className="w-1 h-6 rounded-full bg-gradient-to-b from-[var(--primary)] to-[var(--accent)]" />
                {category.category}
              </h3>

              <div className="space-y-5">
                {category.items.map((skill, skillIdx) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-blue-400 text-lg">
                          {iconMap[skill.icon] || <FaDatabase />}
                        </div>
                        <span className="font-medium text-sm text-slate-200">{skill.name}</span>
                      </div>
                      <span className="text-xs font-semibold text-blue-400">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{
                          duration: 1.5,
                          delay: catIdx * 0.1 + skillIdx * 0.15,
                          ease: [0.4, 0, 0.2, 1],
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
