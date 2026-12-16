// Seus projetos. Adicione, remova ou edite os itens abaixo.
//  - categories: "health", "data" e/ou "code" (usado nos filtros)
//  - cover: imagem de capa do cartão
//  - link: página do projeto (dentro do site) ou link externo
//  - repo: link do código (GitHub)
window.PROJECTS = [
  {
    title: {
      pt: "O custo das internações evitáveis no SUS em Pernambuco (2015–2025)",
      en: "The Cost of Avoidable SUS Hospitalizations in Pernambuco (2015–2025)"
    },
    description: {
      pt: "6,4 milhões de internações do DATASUS analisadas com Python, SQL, R e Power BI, com os custos corrigidos pela inflação.",
      en: "6.4 million DATASUS hospitalizations analyzed with Python, SQL, R and Power BI, with costs adjusted for inflation."
    },
    categories: ["health", "data", "code"],
    stack: ["Python", "SQL (DuckDB)", "R", "Power BI"],
    cover: "assets/projetos/custos-icsap/capa.webp",
    coverAlt: {
      pt: "Painel no Power BI com o custo das internações evitáveis em Pernambuco",
      en: "Power BI dashboard with the cost of avoidable hospitalizations in Pernambuco"
    },
    link: "projetos/custos-icsap.html",
    repo: "https://github.com/pedrosxlala-bit/sus-avoidable-hospitalization-costs-pe"
  },
  {
    title: {
      pt: "Taxas de internação no SUS na Região Metropolitana do Recife (2025)",
      en: "SUS Hospitalization Rates – Recife Metropolitan Region (2025)"
    },
    description: {
      pt: "Análise de dados públicos do DATASUS e do IBGE em Python, com painel interativo no Power BI e mapa por município.",
      en: "Public health data from DATASUS and IBGE analyzed in Python, with an interactive Power BI dashboard and a municipality map."
    },
    categories: ["health", "data", "code"],
    stack: ["Python", "pandas", "Power BI", "DAX"],
    cover: "assets/projetos/internacoes-rmr/capa.webp",
    coverAlt: {
      pt: "Painel no Power BI com mapa e ranking das taxas de internação por município",
      en: "Power BI dashboard with a map and ranking of hospitalization rates by municipality"
    },
    link: "projetos/internacoes-rmr.html",
    repo: "https://github.com/pedrosxlala-bit/sus-hospitalization-rates-rmr"
  }
];
