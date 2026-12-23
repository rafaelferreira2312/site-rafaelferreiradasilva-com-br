import type { Locale } from "./i18n";

export interface Project {
  id: string;
  slug: string;
  status: "open-source" | "coming-soon" | "production";
  /** Empresa onde o projeto foi feito; agrupa o card na faixa corporativa. */
  company?: string;
  /** Print da tela, só com dados de demonstração. */
  image?: string;
  stack: string;
  github?: string;
  demo?: string;
  featured: boolean;
  translations: Record<
    Locale,
    {
      name: string;
      challenge: string;
      architecture: string;
      result: string;
    }
  >;
}

export const projects: Project[] = [
  {
    id: "backoffice",
    slug: "backoffice",
    image: "/assets/img/projetos/backoffice.webp",
    status: "production",
    company: "Andv · PoupeTempo",
    stack: "Node.js 22 · TypeScript · Fastify · Svelte 5 · PostgreSQL · RabbitMQ · Grafana",
    featured: true,
    translations: {
      pt: {
        name: "Backoffice de Mensageria",
        challenge:
          "O cliente precisava centralizar WhatsApp, SMS, e-mail e Telegram e enxergar filas, falhas e volume, sem sobrecarregar o sistema central da empresa.",
        architecture:
          "Arquitetei uma camada separada e integrada por API: monorepo hexagonal com Fastify, um processo por worker, RabbitMQ com quorum queues e dead-letter, credenciais criptografadas e monitoramento com Prometheus, Grafana e Loki.",
        result:
          "O sistema central pede o envio e o Backoffice cuida do resto: campanhas por setor, avisos financeiros, contratos e validação de telefones, com deploy independente.",
      },
      en: {
        name: "Messaging Backoffice",
        challenge:
          "The client needed to centralize WhatsApp, SMS, email and Telegram and see queues, failures and volume, without overloading the company's core system.",
        architecture:
          "I architected a separate layer integrated via API: a hexagonal monorepo with Fastify, one process per worker, RabbitMQ quorum queues with dead-lettering, encrypted credentials and monitoring with Prometheus, Grafana and Loki.",
        result:
          "The core system requests a send and the Backoffice handles the rest: department campaigns, billing notices, contracts and phone validation, with independent deploys.",
      },
      es: {
        name: "Backoffice de Mensajería",
        challenge:
          "El cliente necesitaba centralizar WhatsApp, SMS, e-mail y Telegram y ver colas, fallos y volumen, sin sobrecargar el sistema central de la empresa.",
        architecture:
          "Diseñé una capa separada e integrada por API: monorepo hexagonal con Fastify, un proceso por worker, RabbitMQ con quorum queues y dead-letter, credenciales cifradas y monitoreo con Prometheus, Grafana y Loki.",
        result:
          "El sistema central pide el envío y el Backoffice se encarga del resto: campañas por sector, avisos financieros, contratos y validación de teléfonos, con deploy independiente.",
      },
      he: {
        name: "Messaging Backoffice",
        challenge:
          "הלקוח נזקק לרכז WhatsApp, SMS, אימייל ו-Telegram ולראות תורים, תקלות ונפחים, בלי להעמיס על המערכת המרכזית של החברה.",
        architecture:
          "תכננתי שכבה נפרדת המשולבת דרך API: ‏monorepo הקסגונלי עם Fastify, תהליך נפרד לכל worker, ‏RabbitMQ עם quorum queues ו-dead-letter, הצפנת credentials וניטור עם Prometheus, Grafana ו-Loki.",
        result:
          "המערכת המרכזית מבקשת שליחה וה-Backoffice מטפל בכל השאר: קמפיינים, הודעות חיוב, חוזים ואימות טלפונים, עם deploy עצמאי.",
      },
    },
  },
  {
    id: "xavier-orquestrador",
    slug: "xavier-orquestrador",
    image: "/assets/img/projetos/xavier.webp",
    status: "production",
    company: "Andv · PoupeTempo",
    stack: "Node.js · TypeScript · Svelte · PostgreSQL · Python · OCR · Qwen · Claude",
    featured: true,
    translations: {
      pt: {
        name: "Xavier — Orquestrador de Vendas com IA",
        challenge:
          "O cliente precisava conduzir vendas por WhatsApp em todas as fases com IA, sem que ela inventasse preço, prazo ou promessa.",
        architecture:
          "Arquitetei uma camada própria, integrada por API ao sistema central: a IA interpreta e escreve; o código decide a fase e fiscaliza cada resposta. Qwen em GPU própria é o principal, Claude é a reserva e a vendedora assume se os dois falharem.",
        result:
          "Orquestra da abertura ao pós-venda, com modos autônomo e consultivo, leitura de documentos por OCR e raio-x de cada decisão da IA em tempo real.",
      },
      en: {
        name: "Xavier — AI Sales Orchestrator",
        challenge:
          "The client needed AI to run WhatsApp sales through every stage, without inventing prices, deadlines or promises.",
        architecture:
          "I architected a dedicated layer, integrated with the core system via API: AI interprets and writes; code decides the stage and checks every reply. Self-hosted Qwen on GPU is primary, Claude is the fallback, and a salesperson takes over if both fail.",
        result:
          "Orchestrates from opening to after-sales, with autonomous and advisory modes, OCR document reading and a real-time x-ray of every AI decision.",
      },
      es: {
        name: "Xavier — Orquestador de Ventas con IA",
        challenge:
          "El cliente necesitaba conducir ventas por WhatsApp en todas las fases con IA, sin que inventara precios, plazos o promesas.",
        architecture:
          "Diseñé una capa propia, integrada por API al sistema central: la IA interpreta y escribe; el código decide la fase y fiscaliza cada respuesta. Qwen en GPU propia es el principal, Claude es la reserva y la vendedora asume si ambos fallan.",
        result:
          "Orquesta desde la apertura hasta la posventa, con modos autónomo y consultivo, lectura de documentos por OCR y una radiografía de cada decisión de la IA en tiempo real.",
      },
      he: {
        name: "Xavier — AI Sales Orchestrator",
        challenge:
          "הלקוח נזקק ל-AI שינהל מכירות ב-WhatsApp בכל השלבים, בלי להמציא מחירים, מועדים או הבטחות.",
        architecture:
          "תכננתי שכבה ייעודית המשולבת במערכת המרכזית דרך API: ה-AI מפרש וכותב; הקוד קובע את השלב ובודק כל תשובה. Qwen על GPU עצמאי הוא הראשי, Claude הוא הגיבוי, ונציגת מכירות מחליפה אם שניהם נכשלים.",
        result:
          "מתזמר מהפתיחה ועד לאחר המכירה, עם מצב אוטונומי ומצב מייעץ, קריאת מסמכים ב-OCR ותיעוד כל החלטה בזמן אמת.",
      },
    },
  },
  {
    id: "devforge",
    slug: "devforge",
    status: "open-source",
    stack: "HTML · CSS · JavaScript · Shell · Docker",
    demo: "https://rafaelferreira2312.github.io/devforge/",
    featured: true,
    translations: {
      pt: {
        name: "DevForge",
        challenge:
          "Desenvolvedores perdem horas configurando ambientes locais para 15+ stacks diferentes, sem documentação centralizada.",
        architecture:
          "Plataforma estática modular com UI dark mode, busca global, scripts shell/PowerShell automatizados e suporte Docker opcional por stack.",
        result:
          "18+ stars no GitHub. Instalação com 1 comando. Reduz setup de ambiente de horas para minutos.",
      },
      en: {
        name: "DevForge",
        challenge:
          "Developers waste hours setting up local environments for 15+ different stacks without centralized documentation.",
        architecture:
          "Modular static platform with dark mode UI, global search, automated shell/PowerShell scripts and optional Docker per stack.",
        result:
          "18+ GitHub stars. One-command installation. Reduces environment setup from hours to minutes.",
      },
      es: {
        name: "DevForge",
        challenge:
          "Los desarrolladores pierden horas configurando entornos locales para 15+ stacks sin documentación centralizada.",
        architecture:
          "Plataforma estática modular con UI dark mode, búsqueda global, scripts shell/PowerShell automatizados y Docker opcional por stack.",
        result:
          "18+ stars en GitHub. Instalación con 1 comando. Reduce setup de horas a minutos.",
      },
      he: {
        name: "DevForge",
        challenge:
          "מפתחים מבזבזים שעות בהגדרת סביבות מקומיות ל-15+ stacks ללא תיעוד מרכזי.",
        architecture:
          "פלטפורמה סטטית מודולרית עם UI dark mode, חיפוש גלובלי, scripts אוטומטיים ו-Docker אופציונלי.",
        result: "18+ stars ב-GitHub. התקנה בפקודה אחת. מקצר setup משעות לדקות.",
      },
    },
  },
  {
    id: "forge",
    slug: "forge",
    status: "open-source",
    stack: "Rust · Tokio · SQLite · HTML · TypeScript",
    demo: "https://rafaelferreiradasilva.com.br/forge/",
    featured: true,
    translations: {
      pt: {
        name: "Forge",
        challenge:
          "Usuários escrevem prompts vagos e perdem qualidade nas respostas de IA — sem contexto de domínio, stack ou intenção real.",
        architecture:
          "Engenheiro de prompt automático em Rust com pipeline de 8 estágios (< 1ms), aprendizado adaptativo, suporte multimodal e multi-provider (Ollama, Groq, Claude, GPT).",
        result:
          "Landing page interativa hospedada no VPS. Binário leve (~8MB RAM) que transforma ideias simples em prompts de engenheiro sênior.",
      },
      en: {
        name: "Forge",
        challenge:
          "Users write vague prompts and lose quality in AI responses — without domain context, stack or real intent.",
        architecture:
          "Automatic prompt engineer in Rust with 8-stage pipeline (< 1ms), adaptive learning, multimodal support and multi-provider (Ollama, Groq, Claude, GPT).",
        result:
          "Interactive landing page hosted on VPS. Lightweight binary (~8MB RAM) that turns simple ideas into senior engineer prompts.",
      },
      es: {
        name: "Forge",
        challenge:
          "Los usuarios escriben prompts vagos y pierden calidad en respuestas de IA — sin contexto de dominio, stack o intención real.",
        architecture:
          "Ingeniero de prompt automático en Rust con pipeline de 8 etapas (< 1ms), aprendizaje adaptativo, soporte multimodal y multi-provider.",
        result:
          "Landing page interactiva alojada en VPS. Binario ligero (~8MB RAM) que transforma ideas simples en prompts de ingeniero senior.",
      },
      he: {
        name: "Forge",
        challenge: "משתמשים כותבים prompts מעורפלים ומאבדים איכות בתשובות AI.",
        architecture:
          "Prompt engineer אוטומטי ב-Rust עם pipeline של 8 שלבים (< 1ms), adaptive learning ו-multi-provider.",
        result: "Landing page אינטראקטיבי על VPS. binary קל (~8MB RAM).",
      },
    },
  },
  {
    id: "govstatus",
    slug: "govstatus",
    status: "open-source",
    stack: "HTML · CSS · JavaScript · PHP · JSON",
    demo: "https://rafaelferreiradasilva.com.br/gov-status/",
    github: "https://github.com/rafaelferreira2312/gov-status-br",
    featured: true,
    translations: {
      pt: {
        name: "GovStatus BR",
        challenge:
          "Cidadãos não têm visibilidade unificada do status de serviços governamentais digitais (Receita, INSS, Detran).",
        architecture:
          "Monitor open source ultra-leve: dashboard estático dark mode, robô PHP com curl_multi concorrente, histórico JSON e descoberta automática de logos/e-mails.",
        result:
          "Dashboard público no ar monitorando órgãos federais e estaduais em tempo real. Transparência digital open source.",
      },
      en: {
        name: "GovStatus BR",
        challenge:
          "Citizens lack unified visibility into digital government service status (Tax, Social Security, DMV).",
        architecture:
          "Ultra-light open source monitor: static dark dashboard, concurrent PHP curl_multi bot, JSON history and automatic logo/email discovery.",
        result:
          "Live public dashboard monitoring federal and state agencies in real time. Open source digital transparency.",
      },
      es: {
        name: "GovStatus BR",
        challenge:
          "Los ciudadanos no tienen visibilidad unificada del estado de servicios gubernamentales digitales.",
        architecture:
          "Monitor open source ultra-ligero: dashboard estático dark mode, bot PHP curl_multi concurrente, historial JSON y descubrimiento automático.",
        result:
          "Dashboard público en vivo monitoreando órganos federales y estatales. Transparencia digital open source.",
      },
      he: {
        name: "GovStatus BR",
        challenge: "לאזרחים אין נראות מאוחדת לסטטוס שירותים ממשלתיים דיגיטליים.",
        architecture:
          "Monitor open source קל: dashboard סטטי, bot PHP concurrent, JSON history וגילוי logos/emails אוטומטי.",
        result: "Dashboard ציבורי חי לניטור סוכנויות פדרליות ומדינתיות. שקיפות דיגיטלית open source.",
      },
    },
  },
  {
    id: "pdv",
    slug: "pdv-multiplataforma",
    status: "open-source",
    stack: "Electron · Node.js · PostgreSQL · Redis · TypeScript",
    github: "https://github.com/rafaelferreira2312/pdv-multiplataforma",
    featured: false,
    translations: {
      pt: {
        name: "PDV Multiplataforma",
        challenge:
          "Pequenos comércios precisam de um PDV que funcione offline em Windows, Linux, macOS, iOS e Android.",
        architecture:
          "Electron + Node.js backend com PostgreSQL, Redis para cache, emissão NF-e e controle de estoque em Docker.",
        result: "Sistema completo multi-plataforma com fluxo de caixa integrado e deploy containerizado.",
      },
      en: {
        name: "PDV Multiplataforma",
        challenge:
          "Small businesses need a POS that works offline on Windows, Linux, macOS, iOS and Android.",
        architecture:
          "Electron + Node.js backend with PostgreSQL, Redis cache, NF-e issuance and inventory in Docker.",
        result: "Complete multi-platform system with integrated cash flow and containerized deploy.",
      },
      es: {
        name: "PDV Multiplataforma",
        challenge:
          "Pequeños comercios necesitan un PDV offline en Windows, Linux, macOS, iOS y Android.",
        architecture:
          "Electron + Node.js con PostgreSQL, Redis, emisión NF-e e inventario en Docker.",
        result: "Sistema multi-plataforma completo con flujo de caja integrado.",
      },
      he: {
        name: "PDV Multiplataforma",
        challenge: "עסקים קטנים צריכים POS שעובד offline בכל הפלטפורמות.",
        architecture: "Electron + Node.js עם PostgreSQL, Redis, NF-e ו-inventory ב-Docker.",
        result: "מערכת multi-platform מלאה עם cash flow משולב.",
      },
    },
  },
  {
    id: "clone-uber",
    slug: "clone-uber",
    status: "open-source",
    stack: "React Native · NestJS · PostgreSQL · Firebase · Google Maps",
    github: "https://github.com/rafaelferreira2312/clone-uber",
    featured: false,
    translations: {
      pt: {
        name: "Clone Uber",
        challenge:
          "Demonstrar capacidade fullstack mobile com rastreamento em tempo real, pagamentos e painel admin.",
        architecture:
          "React Native apps (passageiro/motorista) + NestJS API + PostgreSQL + Firebase realtime + Google Maps + Stripe/Mercado Pago.",
        result:
          "Plataforma de mobilidade completa com geolocalização live, matching de corridas e split de pagamento.",
      },
      en: {
        name: "Uber Clone",
        challenge:
          "Demonstrate fullstack mobile capability with real-time tracking, payments and admin panel.",
        architecture:
          "React Native apps (rider/driver) + NestJS API + PostgreSQL + Firebase realtime + Google Maps + Stripe/Mercado Pago.",
        result:
          "Complete mobility platform with live geolocation, ride matching and payment split.",
      },
      es: {
        name: "Clone Uber",
        challenge:
          "Demostrar capacidad fullstack mobile con rastreo en tiempo real, pagos y panel admin.",
        architecture:
          "React Native + NestJS API + PostgreSQL + Firebase + Google Maps + Stripe/Mercado Pago.",
        result: "Plataforma de movilidad completa con geolocalización live y matching de viajes.",
      },
      he: {
        name: "Uber Clone",
        challenge: "הדגמת יכולת fullstack mobile עם מעקב real-time, תשלומים ו-admin panel.",
        architecture:
          "React Native + NestJS + PostgreSQL + Firebase + Google Maps + Stripe/Mercado Pago.",
        result: "פלטפורמת mobility מלאה עם geolocation live ו-ride matching.",
      },
    },
  },
  {
    id: "ead",
    slug: "plataformas-cursos-ead",
    status: "open-source",
    stack: "Node.js · Next.js · Python · PostgreSQL · AWS",
    github: "https://github.com/rafaelferreira2312/plataformas-cursos-ead",
    featured: false,
    translations: {
      pt: {
        name: "Plataforma EAD",
        challenge:
          "Instituições precisam de LMS estilo Netflix/Udemy com streaming, matrículas e gestão de conteúdo.",
        architecture:
          "Next.js frontend + Node.js API + Python workers para transcodificação + PostgreSQL + AWS S3/CloudFront.",
        result: "Plataforma educacional completa com CDN, progresso do aluno e certificados automáticos.",
      },
      en: {
        name: "EAD Platform",
        challenge:
          "Institutions need a Netflix/Udemy-style LMS with streaming, enrollment and content management.",
        architecture:
          "Next.js frontend + Node.js API + Python transcoding workers + PostgreSQL + AWS S3/CloudFront.",
        result: "Complete educational platform with CDN, student progress and automatic certificates.",
      },
      es: {
        name: "Plataforma EAD",
        challenge:
          "Instituciones necesitan LMS estilo Netflix/Udemy con streaming, matrículas y gestión de contenido.",
        architecture:
          "Next.js + Node.js API + Python workers + PostgreSQL + AWS S3/CloudFront.",
        result: "Plataforma educacional completa con CDN, progreso y certificados automáticos.",
      },
      he: {
        name: "EAD Platform",
        challenge: "מוסדות צריכים LMS בסגנון Netflix/Udemy עם streaming וניהול תוכן.",
        architecture: "Next.js + Node.js + Python workers + PostgreSQL + AWS S3/CloudFront.",
        result: "פלטפורמה חינוכית מלאה עם CDN, progress ו-certificates אוטומטיים.",
      },
    },
  },
];
