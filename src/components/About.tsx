"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { HiLocationMarker, HiMail, HiPhone, HiAcademicCap, HiDownload } from "react-icons/hi";
import { personalInfo } from "@/data/portfolio";

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const infoItems = [
    { icon: HiLocationMarker, label: "Location", value: personalInfo.location },
    { icon: HiMail, label: "Email", value: personalInfo.email },
    { icon: HiPhone, label: "Phone", value: personalInfo.phone },
    { icon: HiAcademicCap, label: "Education", value: personalInfo.education },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background image — developer at desk / workspace */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600&q=80')`,
          filter: "blur(3px) brightness(0.3)",
          transform: "scale(1.05)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#050d1a]/80 via-[#0a1628]/70 to-[#050d1a]/80" />
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/20 via-transparent to-blue-900/20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-blue-400 uppercase tracking-wider">Get to know me</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 text-white">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] rotate-6 opacity-30" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden gradient-border">
                <Image
                  src="/images/profile.jpg"
                  alt={personalInfo.name}
                  fill
                  className="object-cover rounded-2xl"
                  sizes="(max-width: 768px) 288px, 384px"
                />
              </div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-4 -right-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl px-4 py-2 shadow-lg"
              >
                <span className="text-2xl font-bold gradient-text">1+</span>
                <span className="text-xs text-slate-400 block">Years Exp.</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {personalInfo.about.map((text, i) => (
              <p key={i} className="text-slate-300 mb-4 leading-relaxed">
                {text}
              </p>
            ))}

            <div className="mt-8 space-y-4">
              {infoItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-4 p-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-blue-500/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 uppercase tracking-wider">{item.label}</span>
                    <p className="text-sm font-medium text-white">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              href={personalInfo.resumeUrl}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-full bg-[var(--primary)] text-white font-medium hover:bg-[var(--primary-dark)] transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25"
            >
              <HiDownload className="w-5 h-5" />
              Download Resume
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
