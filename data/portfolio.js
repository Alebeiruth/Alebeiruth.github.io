// Conteúdo do portfólio. Edite aqui para mudar textos, projetos e links.
// Cada texto tem uma versão por idioma: pt (Português BR), en (English US), es (Español ES).
// Modos de thumbnail: "screenshot" | "photo" | "logo" | "academic-paper".

window.PORTFOLIO = {
  profile: {
    name: "Alexandre Beiruth",
    links: {
      github: "https://github.com/Alebeiruth",
      linkedin: "https://www.linkedin.com/in/alexandre-beiruth/",
      email: "alexandrebeyruth@gmail.com"
    },
    role: {
      pt: "Engenheiro de Software & IA",
      en: "Software & AI Engineer",
      es: "Ingeniero de Software e IA"
    },
    languages: {
      pt: "PT (nativo) · ES (C1) · EN (B1)",
      en: "PT (native) · ES (C1) · EN (B1)",
      es: "PT (nativo) · ES (C1) · EN (B1)"
    },
    tagline: {
      pt: "AI Engineer, GenAI, Multiagentes, RAG, MCP, Edge AI e Python Backend — da arquitetura do MVP à produção.",
      en: "AI Engineer, GenAI, Multi-Agent Systems, RAG, MCP, Edge AI & Python Backend — from MVP architecture to production.",
      es: "AI Engineer, GenAI, Multiagentes, RAG, MCP, Edge AI y Backend en Python — de la arquitectura del MVP a producción."
    },
    about: {
      pt: [
        "Projeto e coloco em produção sistemas de IA generativa, pipelines RAG e arquiteturas multi-agentes conectadas via Model Context Protocol (MCP) — da validação técnica ao deploy escalável em nuvem ou na borda (Edge AI).",
        "Minha base combina <strong>Ciência da Computação</strong> (graduado com Honras Acadêmicas na Pontifícia Universidade Católica do Paraná), <strong>Especialização em Inteligência Artificial</strong> (Universidade Tecnológica Federal do Paraná) e vivência prévia de 8 anos em <strong>Arquitetura e Urbanismo</strong>. Essa formação híbrida orienta a forma como estruturo software: desenho sistemas resilientes, observáveis e pensados para resolver problemas reais de negócio e engenharia.",
        "No dia a dia, trabalho principalmente com <strong>Python (FastAPI), Node.js/TypeScript, LangGraph, MCP, bancos vetoriais, Docker e AWS</strong>, além de pesquisa aplicada em visão computacional e inferência embarcada.",
        "Sou <strong>trilíngue</strong>: português do Brasil (nativo), espanhol (C1) e inglês (B1)."
      ],
      en: [
        "I design and ship production generative AI systems, RAG pipelines, and multi-agent architectures connected via Model Context Protocol (MCP) — from technical validation to scalable cloud and Edge AI deployments.",
        "My background combines <strong>Computer Science</strong> (graduated with Academic Honors from the Pontifical Catholic University of Paraná), a <strong>Graduate Specialization in Artificial Intelligence</strong> (Federal University of Technology – Paraná), and 8 years of prior experience in <strong>Architecture &amp; Urbanism</strong>. This hybrid foundation shapes how I engineer software: building resilient, observable systems tailored to real business and physical-world constraints.",
        "My core stack centers on <strong>Python (FastAPI), Node.js/TypeScript, LangGraph, MCP, vector databases, Docker, and AWS</strong>, alongside applied research in computer vision and embedded inference.",
        "I am <strong>trilingual</strong>: Brazilian Portuguese (native), Spanish (C1), and English (B1)."
      ],
      es: [
        "Diseño y llevo a producción sistemas de IA generativa, pipelines RAG y arquitecturas multiagente conectadas mediante Model Context Protocol (MCP) — desde la validación técnica hasta el despliegue escalable en la nube o en el borde (Edge AI).",
        "Mi base combina <strong>Ciencias de la Computación</strong> (graduado con Honores Académicos en la Pontificia Universidad Católica de Paraná), una <strong>Especialización en Inteligencia Artificial</strong> (Universidad Tecnológica Federal de Paraná) y 8 años de experiencia previa en <strong>Arquitectura y Urbanismo</strong>. Esta formación híbrida guía cómo estructuro el software: diseño sistemas resilientes, observables y pensados para resolver problemas reales de negocio e ingeniería.",
        "En el día a día trabajo sobre todo con <strong>Python (FastAPI), Node.js/TypeScript, LangGraph, MCP, bases de datos vectoriales, Docker y AWS</strong>, además de investigación aplicada en visión artificial e inferencia embebida.",
        "Soy <strong>trilingüe</strong>: portugués de Brasil (nativo), español (C1) e inglés (B1)."
      ]
    }
  },

  // Linha do tempo profissional (fonte: currículo).
  experience: [
    {
      org: "GHFLY",
      orgLinks: [{ url: "https://ghfly.com/" }],
      period: { pt: "Set 2026 — atual", en: "Sep 2026 — Present", es: "Sept. 2026 — actualidad" },
      role: { pt: "AI Full Stack Engineer", en: "AI Full Stack Engineer", es: "AI Full Stack Engineer" },
      summary: {
        pt: "Ciclo completo (discovery, especificação, implementação e deploy) da plataforma proprietária de IA, com agentes especialistas encadeados e disparados por eventos, RAG avançado e tool calling. Liderança técnica do GATE V2 multi-cliente, com decisões de arquitetura sobre isolamento de dados, escalabilidade, permissões e latência. Na Murma AI, plataforma de produção criativa de campanhas, atuo na correção de bugs e no estudo do desdobramento de marcas para diferentes mídias.",
        en: "End-to-end engineering (discovery, specification, implementation and deployment) of a proprietary AI platform with chained, event-triggered specialist agents, advanced RAG and tool calling. Technical lead for GATE V2, the multi-tenant version, owning architecture trade-offs on data isolation, scalability, permissions and latency. On Murma AI, a campaign creative production platform, I work on bug fixing and on studying how brand creatives are adapted across media.",
        es: "Ciclo completo (discovery, especificación, implementación y despliegue) de la plataforma de IA propietaria, con agentes especialistas encadenados y activados por eventos, RAG avanzado y tool calling. Liderazgo técnico de GATE V2 multicliente, con decisiones de arquitectura sobre aislamiento de datos, escalabilidad, permisos y latencia. En Murma AI, plataforma de producción creativa de campañas, trabajo en la corrección de errores y en el estudio de la adaptación de marcas a distintos medios."
      },
      stack: ["Python", "FastAPI", "React", "Next.js", "PostgreSQL", "LangGraph", "MCP", "Claude Code"]
    },
    {
      org: { pt: "Federação das Indústrias do Estado do Paraná (FIEP)", en: "Federation of Industries of the State of Paraná (FIEP)", es: "Federación de Industrias del Estado de Paraná (FIEP)" },
      orgLinks: [{ url: "https://novo.sistemafiep.org.br/pt/" }],
      period: { pt: "Jan 2025 — Mai 2026", en: "Jan 2025 — May 2026", es: "Ene. 2025 — May. 2026" },
      role: {
        pt: "Desenvolvedor de Software (Back-end/IA)",
        en: "Software Developer (Back-end/AI)",
        es: "Desarrollador de Software (Back-end/IA)"
      },
      summary: {
        pt: "Sistemas multiagente e assistentes RAG: Expo +Indústria (pico de 159 leads/dia e 76% de conversão em leads qualificados), Sab.IA (+20% na captação de leads) e Ostenta (base técnica da campanha Grand Prix no Colunistas Sul 2025).",
        en: "Multi-agent systems and RAG assistants: Expo +Indústria (peak of 159 leads/day and 76% conversion to qualified leads), Sab.IA (+20% lead capture) and Ostenta (technical backbone of the Grand Prix-winning campaign at Colunistas Sul 2025).",
        es: "Sistemas multiagente y asistentes RAG: Expo +Indústria (pico de 159 leads/día y 76 % de conversión a leads cualificados), Sab.IA (+20 % en captación de leads) y Ostenta (base técnica de la campaña ganadora del Grand Prix en Colunistas Sul 2025)."
      },
      stack: ["Python", "LangChain", "LangGraph", "LangSmith", "ChromaDB", "Pinecone", "MCP", "Azure"]
    },
    {
      org: { pt: "Centro Integrado de Soluções de Inteligência Artificial (CISIA) – HOTMILK", en: "Integrated Center for Artificial Intelligence Solutions (CISIA) – HOTMILK", es: "Centro Integrado de Soluciones de Inteligencia Artificial (CISIA) – HOTMILK" },
      orgLinks: [{ url: "https://hotmilk.pucpr.br/pdi/cisia/" }],
      period: { pt: "Mar 2024 — Jan 2025", en: "Mar 2024 — Jan 2025", es: "Mar. 2024 — Ene. 2025" },
      role: { pt: "Engenheiro de Machine Learning", en: "Machine Learning Engineer", es: "Ingeniero de Machine Learning" },
      summary: {
        pt: "Modelos preditivos baseados em árvores (XGBoost, LightGBM) para previsão de demanda de combustíveis, com foco em engenharia de features e desempenho de inferência. O trabalho resultou no artigo publicado na IEEE ICMLA 2024.",
        en: "Tree-based predictive models (XGBoost, LightGBM) for fuel demand forecasting, focused on feature engineering and inference performance. The work led to a paper published at IEEE ICMLA 2024.",
        es: "Modelos predictivos basados en árboles (XGBoost, LightGBM) para prever la demanda de combustibles, con foco en ingeniería de características y rendimiento de inferencia. El trabajo dio lugar al artículo publicado en IEEE ICMLA 2024."
      },
      stack: ["Python", "XGBoost", "LightGBM", "Pandas", "NumPy"]
    },
    {
      org: "COE Analytics & Sitrava & FinTech",
      // match = trecho do nome que vira link (sem match, o nome inteiro vira link).
      orgLinks: [
        { match: "COE Analytics", url: "https://www.linkedin.com/company/coeanalytics/" },
        { match: "Sitrava", url: "https://empreendedorismo.pucpr.br/projeto/sitrava/" }
      ],
      period: { pt: "Set 2023 — Mar 2024", en: "Sep 2023 — Mar 2024", es: "Sept. 2023 — Mar. 2024" },
      role: { pt: "Engenheiro de Machine Learning & IA", en: "Machine Learning & AI Engineer", es: "Ingeniero de Machine Learning e IA" },
      summary: {
        pt: "Visão computacional na Sitrava (dataset próprio e modelo YOLOv8 com baseline de 64% de precisão na detecção) e agente de IA educacional na COE Analytics, com MVP em produção e banco de dados padronizado. Na FinTech (startup de contabilidade), agente em n8n que lê notas fiscais e recibos por OCR e gera JSON para o contador, com RAG no Pinecone, cálculos por fórmulas contábeis, dados pessoais anonimizados e dois modelos (OpenAI e DeepSeek) para equilibrar custo e latência.",
        en: "Computer vision at Sitrava (custom dataset and a YOLOv8 model with a 64% detection precision baseline) and an educational AI agent at COE Analytics, shipped to production as an MVP with a standardized database. At the FinTech (an accounting startup), an n8n agent that reads invoices and receipts via OCR and outputs JSON for the accountant, with RAG on Pinecone, accounting-formula calculations, anonymized personal data and two models (OpenAI and DeepSeek) balancing cost and latency.",
        es: "Visión artificial en Sitrava (dataset propio y modelo YOLOv8 con un baseline del 64 % de precisión en detección) y agente de IA educativo en COE Analytics, con el MVP en producción y la base de datos estandarizada. En la FinTech (startup de contabilidad), agente en n8n que lee facturas y recibos mediante OCR y genera JSON para el contador, con RAG en Pinecone, cálculos con fórmulas contables, datos personales anonimizados y dos modelos (OpenAI y DeepSeek) para equilibrar costo y latencia."
      },
      stack: ["Python", "YOLOv8", "OpenCV", "GCP", "Firebase", "n8n", "Pinecone", "OpenAI", "DeepSeek"]
    }
  ],

  sections: [
    {
      id: "profissional",
      title: { pt: "Profissional", en: "Professional", es: "Profesional" },
      intro: {
        pt: "Sistemas entregues em empresas, com impacto comercial, arquitetura full-stack e automação.",
        en: "Systems shipped for companies, with business impact, full-stack architecture and automation.",
        es: "Sistemas entregados para empresas, con impacto comercial, arquitectura full-stack y automatización."
      },
      items: [
        {
          title: {
            pt: "Portal GATE — Plataforma Multi-Cliente de Agentes de IA",
            en: "GATE Portal — Multi-Tenant AI Agent Platform",
            es: "Portal GATE — Plataforma multicliente de agentes de IA"
          },
          org: { pt: "GHFLY · 2026", en: "GHFLY · 2026", es: "GHFLY · 2026" },
          image: "assets/pro-gate.jpg", zoom: true, mode: "screenshot",
          alt: {
            pt: "Tela de pendências do portal GATE, com fila de demandas por cliente e agenda da equipe",
            en: "GATE portal pending-items screen, with a per-client request queue and the team schedule",
            es: "Pantalla de pendientes del portal GATE, con la cola de solicitudes por cliente y la agenda del equipo"
          },
          desc: {
            pt: "Arquitetura e desenvolvimento full-stack de plataforma proprietária de IA para múltiplos clientes e para usuários internos, como as equipes de Atendimento e os Operadores, orquestrando agentes autônomos e integrações externas via MCP (incluindo Gupy e Google Search Console).",
            en: "Full-stack architecture and development of a multi-tenant proprietary AI platform serving external clients and internal users such as Customer Service teams and Operators, orchestrating autonomous agents and external tool integrations via MCP (including Gupy and Google Search Console).",
            es: "Arquitectura y desarrollo full-stack de una plataforma de IA propietaria multicliente, que también atiende a usuarios internos como los equipos de Atención y los Operadores, orquestando agentes autónomos e integraciones externas mediante MCP (incluidos Gupy y Google Search Console)."
          },
          metric: {
            pt: "Arquitetura Multi-Tenant & MCP em Produção",
            en: "Multi-Tenant Architecture & MCP in Production",
            es: "Arquitectura multitenant y MCP en producción"
          },
          note: {
            pt: "Clientes reais. Nomes de colaboradores na tela são simulados.",
            en: "Real clients. Staff names on screen are simulated.",
            es: "Clientes reales. Los nombres del equipo en pantalla son simulados."
          },
          stack: ["Python", "FastAPI", "React", "Next.js", "LangGraph", "MCP", "PostgreSQL"],
          links: []
        },
        {
          title: {
            pt: "Murma AI — Produção Criativa de Campanhas com IA",
            en: "Murma AI — AI-Powered Campaign Creative Production",
            es: "Murma AI — Producción creativa de campañas con IA"
          },
          org: { pt: "GHFLY · 2026", en: "GHFLY · 2026", es: "GHFLY · 2026" },
          image: "assets/pro-murma.jpg", zoom: true, mode: "screenshot",
          alt: {
            pt: "Página inicial da Murma AI, plataforma de produção criativa de campanhas com IA",
            en: "Home page of Murma AI, an AI-powered campaign creative production platform",
            es: "Página de inicio de Murma AI, plataforma de producción creativa de campañas con IA"
          },
          desc: {
            pt: "Plataforma que gera campanhas com IA (conceito, copy, KV, peças e vídeo) dentro das regras de cada marca. Atuei na correção de bugs e no estudo do sistema de desdobramento de marcas em diferentes mídias digitais e formatos de marketing.",
            en: "Platform that generates AI campaigns (concept, copy, key visual, assets and video) within each brand's rules. I worked on bug fixing and on studying the system that adapts brand creatives across digital media and marketing formats.",
            es: "Plataforma que genera campañas con IA (concepto, copy, key visual, piezas y video) dentro de las reglas de cada marca. Trabajé en la corrección de errores y en el estudio del sistema de adaptación de marcas a distintos medios digitales y formatos de marketing."
          },
          metric: {
            pt: "Manutenção de produto de IA generativa no ar",
            en: "Maintenance of a live generative AI product",
            es: "Mantenimiento de un producto de IA generativa en producción"
          },
          stack: ["Python", "React", "Next.js", "PostgreSQL", "MCP", "Claude Code", "GCP", "Docker"],
          links: [{ kind: "site", url: "https://murma.com.br/" }]
        },
        {
          title: {
            pt: "Expo +Indústria — Orquestração Multiagente de Atendimento",
            en: "Expo +Indústria — Multi-Agent Customer Orchestration",
            es: "Expo +Indústria — Orquestación multiagente de atención"
          },
          org: { pt: "Federação das Indústrias do Estado do Paraná (FIEP) · 2025", en: "Federation of Industries of the State of Paraná (FIEP) · 2025", es: "Federación de Industrias del Estado de Paraná (FIEP) · 2025" },
          monogram: "E+I",
          desc: {
            pt: "Ecossistema multiagente para atendimento dinâmico de inscritos: um agente orquestrador classifica cada pessoa e a encaminha para agentes especialistas por setor industrial.",
            en: "Multi-agent ecosystem for dynamic attendee support: an orchestrator agent classifies each person and routes them to specialist agents by industrial sector.",
            es: "Ecosistema multiagente para la atención dinámica de inscritos: un agente orquestador clasifica a cada persona y la deriva a agentes especialistas por sector industrial."
          },
          metric: {
            pt: "Pico de 159 leads/dia · 76% de conversão em leads qualificados",
            en: "Peak of 159 leads/day · 76% conversion to qualified leads",
            es: "Pico de 159 leads/día · 76 % de conversión a leads cualificados"
          },
          stack: ["Python", "LangChain", "LangGraph", "LangSmith", "ChromaDB", "MCP", "Azure"],
          links: []
        },
        {
          title: {
            pt: "Sab.IA — Plataforma de Transcrição e Insights em Tempo Real",
            en: "Sab.IA — Real-Time Transcription & Insights Platform",
            es: "Sab.IA — Plataforma de transcripción e insights en tiempo real"
          },
          org: { pt: "Federação das Indústrias do Estado do Paraná (FIEP) / Instituto Euvaldo Lodi do Paraná (IEL-PR) · 2025", en: "Federation of Industries of the State of Paraná (FIEP) / Euvaldo Lodi Institute – Paraná (IEL-PR) · 2025", es: "Federación de Industrias del Estado de Paraná (FIEP) / Instituto Euvaldo Lodi de Paraná (IEL-PR) · 2025" },
          image: "assets/pro-sabia.jpg", zoom: true, mode: "screenshot",
          alt: {
            pt: "Tela de acesso da plataforma Sab.IA da Federação das Indústrias do Estado do Paraná (FIEP)",
            en: "Sign-in screen of the Sab.IA platform by the Federation of Industries of the State of Paraná (FIEP)",
            es: "Pantalla de acceso de la plataforma Sab.IA de la Federación de Industrias del Estado de Paraná (FIEP)"
          },
          desc: {
            pt: "Backend de processamento de áudio em tempo real utilizando Whisper para speech-to-text e LLMs para extração estruturada de insights estratégicos durante eventos corporativos e industriais.",
            en: "Real-time audio processing backend leveraging Whisper for speech-to-text and LLMs for structured strategic insight generation during corporate and industrial events.",
            es: "Backend de procesamiento de audio en tiempo real con Whisper para speech-to-text y LLM para extraer insights estratégicos estructurados durante eventos corporativos e industriales."
          },
          metric: {
            pt: "Speech-to-Text em Tempo Real",
            en: "Real-Time Speech-to-Text",
            es: "Speech-to-text en tiempo real"
          },
          stack: ["Python", "Whisper", "LangChain", "PostgreSQL", "Guardrails", "Azure"],
          links: [{ kind: "site", url: "https://sabia.sistemafiep.org.br/login" }]
        },
        {
          title: {
            pt: "Senai Ostenta — IA Conversacional de Alta Escala",
            en: "Senai Ostenta — High-Scale Conversational AI",
            es: "Senai Ostenta — IA conversacional a gran escala"
          },
          org: { pt: "Serviço Nacional de Aprendizagem Industrial do Paraná (SENAI-PR) / Federação das Indústrias do Estado do Paraná (FIEP) · 2025–2026", en: "National Service for Industrial Training – Paraná (SENAI-PR) / Federation of Industries of the State of Paraná (FIEP) · 2025–2026", es: "Servicio Nacional de Aprendizaje Industrial de Paraná (SENAI-PR) / Federación de Industrias del Estado de Paraná (FIEP) · 2025–2026" },
          image: "assets/pro-ostenta.jpg", zoom: true, mode: "screenshot",
          alt: {
            pt: "Página da campanha Senai Ostenta com o chat de IA aberto e as personas Cleitinho, Márcia e Sergião",
            en: "Senai Ostenta campaign page with the AI chat open and the Cleitinho, Márcia and Sergião personas",
            es: "Página de la campaña Senai Ostenta con el chat de IA abierto y las personas Cleitinho, Márcia y Sergião"
          },
          desc: {
            pt: "Triagem e captação de leads com três agentes de personas customizadas e roteamento dinâmico por faixa etária, integrados a uma campanha multicanal que conecta engajamento digital à qualificação comercial.",
            en: "Lead triage and capture with three custom persona agents and dynamic routing by age group, built into an omnichannel campaign that bridges digital engagement and lead qualification.",
            es: "Triaje y captación de leads con tres agentes de personas personalizadas y enrutamiento dinámico por franja de edad, integrados en una campaña omnicanal que conecta la interacción digital con la cualificación comercial."
          },
          metric: {
            pt: "24.081 leads gerados · Grand Prix de Mídias Integradas, Colunistas Sul 2025",
            en: "24,081 leads generated · Integrated Media Grand Prix, Colunistas Sul 2025",
            es: "24.081 leads generados · Grand Prix de Medios Integrados, Colunistas Sul 2025"
          },
          stack: ["Node.js", "Express", "OpenAI SDK", "MySQL", "Azure"],
          links: [{ kind: "site", url: "https://novo.senaipr.org.br/pt/ostenta" }]
        },
        {
          title: {
            pt: "Sistemas de Visão Computacional Aplicada",
            en: "Applied Computer Vision Systems",
            es: "Sistemas de visión artificial aplicada"
          },
          org: {
            pt: "Sitrava · Consultoria / Engenharia de IA · 2023–2024",
            en: "Sitrava · Consulting / AI Engineering · 2023–2024",
            es: "Sitrava · Consultoría / Ingeniería de IA · 2023–2024"
          },
          image: "assets/pro-cv-startup.jpg", zoom: true, mode: "logo",
          alt: {
            pt: "Logo da SITRAVA, startup de visão computacional",
            en: "Logo of SITRAVA, a computer vision startup",
            es: "Logotipo de SITRAVA, startup de visión artificial"
          },
          desc: {
            pt: "Arquitetura de IA para processamento de imagem e detecção de objetos: curadoria e criação de um dataset próprio, treinamento e entrega do modelo de detecção.",
            en: "AI architecture for image processing and object detection: curating and building a custom dataset, then training and delivering the detection model.",
            es: "Arquitectura de IA para procesamiento de imagen y detección de objetos: curaduría y creación de un dataset propio, entrenamiento y entrega del modelo de detección."
          },
          metric: {
            pt: "Dataset próprio · baseline de 64% de precisão na detecção",
            en: "Custom dataset · 64% detection precision baseline",
            es: "Dataset propio · baseline del 64 % de precisión en detección"
          },
          stack: ["Python", "YOLOv8", "OpenCV", "Pandas"],
          links: [{ kind: "site", url: "https://empreendedorismo.pucpr.br/projeto/sitrava/" }]
        },
        {
          title: {
            pt: "Orquestração de Workflows & Automação Inteligente",
            en: "Workflow Orchestration & Intelligent Automation",
            es: "Orquestación de workflows y automatización inteligente"
          },
          org: {
            pt: "Projetos Corporativos & Integrações B2B",
            en: "Corporate Projects & B2B Integrations",
            es: "Proyectos corporativos e integraciones B2B"
          },
          image: "assets/pro-n8n.jpg", zoom: true, mode: "screenshot",
          alt: {
            pt: "Fluxo de automação no n8n com webhooks, roteamento, PostgreSQL e agente de IA com RAG",
            en: "n8n automation workflow with webhooks, routing, PostgreSQL and a RAG AI agent",
            es: "Flujo de automatización en n8n con webhooks, enrutamiento, PostgreSQL y un agente de IA con RAG"
          },
          desc: {
            pt: "Pipeline em n8n que extrai notas fiscais e recibos por OCR para JSON, com RAG no Pinecone sobre o histórico do cliente. Cálculos por fórmulas contábeis fora do LLM e pseudonimização de dados pessoais antes de chamar os modelos (OpenAI e DeepSeek).",
            en: "n8n pipeline that extracts invoices and receipts via OCR into JSON, with RAG on Pinecone over the client's history. Calculations run on accounting formulas outside the LLM, and personal data is pseudonymized before calling the models (OpenAI and DeepSeek).",
            es: "Pipeline en n8n que extrae facturas y recibos mediante OCR a JSON, con RAG en Pinecone sobre el historial del cliente. Los cálculos usan fórmulas contables fuera del LLM y los datos personales se seudonimizan antes de llamar a los modelos (OpenAI y DeepSeek)."
          },
          metric: {
            pt: "Automação End-to-End com LLMs & APIs",
            en: "End-to-End Automation with LLMs & APIs",
            es: "Automatización end-to-end con LLM y API"
          },
          stack: ["n8n", "OCR", "Pinecone", "RAG", "OpenAI", "DeepSeek"],
          links: []
        }
      ]
    },

    {
      id: "academico",
      title: { pt: "Acadêmico", en: "Academic", es: "Académico" },
      intro: {
        pt: "Rigor científico, pesquisa publicada, visão computacional e engenharia embarcada.",
        en: "Scientific rigor, published research, computer vision and embedded engineering.",
        es: "Rigor científico, investigación publicada, visión artificial e ingeniería embebida."
      },
      items: [
        {
          title: {
            pt: "Reconhecimento de Expressões Faciais em Tempo Real (TCC Destaque)",
            en: "Real-Time Facial Expression Recognition (Featured Thesis)",
            es: "Reconocimiento de expresiones faciales en tiempo real (TFG destacado)"
          },
          org: {
            pt: "Pontifícia Universidade Católica do Paraná · 2025/2",
            en: "Pontifical Catholic University of Paraná · 2025/2",
            es: "Pontificia Universidad Católica de Paraná · 2025/2"
          },
          image: "assets/acad-tcc.jpg", zoom: true, mode: "photo",
          alt: {
            pt: "Alexandre ao lado do pôster do TCC projetado na galeria de destaque da Pontifícia Universidade Católica do Paraná",
            en: "Alexandre next to his thesis poster projected at the Pontifical Catholic University of Paraná project showcase",
            es: "Alexandre junto al póster de su TFG proyectado en la galería de proyectos destacados de la Pontificia Universidad Católica de Paraná"
          },
          desc: {
            pt: "Estudo comparativo de arquiteturas Deep Learning para reconhecimento de expressões faciais sob condições de análise em tempo real e <em>Cross-Dataset Drift</em>.",
            en: "Comparative analysis of Deep Learning architectures for facial expression recognition under real-time inference and Cross-Dataset Drift constraints.",
            es: "Estudio comparativo de arquitecturas de deep learning para el reconocimiento de expresiones faciales en condiciones de análisis en tiempo real y <em>Cross-Dataset Drift</em>."
          },
          metric: {
            pt: "Selecionado para Galeria de Destaque BCC 2025/2 · Nota acima de 9.0",
            en: "Selected for CS Project Showcase 2025/2 · Grade above 9.0/10",
            es: "Seleccionado para la galería de proyectos destacados 2025/2 · Nota superior a 9,0/10"
          },
          stack: ["PyTorch", "Deep Learning", "Computer Vision", "OpenCV", "Python"],
          links: [{ kind: "github", url: "https://github.com/Alebeiruth/emotion_recognition_tcc" }]
        },
        {
          title: {
            pt: "Publicação Internacional — IEEE ICMLA 2024",
            en: "International Publication — IEEE ICMLA 2024",
            es: "Publicación internacional — IEEE ICMLA 2024"
          },
          org: {
            pt: "Centro Integrado de Soluções de Inteligência Artificial (CISIA) / HOTMILK · Pontifícia Universidade Católica do Paraná, em parceria com ExxonMobil · 2024",
            en: "Integrated Center for Artificial Intelligence Solutions (CISIA) / HOTMILK · Pontifical Catholic University of Paraná, in partnership with ExxonMobil · 2024",
            es: "Centro Integrado de Soluciones de Inteligencia Artificial (CISIA) / HOTMILK · Pontificia Universidad Católica de Paraná, en colaboración con ExxonMobil · 2024"
          },
          mode: "academic-paper", doi: "10.1109/ICMLA61862.2024.00141",
          desc: {
            pt: "Artigo revisado por pares (<em>“Fuels Demand Forecasting: Identifying Leading Feature Sets, Prediction Strategy, and Regressors”</em>) apresentado na 23ª IEEE International Conference on Machine Learning and Applications.",
            en: "Peer-reviewed paper (<em>“Fuels Demand Forecasting: Identifying Leading Feature Sets, Prediction Strategy, and Regressors”</em>) published at the 23rd IEEE International Conference on Machine Learning and Applications.",
            es: "Artículo revisado por pares (<em>“Fuels Demand Forecasting: Identifying Leading Feature Sets, Prediction Strategy, and Regressors”</em>) presentado en la 23.ª IEEE International Conference on Machine Learning and Applications."
          },
          metric: {
            pt: "Publicação Peer-Reviewed · IEEE ICMLA 2024",
            en: "Peer-Reviewed Publication · IEEE ICMLA 2024",
            es: "Publicación revisada por pares · IEEE ICMLA 2024"
          },
          stack: ["Python", "XGBoost", "LightGBM", "Scikit-Learn", "Feature Engineering", "Time Series"],
          links: [
            { kind: "paper", url: "https://www.researchgate.net/publication/387970231_Fuels_Demand_Forecasting_Identifying_Leading_Feature_Sets_Prediction_Strategy_and_Regressors" },
            { kind: "doi", url: "https://doi.org/10.1109/ICMLA61862.2024.00141" }
          ]
        },
        {
          title: {
            pt: "Detecção de Objetos em Hardware de Baixo Custo (Iniciação Científica)",
            en: "Object Detection on Low-Cost Hardware (Undergraduate Research)",
            es: "Detección de objetos en hardware de bajo costo (Iniciación Científica)"
          },
          org: {
            pt: "Bolsista do Programa Institucional de Bolsas de Iniciação Científica (PIBIC) · Pontifícia Universidade Católica do Paraná · Orientador: Prof. Marco Antonio Simões Teixeira · 2023/2024",
            en: "Scholarship holder, Institutional Undergraduate Research Scholarship Program (PIBIC) · Pontifical Catholic University of Paraná · Advisor: Prof. Marco Antonio Simões Teixeira · 2023/2024",
            es: "Becario del Programa Institucional de Becas de Iniciación Científica (PIBIC) · Pontificia Universidad Católica de Paraná · Director: Prof. Marco Antonio Simões Teixeira · 2023/2024"
          },
          image: "assets/acad-pibic.jpg", video: "assets/acad-pibic.mp4", zoom: true, zoomVideo: "assets/acad-pibic-clip.mp4", mode: "photo",
          alt: {
            pt: "Teste do detector identificando carros e um caminhão numa rodovia, com caixas delimitadoras e níveis de confiança",
            en: "Detector test identifying cars and a truck on a highway, with bounding boxes and confidence scores",
            es: "Prueba del detector identificando autos y un camión en una autopista, con cajas delimitadoras y niveles de confianza"
          },
          desc: {
            pt: "Pesquisa em detecção de objetos embarcada em hardware de baixo custo (Raspberry Pi 4) com sensor RGB, usando o modelo leve YOLOv4-tiny. O objetivo era um <em>sensor inteligente</em> que informasse quais objetos estão à frente da câmera e sua posição em relação ao centro — a camada de percepção de um robô móvel autônomo em ROS 2.",
            en: "Research on object detection embedded in low-cost hardware (Raspberry Pi 4) with an RGB sensor, using the lightweight YOLOv4-tiny model. The goal was a <em>smart sensor</em> reporting which objects are in front of the camera and their position relative to its center — the perception layer for an autonomous ROS 2 mobile robot.",
            es: "Investigación en detección de objetos embebida en hardware de bajo costo (Raspberry Pi 4) con sensor RGB, usando el modelo ligero YOLOv4-tiny. El objetivo era un <em>sensor inteligente</em> que informara qué objetos están frente a la cámara y su posición respecto al centro — la capa de percepción de un robot móvil autónomo en ROS 2."
          },
          metric: {
            pt: "Pesquisa científica com bolsa · Visão Computacional Embarcada",
            en: "Funded Undergraduate Research · Embedded Computer Vision",
            es: "Investigación científica con beca · Visión artificial embebida"
          },
          stack: ["Python", "YOLOv4-tiny", "OpenCV", "Computer Vision", "Raspberry Pi", "ROS 2"]
        },
        {
          title: {
            pt: "Equipe de Robótica & Robô Sumô Autônomo",
            en: "Robotics Team & Autonomous Sumo Robot",
            es: "Equipo de Robótica y robot de sumo autónomo"
          },
          org: {
            pt: "Desenvolvedor / Engenheiro · Equipe de Robótica da Pontifícia Universidade Católica do Paraná",
            en: "Developer / Engineer · Robotics Team, Pontifical Catholic University of Paraná",
            es: "Desarrollador / Ingeniero · Equipo de Robótica de la Pontificia Universidad Católica de Paraná"
          },
          image: "assets/acad-robo-sumo.jpg", mode: "photo",
          badge: "assets/acad-robotica-logo.png",
          alt: {
            pt: "Render 3D do robô de sumô com chassi vermelho, dois motores e lâmina frontal",
            en: "3D render of the sumo robot with a red chassis, two motors and a front blade",
            es: "Render 3D del robot de sumo con chasis rojo, dos motores y pala frontal"
          },
          badgeAlt: {
            pt: "Emblema da Equipe de Robótica da Pontifícia Universidade Católica do Paraná",
            en: "Robotics Team emblem, Pontifical Catholic University of Paraná",
            es: "Emblema del Equipo de Robótica de la Pontificia Universidad Católica de Paraná"
          },
          desc: {
            pt: "Desenvolvimento e otimização de robôs autônomos na categoria sumô, da modelagem 3D do chassi à integração de sistemas embarcados, leitura de sensores e lógica de controle em tempo real.",
            en: "Development and optimization of autonomous sumo robots, from 3D chassis modeling to embedded systems integration, sensor reading and real-time control logic.",
            es: "Desarrollo y optimización de robots autónomos de sumo, desde el modelado 3D del chasis hasta la integración de sistemas embebidos, la lectura de sensores y la lógica de control en tiempo real."
          },
          metric: {
            pt: "Sistemas Embarcados & Robótica Competitiva",
            en: "Embedded Systems & Competitive Robotics",
            es: "Sistemas embebidos y robótica de competición"
          },
          stack: ["C/C++", "ROS", "Arduino", "Modelagem 3D", "Sensors"],
          links: [{ kind: "instagram", url: "https://www.instagram.com/equipepucpr/" }]
        },
        {
          title: {
            pt: "Liga de IA — Fine-tuning de LLM com LoRA no Kaggle",
            en: "AI League — LLM Fine-tuning with LoRA on Kaggle",
            es: "Liga de IA — Fine-tuning de LLM con LoRA en Kaggle"
          },
          org: {
            pt: "Membro Fundador · Liga de IA da Pontifícia Universidade Católica do Paraná",
            en: "Founding Member · AI League, Pontifical Catholic University of Paraná",
            es: "Miembro fundador · Liga de IA de la Pontificia Universidad Católica de Paraná"
          },
          monogram: "LoRA",
          desc: {
            pt: "Na primeira Liga de Inteligência Artificial da universidade, desenvolvi uma solução para a competição global Eedi – Mining Misconceptions in Mathematics: fine-tuning do Gemma 2B com LoRA para identificar o equívoco conceitual por trás de cada resposta errada.",
            en: "In the university's first AI League, I built a solution for the global Eedi – Mining Misconceptions in Mathematics competition: Gemma 2B fine-tuned with LoRA to identify the misconception behind each wrong answer.",
            es: "En la primera Liga de Inteligencia Artificial de la universidad desarrollé una solución para la competición global Eedi – Mining Misconceptions in Mathematics: fine-tuning de Gemma 2B con LoRA para identificar el error conceptual detrás de cada respuesta incorrecta."
          },
          metric: {
            pt: "99,95% menos parâmetros treináveis (2,5B → 1,3M)",
            en: "99.95% fewer trainable parameters (2.5B → 1.3M)",
            es: "99,95 % menos parámetros entrenables (2,5B → 1,3M)"
          },
          stack: ["Python", "Gemma 2B", "LoRA", "KerasNLP", "Hugging Face"],
          links: [{ kind: "kaggle", url: "https://www.kaggle.com/competitions/eedi-mining-misconceptions-in-mathematics" }]
        }
      ]
    },

    {
      id: "pessoal",
      title: { pt: "Pessoal & Produtos Autorais", en: "Personal & Own Products", es: "Personal y productos propios" },
      navTitle: { pt: "Pessoal & Autorais", en: "Personal & Original", es: "Personal y propios" },
      intro: {
        pt: "Execução 0-to-1 como fundador e criador: Edge AI e aplicações que unem IA à minha bagagem em Arquitetura.",
        en: "0-to-1 execution as founder and creator: Edge AI and products that bring AI to my Architecture background.",
        es: "Ejecución 0-to-1 como fundador y creador: Edge AI y aplicaciones que unen la IA con mi experiencia en Arquitectura."
      },
      items: [
        {
          title: {
            pt: "UrbanRAG Curitiba — Inteligência Normativa para Arquitetura e Urbanismo",
            en: "UrbanRAG Curitiba — Regulatory Intelligence for Architecture & Urban Planning",
            es: "UrbanRAG Curitiba — Inteligencia normativa para arquitectura y urbanismo"
          },
          org: {
            pt: "Criador & Arquiteto de Software · 2025–2026 · em desenvolvimento",
            en: "Creator & Software Architect · 2025–2026 · in development",
            es: "Creador y arquitecto de software · 2025–2026 · en desarrollo"
          },
          image: "assets/pers-urbanrag.jpg", zoom: true, mode: "screenshot",
          alt: {
            pt: "Quadro de parâmetros de uso e ocupação do solo da Lei de Zoneamento de Curitiba, uma das fontes indexadas",
            en: "Land use and occupancy parameter table from Curitiba's Zoning Law, one of the indexed sources",
            es: "Cuadro de parámetros de uso y ocupación del suelo de la Ley de Zonificación de Curitiba, una de las fuentes indexadas"
          },
          desc: {
            pt: "Micro-SaaS que estrutura o Plano Diretor e a Lei de Zoneamento de Curitiba para consultas urbanísticas. Um roteador com LLM decide entre consulta estruturada às tabelas de índices (SQL) e busca vetorial nos artigos, sempre citando o artigo de origem.",
            en: "Micro-SaaS that structures Curitiba's Master Plan and Zoning Law for urban-planning queries. An LLM router chooses between structured lookups in the zoning tables (SQL) and vector search over the articles, always citing the source article.",
            es: "Micro-SaaS que estructura el Plan Director y la Ley de Zonificación de Curitiba para consultas urbanísticas. Un enrutador con LLM elige entre consultas estructuradas a las tablas de índices (SQL) y búsqueda vectorial en los artículos, citando siempre el artículo de origen."
          },
          metric: {
            pt: "433 artigos indexados · RAG híbrido SQL + vetorial",
            en: "433 articles indexed · Hybrid SQL + vector RAG",
            es: "433 artículos indexados · RAG híbrido SQL + vectorial"
          },
          stack: ["Python", "FastAPI", "Docling", "bge-m3", "Qdrant", "PostgreSQL", "Claude API"],
          links: [{ kind: "github", url: "https://github.com/Alebeiruth/urbanrag-curitiba" }]
        },
        {
          title: {
            pt: "Roots.IA — Monitoramento Ambiental e Alerta de Enchentes via Edge AI",
            en: "Roots.IA — Environmental Monitoring & Flood Alerts via Edge AI",
            es: "Roots.IA — Monitorización ambiental y alertas de inundación con Edge AI"
          },
          org: {
            pt: "Co-fundador & Engenheiro de IA · 2026",
            en: "Co-founder & AI Engineer · 2026",
            es: "Cofundador e ingeniero de IA · 2026"
          },
          image: "assets/pers-roots-ia.jpg", zoom: true, mode: "photo",
          alt: {
            pt: "Protótipo do Roots.IA: Raspberry Pi 5 com HAT M.2 de aceleração de IA e antena LoRa",
            en: "Roots.IA prototype: Raspberry Pi 5 with an M.2 AI accelerator HAT and a LoRa antenna",
            es: "Prototipo de Roots.IA: Raspberry Pi 5 con HAT M.2 de aceleración de IA y antena LoRa"
          },
          desc: {
            pt: "Sistema de alerta antecipado de desastres ambientais operando 100% offline na borda, combinando sensores ESP32, comunicação LoRa e LLMs locais via Ollama em Raspberry Pi 5 com acelerador Hailo.",
            en: "Early-warning flood and environmental disaster system running 100% offline at the edge, combining ESP32 sensors, LoRa mesh communication, and local LLMs via Ollama on a Raspberry Pi 5 with a Hailo AI accelerator.",
            es: "Sistema de alerta temprana de desastres ambientales que funciona 100 % offline en el borde, combinando sensores ESP32, comunicación LoRa y LLM locales con Ollama en una Raspberry Pi 5 con acelerador Hailo."
          },
          metric: {
            pt: "Top 8 Startups do Brasil — Hult Prize 2026 (entre 18.000+ equipes globais)",
            en: "Top 8 Startups in Brazil — Hult Prize 2026 (out of 18,000+ global teams)",
            es: "Top 8 startups de Brasil — Hult Prize 2026 (entre más de 18.000 equipos)"
          },
          stack: ["Edge AI", "Ollama", "Raspberry Pi 5", "Hailo", "ESP32", "LoRa", "Python"],
          links: [
            { kind: "pitch", url: "https://gamma.app/docs/RootsAi-english-version-rz98abw03hmo2bu?mode=doc" },
            { kind: "github", url: "https://github.com/Alebeiruth/roots-ia" }
          ]
        }
      ]
    }
  ]
};
