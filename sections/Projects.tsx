import FadeIn from "../components/FadeIn";

const projects = [
  {
    title: "Dashboard Analítico Financeiro",
    category: "Análise financeira",
    description: "Painel interativo para acompanhar receitas, despesas e indicadores financeiros. Organiza métricas em uma visão visual que facilita a leitura do desempenho.",
    approach: "Foco: indicadores financeiros · comparação de resultados · visualização",
    stack: "React · TypeScript · Recharts",
    app: "https://dashboardanaliticofinanceiro.vercel.app/",
    repo: "https://github.com/Fernando-S-Santos/dashboard_analitico_financeiro",
  },
  {
    title: "Global Economic Dashboard",
    category: "Análise econômica",
    description: "Dashboard interativo para comparar PIB entre países, consultar rankings e explorar os dados com filtros dinâmicos.",
    approach: "Foco: comparação entre países · rankings · exploração interativa",
    stack: "Next.js · TypeScript · Recharts",
    app: "https://globaleconomicdashboard.vercel.app/",
    repo: "https://github.com/Fernando-S-Santos/global_economic_dashboard",
  },
  {
    title: "Business KPI Analyzer",
    category: "Indicadores de negócio",
    description: "Painel de acompanhamento de indicadores empresariais, com atenção a receita, desempenho e leitura de métricas para apoiar decisões.",
    approach: "Foco: KPIs · receita · acompanhamento de desempenho",
    stack: "Next.js · TypeScript · visualização de dados",
    app: "https://businesskpianalyzer.vercel.app/",
    repo: "https://github.com/Fernando-S-Santos/business-kpi-analyzer",
  },
  {
    title: "Sistema de Gestão com Relatórios",
    category: "Dados operacionais",
    description: "Aplicação para organizar clientes e pedidos e gerar relatórios com faturamento e ticket médio a partir dos registros.",
    approach: "Foco: dados operacionais · faturamento · ticket médio",
    stack: "Next.js · TypeScript · Context API",
    app: "https://sistemagestaorelatorios.vercel.app/",
    repo: "https://github.com/Fernando-S-Santos/sistema-gestao-relatorios",
  },
  {
    title: "Portal Acadêmico Institucional",
    category: "Aplicação de negócio",
    description: "Sistema web para organizar processos acadêmicos internos, com estruturação de regras e informações para apoiar rotinas institucionais.",
    approach: "Foco: regras de negócio · organização de processos · estrutura da informação",
    stack: "React · TypeScript · Tailwind CSS",
    app: "https://portal-academico-institucional.vercel.app",
    repo: "https://github.com/Fernando-S-Santos/portal-academico-institucional",
  },
];

export default function Projects() {
  return (
    <section id="projetos" className="py-24 px-6 bg-slate-950 border-t border-slate-800">
      <FadeIn>
        <div className="max-w-6xl mx-auto">
          <p className="text-sm uppercase tracking-[0.2em] text-blue-400 text-center mb-3">Portfólio aplicado</p>
          <h2 className="text-3xl md:text-4xl text-white font-bold text-center mb-4">Projetos em dados e analytics</h2>
          <p className="text-slate-400 text-center max-w-2xl mx-auto mb-14">Cada projeto apresenta um contexto, os indicadores explorados e uma forma visual de navegar pelos resultados.</p>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {projects.map((project) => (
              <article key={project.title} className="flex flex-col p-6 rounded-xl bg-slate-900 border border-slate-800 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/70">
                <span className="text-xs uppercase tracking-wider text-blue-300 mb-3">{project.category}</span>
                <h3 className="text-xl font-semibold mb-3 text-white">{project.title}</h3>
                <p className="text-slate-300 leading-relaxed mb-4">{project.description}</p>
                <p className="text-sm text-slate-400 mb-3">{project.approach}</p>
                <p className="text-xs text-slate-500 mb-6">{project.stack}</p>
                <div className="flex flex-wrap gap-3 mt-auto">
                  <a href={project.app} target="_blank" rel="noreferrer" className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-500 transition">Ver dashboard</a>
                  <a href={project.repo} target="_blank" rel="noreferrer" className="px-4 py-2 border border-slate-600 text-white rounded-lg text-sm hover:border-blue-400 hover:text-blue-300 transition">Ver código</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
