import FadeIn from "../components/FadeIn";

export default function About() {
  return (
    <section
      id="sobre"
      className="py-24 px-6 bg-slate-950 border-t border-slate-800"
    >
      <FadeIn>
        <div className="max-w-5xl mx-auto">

          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-white">
            Sobre
          </h2>

          <div className="space-y-6 text-slate-200 text-lg leading-relaxed">

            <p>
              Sou formado em Análise e Desenvolvimento de Sistemas e atualmente curso Pós-Graduação em Gestão de Big Data & Business Analytics.
            </p>

            <p>
              Tenho direcionado minha trajetória para o desenvolvimento de soluções digitais orientadas a dados, buscando conectar tecnologia, organização da informação e análise aplicada para apoiar decisões mais estruturadas.
            </p>

            <p>
              Desenvolvo projetos práticos envolvendo aplicações web, dashboards e interfaces digitais, com foco em clareza visual, estrutura da informação e experiência do usuário.
            </p>

            <p>
              Sigo aprofundando conhecimentos em desenvolvimento Front-end, análise de dados, UX/UI e arquitetura de sistemas, fortalecendo minha evolução técnica por meio de estudo contínuo, projetos práticos e construção de soluções aplicadas.
            </p>

          </div>
        </div>
      </FadeIn>
    </section>
  );
}
