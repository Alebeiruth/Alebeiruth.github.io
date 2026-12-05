# PORTFOLIO_SPEC.md — Especificação de Arquitetura, Design e Conteúdo

## 1. Objetivo e Posicionamento
Refatorar/construir a landing page de portfólio de **Alexandre Beiruth**, posicionado exclusivamente como **Engenheiro de Software Especialista em IA** (Sistemas Multi-Agentes, RAG, MCP, Edge AI, Visão Computacional e Arquitetura Backend).

O site deve ser **bilíngue (PT-BR / EN)** com alternância instantânea no topo, voltado tanto para processos seletivos remotos internacionais quanto para clientes e líderes técnicos no Brasil.

---

## 2. Síntese dos Benchmarks (Referências de UX/UI)
A interface deve combinar três padrões validados:
1. **Esqueleto de 2 Colunas (ref. Brittany Chiang):**
   - **Desktop (`lg:`):** Coluna esquerda fixa (`sticky top-0 h-screen w-[40%]`) com Nome, Título, Pitch de 1 linha, Menu de navegação com ScrollSpy (`Sobre`, `Profissional`, `Acadêmico`, `Pessoal`), seletor `PT | EN` e links sociais (GitHub, LinkedIn, Email). Coluna direita rolável (`w-[60%]`) com o conteúdo detalhado.
   - **Mobile:** Cabeçalho compacto no topo e seções empilhadas verticalmente com espaçamento generoso.
2. **Cards Orientados a Produto e Prova Visual (ref. Arshin Jain):**
   - Cada projeto/entrega é apresentado em um card limpo contendo: thumbnail padronizado (`16:10`), título, contexto/organização, resumo técnico objetivo (máx. 3 linhas), selo de métrica/impacto e pílulas de tecnologias.
3. **Sobriedade Editorial e Credibilidade Científica (ref. Emily Tagtow):**
   - Tipografia de alta legibilidade (`Inter` para texto + `JetBrains Mono` para tags técnicas, datas e DOIs), ausência de animações pesadas/3D desnecessárias e tratamento respeitoso à pesquisa acadêmica publicada.

---

## 3. Design System & Paleta de Cores
- **Tema:** Dark Mode técnico de alto contraste (inspirado em interfaces de engenharia).
- **Fundo Principal:** `#0B1120` (Slate 950)
- **Superfície dos Cards:** `#111827` (Gray 900) com borda `#1E293B` (Slate 800) e hover `#1E293B/60` com borda `#38BDF8/40`
- **Texto Primário:** `#F8FAFC` (Slate 50)
- **Texto Secundário:** `#94A3B8` (Slate 400)
- **Cor de Destaque (Accent):** `#38BDF8` (Sky 400) para estados ativos, links e indicadores de navegação
- **Selo de Impacto/Métrica:** `#10B981` (Emerald 500) em badge sutil (`bg-emerald-500/10 text-emerald-400 border-emerald-500/20`)

---

## 4. Diretrizes de Padronização Visual dos Ativos (PNG / JPEG)
Os ativos disponíveis possuem formatos heterogêneos (prints de sistemas web, fotos reais, logos e emblemas). Para evitar aparência de colagem desorganizada, todos os thumbnails devem usar um componente `<ProjectThumbnail />` com proporção fixa **`aspect-[16/10]`**, bordas arredondadas (`rounded-lg`), `overflow-hidden` e borda interna `border-slate-800`, aplicando 4 modos de renderização conforme o tipo de arquivo:

1. **`mode="screenshot"`** (Telas de sistemas: GATE, Sab.IA, Senai Ostenta, fluxos n8n):
   - Imagem ocupa 100% do contêiner (`w-full h-full object-cover object-top`).
   - Adicionar uma barra superior minimalista estilo janela de navegador (`h-5 bg-slate-900/90 border-b border-slate-800 px-2.5 flex items-center gap-1.5` com 3 pontos discretos) para dar acabamento uniforme aos prints.
2. **`mode="photo"`** (Fotos reais: Projeto de TCC em destaque, Robô Sumô):
   - Imagem ocupa 100% do contêiner (`w-full h-full object-cover object-center`) com leve vinheta sutil nas bordas para integrar ao card escuro.
3. **`mode="logo"`** (Logos/Emblemas: Startup de Visão Computacional, Emblema da Equipe de Robótica):
   - Fundo estilizado com gradiente radial escuro (`bg-[radial-gradient(circle_at_center,#1E293B_0%,#0B1120_100%)]`).
   - Imagem centralizada com respiro obrigatório (`p-6 w-full h-full object-contain`), garantindo que logos transparentes ou quadrados não fiquem esticados nem cortados.
