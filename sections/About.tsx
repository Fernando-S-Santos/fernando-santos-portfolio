import FadeIn from "../components/FadeIn";

export default function About() {
  return (
    <section id="sobre" className="py-24 px-6 bg-slate-950 border-t border-slate-800">
      <FadeIn>
        <div className="max-w-5xl mx-auto">
          <p className="text-sm uppercase tracking-[0.2em] text-blue-400 text-center mb-3">Perfil</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center text-white">Dados para decisões melhores</h2>
          <div className="max-w-4xl mx-auto space-y-5 text-justify text-slate-300 text-lg leading-relaxed">
            <p>Sou formado em Análise e Desenvolvimento de Sistemas pela FMU e curso pós-graduação em Gestão de Big Data &amp; Business Analytics pelo Senac São Paulo.</p>
            <p>Meu foco é análise de dados e Business Intelligence: organizar informações, explorar indicadores e comunicar resultados por meio de dashboards claros e úteis para o negócio.</p>
            <p>Nos projetos, reúno conhecimentos de Python, SQL, Excel e visualização de dados. Minha base em desenvolvimento de sistemas também contribui para estruturar soluções e apresentar informações com boa experiência de uso.</p>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
