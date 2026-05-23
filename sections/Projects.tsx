import FadeIn from "../components/FadeIn";

export default function Projects() {
  return (
    <section
      id="projetos"
      className="py-24 px-6 bg-slate-950 border-t border-slate-800"
    >
      <FadeIn>
        <div className="max-w-6xl mx-auto">

          <h2 className="text-3xl md:text-4xl text-white font-bold text-center mb-16">
            Projetos Destaque
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            <div className="group relative p-6 rounded-xl bg-slate-900 border border-slate-800 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]">
            <h3 className="text-xl font-semibold mb-4 text-blue-400">
              Portal Acadêmico Institucional
            </h3>
            <p className="text-slate-200 mb-4">
              Sistema web desenvolvido para organização e gestão de processos acadêmicos internos, com foco em regras de negócio, estruturação operacional e escalabilidade.
              Arquitetura preparada para futuras implementações de controle de acesso e níveis de usuário.
            </p>
            <p className="text-sm text-slate-400 mb-6">
              React • TypeScript • Tailwind • UX • Estrutura de Dados • Organização de Processos
            </p>

            <div className="flex gap-4">
              <a
                href="https://portal-academico-institucional.vercel.app"
                target="_blank"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition"
              >
                Acessar Aplicação
              </a>

              <a
                href="https://github.com/Fernando-S-Santos/portal-academico-institucional"
                target="_blank"
                className="px-4 py-2 border border-slate-600 text-white rounded-lg text-sm hover:border-blue-400 hover:text-blue-400 transition"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="group relative p-6 rounded-xl bg-slate-900 border border-slate-800 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]">
            <h3 className="text-xl font-semibold mb-4 text-blue-400">
              Global Economic Dashboard
            </h3>
            <p className="text-slate-200 mb-4">
              Dashboard interativo para análise econômica global com 
              comparação de PIB, ranking de países e filtragem dinâmica. 
              Desenvolvido com foco em visualização clara e experiência 
              de navegação do usuário.
            </p>
            <p className="text-sm text-slate-400 mb-6">
              Next.js • TypeScript • Recharts • Tailwind
            </p>

            <div className="flex gap-4">
              <a
                href="https://globaleconomicdashboard.vercel.app/"
                target="_blank"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition"
              >
                Acessar Aplicação
              </a>

              <a
                href="https://github.com/Fernando-S-Santos/global_economic_dashboard"
                target="_blank"
                className="px-4 py-2 border border-slate-600 text-white rounded-lg text-sm hover:border-blue-400 hover:text-blue-400 transition"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="group relative p-6 rounded-xl bg-slate-900 border border-slate-800 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]">
            <h3 className="text-xl font-semibold mb-4 text-blue-400">
              Business KPI Analyzer
            </h3>
            <p className="text-slate-200 mb-4">
              Sistema de monitoramento de KPIs executivos com rastreamento 
              de receita e indicadores de performance, voltado à análise 
              estratégica de negócio.
            </p>
            <p className="text-sm text-slate-400 mb-6">
              Next.js • TypeScript • Chart Visualization • Tailwind
            </p>

            <div className="flex gap-4">
              <a
                href="https://businesskpianalyzer.vercel.app/"
                target="_blank"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition"
              >
                Acessar Aplicação
              </a>

              <a
                href="https://github.com/Fernando-S-Santos/business-kpi-analyzer"
                target="_blank"
                className="px-4 py-2 border border-slate-600 text-white rounded-lg text-sm hover:border-blue-400 hover:text-blue-400 transition"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="group relative p-6 rounded-xl bg-slate-900 border border-slate-800 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]">
            <h3 className="text-xl font-semibold mb-4 text-blue-400">
              Dashboard Analítico Financeiro
            </h3>
            <p className="text-slate-200 mb-4">
              Painel para análise de receitas, despesas e indicadores financeiros,
              com foco em visualização clara e apoio à tomada de decisão baseada em dados.
            </p>
            <p className="text-sm text-slate-400 mb-6">
              React • Recharts • TypeScript
            </p>

            <div className="flex gap-4">
              <a
                href="https://dashboardanaliticofinanceiro.vercel.app/"
                target="_blank"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition"
              >
                Acessar Aplicação
              </a>

              <a
                href="https://github.com/Fernando-S-Santos/dashboard_analitico_financeiro"
                target="_blank"
                className="px-4 py-2 border border-slate-600 text-white rounded-lg text-sm hover:border-blue-400 hover:text-blue-400 transition"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="group relative p-6 rounded-xl bg-slate-900 border border-slate-800 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]">
            <h3 className="text-xl font-semibold mb-4 text-blue-400">
              Sistema de Gestão com Relatórios
            </h3>
            <p className="text-slate-200 mb-4">
              Sistema administrativo com CRUD completo de clientes e pedidos,
              além de relatórios automáticos com cálculo de faturamento e ticket médio.
            </p>
            <p className="text-sm text-slate-400 mb-6">
              Next.js • TypeScript • Context API • Tailwind
            </p>

            <div className="flex gap-4">
              <a
                href="https://sistemagestaorelatorios.vercel.app/"
                target="_blank"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition"
              >
                Acessar Aplicação
              </a>

              <a
                href="https://github.com/Fernando-S-Santos/sistema-gestao-relatorios"
                target="_blank"
                className="px-4 py-2 border border-slate-600 text-white rounded-lg text-sm hover:border-blue-400 hover:text-blue-400 transition"
              >
                GitHub
              </a>
            </div>
          </div>

          </div>
        </div>
      </FadeIn>
    </section>
  );
}