4. **`mode="academic-paper"`** (Publicação IEEE ICMLA 2024):
   - Card tipográfico editorial (sem necessidade de print), exibindo selo `IEEE ICMLA 2024`, código `DOI: 10.1109/ICMLA61862.2024.00141` em fonte monoespaçada e visualização abstrata minimalista em SVG de ondas/grafo.

### Estrutura de Pastas Esperada em `/public/assets/`
- `/public/assets/pro-gate.png` (Telas do portal GATE — GHFLY)
- `/public/assets/pro-sabia.png` (Tela do Sab.IA — Sistema FIEP / IEL-PR)
- `/public/assets/pro-ostenta.png` (Tela da campanha Senai Ostenta — SENAI-PR)
- `/public/assets/pro-cv-startup.png` (Logo da startup de Visão Computacional)
- `/public/assets/pro-n8n.png` (Print de fluxo de automação n8n)
- `/public/assets/acad-tcc.jpg` (Foto do TCC selecionado para galeria de destaque PUCPR 2025/2)
- `/public/assets/acad-robotica-logo.png` (Emblema da Equipe de Robótica PUCPR)
- `/public/assets/acad-robo-sumo.jpg` (Foto/render do Robô Sumô)
- `/public/assets/pers-roots-ia.png` (Visual/protótipo Roots.IA — Edge AI)
- `/public/assets/pers-arqui-ia.png` (Visual/interface Arqui-IA — Inteligência Urbana)

*(Nota: Caso algum arquivo na pasta ainda tenha outro nome, mapear no arquivo de dados `src/data/portfolio.ts` e configurar fallback elegante caso a imagem ainda não esteja presente.)*

---

## 5. Conteúdo e Copy Bilíngue (PT-BR / EN)

### 5.1. Coluna Fixa (Sidebar) & Seção Sobre
- **Nome:** Alexandre Beiruth
- **Role (PT):** Engenheiro de Software Especialista em IA
- **Role (EN):** AI Software Engineer
- **Tagline (PT):** Sistemas Multi-Agentes, RAG, MCP e Edge AI — da arquitetura do MVP à produção.
- **Tagline (EN):** Multi-Agent Systems, RAG, MCP & Edge AI — from MVP architecture to production.
- **Links:**
  - GitHub: `https://github.com/Alebeiruth`
  - LinkedIn: *(manter link existente ou placeholder configurável em `src/data/portfolio.ts`)*

**Texto "Sobre" (PT):**
> Projeto e coloco em produção sistemas de IA generativa, pipelines RAG e arquiteturas multi-agentes conectadas via Model Context Protocol (MCP) — da validação técnica ao deploy escalável em nuvem ou na borda (Edge AI).
>
> Minha base combina **Ciência da Computação** (graduado com Honras Acadêmicas na PUCPR), **Especialização em Inteligência Artificial** (UTFPR) e vivência prévia de 8 anos em **Arquitetura e Urbanismo**. Essa formação híbrida orienta a forma como estruturo software: desenho sistemas resilientes, observáveis e pensados para resolver problemas reais de negócio e engenharia.
>
> No dia a dia, trabalho principalmente com **Python (FastAPI), Node.js/TypeScript, LangGraph, MCP, bancos vetoriais, Docker e AWS**, além de pesquisa aplicada em visão computacional e inferência embarcada.

**Texto "About" (EN):**
> I design and ship production generative AI systems, RAG pipelines, and multi-agent architectures connected via Model Context Protocol (MCP) — from technical validation to scalable cloud and Edge AI deployments.
>
> My background combines **Computer Science** (graduated with Academic Honors from PUCPR), a **Graduate Specialization in Artificial Intelligence** (UTFPR), and 8 years of prior experience in **Architecture & Urbanism**. This hybrid foundation shapes how I engineer software: building resilient, observable systems tailored to real business and physical-world constraints.
>
> My core stack centers on **Python (FastAPI), Node.js/TypeScript, LangGraph, MCP, vector databases, Docker, and AWS**, alongside applied research in computer vision and embedded inference.

---

### 5.2. Pilar 1 — Profissional (`id="profissional"`)
Foco: Sistemas entregues em empresas, impacto comercial, arquitetura full-stack e automação.

1. **Portal GATE — Plataforma Multi-Cliente de Agentes de IA**
   - **Organização:** GHFLY · 2026
   - **Ativo:** `/assets/pro-gate.png` (`mode="screenshot"`)
   - **Descrição (PT):** Arquitetura e desenvolvimento full-stack de plataforma proprietária de IA para múltiplos clientes, orquestrando agentes autônomos e integrações externas via MCP (incluindo Gupy e Google Search Console).
   - **Descrição (EN):** Full-stack architecture and development of a multi-tenant proprietary AI platform, orchestrating autonomous agents and external tool integrations via MCP (including Gupy and Google Search Console).
   - **Métrica (PT/EN):** Arquitetura Multi-Tenant & MCP em Produção
   - **Stack:** `Python`, `FastAPI`, `React`, `Next.js`, `LangGraph`, `MCP`, `PostgreSQL`

