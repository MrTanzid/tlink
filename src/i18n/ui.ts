export const languages = {
  en: "English",
  es: "Español",
  ja: "日本語",
  fr: "Français",
  de: "Deutsch",
  pt: "Português",
  ko: "한국어",
  it: "Italiano",
} as const;

export type SupportedLanguage = keyof typeof languages;
export const defaultLang: SupportedLanguage = "en";

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
    keywords: string[];
    ogTitle: string;
    ogDescription: string;
    locale: string;
  };
  nav: {
    docs: string;
    blog: string;
    faq: string;
    about: string;
    login: string;
    signup: string;
    dashboard: string;
    admin: string;
    logout: string;
  };
  hero: {
    pill: string;
    title: string;
    subtitle: string;
    inputPlaceholder: string;
    shortenButton: string;
    shortening: string;
    subRedirects: string;
    zeroCookies: string;
    freeQr: string;
    permanentLinks: string;
    customAlias: string;
    hideCustomAlias: string;
    freePermanentBadge: string;
    aliasPlaceholder: string;
    aliasDescription: string;
    linkReady: string;
    redirectingAtEdge: string;
    targetLabel: string;
    copied: string;
    copy: string;
    qrCode: string;
    qrModalTitle: string;
    qrModalDesc: string;
    errorDest: string;
    errorInvalid: string;
    errorNetwork: string;
  };
  benefit: {
    tag: string;
    title: string;
    subtitle: string;
    uglyTitle: string;
    uglyBadge: string;
    uglyDesc: string;
    cleanTitle: string;
    cleanBadge: string;
    cleanDesc: string;
  };
  howItWorks: {
    tag: string;
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
  };
  features: {
    tag: string;
    title: string;
    subtitle: string;
    f1Badge: string;
    f1Title: string;
    f1Desc: string;
    f2Badge: string;
    f2Title: string;
    f2Desc: string;
    f3Badge: string;
    f3Title: string;
    f3Desc: string;
    f4Badge: string;
    f4Title: string;
    f4Desc: string;
    f5Badge: string;
    f5Title: string;
    f5Desc: string;
    f6Badge: string;
    f6Title: string;
    f6Desc: string;
  };
  telemetry: {
    tag: string;
    title: string;
    liveStream: string;
    totalClicks: string;
    totalClicksSub: string;
    topCountry: string;
    topCountrySub: string;
    deviceBreakdown: string;
    deviceBreakdownSub: string;
  };
  ecosystem: {
    tag: string;
    title: string;
    desc: string;
    btn: string;
  };
  faq: {
    tag: string;
    title: string;
    q1: string;
    a1: string;
    q2: string;
    a2: string;
    q3: string;
    a3: string;
    q4: string;
    a4: string;
  };
  cta: {
    title: string;
    subtitle: string;
    createAccount: string;
    guestShorten: string;
  };
  footer: {
    description: string;
    hub: string;
    toolsCount: string;
    platform: string;
    platformUrlShortener: string;
    platformVectorQr: string;
    platformBio: string;
    platformAnalytics: string;
    platformApi: string;
    company: string;
    companyAbout: string;
    companyBlog: string;
    companyFaq: string;
    companyContact: string;
    legal: string;
    legalPrivacy: string;
    legalTerms: string;
    legalCookies: string;
    legalDmca: string;
    legalAbuse: string;
    allRightsReserved: string;
  };
}

