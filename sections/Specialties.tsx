import FadeIn from "../components/FadeIn";

export default function Specialties() {
  return (
    <section
      id="especialidades"
      className="py-24 px-6 bg-slate-900 border-t border-slate-800"
    >
      <FadeIn>
        <div className="max-w-6xl mx-auto">

          <h2 className="text-3xl md:text-4xl text-white font-bold text-center mb-16">
            Especialidades
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="group relative p-6 rounded-xl bg-slate-950 border border-slate-800 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.2)]">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">
                Dados & Analytics
              </h3>
              <p className="text-slate-200">
                Exploração, interpretação e visualização de dados voltadas à geração de insights, organização da informação e apoio à tomada de decisão.
              </p>
            </div>

            <div className="group relative p-6 rounded-xl bg-slate-950 border border-slate-800 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.2)]">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">
                Desenvolvimento Web & Aplicações
              </h3>
              <p className="text-slate-200">
                Desenvolvimento de aplicações e interfaces digitais utilizando tecnologias modernas, com foco em clareza visual, organização da informação e experiência do usuário.
              </p>
            </div>

            <div className="group relative p-6 rounded-xl bg-slate-950 border border-slate-800 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.2)]">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">
                UX/UI & Experiência Digital
              </h3>
              <p className="text-slate-200">
                Aplicação prática de princípios de usabilidade, arquitetura da informação e estruturação de experiências digitais mais claras e intuitivas.
              </p>
            </div>

            <div className="group relative p-6 rounded-xl bg-slate-950 border border-slate-800 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.2)]">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">
                Dashboards & Visualização
              </h3>
              <p className="text-slate-200">
                Construção de dashboards e visualizações voltadas à análise de dados, organização de indicadores e geração de informações para apoio à decisão.
              </p>
            </div>

          </div>
        </div>
      </FadeIn>
    </section>
  );
}
