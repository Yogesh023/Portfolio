"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { HiOutlineStar, HiOutlineChartBar, HiOutlineShieldCheck, HiOutlineCode } from "react-icons/hi";
import { experience, achievements } from "@/data/portfolio";

const achievementIcons: Record<string, React.ReactNode> = {
  trophy: <HiOutlineStar />,
  chart: <HiOutlineChartBar />,
  bug: <HiOutlineShieldCheck />,
  code: <HiOutlineCode />,
};

export default function Experience() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="experience" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background image — modern office / corporate workspace */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80')`,
          filter: "blur(3px) brightness(0.25)",
          transform: "scale(1.05)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#050d1a]/80 via-[#0a1628]/70 to-[#050d1a]/80" />
      <div className="absolute inset-0 bg-gradient-to-tr from-violet-900/20 via-transparent to-blue-900/20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-blue-400 uppercase tracking-wider">My journey</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 text-white">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--primary)] to-[var(--accent)] opacity-40" />

          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative pl-20 mb-12"
            >
              <div className="absolute left-6 top-2 w-5 h-5 rounded-full bg-[var(--primary)] border-4 border-[#050d1a] shadow-lg shadow-blue-500/30 z-10" />

              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:shadow-xl hover:border-blue-500/30 transition-all duration-300">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-blue-400 font-medium">{exp.company}</p>
                  </div>
                  <span className="text-sm px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 font-medium border border-blue-500/20">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-3">
                  {exp.description.map((item, j) => (
                    <motion.li
                      key={j}
                      initial={{ opacity: 0, x: -10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.3 + j * 0.1 }}
                      className="flex items-start gap-3 text-slate-300 text-sm"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20"
        >
          <h3 className="text-3xl font-bold text-center mb-10 text-white">
            Key <span className="gradient-text">Achievements</span>
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center group cursor-default hover:border-blue-500/30 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 text-2xl mx-auto mb-4 group-hover:bg-[var(--primary)] group-hover:text-white transition-all duration-300">
                  {achievementIcons[item.icon]}
                </div>
                <h4 className="font-semibold mb-2 text-white">{item.title}</h4>
                <p className="text-sm text-slate-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
