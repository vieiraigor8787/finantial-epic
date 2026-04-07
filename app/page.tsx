import { dashboardSummary, recentTransactions, topCategories } from "@/lib/mock-data";

const navItems = [
  "Dashboard",
  "Lancamentos",
  "Meses",
  "Categorias",
  "Relatorios",
  "Configuracoes"
];

function panelClasses(extra = "") {
  return `rounded-[28px] border border-[color:var(--line)] bg-[color:var(--panel)] shadow-[0_20px_50px_rgba(51,35,15,0.08)] backdrop-blur-xl ${extra}`;
}

export default function Home() {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="border-b border-[color:var(--line)] bg-[rgba(255,248,239,0.72)] px-6 py-8 backdrop-blur-2xl lg:border-r lg:border-b-0">
        <div className="mb-8">
          <p className="mb-2 text-[0.82rem] uppercase tracking-[0.14em] text-[color:var(--accent)]">
            Épico Finanças
          </p>
          <h1 className="text-[2rem] leading-none font-semibold">Atlas Cashflow</h1>
          <p className="mt-3 max-w-[18rem] text-[0.95rem] leading-7 text-[color:var(--muted)]">
            Um painel pensado para transformar sua planilha financeira em um produto claro,
            bonito e pronto para crescer.
          </p>
        </div>

        <nav className="grid gap-2.5" aria-label="Main navigation">
          {navItems.map((item, index) => (
            <a
              key={item}
              className={[
                "rounded-[18px] border px-4 py-3.5 text-[color:var(--muted)] transition duration-150",
                index === 0
                  ? "translate-x-1 border-[color:var(--line)] bg-[color:var(--panel)] text-[color:var(--text)]"
                  : "border-transparent hover:translate-x-1 hover:border-[color:var(--line)] hover:bg-[color:var(--panel)] hover:text-[color:var(--text)]"
              ].join(" ")}
              href="#"
            >
              {item}
            </a>
          ))}
        </nav>

        <section className={`${panelClasses("mt-7 p-[18px]")}`}>
          <h3 className="text-lg font-semibold">Próximo foco</h3>
          <p className="mt-2.5 leading-7 text-[color:var(--muted)]">
            Integrar autenticação, persistir lançamentos reais e conectar o fechamento mensal ao
            banco.
          </p>
        </section>
      </aside>

      <main className="px-4 py-6 sm:px-6 sm:py-8">
        <section className="mb-6 grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
          <div className={panelClasses("p-7")}>
            <p className="mb-2 text-[0.82rem] uppercase tracking-[0.14em] text-[color:var(--accent)]">
              Visão geral
            </p>
            <h1 className="max-w-[12ch] text-[clamp(2.4rem,5vw,4.8rem)] leading-[0.95] font-semibold">
              Controle financeiro com cara de produto.
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-[color:var(--muted)]">
              Esta primeira versão já nasce com a estrutura principal do SaaS: dashboard, menu
              lateral, resumo mensal, categorias e lançamentos recentes. A próxima etapa é ligar
              isso ao Supabase e ao Drizzle para sair do mock e entrar em produção.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button className="cursor-pointer rounded-full bg-[color:var(--brand)] px-[18px] py-3 text-white transition hover:brightness-110">
                Novo lançamento
              </button>
              <button className="cursor-pointer rounded-full bg-[color:var(--brand-soft)] px-[18px] py-3 text-[color:var(--text)] transition hover:brightness-95">
                Criar categoria
              </button>
            </div>
          </div>

          <div className={panelClasses("grid content-start gap-3.5 p-7")}>
            <span className="text-[0.92rem] uppercase tracking-[0.08em] text-[color:var(--muted)]">
              Saldo atual
            </span>
            <strong className="text-[clamp(2.2rem,5vw,4rem)] leading-none font-semibold">
              R$ 3.482,90
            </strong>
            <span className="w-fit rounded-full bg-[#dcfce7] px-3 py-2 text-[#0f5132]">
              +12,4% vs mês anterior
            </span>
            <p className="leading-7 text-[color:var(--muted)]">
              O saldo considera entradas, saídas e a continuidade mensal inspirada na lógica da
              planilha original.
            </p>
          </div>
        </section>

        <section className="grid gap-5 xl:grid-cols-12">
          <article className={`${panelClasses("p-6")} xl:col-span-4`}>
            <h2 className="text-xl font-semibold">Resumo do mês</h2>
            <div className="mt-[18px] grid gap-3.5">
              {dashboardSummary.map((item, index) => (
                <div
                  key={item.label}
                  className={[
                    "flex items-center justify-between gap-3",
                    index === 0 ? "" : "border-t border-[color:var(--line)] pt-3.5"
                  ].join(" ")}
                >
                  <div>
                    <strong>{item.label}</strong>
                    <p className="text-[color:var(--muted)]">{item.description}</p>
                  </div>
                  <strong
                    className={
                      item.tone === "expense"
                        ? "text-[color:var(--danger)]"
                        : "text-[color:var(--brand)]"
                    }
                  >
                    {item.value}
                  </strong>
                </div>
              ))}
            </div>
          </article>

          <article className={`${panelClasses("p-6")} xl:col-span-8`}>
            <h2 className="text-xl font-semibold">Lançamentos recentes</h2>
            <div className="mt-[18px] grid gap-3.5">
              {recentTransactions.map((transaction, index) => (
                <div
                  key={transaction.id}
                  className={[
                    "flex items-center justify-between gap-3",
                    index === 0 ? "" : "border-t border-[color:var(--line)] pt-3.5"
                  ].join(" ")}
                >
                  <div className="grid gap-1">
                    <strong>{transaction.title}</strong>
                    <p className="text-[color:var(--muted)]">
                      {transaction.category} • {transaction.date}
                    </p>
                  </div>
                  <strong
                    className={
                      transaction.type === "expense"
                        ? "text-[color:var(--danger)]"
                        : "text-[color:var(--brand)]"
                    }
                  >
                    {transaction.amount}
                  </strong>
                </div>
              ))}
            </div>
          </article>

          <article className={`${panelClasses("p-6")} xl:col-span-5`}>
            <h3 className="text-xl font-semibold">Categorias mais usadas</h3>
            <div className="mt-[18px] grid gap-3.5">
              {topCategories.map((category, index) => (
                <div
                  key={category.name}
                  className={[
                    "flex items-center justify-between gap-3",
                    index === 0 ? "" : "border-t border-[color:var(--line)] pt-3.5"
                  ].join(" ")}
                >
                  <div className="grid gap-1">
                    <strong>{category.name}</strong>
                    <p className="text-[color:var(--muted)]">{category.count} lançamentos</p>
                  </div>
                  <span className="w-fit rounded-full bg-[#efe6d6] px-2.5 py-1.5 text-sm">
                    {category.total}
                  </span>
                </div>
              ))}
            </div>
          </article>

          <article className={`${panelClasses("p-6")} xl:col-span-7`}>
            <h3 className="text-xl font-semibold">Arquitetura desta fase</h3>
            <div className="mt-[18px] grid gap-3.5">
              {[
                {
                  label: "Frontend",
                  copy: "Next.js com App Router e uma shell pronta para dashboard.",
                  badge: "Pronto"
                },
                {
                  label: "Dados",
                  copy: "Schema inicial com usuários, meses, categorias e lançamentos.",
                  badge: "Em estrutura"
                },
                {
                  label: "Infra gratuita",
                  copy: "Supabase no banco/auth e Vercel para deploy do app.",
                  badge: "Definido"
                }
              ].map((item, index) => (
                <div
                  key={item.label}
                  className={[
                    "flex items-center justify-between gap-3",
                    index === 0 ? "" : "border-t border-[color:var(--line)] pt-3.5"
                  ].join(" ")}
                >
                  <div>
                    <strong>{item.label}</strong>
                    <p className="text-[color:var(--muted)]">{item.copy}</p>
                  </div>
                  <span className="w-fit rounded-full bg-[#efe6d6] px-2.5 py-1.5 text-sm">
                    {item.badge}
                  </span>
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}
