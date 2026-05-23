import FadeIn from "../components/FadeIn";

export default function Timeline() {
  return (
    <section
      id="jornada"
      className="py-24 px-6 bg-slate-900 border-t border-slate-800"
    >
      <FadeIn>
        <div className="max-w-5xl mx-auto">

          <h2 className="text-3xl md:text-4xl text-white font-bold text-center mb-16">
            Jornada & Formação
          </h2>

          <div className="space-y-10 border-l border-slate-700 pl-8">

            <div>
              <h3 className="text-xl font-semibold text-blue-400">
                Pós-graduação em Gestão de Big Data & Business Analytics

                  <p className="text-sm text-blue-400 font-light-semibold">
                    Senac São Paulo | Em andamento
                  </p>
              </h3>
              <p className="text-slate-300">
                Desenvolvimento de conhecimentos em análise de dados, estatística aplicada e inteligência analítica voltados ao apoio à tomada de decisão.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-blue-400">
                Análise e Desenvolvimento de Sistemas

                  <p className="text-sm text-blue-400 font-light-semibold">
                    FMU — Faculdades Metropolitanas Unidas | 2022 – 2024
                  </p>
              </h3>
              <p className="text-slate-300">
                Formação em desenvolvimento de sistemas, banco de dados, lógica de programação e construção de aplicações.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-blue-400">
                Evolução Contínua
              </h3>
              <p className="text-slate-300">
                Evolução técnica contínua por meio de projetos práticos envolvendo aplicações web, análise de dados, interfaces digitais e organização de sistemas.
              </p>
            </div>

          </div>
        </div>
      </FadeIn>
    </section>
  );
}
