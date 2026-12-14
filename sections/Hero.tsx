"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const fullName = "Fernando S. Santos";
  const [displayedName, setDisplayedName] = useState("");

  useEffect(() => {
    let index = 0;
    const typing = window.setInterval(() => {
      index += 1;
      setDisplayedName(fullName.slice(0, index));
      if (index >= fullName.length) window.clearInterval(typing);
    }, 140);

    return () => window.clearInterval(typing);
  }, []);

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center px-6 pt-28 pb-20 overflow-hidden bg-slate-950">
      <div aria-hidden="true" className="absolute top-[42%] left-1/2 w-[900px] h-[900px] -translate-x-1/2 -translate-y-1/2 bg-blue-500/25 rounded-full blur-[140px] animate-glow" />
      <div aria-hidden="true" className="absolute top-1/3 left-1/2 w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2 bg-blue-600/15 rounded-full blur-[120px]" />
      <div aria-hidden="true" className="absolute left-24 top-1/2 -translate-y-1/2 opacity-15 hidden xl:block animate-float-slow">
        <svg width="144" height="144" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="1.3"><path d="M3 3v18h18" /><polyline className="chart-line" points="6,14 10,10 14,12 18,6" /><circle className="chart-node chart-node-1" cx="6" cy="14" r="1.5" /><circle className="chart-node chart-node-2" cx="10" cy="10" r="1.5" /><circle className="chart-node chart-node-3" cx="14" cy="12" r="1.5" /><circle className="chart-node chart-node-4" cx="18" cy="6" r="1.5" /></svg>
      </div>
      <div className="relative z-10 max-w-4xl text-center">
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-sm md:text-base uppercase tracking-[0.22em] text-blue-300 mb-5">
          Análise de Dados · Business Intelligence · Dashboards
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} aria-label={fullName} className="text-5xl md:text-7xl font-bold mb-6 tracking-tight bg-gradient-to-r from-blue-500 via-blue-400 to-blue-600 bg-clip-text text-transparent">
          {displayedName}<span aria-hidden="true" className="ml-1 text-blue-400 font-light animate-pulse">|</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }} className="text-xl md:text-2xl text-slate-200 max-w-3xl mx-auto mb-5 leading-relaxed">
          Transformo dados em análises visuais que ajudam a entender resultados e orientar decisões.
        </motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9 }} className="text-slate-400 max-w-2xl mx-auto mb-9 leading-relaxed">
          Projetos de análise exploratória, indicadores e dashboards com Python, SQL e visualização de dados, conectando contexto de negócio, clareza e tecnologia.
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="flex flex-wrap justify-center gap-4">
          <a href="#projetos" className="px-6 py-3 rounded-lg bg-blue-600 text-white transition hover:bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.25)]">Explorar projetos</a>
          <a href="#contato" className="px-6 py-3 border border-slate-600 text-white rounded-lg hover:border-blue-500 hover:text-blue-300 transition">Entrar em contato</a>
        </motion.div>
      </div>
      <div aria-hidden="true" className="absolute bottom-0 left-0 w-full h-36 bg-gradient-to-b from-transparent to-slate-900 pointer-events-none" />
    </section>
  );
}
