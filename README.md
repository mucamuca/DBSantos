# ⚪⚫ Dashboard Santos FC — Ciclo 2023/2024/2025

Dashboard analítico interativo do Santos FC cobrindo três temporadas completas: da queda histórica em 2023, passando pelo título da Série B em 2024, até a reconstrução na Série A em 2025.

![HTML](https://img.shields.io/badge/HTML-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white)

---

## Apresentação

![Visão geral do dashboard do Santos FC](img/apresentacao/dashboard-geral.png)

![Modal do elenco profissional](img/apresentacao/elenco-profissional.png)

---

## Sobre o Projeto

Projeto pessoal feito por hobby, inspirado em um dashboard semelhante que vi no LinkedIn. A ideia foi reunir **170 partidas** em 3 temporadas e transformar os dados brutos em uma narrativa visual completa sobre o ciclo recente do Santos.

O painel tem dimensão fixa de 1600×900px e se adapta automaticamente a qualquer tela via escala proporcional.

## Funcionalidades

- **Filtros por temporada** — abas para 2023, 2024, 2025 e "Todos" (ciclo completo)
- **8 KPI Cards** — jogos, vitórias, empates, derrotas, gols marcados/sofridos, saldo e aproveitamento
- **Aproveitamento por competição** — Série A, Série B, Paulistão, Copa do Brasil, Sul-Americana
- **Evolução do aproveitamento** — gráfico de linha jogo a jogo com as 3 temporadas sobrepostas
- **Mandante × Visitante** — comparativo casa/fora com percentuais
- **Campanha na Vila** — desempenho detalhado como mandante na Vila Belmiro
- **Artilheiros do ciclo** — top scorers com foto e contagem de gols
- **Melhores e piores resultados** — destaques positivos e negativos de cada temporada
- **Carrascos** — adversários com mais vitórias contra o Santos no período
- **Modal de Elenco** — plantel atual com fotos oficiais organizadas por posição (Goleiros, Defensores, Meias, Atacantes)

## Números do Ciclo

| | 2023 | 2024 | 2025 | Ciclo |
|---|---|---|---|---|
| **Jogos** | 62 | 54 | 54 | 170 |
| **Aproveitamento** | 40,9% | 61,7% | 43,2% | 48,2% |
| **Vitórias** | 21 | 30 | 16 | 67 |
| **Gols marcados** | 75 | 82 | 55 | 212 |
| **Gols sofridos** | 72 | 48 | 80 | 200 |

**Artilheiro do ciclo:** Guilherme — 26 gols

## Como Rodar

### Versão separada (desenvolvimento)

Precisa de um servidor local porque carrega CSS, JS e imagens por caminho relativo.

```bash
cd santos
python -m http.server 8777
```

Abrir no navegador: `http://localhost:8777`

## Estrutura do Projeto

```
santos/
├── index.html                  # Página principal
├── css/
│   └── painel.css              # Estilos do dashboard
├── js/
│   ├── dados.js                # Dados (170 jogos), metadados, fotos, elenco
│   └── painel.js               # Lógica de renderização, filtros, modal
├── img/
│   ├── brasao.png              # Escudo do Santos
│   ├── vila.jpg                # Foto da Vila Belmiro
│   ├── jogadores/              # Fotos dos artilheiros (11 arquivos)
│   └── elenco/                 # Fotos do elenco atual (33 arquivos)
└── dados/
    ├── santos_2023_jogos.csv   # Jogos de 2023
    ├── santos_2024_jogos.csv   # Jogos de 2024
    ├── santos_2025_jogos.csv   # Jogos de 2025
    └── santos_2023_2025_jogos.csv  # Consolidado
```

## Fontes de Dados

Os dados de partidas foram coletados e cruzados a partir de:

- [oGol](https://www.ogol.com.br)
- [Zerozero](https://www.zerozero.pt)
- [Wikipedia](https://pt.wikipedia.org)
- [CBF](https://www.cbf.com.br) / [FPF](https://futebolpaulista.com.br)
- [ESPN](https://www.espn.com.br)
- [Sofascore](https://www.sofascore.com)

As fotos do elenco atual foram obtidas via API pública do site oficial do [Santos FC](https://www.santosfc.com.br).

## Tecnologias

- **Python** — coleta, tratamento e organização dos dados; processamento de imagens (Pillow)
- **HTML / CSS / JS** — construção do dashboard, sem frameworks externos
- **Web Scraping** — extração de dados e imagens das fontes listadas

## Licença

Este projeto é de uso pessoal e educacional. As imagens dos jogadores e do escudo pertencem aos seus respectivos detentores de direitos.

---

**Autor:** Murilo Roque — [@murilotroque](https://github.com/murilotroque)