2. **Sab.IA — Plataforma de Transcrição e Insights em Tempo Real**
   - **Organização:** Sistema FIEP / IEL-PR · 2025
   - **Ativo:** `/assets/pro-sabia.png` (`mode="screenshot"`)
   - **URL Externa:** `https://sabia.sistemafiep.org.br/login`
   - **Descrição (PT):** Backend de processamento de áudio em tempo real utilizando Whisper para speech-to-text e LLMs para extração estruturada de insights estratégicos durante eventos corporativos e industriais.
   - **Descrição (EN):** Real-time audio processing backend leveraging Whisper for speech-to-text and LLMs for structured strategic insight generation during corporate and industrial events.
   - **Métrica (PT/EN):** Speech-to-Text & Síntese em Tempo Real
   - **Stack:** `Python`, `Whisper`, `OpenAI API`, `FastAPI`, `RAG`, `Docker`

3. **Senai Ostenta — IA Conversacional de Alta Escala**
   - **Organização:** SENAI-PR / Sistema FIEP · 2025–2026
   - **Ativo:** `/assets/pro-ostenta.png` (`mode="screenshot"`)
   - **URL Externa:** `https://novo.senaipr.org.br/pt/ostenta`
   - **Descrição (PT):** Engenharia de personas conversacionais e fluxos de atendimento automatizado integrados a campanhas multicanal, conectando engajamento digital à qualificação comercial.
   - **Descrição (EN):** Conversational AI persona engineering and automated engagement flows integrated into omnichannel campaigns, bridging digital marketing and lead qualification.
   - **Métrica (PT):** 24.081 leads gerados · Grand Prix Prêmio Colunistas Sul
   - **Métrica (EN):** 24,081 leads generated · Grand Prix Colunistas Sul Award
   - **Stack:** `Python`, `LangChain`, `LLMs`, `Pydantic`, `Pytest`, `REST APIs`

4. **Sistemas de Visão Computacional Aplicada**
   - **Organização:** Startup de Visão Computacional (Consultoria / Engenharia de IA)
   - **Ativo:** `/assets/pro-cv-startup.png` (`mode="logo"`)
   - **Descrição (PT):** Desenvolvimento e otimização de pipelines de detecção e rastreamento de objetos em vídeo com redes neurais convolucionais para monitoramento automatizado e análise visual.
   - **Descrição (EN):** Development and optimization of real-time video object detection and tracking pipelines using convolutional neural networks for automated visual monitoring.
   - **Métrica (PT/EN):** Inferência Visual em Tempo Real
   - **Stack:** `Python`, `YOLOv8`, `OpenCV`, `PyTorch`, `Docker`

5. **Orquestração de Workflows & Automação Inteligente**
   - **Organização:** Projetos Corporativos & Integrações B2B
   - **Ativo:** `/assets/pro-n8n.png` (`mode="screenshot"`)
   - **Descrição (PT):** Desenho de pipelines orientados a eventos conectando CRMs, APIs internas, webhooks e agentes de LLM para automatizar triagem operacional, enriquecimento de dados e rotinas de negócios.
   - **Descrição (EN):** Event-driven workflow pipelines connecting CRMs, internal APIs, webhooks, and LLM agents to automate operational triage, data enrichment, and business routines.
   - **Métrica (PT/EN):** Automação End-to-End com LLMs & APIs
   - **Stack:** `n8n`, `Webhooks`, `Node.js`, `LLM APIs`, `PostgreSQL`

---

### 5.3. Pilar 2 — Acadêmico (`id="academico"`)
Foco: Rigor científico, pesquisa publicada, visão computacional e engenharia embarcada.

1. **Reconhecimento de Expressões Faciais em Tempo Real (TCC Destaque)**
   - **Instituição:** Pontifícia Universidade Católica do Paraná (PUCPR) · 2025/2
   - **Ativo:** `/assets/acad-tcc.jpg` (`mode="photo"`)
   - **Descrição (PT):** Estudo comparativo de arquiteturas Deep Learning para reconhecimento de expressões faciais sob condições de análise em tempo real e *Cross-Dataset Drift*.
   - **Descrição (EN):** Comparative analysis of Deep Learning architectures for facial expression recognition under real-time inference and Cross-Dataset Drift constraints.
   - **Métrica (PT):** Selecionado para Galeria de Destaque BCC 2025/2 · Nota acima de 9.0
   - **Métrica (EN):** Selected for CS Project Showcase 2025/2 · Grade above 9.0/10
   - **Stack:** `PyTorch`, `Deep Learning`, `Computer Vision`, `OpenCV`, `Python`