export const ui: Record<SupportedLanguage, TranslationDictionary> = {
  en: {
    meta: {
      title: "TLink | Free URL Shortener, Custom QR Codes & Bio Pages",
      description:
        "Fast, simple, and privacy-first link management. Shorten long URLs, create free custom vector QR codes, build mobile bio pages, and track real-time click insights. A free tool by TTech.",
      keywords: [
        "URL shortener",
        "free link shortener",
        "custom short link",
        "vector QR code SVG",
        "link in bio builder",
        "click analytics",
        "privacy friendly shortener",
        "geo targeted links",
        "bulk url shortener",
        "TLink",
      ],
      ogTitle: "TLink | Free URL Shortener & Custom Vector QR Codes",
      ogDescription:
        "Double your click-through rate with clean, branded links and vector QR codes. Fast edge redirection with zero tracking cookies.",
      locale: "en_US",
    },
    nav: {
      docs: "Docs",
      blog: "Blog",
      faq: "FAQ",
      about: "About",
      login: "Sign In",
      signup: "Get Started",
      dashboard: "Dashboard",
      admin: "Admin",
      logout: "Sign Out",
    },
    hero: {
      pill: "Fast, Privacy-First URL Shortener & QR Studio",
      title: "Double Your Click-Through Rate with Clean, Branded Links.",
      subtitle:
        "Shorten long URLs, download crisp vector QR codes, and monitor visitor clicks in real time. 100% free with zero tracking cookies.",
      inputPlaceholder: "Paste any long link (e.g. https://yourwebsite.com/article)...",
      shortenButton: "Shorten Link",
      shortening: "Shortening...",
      subRedirects: "Sub-100ms Redirects",
      zeroCookies: "Zero Tracking Cookies",
      freeQr: "Free Vector SVG QR",
      permanentLinks: "Permanent Links",
      customAlias: "Add custom alias (optional)",
      hideCustomAlias: "Hide custom alias",
      freePermanentBadge: "Free permanent link",
      aliasPlaceholder: "my-custom-name",
      aliasDescription: "Make your link memorable with a short name like tlink.bond/launch.",
      linkReady: "Link Ready to Share",
      redirectingAtEdge: "Redirecting at edge",
      targetLabel: "Target",
      copied: "Copied",
      copy: "Copy",
      qrCode: "QR Code",
      qrModalTitle: "Vector QR Code for Short Link",
      qrModalDesc: "Scan with any smartphone or export in lossless vector SVG and high-resolution PNG.",
      errorDest: "Please enter a valid destination link.",
      errorInvalid: "Enter a valid HTTP or HTTPS web address.",
      errorNetwork: "Network connection issue. Please check your network and retry.",
    },
    benefit: {
      tag: "Higher Conversions",
      title: "People Click Links They Trust",
      subtitle:
        "Long URLs packed with messy tracking tokens look suspicious in emails, social bios, and text messages. Clean short links build confidence.",
      uglyTitle: "Cluttered Long URL",
      uglyBadge: "Low Click Rate",
      uglyDesc: "Difficult to read, easily broken by line wraps, and suspicious to privacy-conscious visitors.",
      cleanTitle: "Clean TLink Short URL",
      cleanBadge: "Up to 34% More Clicks",
      cleanDesc: "Clean, memorable, and instant to share across social posts, packaging, print, and messages.",
    },
    howItWorks: {
      tag: "Quick Setup",
      title: "How It Works in 3 Easy Steps",
      subtitle: "Get clean, branded links ready to share in less than 30 seconds.",
      step1Title: "Paste your link",
      step1Desc: "Drop any long web address into the shortener. Works with campaign URLs, affiliate links, and social posts.",
      step2Title: "Add a custom name",
      step2Desc: "Create a memorable alias like tlink.bond/launch and download a crisp vector QR code for print or screen.",
      step3Title: "Share and measure",
      step3Desc: "Post your clean short link anywhere. Watch real-time clicks, top countries, and devices update live.",
    },
    features: {
      tag: "Essential Tools",
      title: "Everything You Need to Share and Track",
      subtitle: "Built for speed, privacy compliance, and everyday reliability with no hidden fees.",
      f1Badge: "High Click-Through",
      f1Title: "Clean, Memorable Links",
      f1Desc: "Replace clunky tracking parameters with short, branded links people actually trust to click. Custom aliases help your audience recognize your brand instantly.",
      f2Badge: "Precision Geo",
      f2Title: "Detect Visitor Country & City",
      f2Desc: "Measure clicks down to metropolitan cities and countries in real time without tracking cookies. Send visitors in different regions to localized stores automatically.",
      f3Badge: "Print-Ready Vector",
      f3Title: "Lossless QR Code Studio",
      f3Desc: "Export sharp vector SVG and high-resolution PNG codes with error correction. Perfect for restaurant menus, packaging, banners, and business cards without watermarks.",
      f4Badge: "Sub-45ms Edge",
      f4Title: "Instant Edge Redirection",
      f4Desc: "Stateless Anycast edge delivery providing instant HTTP 302 redirects with zero intermediate delay, zero splash screens, and immediate mobile app execution.",
      f5Badge: "Zero Tracking Cookies",
      f5Title: "Real-Time Click Insights",
      f5Desc: "Monitor live click traffic, geographic countries, and device types. Fully compliant with EU GDPR and California CCPA without annoying cookie consent popups.",
      f6Badge: "Mobile Ready",
      f6Title: "Free Link-in-Bio Pages",
      f6Desc: "Build a sleek, mobile-optimized landing page for your Instagram, TikTok, and YouTube bios. Share all your projects, store links, and socials from one link.",
    },
    telemetry: {
      tag: "Zero-Cookie Telemetry",
      title: "Actionable Click Data Without Privacy Compromises",
      liveStream: "Live Event Stream",
      totalClicks: "Total Clicks",
      totalClicksSub: "Real-time edge counts",
      topCountry: "Top Country",
      topCountrySub: "Stateless CDN header parsing",
      deviceBreakdown: "Device Breakdown",
      deviceBreakdownSub: "Zero canvas fingerprinting",
    },
    ecosystem: {
      tag: "Free Companion Utilities",
      title: "Explore 410+ Free Tools on TTech",
      desc: "TLink is part of the TTech family. Need to convert PDFs, edit images, test JSON, or format code? Visit ttech.bond for hundreds of free browser-based tools.",
      btn: "Visit TTech Hub (ttech.bond)",
    },
    faq: {
      tag: "Clear Answers",
      title: "Common Questions Before You Start",
      q1: "Is TLink completely free?",
      a1: "Yes. Shortening links, custom aliases, vector QR downloads, and bio pages are 100% free. There are no surprise monthly subscriptions or hidden paywalls.",
      q2: "Will my shortened links expire?",
      a2: "No. Short links created on TLink remain active permanently by default. They will never expire unless you choose to delete them in your account.",
      q3: "Do you place tracking cookies on visitors?",
      a3: "Never. We collect aggregated analytics from standard HTTP headers. We do not write tracking cookies or build cross-site behavioral profiles.",
      q4: "Can I download vector SVG QR codes without paying?",
      a4: "Yes. Every short link generates an instant vector SVG and high-DPI PNG QR code ready to download for digital and commercial print use.",
    },
    cta: {
      title: "Shorten Your First Link in Seconds",
      subtitle: "No credit card required. No expiring links. No watermarks on QR codes.",
      createAccount: "Create Free Account",
      guestShorten: "Shorten as Guest",
    },
    footer: {
      description:
        "Simple, fast, and privacy-first URL shortener with free vector QR codes, link-in-bio pages, and real-time click insights. Part of the TTech online utility suite.",
      hub: "TTech Hub",
      toolsCount: "410+ Free Tools",
      platform: "Platform",
      platformUrlShortener: "URL Shortener",
      platformVectorQr: "Vector QR Studio",
      platformBio: "Link in Bio Pages",
      platformAnalytics: "Click Analytics",
      platformApi: "Developer API",
      company: "Company",
      companyAbout: "About TLink",
      companyBlog: "Blog & Updates",
      companyFaq: "FAQ",
      companyContact: "Contact & Support",
      legal: "Legal & Trust",
      legalPrivacy: "Privacy Policy",
      legalTerms: "Terms of Service",
      legalCookies: "Cookie Policy",
      legalDmca: "DMCA Notice",
      legalAbuse: "Report Abuse",
      allRightsReserved: "All rights reserved. Built with privacy and performance at heart.",
    },
  },
  es: {
    meta: {
      title: "TLink | Acortador de Enlaces Gratis, Códigos QR y Páginas Bio",
      description:
        "Gestión de enlaces rápida, sencilla y privada. Acorta URLs largas, crea códigos QR vectoriales gratis, diseña páginas bio para redes y analiza clics en tiempo real. Herramienta gratuita de TTech.",
      keywords: [
        "acortador de enlaces",
        "acortar url gratis",
        "enlaces cortos personalizados",
        "generador de codigos qr vectoriales svg",
        "pagina bio enlaces",
        "estadisticas de clics",
        "acortador sin cookies",
        "acortador masivo url",
        "TLink español",
      ],
      ogTitle: "TLink | Acortador de Enlaces Gratis y Códigos QR Vectoriales",
      ogDescription:
        "Duplica tu tasa de clics con enlaces cortos y códigos QR de alta definición. Redirección ultra rápida en el edge sin cookies de rastreo.",
      locale: "es_ES",
    },
    nav: {
      docs: "Documentación",
      blog: "Blog",
      faq: "Preguntas",
      about: "Nosotros",
      login: "Iniciar Sesión",
      signup: "Comenzar Gratis",
      dashboard: "Panel",
      admin: "Admin",
      logout: "Cerrar Sesión",
    },
    hero: {
      pill: "Acortador de Enlaces Rápido, Privado y Estudio QR",
      title: "Duplica tu Tasa de Clics con Enlaces Cortos y Profesionales.",
      subtitle:
        "Acorta URLs largas, descarga códigos QR vectoriales de alta definición y monitorea los clics de tus visitantes en tiempo real. 100% gratis y sin cookies de rastreo.",
      inputPlaceholder: "Pega cualquier enlace largo (ej. https://tudominio.com/articulo)...",
      shortenButton: "Acortar Enlace",
      shortening: "Acortando...",
      subRedirects: "Redirección en <100ms",
      zeroCookies: "Cero Cookies de Rastreo",
      freeQr: "QR Vectorial SVG Gratis",
      permanentLinks: "Enlaces Permanentes",
      customAlias: "Añadir alias personalizado (opcional)",
      hideCustomAlias: "Ocultar alias",
      freePermanentBadge: "Enlace permanente gratis",
      aliasPlaceholder: "mi-nombre-personalizado",
      aliasDescription: "Haz tu enlace memorable con un nombre corto como tlink.bond/lanzamiento.",
      linkReady: "Enlace Listo para Compartir",
      redirectingAtEdge: "Redirección ultra rápida",
      targetLabel: "Destino",
      copied: "¡Copiado!",
      copy: "Copiar",
      qrCode: "Código QR",
      qrModalTitle: "Código QR Vectorial para Enlace Corto",
      qrModalDesc: "Escanéalo con cualquier smartphone o descárgalo en SVG vectorial sin pérdidas o PNG de alta resolución.",
      errorDest: "Por favor, introduce un enlace de destino válido.",
      errorInvalid: "Introduce una dirección web HTTP o HTTPS válida.",
      errorNetwork: "Error de conexión de red. Comprueba tu conexión y vuelve a intentarlo.",
    },
    benefit: {
      tag: "Mayor Conversión",
      title: "Las Personas Hacen Clic en Enlaces Confiables",
      subtitle:
        "Las URLs interminables llenas de parámetros de seguimiento generan desconfianza en correos, biografías y mensajes. Los enlaces cortos limpios inspiran seguridad inmediata.",
      uglyTitle: "URL Larga y Confusa",
      uglyBadge: "Baja Tasa de Clics",
      uglyDesc: "Difícil de leer, se rompe con saltos de línea y resulta sospechosa para los usuarios conscientes de su privacidad.",
      cleanTitle: "Enlace Corto TLink Limpio",
      cleanBadge: "Hasta un 34% Más Clics",
      cleanDesc: "Elegante, fácil de recordar y perfecto para compartir en redes sociales, empaques, folletos impresos y mensajería.",
    },
    howItWorks: {
      tag: "Configuración Rápida",
      title: "Cómo Funciona en 3 Simples Pasos",
      subtitle: "Obtén enlaces cortos profesionales listos para compartir en menos de 30 segundos.",
      step1Title: "Pega tu enlace",
      step1Desc: "Introduce cualquier URL larga en el acortador. Compatible con enlaces de campañas publicitarias, afiliados y publicaciones.",
      step2Title: "Personaliza el alias",
      step2Desc: "Crea un alias memorable como tlink.bond/oferta y descarga un código QR vectorial nítido para impresión o pantalla.",
      step3Title: "Comparte y analiza",
      step3Desc: "Publica tu enlace acortado donde quieras. Observa los clics en tiempo real, los países principales y los dispositivos al instante.",
    },
    features: {
      tag: "Herramientas Esenciales",
      title: "Todo lo que Necesitas para Compartir y Medir",
      subtitle: "Diseñado para máxima velocidad, estricto respeto a la privacidad y fiabilidad permanente sin cargos ocultos.",
      f1Badge: "Mayor Tasa de Clics",
      f1Title: "Enlaces Limpios y Memorables",
      f1Desc: "Reemplaza parámetros molestos con enlaces cortos en los que tu audiencia confía plenamente. Los alias personalizados refuerzan tu marca al instante.",
      f2Badge: "Geolocalización Precisa",
      f2Title: "Detección de País y Ciudad",
      f2Desc: "Mide clics por país y ciudad en tiempo real sin cookies de rastreo. Dirige visitantes de distintas regiones a tiendas locales automáticamente.",
      f3Badge: "Vectorial para Impresión",
      f3Title: "Estudio de Códigos QR Sin Pérdidas",
      f3Desc: "Exporta códigos SVG vectoriales e imágenes PNG de alta resolución con corrección de errores. Ideal para cartas de restaurantes, envases y tarjetas sin marcas de agua.",
      f4Badge: "Edge en <45ms",
      f4Title: "Redirección Instantánea en el Edge",
      f4Desc: "Entrega perimetral Anycast con redirección HTTP 302 sin intermediarios, sin pantallas de espera y con apertura inmediata de aplicaciones móviles.",
      f5Badge: "Sin Cookies de Rastreo",
      f5Title: "Analítica en Tiempo Real",
      f5Desc: "Supervisa el tráfico de clics, países y tipos de dispositivo en directo. Cumple al 100% con RGPD europeo y CCPA sin molestos avisos de cookies.",
      f6Badge: "Optimizado para Móviles",
      f6Title: "Páginas Bio de Enlaces Gratuitas",
      f6Desc: "Crea una página de aterrizaje moderna para tus biografías de Instagram, TikTok y YouTube. Agrupa tus proyectos, tiendas y redes en un único enlace.",
    },
    telemetry: {
      tag: "Telemetría Sin Cookies",
      title: "Datos de Clics Útiles sin Vulnerar la Privacidad",
      liveStream: "Transmisión en Vivo",
      totalClicks: "Clics Totales",
      totalClicksSub: "Recuento perimetral en tiempo real",
      topCountry: "País Principal",
      topCountrySub: "Análisis de cabeceras CDN sin estado",
      deviceBreakdown: "Desglose de Dispositivos",
      deviceBreakdownSub: "Sin huella digital de navegador",
    },
    ecosystem: {
      tag: "Utilidades Complementarias Gratuitas",
      title: "Descubre más de 410 Herramientas Gratuitas en TTech",
      desc: "¿Necesitas convertir PDFs, editar imágenes, formatear código o comprobar JSON? Visita ttech.bond para acceder a cientos de utilidades en tu navegador.",
      btn: "Visitar TTech Hub (ttech.bond)",
    },
    faq: {
      tag: "Respuestas Claras",
      title: "Preguntas Frecuentes",
      q1: "¿TLink es completamente gratuito?",
      a1: "Sí. Acortar enlaces, crear alias personalizados, descargar códigos QR vectoriales y diseñar páginas bio es 100% gratis, sin cuotas mensuales ni suscripciones sorpresa.",
      q2: "¿Mis enlaces acortados caducarán?",
      a2: "No. Los enlaces creados en TLink permanecen activos permanentemente por defecto. Nunca vencerán a menos que decidas eliminarlos desde tu cuenta.",
      q3: "¿Colocan cookies de rastreo a mis visitantes?",
      a3: "Jamás. Recopilamos análisis agregados mediante cabeceras HTTP estándar del servidor. No instalamos cookies de rastreo ni elaboramos perfiles de comportamiento cruzado.",
      q4: "¿Puedo descargar códigos QR en SVG vectorial sin pagar?",
      a4: "Sí. Cada enlace corto genera al instante un código QR en formato vectorial SVG y PNG de alta resolución listo para uso digital e impresión comercial.",
    },
    cta: {
      title: "Acorta tu Primer Enlace en Segundos",
      subtitle: "Sin tarjeta de crédito. Sin enlaces que caduquen. Sin marcas de agua en tus códigos QR.",
      createAccount: "Crear Cuenta Gratis",
      guestShorten: "Acortar como Invitado",
    },
    footer: {
      description:
        "Acortador de enlaces rápido, intuitivo y centrado en la privacidad con códigos QR vectoriales gratuitos, páginas bio y analítica en tiempo real. Parte de la suite TTech.",
      hub: "Portal TTech",
      toolsCount: "410+ Herramientas Gratis",
      platform: "Plataforma",
      platformUrlShortener: "Acortador de URL",
      platformVectorQr: "Estudio QR Vectorial",
      platformBio: "Páginas Link in Bio",
      platformAnalytics: "Analítica de Clics",
      platformApi: "API para Desarrolladores",
      company: "Compañía",
      companyAbout: "Acerca de TLink",
      companyBlog: "Blog y Novedades",
      companyFaq: "Preguntas Frecuentes",
      companyContact: "Contacto y Soporte",
      legal: "Legal y Confianza",
      legalPrivacy: "Política de Privacidad",
      legalTerms: "Términos del Servicio",
      legalCookies: "Política de Cookies",
      legalDmca: "Aviso DMCA",
      legalAbuse: "Denunciar Abuso",
      allRightsReserved: "Todos los derechos reservados. Creado con máxima privacidad y rendimiento.",
    },
  },
  ja: {
    meta: {
      title: "TLink | 無料URL短縮サービス・ベクターQRコード作成・バイオリンク",
      description:
        "高速で安全、プライバシー第一の無料URL短縮プラットフォーム。長いURLを短縮し、高品質なSVGベクターQRコードを作成。リアルタイムのクリック解析とバイオページ作成に対応。TTech提供。",
      keywords: [
        "URL短縮",
        "無料URL短縮",
        "短縮リンク作成",
        "カスタム短縮URL",
        "QRコード作成",
        "ベクターQRコード",
        "バイオリンク",
        "クリック解析",
        "クッキー不使用",
        "TLink 日本語",
      ],
      ogTitle: "TLink | 無料URL短縮ツール & ベクターQRコードジェネレーター",
      ogDescription:
        "信頼性の高い短いブランドリンクと高解像度QRコードでクリック率を大幅向上。クッキー不要、エッジ環境での超高速リダイレクト。",
      locale: "ja_JP",
    },
    nav: {
      docs: "ドキュメント",
      blog: "ブログ",
      faq: "よくある質問",
      about: "TLinkについて",
      login: "ログイン",
      signup: "無料登録",
      dashboard: "ダッシュボード",
      admin: "管理者",
      logout: "ログアウト",
    },
    hero: {
      pill: "超高速・プライバシー優先のURL短縮 & QRコードスタジオ",
      title: "クリーンな短縮リンクでクリック率を最大化。",
      subtitle:
        "長いURLをスマートに短縮し、ベクターSVGのQRコードを即座に生成。訪問者のクリック数や国別データをリアルタイムに解析。追跡クッキー一切なし、完全無料。",
      inputPlaceholder: "長いURLを入力（例: https://example.com/article）...",
      shortenButton: "リンクを短縮",
      shortening: "短縮中...",
      subRedirects: "100ms未満のリダイレクト",
      zeroCookies: "追跡クッキー不使用",
      freeQr: "無料ベクターSVG QRコード",
      permanentLinks: "無期限リンク保証",
      customAlias: "カスタムURL名を設定（任意）",
      hideCustomAlias: "カスタムURL名を隠す",
      freePermanentBadge: "無期限で無料利用可能",
      aliasPlaceholder: "my-custom-name",
      aliasDescription: "tlink.bond/launch のような覚えやすい名前を設定できます。",
      linkReady: "短縮リンクが完成しました",
      redirectingAtEdge: "エッジサーバーから即時転送",
      targetLabel: "転送先",
      copied: "コピー完了",
      copy: "コピー",
      qrCode: "QRコード",
      qrModalTitle: "短縮リンク用ベクターQRコード",
      qrModalDesc: "スマートフォンでそのまま読み取り可能。印刷用ロスレスSVGや高解像度PNGでダウンロードできます。",
      errorDest: "有効な転送先URLを入力してください。",
      errorInvalid: "HTTPまたはHTTPSから始まる有効なWebアドレスを入力してください。",
      errorNetwork: "通信エラーが発生しました。ネットワーク接続を確認して再試行してください。",
    },
    benefit: {
      tag: "コンバージョン向上",
      title: "ユーザーは信頼できるリンクをクリックします",
      subtitle:
        "複雑なトラッキングパラメータが付いた長いURLは、SNSやメールで怪しまれがちです。整った短いリンクはクリックへの信頼を生み出します。",
      uglyTitle: "長くて複雑なURL",
      uglyBadge: "クリック率低下",
      uglyDesc: "読みにくく、途中で改行されて破損しやすく、セキュリティに敏感なユーザーから警戒されます。",
      cleanTitle: "スマートなTLink短縮URL",
      cleanBadge: "クリック率最大34%向上",
      cleanDesc: "シンプルで覚えやすく、SNS投稿や商品パッケージ、印刷チラシ、メッセージで即座に共有可能。",
    },
    howItWorks: {
      tag: "簡単3ステップ",
      title: "わずか30秒で短縮リンクを作成",
      subtitle: "直感的な操作ですぐに使える洗練されたリンクマネージャー。",
      step1Title: "URLを貼り付け",
      step1Desc: "短縮したい長いリンクを入力欄にペースト。広告用URL、アフィリエイト、SNSリンクに完全対応。",
      step2Title: "カスタム名を指定",
      step2Desc: "覚えやすい短縮エイリアスを設定し、印刷やWeb用の高精細QRコードをワンクリックで生成。",
      step3Title: "共有して分析",
      step3Desc: "生成したリンクを自由に共有。リアルタイムのクリック数、主要国、閲覧端末がすぐに確認できます。",
    },
    features: {
      tag: "充実の機能",
      title: "リンク共有と解析に必要なすべてを提供",
      subtitle: "圧倒的な転送速度、プライバシー厳守、隠れた課金のない永久無料設計。",
      f1Badge: "高クリック率",
      f1Title: "シンプルで記憶に残るURL",
      f1Desc: "長大なパラメータを信頼できる短縮URLに変換。カスタムエイリアスであなたのブランド認知度を向上させます。",
      f2Badge: "高精度地域解析",
      f2Title: "訪問者の国・都市をリアルタイム判定",
      f2Desc: "クッキーを使わずに都市・国単位のクリック動向を測定。地域ごとに適切なローカルページへの誘導もスムーズに行えます。",
      f3Badge: "印刷品質ベクター",
      f3Title: "ベクターQRコード生成スタジオ",
      f3Desc: "エラー訂正機能付きの高画質SVGおよび高精細PNGで書き出し。メニュー表や名刺、ポスターに透かしなしで使用可能。",
      f4Badge: "超高速エッジ処理",
      f4Title: "45ms未満の即時リダイレクト",
      f4Desc: "Anycastエッジネットワークによる直接転送。中間画面や広告を一切挟まず、アプリへ素早く誘導します。",
      f5Badge: "クッキー完全不使用",
      f5Title: "リアルタイムクリック統計",
      f5Desc: "アクセス集中時もリアルタイムに反映。GDPRやプライバシー規制に完全準拠し、煩わしいクッキー同意バナーも不要です。",
      f6Badge: "モバイル最適化",
      f6Title: "無料バイオリンク作成機能",
      f6Desc: "Instagram、TikTok、YouTubeなどのプロフィールに最適なまとめリンクページを数分で作成。複数のSNSや商品を1つに集約。",
    },
    telemetry: {
      tag: "クッキーフリー解析",
      title: "プライバシーを保護しながら実用的なデータを取得",
      liveStream: "リアルタイム配信中",
      totalClicks: "総クリック数",
      totalClicksSub: "エッジ処理でのリアルタイム集計",
      topCountry: "最多アクセス国",
      topCountrySub: "ステートレスなCDNヘッダー解析",
      deviceBreakdown: "利用端末の割合",
      deviceBreakdownSub: "ブラウザフィンガープリントなし",
    },
    ecosystem: {
      tag: "無料ツール群",
      title: "TTechの410種以上の無料ツールを体験",
      desc: "TLinkはTTechオンラインツール群の一員です。PDF変換、画像編集、JSONテスト、コード整形などブラウザ完結の便利ツールが満載。",
      btn: "TTech Hubを訪問 (ttech.bond)",
    },
    faq: {
      tag: "よくある質問",
      title: "ご利用前の疑問にお答えします",
      q1: "TLinkは本当に完全無料ですか？",
      a1: "はい。URL短縮、カスタムエイリアス設定、ベクターQRコード出力、バイオリンク作成などすべての機能を無料で利用可能です。月額費用や隠れた課金はありません。",
      q2: "作成した短縮リンクに有効期限はありますか？",
      a2: "いいえ。TLinkで作成されたリンクは原則として無期限で機能し続けます。ご自身のアカウントで削除しない限り失効することはありません。",
      q3: "訪問者に追跡クッキーを付与しますか？",
      a3: "一切付与しません。標準的なHTTPヘッダー情報から集約された統計のみを解析し、クロスサイト追跡やプロファイリングは行いません。",
      q4: "ベクターSVGのQRコードは無料でダウンロードできますか？",
      a4: "はい。すべての短縮リンクで劣化のないベクターSVGおよび高解像度PNGのQRコードを無料で無制限に出力できます。",
    },
    cta: {
      title: "今すぐ最初のリンクを短縮してみましょう",
      subtitle: "クレジットカード登録不要。リンク期限なし。QRコードの透かしなし。",
      createAccount: "無料アカウントを作成",
      guestShorten: "登録せずに試す",
    },
    footer: {
      description:
        "プライバシーファーストの高速URL短縮サービス。高品質ベクターQRコード、バイオリンク、リアルタイム解析を提供。TTech提供ツール。",
      hub: "TTech ポータル",
      toolsCount: "410以上の無料ツール",
      platform: "プラットフォーム",
      platformUrlShortener: "URL短縮機能",
      platformVectorQr: "ベクターQRスタジオ",
      platformBio: "バイオリンクページ",
      platformAnalytics: "アクセス解析",
      platformApi: "開発者API",
      company: "運営情報",
      companyAbout: "TLinkについて",
      companyBlog: "ブログ & 更新情報",
      companyFaq: "よくある質問",
      companyContact: "お問い合わせ",
      legal: "利用規約 & プライバシー",
      legalPrivacy: "プライバシーポリシー",
      legalTerms: "利用規約",
      legalCookies: "クッキーポリシー",
      legalDmca: "DMCA通知",
      legalAbuse: "不正利用の通報",
      allRightsReserved: "無断転載を禁じます。プライバシーと最高速度を追求して構築されています。",
    },
  },
  fr: {
    meta: {
      title: "TLink | Raccourcisseur d'URL Gratuit, Codes QR Vectoriels & Page Bio",
      description:
        "Gestionnaire de liens ultra-rapide et respectueux de la vie privée. Raccourcissez vos URL, générez des codes QR vectoriels SVG gratuits, créez des pages bio mobiles et suivez les clics en temps réel. Outil gratuit par TTech.",
      keywords: [
        "raccourcisseur url",
        "reducteur de lien gratuit",
        "liens courts personnalises",
        "generateur de code qr vectoriel svg",
        "page lien bio",
        "statistiques de clics",
        "sans cookies de pistage",
        "raccourcisseur de lien tlink",
        "TLink francais",
      ],
      ogTitle: "TLink | Raccourcisseur d'URL Gratuit & Codes QR Vectoriels",
      ogDescription:
        "Doublez votre taux de clics avec des liens courts professionnels et des codes QR haute définition. Redirection instantanée au niveau de l'Edge sans cookies de pistage.",
      locale: "fr_FR",
    },
    nav: {
      docs: "Documentation",
      blog: "Blog",
      faq: "FAQ",
      about: "À Propos",
      login: "Connexion",
      signup: "Commencer",
      dashboard: "Tableau de Bord",
      admin: "Admin",
      logout: "Déconnexion",
    },
    hero: {
      pill: "Raccourcisseur d'URL Rapide & Studio QR Respectueux de la Vie Privée",
      title: "Multipliez Vos Clics Grâce à des Liens Courts et Soignés.",
      subtitle:
        "Raccourcissez vos longues adresses web, téléchargez des codes QR vectoriels nets et analysez vos visiteurs en temps réel. 100% gratuit et sans aucun cookie de pistage.",
      inputPlaceholder: "Collez votre lien long (ex. https://votresite.com/page)...",
      shortenButton: "Raccourcir le Lien",
      shortening: "Raccourcissement...",
      subRedirects: "Redirection en <100ms",
      zeroCookies: "Zéro Cookie de Pistage",
      freeQr: "QR Vectoriel SVG Gratuit",
      permanentLinks: "Liens Permanents",
      customAlias: "Personnaliser le lien (facultatif)",
      hideCustomAlias: "Masquer la personnalisation",
      freePermanentBadge: "Lien permanent gratuit",
      aliasPlaceholder: "mon-lien-personnalise",
      aliasDescription: "Rendez votre lien mémorisable comme tlink.bond/lancement.",
      linkReady: "Lien Prêt à Être Partagé",
      redirectingAtEdge: "Redirection Edge ultra-rapide",
      targetLabel: "Cible",
      copied: "Copié !",
      copy: "Copier",
      qrCode: "Code QR",
      qrModalTitle: "Code QR Vectoriel pour Lien Court",
      qrModalDesc: "Scannable avec tout smartphone et téléchargeable en SVG vectoriel sans perte ou PNG haute résolution.",
      errorDest: "Veuillez saisir un lien de destination valide.",
      errorInvalid: "Veuillez entrer une adresse web HTTP ou HTTPS valide.",
      errorNetwork: "Problème de connexion réseau. Vérifiez votre réseau et réessayez.",
    },
    benefit: {
      tag: "Plus de Conversions",
      title: "Les Internautes Cliquent sur les Liens en Toute Confiance",
      subtitle:
        "Les URL interminables saturées de balises de pistage éveillent la méfiance dans les e-mails et les réseaux sociaux. Un lien court et propre rassure instantanément.",
      uglyTitle: "URL Longue et Encombrée",
      uglyBadge: "Faible Taux de Clics",
      uglyDesc: "Difficile à lire, coupée par les retours à la ligne et suspecte pour les utilisateurs soucieux de leur vie privée.",
      cleanTitle: "Lien Court TLink Épuré",
      cleanBadge: "Jusqu'à 34% de Clics en Plus",
      cleanDesc: "Clair, mémorisable et instantané à partager sur les réseaux, les emballages, les supports imprimés et les SMS.",
    },
    howItWorks: {
      tag: "Configuration Express",
      title: "Fonctionnement en 3 Étapes Simples",
      subtitle: "Obtenez des liens courts de marque prêts à l'emploi en moins de 30 secondes.",
      step1Title: "Collez votre lien",
      step1Desc: "Insérez votre longue URL dans le champ. Compatible avec les URL de campagnes marketing, d'affiliation et de réseaux sociaux.",
      step2Title: "Personnalisez le nom",
      step2Desc: "Créez un alias facile à retenir tel que tlink.bond/offre et téléchargez un code QR vectoriel net pour l'impression.",
      step3Title: "Partagez et mesurez",
      step3Desc: "Diffusez votre lien n'importe où. Observez en direct les clics, les pays principaux et les types d'appareils.",
    },
    features: {
      tag: "Outils Essentiels",
      title: "Tout ce Dont Vous Avez Besoin pour Partager et Mesurer",
      subtitle: "Conçu pour la vitesse extrême, la conformité RGPD stricte et la pérennité sans frais cachés.",
      f1Badge: "Fort Engagement",
      f1Title: "Liens Propres et Mémorables",
      f1Desc: "Remplacez les paramètres obscurs par des liens courts qui inspirent confiance. Les alias sur mesure valorisent votre identité de marque.",
      f2Badge: "Géolocalisation Précise",
      f2Title: "Détection du Pays et de la Ville",
      f2Desc: "Mesurez les clics par ville et pays en direct sans cookies. Redirigez automatiquement vos visiteurs vers leurs boutiques régionales.",
      f3Badge: "Qualité Impression",
      f3Title: "Studio de Codes QR Vectoriels",
      f3Desc: "Exportez en SVG vectoriel et PNG haute définition avec correction d'erreur. Idéal pour menus, emballages et cartes de visite sans filigrane.",
      f4Badge: "Edge en <45ms",
      f4Title: "Redirection Edge Immédiate",
      f4Desc: "Distribution Anycast garantissant une redirection HTTP 302 instantanée sans délai intermédiaire, sans publicité et compatible applis mobiles.",
      f5Badge: "Sans Cookie Traceur",
      f5Title: "Statistiques de Clics en Direct",
      f5Desc: "Suivez le volume de clics, la provenance géographique et les appareils en direct. Conforme RGPD sans bandeau de consentement agaçant.",
      f6Badge: "Adapté aux Mobiles",
      f6Title: "Pages Bio Multi-Liens Gratuites",
      f6Desc: "Créez une page de destination épurée pour vos profils Instagram, TikTok et YouTube. Regroupez tous vos projets et liens en un clic.",
    },
    telemetry: {
      tag: "Télémétrie Sans Cookie",
      title: "Des Données Exploitables Sans Compromettre la Vie Privée",
      liveStream: "Flux d'Événements en Direct",
      totalClicks: "Clics Totaux",
      totalClicksSub: "Comptabilisation Edge en direct",
      topCountry: "Pays Numéro 1",
      topCountrySub: "Analyse d'en-têtes CDN sans état",
      deviceBreakdown: "Répartition des Appareils",
      deviceBreakdownSub: "Zéro empreinte numérique",
    },
    ecosystem: {
      tag: "Suite d'Outils Gratuits",
      title: "Explorez Plus de 410 Outils Gratuits sur TTech",
      desc: "TLink fait partie de l'écosystème TTech. Besoin de convertir des PDF, retoucher des images ou formater du code ? Visitez ttech.bond pour des centaines d'outils en ligne.",
      btn: "Découvrir TTech Hub (ttech.bond)",
    },
    faq: {
      tag: "Réponses Claires",
      title: "Questions Fréquentes Avant de Commencer",
      q1: "TLink est-il totalement gratuit ?",
      a1: "Oui. Le raccourcissement, les alias personnalisés, les téléchargements de QR vectoriels et les pages bio sont 100% gratuits, sans abonnement caché.",
      q2: "Mes liens raccourcis vont-ils expirer ?",
      a2: "Non. Les liens créés sur TLink restent actifs en permanence par défaut. Ils n'expireront jamais à moins que vous ne les supprimiez.",
      q3: "Placez-vous des cookies de pistage sur mes visiteurs ?",
      a3: "Jamais. Nous analysons uniquement les en-têtes HTTP standards du serveur. Nous ne déposons aucun cookie tiers de ciblage comportemental.",
      q4: "Puis-je télécharger des QR codes en SVG vectoriel sans payer ?",
      a4: "Oui. Chaque lien court génère un QR code vectoriel SVG et une image PNG haute définition, prêts pour l'impression professionnelle.",
    },
    cta: {
      title: "Raccourcissez Votre Premier Lien en Quelques Secondes",
      subtitle: "Sans carte bancaire. Sans expiration de lien. Sans filigrane sur vos QR codes.",
      createAccount: "Créer un Compte Gratuit",
      guestShorten: "Essayer sans Inscription",
    },
    footer: {
      description:
        "Raccourcisseur d'URL rapide, élégant et centré sur la confidentialité avec QR codes vectoriels gratuits, pages bio et statistiques en temps réel. Membre de la suite TTech.",
      hub: "Portail TTech",
      toolsCount: "410+ Outils Gratuits",
      platform: "Plateforme",
      platformUrlShortener: "Raccourcisseur d'URL",
      platformVectorQr: "Studio QR Vectoriel",
      platformBio: "Pages Lien Bio",
      platformAnalytics: "Statistiques de Clics",
      platformApi: "API Développeur",
      company: "Entreprise",
      companyAbout: "À Propos de TLink",
      companyBlog: "Blog et Nouveautés",
      companyFaq: "FAQ",
      companyContact: "Contact et Support",
      legal: "Mentions Légales",
      legalPrivacy: "Politique de Confidentialité",
      legalTerms: "Conditions d'Utilisation",
      legalCookies: "Politique des Cookies",
      legalDmca: "Notification DMCA",
      legalAbuse: "Signaler un Abus",
      allRightsReserved: "Tous droits réservés. Conçu pour allier vitesse maximale et respect strict de la vie privée.",
    },
  },
  de: {
    meta: {
      title: "TLink | Kostenloser URL-Shortener, Vektor-QR-Codes & Bio-Seiten",
      description:
        "Schnelles, datenschutzfreundliches Link-Management. Kürzen Sie lange URLs, erstellen Sie kostenlose Vektor-QR-Codes (SVG), gestalten Sie Bio-Seiten für Social Media und analysieren Sie Klicks in Echtzeit. Von TTech.",
      keywords: [
        "URL kürzen",
        "kostenloser Link Shortener",
        "Kurzlink erstellen",
        "Vektor QR Code Generator SVG",
        "Link in Bio Seite",
        "Klick-Statistiken",
        "ohne Tracking Cookies",
        "URL Shortener deutsch",
        "TLink",
      ],
      ogTitle: "TLink | Kostenloser URL-Kürzer & Vektor-QR-Code-Studio",
      ogDescription:
        "Steigern Sie Ihre Klickrate mit sauberen Markenlinks und gestochen scharfen QR-Codes. Blitzschnelle Edge-Weiterleitung ohne Tracking-Cookies.",
      locale: "de_DE",
    },
    nav: {
      docs: "Dokumentation",
      blog: "Blog",
      faq: "FAQ",
      about: "Über Uns",
      login: "Anmelden",
      signup: "Kostenlos Starten",
      dashboard: "Dashboard",
      admin: "Admin",
      logout: "Abmelden",
    },
    hero: {
      pill: "Schneller, datenschutzfreundlicher URL-Kürzer & QR-Studio",
      title: "Verdoppeln Sie Ihre Klickrate mit sauberen Kurzlinks.",
      subtitle:
        "Kürzen Sie lange Webadressen, laden Sie verlustfreie Vektor-QR-Codes herunter und verfolgen Sie Klicks in Echtzeit. 100% kostenlos und ohne Tracking-Cookies.",
      inputPlaceholder: "Fügen Sie eine lange URL ein (z. B. https://ihre-website.de/seite)...",
      shortenButton: "Link Kürzen",
      shortening: "Kürzen...",
      subRedirects: "Weiterleitung in <100ms",
      zeroCookies: "Keine Tracking-Cookies",
      freeQr: "Kostenloser SVG-Vektor-QR",
      permanentLinks: "Dauerhaft Gültige Links",
      customAlias: "Eigenen Wunschnamen festlegen (optional)",
      hideCustomAlias: "Wunschnamen ausblenden",
      freePermanentBadge: "Dauerhaft kostenlos",
      aliasPlaceholder: "mein-kurzname",
      aliasDescription: "Machen Sie Ihren Link einprägsam mit tlink.bond/aktion.",
      linkReady: "Ihr Kurzlink ist Bereit",
      redirectingAtEdge: "Direkte Weiterleitung im Edge-Netzwerk",
      targetLabel: "Ziel-URL",
      copied: "Kopiert!",
      copy: "Kopieren",
      qrCode: "QR-Code",
      qrModalTitle: "Vektor-QR-Code für Ihren Kurzlink",
      qrModalDesc: "Mit jedem Smartphone scannbar und als verlustfreies Vektor-SVG oder hochauflösendes PNG downloadbar.",
      errorDest: "Bitte geben Sie eine gültige Ziel-URL ein.",
      errorInvalid: "Bitte geben Sie eine gültige HTTP- oder HTTPS-Adresse ein.",
      errorNetwork: "Netzwerkproblem aufgetreten. Bitte Verbindung prüfen und erneut versuchen.",
    },
    benefit: {
      tag: "Höhere Klickraten",
      title: "Nutzer klicken auf Links, denen sie vertrauen",
      subtitle:
        "Endlos lange URLs mit Tracking-Parametern wirken in Newslettern und Social-Media-Profilen unseriös. Ein sauberer Kurzlink schafft sofortiges Vertrauen.",
      uglyTitle: "Überladene lange URL",
      uglyBadge: "Geringe Klickrate",
      uglyDesc: "Schwer lesbar, bricht in Textnachrichten um und schreckt datenschutzbewusste Besucher ab.",
      cleanTitle: "Sauberer TLink-Kurzlink",
      cleanBadge: "Bis zu 34% mehr Klicks",
      cleanDesc: "Kompakt, einprägsam und sofort teilbar auf Social Media, Produktverpackungen und Visitenkarten.",
    },
    howItWorks: {
      tag: "Schnellstart",
      title: "In 3 einfachen Schritten startklar",
      subtitle: "Erstellen Sie professionelle Kurzlinks in weniger als 30 Sekunden.",
      step1Title: "Link einfügen",
      step1Desc: "Fügen Sie beliebige lange Webadressen ein. Perfekt für Marketingkampagnen, Affiliate-Links und Posts.",
      step2Title: "Namen anpassen",
      step2Desc: "Wählen Sie eine verständliche Endung wie tlink.bond/start und generieren Sie einen gestochen scharfen QR-Code.",
      step3Title: "Teilen & messen",
      step3Desc: "Teilen Sie Ihren Link überall. Analysieren Sie Klicks, Top-Länder und Gerätearten live im Dashboard.",
    },
    features: {
      tag: "Wichtige Werkzeuge",
      title: "Alles, was Sie zum Teilen und Messen benötigen",
      subtitle: "Gebaut für Spitzenleistung, strikte DSGVO-Konformität und Zuverlässigkeit ohne versteckte Kosten.",
      f1Badge: "Maximale Aufmerksamkeit",
      f1Title: "Saubere, einprägsame Kurzlinks",
      f1Desc: "Ersetzen Sie kryptische Parameter durch Markenlinks, denen Besucher vertrauen. Eigene Namen stärken Ihre Wiedererkennung.",
      f2Badge: "Präzises Geo-Targeting",
      f2Title: "Besucher nach Land & Stadt erkennen",
      f2Desc: "Messen Sie Klicks nach Land und Großstadt in Echtzeit ohne Cookies. Leiten Sie Besucher automatisch auf regionale Zielseiten weiter.",
      f3Badge: "Druckfertiger Vektor",
      f3Title: "Verlustfreies QR-Code-Studio",
      f3Desc: "Laden Sie scharfe SVG-Vektoren und hochauflösende PNG-Dateien mit Fehlerkorrektur herunter. Ohne Wasserzeichen für Menükarten und Plakate.",
      f4Badge: "Unter 45ms Edge-Speed",
      f4Title: "Verzögerungsfreie Weiterleitung",
      f4Desc: "Verteilte Anycast-Architektur für sekundenschnelle HTTP-302-Weiterleitungen ohne Zwischenseiten oder Werbeunterbrechungen.",
      f5Badge: "Ohne Tracking-Cookies",
      f5Title: "Echtzeit-Statistiken",
      f5Desc: "Beobachten Sie Klickzahlen und Endgeräte live. Vollständig konform mit DSGVO und CCPA ohne lästige Cookie-Banner.",
      f6Badge: "Optimiert für Mobilgeräte",
      f6Title: "Kostenlose Link-in-Bio-Seiten",
      f6Desc: "Erstellen Sie eine stilvolle Landingpage für Instagram, TikTok und YouTube. Bündeln Sie alle Ihre Angebote unter einem Link.",
    },
    telemetry: {
      tag: "Cookie-freie Telemetrie",
      title: "Aussagekräftige Analysen ohne Privatsphäre-Kompromisse",
      liveStream: "Live-Ereignisstrom",
      totalClicks: "Gesamtklicks",
      totalClicksSub: "Echtzeit-Zählung am Server-Edge",
      topCountry: "Spitzenreiter-Land",
      topCountrySub: "Zustandslose CDN-Header-Analyse",
      deviceBreakdown: "Geräteaufteilung",
      deviceBreakdownSub: "Kein Browser-Fingerprinting",
    },
    ecosystem: {
      tag: "Kostenlose Werkzeuge",
      title: "Entdecken Sie über 410 kostenlose Tools auf TTech",
      desc: "TLink gehört zur TTech-Familie. Müssen Sie PDFs konvertieren, Bilder zuschneiden oder Code formatieren? Entdecken Sie hunderte Browser-Tools auf ttech.bond.",
      btn: "TTech Hub besuchen (ttech.bond)",
    },
    faq: {
      tag: "Klare Antworten",
      title: "Häufig gestellte Fragen",
      q1: "Ist TLink wirklich dauerhaft kostenlos?",
      a1: "Ja. Das Kürzen von Links, eigene Wunschnamen, Vektor-QR-Downloads und Bio-Seiten sind zu 100% kostenlos ohne Abofallen oder Überraschungsgebühren.",
      q2: "Laufen meine erstellten Kurzlinks ab?",
      a2: "Nein. Links auf TLink bleiben standardmäßig dauerhaft aktiv. Sie verfallen niemals, es sei denn, Sie löschen sie in Ihrem Konto selbst.",
      q3: "Setzen Sie Tracking-Cookies bei Besuchern ein?",
      a3: "Niemals. Wir werten aggregierte Daten aus gewöhnlichen HTTP-Headern aus. Wir setzen keine Tracking-Cookies und erstellen keine Personenprofile.",
      q4: "Kann ich Vektor-SVG-QR-Codes ohne Bezahlung laden?",
      a4: "Ja. Jeder Kurzlink bietet Ihnen sofort einen Vektor-SVG- sowie einen hochauflösenden PNG-Code für den professionellen Druck.",
    },
    cta: {
      title: "Erstellen Sie Ihren ersten Kurzlink in Sekunden",
      subtitle: "Keine Kreditkarte erforderlich. Keine ablaufenden Links. Keine Wasserzeichen auf QR-Codes.",
      createAccount: "Kostenloses Konto anlegen",
      guestShorten: "Als Gast ausprobieren",
    },
    footer: {
      description:
        "Schneller, einfacher und datenschutzorientierter URL-Shortener mit Vektor-QR-Codes, Bio-Seiten und Klick-Statistiken in Echtzeit. Teil der TTech Online-Suite.",
      hub: "TTech Portal",
      toolsCount: "410+ Kostenlose Tools",
      platform: "Plattform",
      platformUrlShortener: "URL-Kürzer",
      platformVectorQr: "Vektor-QR-Studio",
      platformBio: "Link-in-Bio Seiten",
      platformAnalytics: "Klick-Statistiken",
      platformApi: "Entwickler-API",
      company: "Unternehmen",
      companyAbout: "Über TLink",
      companyBlog: "Blog & Neuigkeiten",
      companyFaq: "FAQ",
      companyContact: "Kontakt & Hilfe",
      legal: "Rechtliches & Datenschutz",
      legalPrivacy: "Datenschutzerklärung",
      legalTerms: "Nutzungsbedingungen",
      legalCookies: "Cookie-Richtlinie",
      legalDmca: "DMCA-Hinweis",
      legalAbuse: "Missbrauch melden",
      allRightsReserved: "Alle Rechte vorbehalten. Entwickelt mit Fokus auf Privatsphäre und maximale Geschwindigkeit.",
    },
  },
  pt: {
    meta: {
      title: "TLink | Encurtador de Link Grátis, Códigos QR Vetoriais e Página Bio",
      description:
        "Gerenciamento de links rápido, intuitivo e com privacidade total. Encurte URLs longas, crie códigos QR vetoriais gratuitos em SVG, monte sua página bio mobile e analise cliques em tempo real. Por TTech.",
      keywords: [
        "encurtador de link",
        "encurtar url gratis",
        "link curto personalizado",
        "gerador de qr code vetor svg",
        "pagina de link na bio",
        "estatisticas de cliques",
        "encurtador sem cookies",
        "TLink portugues",
      ],
      ogTitle: "TLink | Encurtador de URL Grátis e Códigos QR Vetoriais",
      ogDescription:
        "Aumente sua taxa de cliques com links curtos profissionais e códigos QR em alta definição. Redirecionamento instantâneo no Edge sem cookies de rastreamento.",
      locale: "pt_BR",
    },
    nav: {
      docs: "Documentação",
      blog: "Blog",
      faq: "Perguntas",
      about: "Sobre",
      login: "Entrar",
      signup: "Criar Conta",
      dashboard: "Painel",
      admin: "Admin",
      logout: "Sair",
    },
    hero: {
      pill: "Encurtador de Links Rápido, Seguro & Studio QR",
      title: "Dobre sua Taxa de Cliques com Links Curtos e Profissionais.",
      subtitle:
        "Encurte URLs longas, baixe códigos QR vetoriais em alta definição e acompanhe os cliques em tempo real. 100% gratuito e com zero cookies de rastreamento.",
      inputPlaceholder: "Cole qualquer link longo (ex: https://seusite.com.br/artigo)...",
      shortenButton: "Encurtar Link",
      shortening: "Encurtando...",
      subRedirects: "Redirecionamento em <100ms",
      zeroCookies: "Sem Cookies de Rastreamento",
      freeQr: "QR Vetorial SVG Grátis",
      permanentLinks: "Links Permanentes",
      customAlias: "Personalizar o link (opcional)",
      hideCustomAlias: "Ocultar personalização",
      freePermanentBadge: "Link permanente gratuito",
      aliasPlaceholder: "meu-nome-curto",
      aliasDescription: "Torne seu link fácil de lembrar, como tlink.bond/lancamento.",
      linkReady: "Link Pronto para Compartilhar",
      redirectingAtEdge: "Redirecionamento veloz na ponta",
      targetLabel: "Destino",
      copied: "Copiado!",
      copy: "Copiar",
      qrCode: "Código QR",
      qrModalTitle: "Código QR Vetorial para o Link Encurtado",
      qrModalDesc: "Leia com qualquer celular ou faça o download em SVG vetorial ou PNG de alta resolução.",
      errorDest: "Por favor, insira um link de destino válido.",
      errorInvalid: "Insira um endereço web HTTP ou HTTPS válido.",
      errorNetwork: "Problema de conexão com a rede. Verifique sua internet e tente novamente.",
    },
    benefit: {
      tag: "Mais Conversões",
      title: "As pessoas clicam nos links em que confiam",
      subtitle:
        "URLs enormes repletas de códigos de rastreamento parecem suspeitas em e-mails e redes sociais. Um link curto e limpo transmite segurança imediata.",
      uglyTitle: "URL Longa e Poluída",
      uglyBadge: "Poucos Cliques",
      uglyDesc: "Difícil de ler, quebra linhas facilmente e afasta visitantes preocupados com sua privacidade.",
      cleanTitle: "Link Curto TLink Limpo",
      cleanBadge: "Até 34% Mais Cliques",
      cleanDesc: "Elegante, fácil de memorizar e instantâneo para divulgar em posts, impressos e mensagens.",
    },
    howItWorks: {
      tag: "Configuração Rápida",
      title: "Como Funciona em 3 Passos Simples",
      subtitle: "Gere links profissionais e personalizados em menos de 30 segundos.",
      step1Title: "Cole seu link",
      step1Desc: "Insira qualquer link longo no campo de encurtamento. Suporta URLs de campanhas, afiliados e redes.",
      step2Title: "Escolha um alias",
      step2Desc: "Defina um nome fácil como tlink.bond/promo e baixe um código QR nítido para impressão ou tela.",
      step3Title: "Compartilhe e acompanhe",
      step3Desc: "Divulgue seu link curto onde desejar. Acompanhe os cliques em tempo real, países e aparelhos ao vivo.",
    },
    features: {
      tag: "Recursos Essenciais",
      title: "Tudo o que Você Precisa para Compartilhar e Medir",
      subtitle: "Desenvolvido com foco em velocidade, proteção rigorosa de dados e sem cobranças ocultas.",
      f1Badge: "Alta Taxa de Cliques",
      f1Title: "Links Limpos e Marcantes",
      f1Desc: "Substitua códigos confusos por links curtos que os usuários clicam com tranquilidade. Fortaleça sua marca com links personalizados.",
      f2Badge: "Geolocalização Precisa",
      f2Title: "Identifique País e Cidade dos Visitantes",
      f2Desc: "Meça os cliques por cidade e país em tempo real sem cookies. Redirecione seu público para páginas no idioma correto.",
      f3Badge: "Pronto para Gráfica",
      f3Title: "Estúdio de Códigos QR Vetoriais",
      f3Desc: "Baixe arquivos SVG em vetor e imagens PNG de alta resolução. Perfeito para cardápios, embalagens e banners sem marcas d'água.",
      f4Badge: "Velocidade <45ms",
      f4Title: "Redirecionamento Instantâneo",
      f4Desc: "Arquitetura Anycast global fornecendo redirecionamento HTTP 302 sem telas intermediárias, anúncios ou atrasos.",
      f5Badge: "Sem Cookies Espiões",
      f5Title: "Estatísticas de Cliques ao Vivo",
      f5Desc: "Monitore o volume de acessos, países e tipos de aparelho em tempo real. Em conformidade com a LGPD e o GDPR sem avisos chatos.",
      f6Badge: "Focado no Celular",
      f6Title: "Página de Bio Gratuita para Redes",
      f6Desc: "Crie uma página de links elegante para sua bio do Instagram, TikTok e YouTube. Reúna todos os seus produtos em um único link.",
    },
    telemetry: {
      tag: "Telemetria Sem Cookies",
      title: "Métricas Relevantes Sem Comprometer a Privacidade",
      liveStream: "Transmissão de Eventos ao Vivo",
      totalClicks: "Total de Cliques",
      totalClicksSub: "Contagem no Edge em tempo real",
      topCountry: "País Líder",
      topCountrySub: "Análise de cabeçalhos CDN sem estado",
      deviceBreakdown: "Distribuição por Dispositivo",
      deviceBreakdownSub: "Sem fingerprinting de navegador",
    },
    ecosystem: {
      tag: "Ferramentas Gratuitas",
      title: "Explore Mais de 410 Ferramentas Gratuitas no TTech",
      desc: "O TLink faz parte da rede TTech. Precisa converter PDFs, editar fotos, testar JSON ou formatar código? Acesse ttech.bond para centenas de utilitários no navegador.",
      btn: "Conhecer o TTech Hub (ttech.bond)",
    },
    faq: {
      tag: "Tire Suas Dúvidas",
      title: "Perguntas Frequentes",
      q1: "O TLink é realmente gratuito?",
      a1: "Sim. O encurtamento de URLs, aliases personalizados, downloads de QR vetorial e páginas bio são 100% grátis, sem planos pagos ocultos.",
      q2: "Meus links encurtados expiram com o tempo?",
      a2: "Não. Por padrão, os links criados no TLink são permanentes e nunca expiram, a não ser que você resolva apagá-los no seu painel.",
      q3: "Vocês utilizam cookies de rastreamento nos visitantes?",
      a3: "Nunca. Analisamos dados anônimos baseados em cabeçalhos HTTP normais do servidor. Não criamos perfis comportamentais entre sites.",
      q4: "Posso baixar o código QR em SVG vetorial sem custos?",
      a4: "Sim. Cada link encurtado gera automaticamente um arquivo em SVG e imagem PNG de alta definição pronto para impressão digital e física.",
    },
    cta: {
      title: "Encurte seu Primeiro Link em Poucos Segundos",
      subtitle: "Sem cartão de crédito. Sem links que expiram. Sem marcas d'água nos seus códigos QR.",
      createAccount: "Criar Conta Gratuita",
      guestShorten: "Encurtar como Convidado",
    },
    footer: {
      description:
        "Encurtador de URLs rápido, limpo e focado em privacidade, com códigos QR em vetor, páginas de bio e análise de cliques em tempo real. Parte do ecossistema TTech.",
      hub: "Portal TTech",
      toolsCount: "410+ Ferramentas Grátis",
      platform: "Plataforma",
      platformUrlShortener: "Encurtador de Links",
      platformVectorQr: "Estúdio de QR Code",
      platformBio: "Páginas Link na Bio",
      platformAnalytics: "Análise de Cliques",
      platformApi: "API para Desenvolvedores",
      company: "Empresa",
      companyAbout: "Sobre o TLink",
      companyBlog: "Blog e Atualizações",
      companyFaq: "Perguntas Frequentes",
      companyContact: "Contato e Suporte",
      legal: "Termos e Privacidade",
      legalPrivacy: "Política de Privacidade",
      legalTerms: "Termos de Uso",
      legalCookies: "Política de Cookies",
      legalDmca: "Aviso DMCA",
      legalAbuse: "Denunciar Abuso",
      allRightsReserved: "Todos os direitos reservados. Desenvolvido para máxima velocidade e respeito à privacidade.",
    },
  },
  ko: {
    meta: {
      title: "TLink | 무료 URL 단축기, 커스텀 벡터 QR 코드 & 바이오 링크",
      description:
        "빠르고 안전하며 개인정보를 철저히 보호하는 무료 URL 단축 플랫폼. 긴 링크를 줄이고, 고화질 SVG 벡터 QR 코드를 생성하며, 모바일 바이오 페이지와 실시간 클릭 분석을 제공합니다. TTech 제공.",
      keywords: [
        "URL 단축",
        "무료 링크 단축",
        "단축 URL 생성",
        "맞춤형 단축 링크",
        "QR 코드 생성기",
        "벡터 QR 코드 SVG",
        "바이오 링크",
        "클릭 통계 분석",
        "쿠키 없는 단축기",
        "TLink 한국어",
      ],
      ogTitle: "TLink | 무료 URL 단축기 및 벡터 QR 코드 생성기",
      ogDescription:
        "깔끔한 단축 링크와 선명한 QR 코드로 클릭률을 대폭 높이세요. 쿠키 없이 엣지 네트워크에서 초고속으로 리디렉션됩니다.",
      locale: "ko_KR",
    },
    nav: {
      docs: "문서",
      blog: "블로그",
      faq: "자주 묻는 질문",
      about: "소개",
      login: "로그인",
      signup: "무료 시작하기",
      dashboard: "대시보드",
      admin: "관리자",
      logout: "로그아웃",
    },
    hero: {
      pill: "초고속 · 개인정보 보호 URL 단축기 & QR 스튜디오",
      title: "신뢰할 수 있는 단축 링크로 클릭률을 두 배로 높이세요.",
      subtitle:
        "긴 주소를 깔끔하게 단축하고, 선명한 벡터 QR 코드를 즉시 내려받으세요. 추적 쿠키 없이 실시간 클릭 통계를 제공합니다. 100% 완전 무료.",
      inputPlaceholder: "긴 웹 주소 입력 (예: https://example.com/article)...",
      shortenButton: "링크 단축하기",
      shortening: "단축 생성 중...",
      subRedirects: "100ms 미만 초고속 리디렉션",
      zeroCookies: "추적 쿠키 일체 없음",
      freeQr: "무료 벡터 SVG QR 코드",
      permanentLinks: "영구 링크 보장",
      customAlias: "맞춤형 단축 이름 추가 (선택사항)",
      hideCustomAlias: "맞춤 이름 숨기기",
      freePermanentBadge: "무제한 영구 링크",
      aliasPlaceholder: "my-custom-name",
      aliasDescription: "tlink.bond/launch 와 같이 기억하기 쉬운 주소명을 만들 수 있습니다.",
      linkReady: "단축 링크가 완성되었습니다",
      redirectingAtEdge: "글로벌 엣지 서버에서 즉각 연결",
      targetLabel: "도착 주소",
      copied: "복사 완료!",
      copy: "복사",
      qrCode: "QR 코드",
      qrModalTitle: "단축 링크용 벡터 QR 코드",
      qrModalDesc: "스마트폰 카메라로 바로 스캔할 수 있으며 손실 없는 벡터 SVG 또는 고화질 PNG로 다운로드 가능합니다.",
      errorDest: "올바른 이동 주소를 입력해 주세요.",
      errorInvalid: "HTTP 또는 HTTPS로 시작하는 유효한 웹 주소를 입력해 주세요.",
      errorNetwork: "네트워크 통신 오류가 발생했습니다. 연결 상태를 확인 후 다시 시도해 주세요.",
    },
    benefit: {
      tag: "전환율 극대화",
      title: "사람들은 신뢰할 수 있는 링크를 클릭합니다",
      subtitle:
        "지저분한 추적 파라미터가 가득한 긴 주소는 이메일이나 SNS에서 의심을 살 수 있습니다. 명확하고 간결한 단축 링크는 즉각적인 신뢰를 줍니다.",
      uglyTitle: "복잡하고 긴 URL",
      uglyBadge: "낮은 클릭률",
      uglyDesc: "가독성이 떨어지고 모바일에서 줄바꿈 오류가 발생하기 쉬우며 사용자에게 불안감을 줍니다.",
      cleanTitle: "깔끔한 TLink 단축 링크",
      cleanBadge: "최대 34% 더 높은 클릭률",
      cleanDesc: "기억하기 쉽고 세련되어 SNS 게시물, 제품 패키지, 인쇄물 및 메신저 공유에 최적화되어 있습니다.",
    },
    howItWorks: {
      tag: "간단한 3단계",
      title: "단 30초 만에 끝나는 간편한 링크 단축",
      subtitle: "누구나 바로 활용할 수 있는 직관적인 스마트 링크 도구.",
      step1Title: "링크 붙여넣기",
      step1Desc: "줄이고 싶은 긴 웹 주소를 입력창에 넣으세요. 마케팅 캠페인 링크나 제휴 주소도 모두 지원합니다.",
      step2Title: "맞춤 이름 지정",
      step2Desc: "기억하기 쉬운 단축 별칭을 지정하고 인쇄물용 선명한 벡터 QR 코드를 즉시 다운로드하세요.",
      step3Title: "공유 및 성과 분석",
      step3Desc: "완성된 링크를 원하는 곳에 공유하세요. 실시간 유입 클릭 수와 국가, 방문 기기 통계를 바로 확인합니다.",
    },
    features: {
      tag: "핵심 기능",
      title: "링크 공유와 분석에 필요한 모든 기능",
      subtitle: "최고의 반응 속도, 철저한 개인정보 보호 원칙, 숨겨진 요금 없는 완전 무료 지원.",
      f1Badge: "높은 클릭률",
      f1Title: "깔끔하고 기억하기 쉬운 주소",
      f1Desc: "복잡한 파라미터를 누구나 안심하고 누를 수 있는 단축 링크로 대체하세요. 브랜드 인지도를 높여줍니다.",
      f2Badge: "정밀 지역 분석",
      f2Title: "방문자 국가 및 도시 실시간 감지",
      f2Desc: "쿠키 없이 전 세계 주요 도시와 국가별 트래픽을 측정합니다. 지역별 맞춤형 페이지로 방문자를 자동 유도할 수 있습니다.",
      f3Badge: "인쇄용 벡터 지원",
      f3Title: "무손실 QR 코드 제작 스튜디오",
      f3Desc: "오류 복원 기능이 포함된 SVG 벡터 및 고해상도 PNG를 다운로드하세요. 메뉴판이나 명함에 워터마크 없이 인쇄할 수 있습니다.",
      f4Badge: "45ms 미만 엣지 속도",
      f4Title: "지연 없는 다이렉트 리디렉션",
      f4Desc: "Anycast 엣지 기술로 대기 시간이나 광고 화면 없이 즉시 연결되며 모바일 앱으로의 전환도 매끄럽습니다.",
      f5Badge: "추적 쿠키 무사용",
      f5Title: "실시간 클릭 통계",
      f5Desc: "클릭 수와 접속 국가, 기기 환경을 실시간으로 확인하세요. GDPR 등 글로벌 개인정보 규정을 완벽 준수합니다.",
      f6Badge: "모바일 최적화",
      f6Title: "무료 프로필 바이오 페이지",
      f6Desc: "인스타그램, 틱톡, 유튜브 프로필에 어울리는 세련된 모바일 페이지를 만드세요. 여러 개의 링크를 하나로 묶어 전달합니다.",
    },
    telemetry: {
      tag: "쿠키 없는 텔레메트리",
      title: "프라이버시 침해 없는 실용적인 클릭 데이터",
      liveStream: "실시간 이벤트 수신 중",
      totalClicks: "누적 클릭 수",
      totalClicksSub: "엣지 네트워크 실시간 카운트",
      topCountry: "최다 접속 국가",
      topCountrySub: "서버리스 CDN 헤더 기반 분석",
      deviceBreakdown: "접속 기기 분석",
      deviceBreakdownSub: "브라우저 핑거프린팅 배제",
    },
    ecosystem: {
      tag: "무료 유틸리티 모음",
      title: "TTech의 410개 이상의 무료 도구를 만나보세요",
      desc: "TLink는 TTech 패밀리 서비스입니다. PDF 변환, 이미지 편집, JSON 테스트, 코드 포맷팅 등 수백 가지 무료 브라우저 도구를 이용해 보세요.",
      btn: "TTech Hub 방문하기 (ttech.bond)",
    },
    faq: {
      tag: "궁금증 해결",
      title: "자주 묻는 질문",
      q1: "TLink는 정말 완전 무료인가요?",
      a1: "네. 링크 단축, 커스텀 별칭, 벡터 QR 코드 다운로드, 바이오 페이지 생성 등 모든 기능을 무료로 제공하며 숨겨진 월정액 요금이 없습니다.",
      q2: "만든 단축 링크가 나중에 만료되나요?",
      a2: "아닙니다. TLink에서 생성된 단축 링크는 기본적으로 영구 보존됩니다. 사용자가 대시보드에서 직접 삭제하지 않는 한 만료되지 않습니다.",
      q3: "방문자 브라우저에 추적 쿠키를 심나요?",
      a3: "절대 심지 않습니다. 표준 HTTP 헤더의 비식별 데이터만을 집계 분석하므로 크로스사이트 추적이나 개인 프로파일링을 하지 않습니다.",
      q4: "벡터 SVG QR 코드를 무료로 다운로드할 수 있나요?",
      a4: "네. 모든 단축 링크에서 상업용 인쇄에 적합한 무손실 벡터 SVG 및 초고화질 PNG QR 코드를 무료로 다운로드할 수 있습니다.",
    },
    cta: {
      title: "지금 바로 첫 단축 링크를 만들어보세요",
      subtitle: "신용카드 등록 없음. 링크 만료 없음. QR 코드 워터마크 없음.",
      createAccount: "무료 계정 만들기",
      guestShorten: "로그인 없이 바로 만들기",
    },
    footer: {
      description:
        "개인정보를 철저히 보호하는 빠르고 간편한 URL 단축기. 고화질 벡터 QR 코드, 바이오 링크, 실시간 클릭 분석을 제공합니다. TTech 온라인 유틸리티 제품군.",
      hub: "TTech 포털",
      toolsCount: "410+ 무료 도구",
      platform: "플랫폼",
      platformUrlShortener: "URL 단축",
      platformVectorQr: "벡터 QR 스튜디오",
      platformBio: "바이오 링크 페이지",
      platformAnalytics: "클릭 분석",
      platformApi: "개발자 API",
      company: "회사 정보",
      companyAbout: "TLink 소개",
      companyBlog: "블로그 및 업데이트",
      companyFaq: "자주 묻는 질문",
      companyContact: "문의 및 고객지원",
      legal: "법적 고지",
      legalPrivacy: "개인정보처리방침",
      legalTerms: "이용약관",
      legalCookies: "쿠키 정책",
      legalDmca: "DMCA 공지",
      legalAbuse: "부적절한 링크 신고",
      allRightsReserved: "All rights reserved. 최고 수준의 속도와 프라이버시 보호를 바탕으로 제작되었습니다.",
    },
  },
  it: {
    meta: {
      title: "TLink | Accorciatore di Link Gratis, Codici QR Vettoriali e Link in Bio",
      description:
        "Gestione dei link rapida, intuitiva e orientata alla privacy. Accorcia URL lunghe, crea codici QR vettoriali gratuiti in SVG, realizza pagine bio per i social e monitora i clic in tempo reale. Da TTech.",
      keywords: [
        "accorciatore di link",
        "accorciare url gratis",
        "link brevi personalizzati",
        "generatore di codici qr vettoriali svg",
        "pagina link in bio",
        "statistiche sui clic",
        "senza cookie di tracciamento",
        "accorciatore tlink",
        "TLink italiano",
      ],
      ogTitle: "TLink | Accorciatore di URL Gratis & Codici QR Vettoriali",
      ogDescription:
        "Aumenta la percentuale di clic con link brevi e codici QR in alta risoluzione. Reindirizzamento istantaneo su rete Edge senza cookie di tracciamento.",
      locale: "it_IT",
    },
    nav: {
      docs: "Documentazione",
      blog: "Blog",
      faq: "Domande",
      about: "Chi Siamo",
      login: "Accedi",
      signup: "Inizia Gratis",
      dashboard: "Pannello",
      admin: "Admin",
      logout: "Disconnetti",
    },
    hero: {
      pill: "Accorciatore di Link Veloce, Riservato & Studio QR",
      title: "Raddoppia la Percentuale di Clic con Link Brevi e Riconoscibili.",
      subtitle:
        "Accorcia lunghi indirizzi web, scarica codici QR vettoriali nitidi e monitora i visitatori in tempo reale. 100% gratuito e con zero cookie di profilazione.",
      inputPlaceholder: "Incolla un link lungo (es. https://tuosito.it/articolo)...",
      shortenButton: "Accorcia Link",
      shortening: "Accorciamento...",
      subRedirects: "Reindirizzamento in <100ms",
      zeroCookies: "Zero Cookie di Tracciamento",
      freeQr: "QR Vettoriale SVG Gratuito",
      permanentLinks: "Link Permanenti",
      customAlias: "Aggiungi nome personalizzato (opzionale)",
      hideCustomAlias: "Nascondi nome personalizzato",
      freePermanentBadge: "Link permanente gratuito",
      aliasPlaceholder: "mio-nome-personalizzato",
      aliasDescription: "Rendi il tuo link memorabile come tlink.bond/lancio.",
      linkReady: "Link Pronto da Condividere",
      redirectingAtEdge: "Reindirizzamento Edge ultra-veloce",
      targetLabel: "Destinazione",
      copied: "Copiato!",
      copy: "Copia",
      qrCode: "Codice QR",
      qrModalTitle: "Codice QR Vettoriale per Link Breve",
      qrModalDesc: "Scansionabile con qualsiasi smartphone e scaricabile in SVG vettoriale senza perdita o PNG ad alta risoluzione.",
      errorDest: "Inserisci un link di destinazione valido.",
      errorInvalid: "Inserisci un indirizzo web HTTP o HTTPS valido.",
      errorNetwork: "Problema di connessione alla rete. Verifica la connessione e riprova.",
    },
    benefit: {
      tag: "Più Conversioni",
      title: "Gli utenti cliccano sui link di cui si fidano",
      subtitle:
        "Le URL chilometriche sature di parametri di tracciamento destano sospetti nelle email e sui social. Un link breve e pulito trasmette immediata credibilità.",
      uglyTitle: "URL Lunga e Caotica",
      uglyBadge: "Bassa Percentuale di Clic",
      uglyDesc: "Difficile da leggere, suscettibile a interruzioni di riga e sospetta per i visitatori attenti alla privacy.",
      cleanTitle: "Link Breve TLink Pulito",
      cleanBadge: "Fino al 34% di Clic in Più",
      cleanDesc: "Elegante, facile da memorizzare e perfetto da condividere sui social network, confezioni, volantini e chat.",
    },
    howItWorks: {
      tag: "Configurazione Rapida",
      title: "Come Funziona in 3 Semplici Passaggi",
      subtitle: "Crea link brevi professionali pronti da condividere in meno di 30 secondi.",
      step1Title: "Incolla il tuo link",
      step1Desc: "Inserisci qualsiasi URL lunga nel modulo. Perfetto per link di campagne promozionali, affiliazioni e post social.",
      step2Title: "Personalizza il nome",
      step2Desc: "Scegli un alias memorabile come tlink.bond/offerta e genera un codice QR vettoriale perfetto per la stampa.",
      step3Title: "Condividi e analizza",
      step3Desc: "Diffondi il tuo link ovunque desideri. Osserva in diretta i clic, i paesi principali e i dispositivi utilizzati.",
    },
    features: {
      tag: "Strumenti Essenziali",
      title: "Tutto ciò di cui hai Bisogno per Condividere e Monitorare",
      subtitle: "Progettato per la massima velocità, totale rispetto del GDPR e massima affidabilità senza costi nascosti.",
      f1Badge: "Alto Coinvolgimento",
      f1Title: "Link Puliti e Memorabili",
      f1Desc: "Sostituisci stringhe illeggibili con link brevi su cui le persone cliccano con fiducia. Gli alias su misura valorizzano il tuo brand.",
      f2Badge: "Geolocalizzazione Precisa",
      f2Title: "Rileva Paese e Città dei Visitatori",
      f2Desc: "Misura i clic per città e nazione in tempo reale senza cookie. Indirizza automaticamente i visitatori alle versioni locali appropriate.",
      f3Badge: "Pronto per la Stampa",
      f3Title: "Studio di Codici QR Vettoriali",
      f3Desc: "Esporta codici SVG vettoriali e immagini PNG in alta risoluzione con correzione degli errori. Ideale per menù, packaging e biglietti da visita.",
      f4Badge: "Velocità Edge <45ms",
      f4Title: "Reindirizzamento Istantaneo Edge",
      f4Desc: "Infrastruttura Anycast per reindirizzamenti HTTP 302 immediati senza schermate di caricamento o annunci intermedi.",
      f5Badge: "Senza Cookie Spia",
      f5Title: "Statistiche sui Clic in Tempo Reale",
      f5Desc: "Monitora il flusso di visitatori, i paesi e i tipi di dispositivo dal vivo. Conforme al GDPR senza fastidiosi banner sui cookie.",
      f6Badge: "Ottimizzato per Smartphone",
      f6Title: "Pagine Link in Bio Gratuite",
      f6Desc: "Crea una pagina di atterraggio accattivante per le bio di Instagram, TikTok e YouTube. Raccogli tutti i tuoi link in un unico punto.",
    },
    telemetry: {
      tag: "Telemetria Senza Cookie",
      title: "Dati di Clic Utili Senza Compromettere la Privacy",
      liveStream: "Flusso di Eventi dal Vivo",
      totalClicks: "Clic Totali",
      totalClicksSub: "Conteggio Edge in tempo reale",
      topCountry: "Paese Principale",
      topCountrySub: "Analisi intestazioni CDN senza stato",
      deviceBreakdown: "Dispositivi Utilizzati",
      deviceBreakdownSub: "Nessun fingerprinting del browser",
    },
    ecosystem: {
      tag: "Strumenti Gratuiti",
      title: "Esplora oltre 410 Strumenti Gratuiti su TTech",
      desc: "TLink fa parte della famiglia TTech. Devi convertire PDF, modificare foto o formattare codice? Visita ttech.bond per centinaia di utility online.",
      btn: "Visita TTech Hub (ttech.bond)",
    },
    faq: {
      tag: "Risposte Chiare",
      title: "Domande Frequenti",
      q1: "TLink è davvero completamente gratuito?",
      a1: "Sì. L'accorciamento dei link, gli alias personalizzati, il download di codici QR vettoriali e le pagine bio sono gratuiti al 100%, senza abbonamenti a sorpresa.",
      q2: "I miei link accorciati hanno una scadenza?",
      a2: "No. I link generati su TLink rimangono attivi a tempo indeterminado. Non scadranno mai, a meno che non decida tu di eliminarli dal tuo account.",
      q3: "Vengono inseriti cookie di tracciamento per i visitatori?",
      a3: "Mai. Elaboriamo solo statistiche aggregate ricavate dalle intestazioni HTTP standard. Non impostiamo cookie terzi né creiamo profili comportamentali.",
      q4: "Posso scaricare i codici QR in SVG vettoriale senza pagare?",
      a4: "Sì. Ogni link breve genera istantaneamente un codice QR in formato vettoriale SVG e immagine PNG ad alta risoluzione, pronto per l'uso tipografico.",
    },
    cta: {
      title: "Accorcia il tuo Primo Link in Pochi Secondi",
      subtitle: "Nessuna carta di credito richiesta. Nessuna scadenza. Nessuna filigrana sui codici QR.",
      createAccount: "Crea un Account Gratuito",
      guestShorten: "Prova come Ospite",
    },
    footer: {
      description:
        "Accorciatore di link veloce, semplice e attento alla privacy, con codici QR vettoriali gratuiti, pagine link in bio e statistiche in tempo reale. Parte della suite TTech.",
      hub: "Portale TTech",
      toolsCount: "410+ Strumenti Gratuiti",
      platform: "Piattaforma",
      platformUrlShortener: "Accorcia URL",
      platformVectorQr: "Studio QR Vettoriale",
      platformBio: "Pagine Link in Bio",
      platformAnalytics: "Analisi dei Clic",
      platformApi: "API per Sviluppatori",
      company: "Azienda",
      companyAbout: "Chi Siamo",
      companyBlog: "Blog e Novità",
      companyFaq: "Domande Frequenti",
      companyContact: "Contatto e Supporto",
      legal: "Note Legali",
      legalPrivacy: "Informativa sulla Privacy",
      legalTerms: "Termini di Servizio",
      legalCookies: "Informativa sui Cookie",
      legalDmca: "Avviso DMCA",
      legalAbuse: "Segnala un Abuso",
      allRightsReserved: "Tutti i diritti riservati. Progettato con la massima cura per la privacy e la velocità.",
    },
  },
};