2. **Publicação Internacional — IEEE ICMLA 2024**
   - **Instituição:** CISIA / HOTMILK (PUCPR) em parceria com ExxonMobil · 2024
   - **Ativo:** `mode="academic-paper"` (`DOI: 10.1109/ICMLA61862.2024.00141`)
   - **Descrição (PT):** Artigo revisado por pares (*"Fuels Demand Forecasting: Identifying Leading Feature Sets, Prediction Strategy, and Regressors"*) apresentado na 23ª IEEE International Conference on Machine Learning and Applications.
   - **Descrição (EN):** Peer-reviewed paper (*"Fuels Demand Forecasting: Identifying Leading Feature Sets, Prediction Strategy, and Regressors"*) published at the 23rd IEEE International Conference on Machine Learning and Applications.
   - **Métrica (PT/EN):** Publicação Peer-Reviewed · IEEE ICMLA 2024
   - **Stack:** `Machine Learning`, `Feature Engineering`, `Scikit-Learn`, `Python`, `Research`

3. **Equipe de Robótica PUCPR & Robô Sumô Autônomo**
   - **Instituição:** Equipe de Robótica PUCPR
   - **Ativo Primário:** `/assets/acad-robo-sumo.jpg` (`mode="photo"`) + Badge com `/assets/acad-robotica-logo.png` (`mode="logo"`)
   - **Descrição (PT):** Projeto e programação de robôs autônomos de sumô e seguidores de linha, integrando leitura de sensores, controle embarcado de baixa latência e arquitetura de decisão em tempo real.
   - **Descrição (EN):** Design and embedded programming of autonomous sumo and line-following robots, integrating sensor fusion, low-latency motor control, and real-time decision logic.
   - **Métrica (PT/EN):** Sistemas Embarcados & Robótica Competitiva
   - **Stack:** `C/C++`, `ROS`, `Arduino`, `Embedded Systems`, `Sensors`

---

### 5.4. Pilar 3 — Pessoal & Produtos Autorais (`id="pessoal"`)
Foco: Execução 0-to-1 como fundador/criador, Edge AI e aplicações que unem IA à bagagem em Arquitetura.

1. **Roots.IA — Monitoramento Ambiental e Alerta de Enchentes via Edge AI**
   - **Papel:** Co-fundador & Engenheiro de IA · 2026
   - **Ativo:** `/assets/pers-roots-ia.png` (`mode="photo"`)
   - **Descrição (PT):** Sistema de alerta antecipado de desastres ambientais operando 100% offline na borda, combinando sensores ESP32, comunicação LoRa e LLMs locais via Ollama em Raspberry Pi 4 com acelerador Hailo.
   - **Descrição (EN):** Early-warning flood and environmental disaster system running 100% offline at the edge, combining ESP32 sensors, LoRa mesh communication, and local LLMs via Ollama on Raspberry Pi 4 with Hailo AI accelerator.
   - **Métrica (PT):** Top 8 Startups do Brasil — Hult Prize 2026 (entre 18.000+ equipes globais)
   - **Métrica (EN):** Top 8 Startups in Brazil — Hult Prize 2026 (out of 18,000+ global teams)
   - **Stack:** `Edge AI`, `Ollama`, `Raspberry Pi 4`, `Hailo`, `ESP32`, `LoRa`, `Python`

2. **Arqui-IA — Inteligência Normativa para Arquitetura e Urbanismo**
   - **Papel:** Criador & Arquiteto de Software · 2025–2026
   - **Ativo:** `/assets/pers-arqui-ia.png` (`mode="screenshot"`)
   - **Descrição (PT):** Plataforma SaaS que estrutura o Plano Diretor e o Código de Obras de Curitiba para consultas urbanísticas automatizadas e geração de memoriais descritivos com rastreabilidade de artigos.
   - **Descrição (EN):** SaaS platform that parses Curitiba's Municipal Master Plan and Building Code for automated urban-law queries and traceable architectural specification drafts.
   - **Métrica (PT/EN):** RAG Jurídico-Urbanístico & Parsing Estruturado
   - **Stack:** `Python`, `Docling`, `PostgreSQL (JSONB)`, `bge-m3`, `RAG`, `FastAPI`

---

## 6. Requisitos Técnicos de Implementação
- **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS (ou adaptar a stack já existente no repositório mantendo a mesma fidelidade visual).
- **Internacionalização:** Estado global leve (`Context` ou `useState` com persistência em `localStorage`) alternando instantaneamente entre `PT` e `EN` sem recarregar a página.
- **Acessibilidade e Performance:** Uso de tags semânticas (`<aside>`, `<main>`, `<section>`, `<article>`), atributos `alt` descritivos em todas as imagens e lazy loading para cards abaixo da dobra.
