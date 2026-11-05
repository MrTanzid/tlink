"use client";

import * as React from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroShortener } from "@/components/links/hero-shortener";
import {
  Link2,
  QrCode,
  BarChart3,
  Layers,
  Sparkles,
  Zap,
  Lock,
  ArrowRight,
  CheckCircle2,
  Share2,
  ExternalLink,
  Check,
  X as XIcon,
  Globe2,
  ShieldCheck,
  FileCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getTranslations, type SupportedLanguage } from "@/i18n/utils";

interface LocalizedLandingPageProps {
  lang: SupportedLanguage;
}

const COMPARISONS: Record<
  SupportedLanguage,
  {
    tag: string;
    title: string;
    subtitle: string;
    colFeature: string;
    colTLink: string;
    colLegacy: string;
    rows: Array<{ feature: string; tlink: string; legacy: string; tlinkWin: boolean }>;
  }
> = {
  en: {
    tag: "Feature Comparison",
    title: "Why Creators & Businesses Choose TLink Over Bitly",
    subtitle:
      "Compare side by side: unlimited links, vector QR codes, and city-level analytics with zero monthly subscription fees.",
    colFeature: "Capability",
    colTLink: "TLink (100% Free Forever)",
    colLegacy: "Traditional Shorteners (Bitly Free)",
    rows: [
      {
        feature: "Monthly Link Limit",
        tlink: "Unlimited Short Links",
        legacy: "10 Links / month (Paid upgrade required)",
        tlinkWin: true,
      },
      {
        feature: "Vector QR Code Studio",
        tlink: "Lossless SVG & High-DPI PNG",
        legacy: "Low-res PNG only (watermarked on free)",
        tlinkWin: true,
      },
      {
        feature: "Real-Time City & Country Analytics",
        tlink: "Included Free (City + Country)",
        legacy: "Paid plan required ($35+/month)",
        tlinkWin: true,
      },
      {
        feature: "Link Expiration",
        tlink: "Never Expires (Permanent)",
        legacy: "Account inactivity expiration",
        tlinkWin: true,
      },
      {
        feature: "Tracking Cookies & Privacy",
        tlink: "0 Cookies (GDPR & CCPA Compliant)",
        legacy: "Third-party tracking cookies",
        tlinkWin: true,
      },
      {
        feature: "Custom Branded Aliases",
        tlink: "Unlimited Free Slugs",
        legacy: "Limited / Paywalled",
        tlinkWin: true,
      },
      {
        feature: "Mobile Link-in-Bio Pages",
        tlink: "Included Free",
        legacy: "Paid add-on",
        tlinkWin: true,
      },
      {
        feature: "Subscription Cost",
        tlink: "$0 / Free Forever (No Credit Card)",
        legacy: "$10 – $199 / month",
        tlinkWin: true,
      },
    ],
  },
  es: {
    tag: "Comparativa de Funciones",
    title: "Por Qué Creadores y Empresas Eligen TLink Frente a Bitly",
    subtitle:
      "Compara cara a cara: enlaces ilimitados, códigos QR vectoriales y analítica por ciudad sin tarifas de suscripción.",
    colFeature: "Característica",
    colTLink: "TLink (100% Gratis Siempre)",
    colLegacy: "Acortadores Tradicionales (Bitly Gratis)",
    rows: [
      {
        feature: "Límite de Enlaces Mensuales",
        tlink: "Enlaces Ilimitados",
        legacy: "10 enlaces al mes (Pago requerido)",
        tlinkWin: true,
      },
      {
        feature: "Descarga de QR Vectorial",
        tlink: "SVG Vectorial y PNG Alta Resolución",
        legacy: "Solo PNG básico con marca de agua",
        tlinkWin: true,
      },
      {
        feature: "Analítica de País y Ciudad",
        tlink: "Incluida Gratis en Tiempo Real",
        legacy: "Plan de pago ($35+/mes)",
        tlinkWin: true,
      },
      {
        feature: "Caducidad del Enlace",
        tlink: "Nunca Caducan (Permanentes)",
        legacy: "Vencimiento por inactividad",
        tlinkWin: true,
      },
      {
        feature: "Cookies de Rastreo y Privacidad",
        tlink: "0 Cookies (Cumple con RGPD)",
        legacy: "Cookies invasivas de terceros",
        tlinkWin: true,
      },
      {
        feature: "Alias Personalizados",
        tlink: "Ilimitados y Gratuitos",
        legacy: "Muy limitados o de pago",
        tlinkWin: true,
      },
      {
        feature: "Páginas Link in Bio",
        tlink: "Incluidas Gratis",
        legacy: "Complemento de pago",
        tlinkWin: true,
      },
      {
        feature: "Coste de Suscripción",
        tlink: "0 € / Gratis para Siempre",
        legacy: "10 € – 199 € / mes",
        tlinkWin: true,
      },
    ],
  },
  ja: {
    tag: "機能比較",
    title: "TLinkがBitlyや従来サービスより選ばれる理由",
    subtitle:
      "無制限の短縮リンク、印刷用ベクターSVGのQRコード、都市別アクセス解析がすべて完全無料で利用可能です。",
    colFeature: "機能項目",
    colTLink: "TLink（完全無料・無制限）",
    colLegacy: "従来の短縮サービス（Bitly無料枠）",
    rows: [
      {
        feature: "月間短縮リンク作成数",
        tlink: "無制限（上限なし）",
        legacy: "月10本まで（有料プラン必須）",
        tlinkWin: true,
      },
      {
        feature: "ベクターQRコード出力",
        tlink: "印刷品質SVG & 高精細PNG",
        legacy: "低解像度PNGのみ",
        tlinkWin: true,
      },
      {
        feature: "都市・国別リアルタイム解析",
        tlink: "標準搭載・完全無料",
        legacy: "有料プランのみ（月額約35ドル〜）",
        tlinkWin: true,
      },
      {
        feature: "リンクの有効期限",
        tlink: "無期限（永久に有効）",
        legacy: "長期間放置でリンク無効化",
        tlinkWin: true,
      },
      {
        feature: "追跡クッキー・プライバシー",
        tlink: "クッキー不使用（GDPR完全準拠）",
        legacy: "サードパーティ追跡クッキー使用",
        tlinkWin: true,
      },
      {
        feature: "カスタムエイリアス設定",
        tlink: "無料・自由設定可能",
        legacy: "制限あり、または有料",
        tlinkWin: true,
      },
      {
        feature: "バイオリンク作成機能",
        tlink: "標準搭載・無料",
        legacy: "有料アドオン",
        tlinkWin: true,
      },
      {
        feature: "利用料金",
        tlink: "0円（永久無料・クレカ不要）",
        legacy: "月額1,500円〜30,000円",
        tlinkWin: true,
      },
    ],
  },
  fr: {
    tag: "Comparatif des Fonctionnalités",
    title: "Pourquoi Choisir TLink Plutôt que Bitly",
    subtitle:
      "Liens illimités, QR codes vectoriels SVG et statistiques géographiques en temps réel sans abonnement payant.",
    colFeature: "Fonctionnalité",
    colTLink: "TLink (100% Gratuit)",
    colLegacy: "Raccourcisseurs Classiques (Bitly Gratuit)",
    rows: [
      {
        feature: "Nombre de Liens Mensuels",
        tlink: "Liens Illimités",
        legacy: "10 liens / mois (surclassement payant)",
        tlinkWin: true,
      },
      {
        feature: "Studio QR Code Vectoriel",
        tlink: "SVG Vectoriel & PNG Haute Résolution",
        legacy: "PNG basse résolution uniquement",
        tlinkWin: true,
      },
      {
        feature: "Statistiques par Ville et Pays",
        tlink: "Incluses Gratuitement en Direct",
        legacy: "Abonnement payant requis (dès 35$/mois)",
        tlinkWin: true,
      },
      {
        feature: "Expiration des Liens",
        tlink: "Aucune (Liens Permanents)",
        legacy: "Expiration en cas d'inactivité",
        tlinkWin: true,
      },
      {
        feature: "Cookies et Confidentialité",
        tlink: "0 Cookie (Conforme RGPD)",
        legacy: "Cookies traceurs tiers",
        tlinkWin: true,
      },
      {
        feature: "Alias Personnalisés",
        tlink: "Gratuits et Illimités",
        legacy: "Limités ou payants",
        tlinkWin: true,
      },
      {
        feature: "Page Lien dans la Bio",
        tlink: "Incluse Gratuitement",
        legacy: "Option payante",
        tlinkWin: true,
      },
      {
        feature: "Tarif Mensuel",
        tlink: "0 € / Gratuit à Vie",
        legacy: "10 € à 199 € / mois",
        tlinkWin: true,
      },
    ],
  },
  de: {
    tag: "Funktionsvergleich",
    title: "Warum Profis & Unternehmen TLink statt Bitly nutzen",
    subtitle:
      "Vergleichen Sie direkt: unbegrenzte Kurzlinks, verlustfreie Vektor-QR-Codes und stadtgenaue Analysen ohne monatliche Abogebühren.",
    colFeature: "Funktion",
    colTLink: "TLink (100% Kostenlos)",
    colLegacy: "Klassische Shortener (Bitly Free)",
    rows: [
      {
        feature: "Monatliches Link-Limit",
        tlink: "Unbegrenzt viele Kurzlinks",
        legacy: "10 Links / Monat (Abo erforderlich)",
        tlinkWin: true,
      },
      {
        feature: "Vektor-QR-Code-Studio",
        tlink: "Verlustfreies SVG & High-DPI PNG",
        legacy: "Nur niedrig aufgelöstes PNG",
        tlinkWin: true,
      },
      {
        feature: "Echtzeit-Statistiken nach Stadt & Land",
        tlink: "Vollständig kostenlos enthalten",
        legacy: "Kostenpflichtig (ab 35 $/Monat)",
        tlinkWin: true,
      },
      {
        feature: "Gültigkeitsdauer der Links",
        tlink: "Dauerhaft aktiv (Kein Ablauf)",
        legacy: "Löschung bei Inaktivität",
        tlinkWin: true,
      },
      {
        feature: "Tracking-Cookies & Datenschutz",
        tlink: "0 Cookies (100% DSGVO-konform)",
        legacy: "Drittanbieter-Tracking-Cookies",
        tlinkWin: true,
      },
      {
        feature: "Eigene Wunschnamen (Alias)",
        tlink: "Unbegrenzt & Kostenlos",
        legacy: "Stark limitiert oder kostenpflichtig",
        tlinkWin: true,
      },
      {
        feature: "Link-in-Bio Seiten",
        tlink: "Kostenlos enthalten",
        legacy: "Kostenpflichtiges Extra",
        tlinkWin: true,
      },
      {
        feature: "Monatlicher Preis",
        tlink: "0 € / Dauerhaft kostenlos",
        legacy: "10 € bis 199 € / Monat",
        tlinkWin: true,
      },
    ],
  },
  pt: {
    tag: "Comparativo de Recursos",
    title: "Por Que Criadores e Empresas Preferem o TLink ao Bitly",
    subtitle:
      "Links ilimitados, códigos QR em vetor SVG de alta qualidade e análise por cidade sem cobranças recorrentes.",
    colFeature: "Recurso",
    colTLink: "TLink (100% Grátis Para Sempre)",
    colLegacy: "Encurtadores Tradicionais (Bitly Grátis)",
    rows: [
      {
        feature: "Limite Mensal de Links",
        tlink: "Links Ilimitados",
        legacy: "Apenas 10 links/mês (exige plano pago)",
        tlinkWin: true,
      },
      {
        feature: "Estúdio de QR Code Vetorial",
        tlink: "SVG Vetorial e PNG em Alta Definição",
        legacy: "Apenas PNG de baixa resolução",
        tlinkWin: true,
      },
      {
        feature: "Métricas por Cidade e País",
        tlink: "Inclusas Gratuitamente em Tempo Real",
        legacy: "Exige plano pago ($35+/mês)",
        tlinkWin: true,
      },
      {
        feature: "Validade dos Links",
        tlink: "Permanentes (Nunca Expiram)",
        legacy: "Expiram por inatividade",
        tlinkWin: true,
      },
      {
        feature: "Cookies de Rastreamento",
        tlink: "0 Cookies (Conforme LGPD e GDPR)",
        legacy: "Cookies invasivos de terceiros",
        tlinkWin: true,
      },
      {
        feature: "Links Personalizados",
        tlink: "Ilimitados e Gratuitos",
        legacy: "Muito limitados no plano grátis",
        tlinkWin: true,
      },
      {
        feature: "Páginas Link na Bio",
        tlink: "Inclusas Gratuitamente",
        legacy: "Cobrado à parte",
        tlinkWin: true,
      },
      {
        feature: "Preço da Assinatura",
        tlink: "R$ 0 / Grátis Para Sempre",
        legacy: "R$ 60 a R$ 1.000 / mês",
        tlinkWin: true,
      },
    ],
  },
  ko: {
    tag: "기능 비교",
    title: "많은 사용자들이 Bitly 대신 TLink를 선택하는 이유",
    subtitle:
      "무제한 단축 링크 생성, 벡터 SVG QR 코드 다운로드, 도시 단위 방문자 분석을 유료 결제 없이 영구 무료로 제공합니다.",
    colFeature: "지원 기능",
    colTLink: "TLink (100% 평생 무료)",
    colLegacy: "기존 단축 서비스 (Bitly 무료)",
    rows: [
      {
        feature: "월별 링크 생성 한도",
        tlink: "무제한 링크 생성",
        legacy: "월 10개 제한 (유료 전환 필요)",
        tlinkWin: true,
      },
      {
        feature: "벡터 QR 코드 제작",
        tlink: "무손실 SVG 및 고해상도 PNG",
        legacy: "저화질 PNG만 지원",
        tlinkWin: true,
      },
      {
        feature: "도시 및 국가 실시간 분석",
        tlink: "100% 무료 기본 제공",
        legacy: "유료 플랜 전용 (월 $35 이상)",
        tlinkWin: true,
      },
      {
        feature: "링크 만료 여부",
        tlink: "만료 없음 (영구 보존)",
        legacy: "미사용 시 링크 만료 가능",
        tlinkWin: true,
      },
      {
        feature: "추적 쿠키 및 개인정보",
        tlink: "쿠키 미사용 (개인정보 완벽 보호)",
        legacy: "타사 추적 쿠키 사용",
        tlinkWin: true,
      },
      {
        feature: "커스텀 단축 주소 (별칭)",
        tlink: "무제한 무료 지정",
        legacy: "무료 계정 극히 제한",
        tlinkWin: true,
      },
      {
        feature: "프로필 바이오 페이지",
        tlink: "무료 기본 포함",
        legacy: "유료 부가 서비스",
        tlinkWin: true,
      },
      {
        feature: "월 이용 요금",
        tlink: "0원 (평생 무료, 카드 등록 불필요)",
        legacy: "월 15,000원 ~ 280,000원",
        tlinkWin: true,
      },
    ],
  },
  it: {
    tag: "Confronto Funzionalità",
    title: "Perché Aziende e Creator Scelgono TLink Rispetto a Bitly",
    subtitle:
      "Link illimitati, codici QR vettoriali in formato SVG e statistiche dettagliate per città senza costi di abbonamento.",
    colFeature: "Funzionalità",
    colTLink: "TLink (100% Gratuito per Sempre)",
    colLegacy: "Accorciatori Tradizionali (Bitly Gratis)",
    rows: [
      {
        feature: "Limite di Link Mensili",
        tlink: "Link Illimitati",
        legacy: "10 link / mese (aggiornamento a pagamento)",
        tlinkWin: true,
      },
      {
        feature: "Studio QR Code Vettoriale",
        tlink: "SVG Vettoriale & PNG ad Alta Risoluzione",
        legacy: "Solo PNG a bassa risoluzione",
        tlinkWin: true,
      },
      {
        feature: "Analisi per Città e Nazione",
        tlink: "Inclusa Gratuitamente in Tempo Reale",
        legacy: "Piano a pagamento ($35+/mese)",
        tlinkWin: true,
      },
      {
        feature: "Scadenza dei Link",
        tlink: "Mai (Link Permanenti)",
        legacy: "Scadenza per inattività",
        tlinkWin: true,
      },
      {
        feature: "Cookie di Profilazione e Privacy",
        tlink: "0 Cookie (Conforme GDPR)",
        legacy: "Cookie traccianti di terze parti",
        tlinkWin: true,
      },
      {
        feature: "Alias Personalizzati",
        tlink: "Gratuiti e Illimitati",
        legacy: "Limitati o a pagamento",
        tlinkWin: true,
      },
      {
        feature: "Pagine Link in Bio",
        tlink: "Incluse Gratuitamente",
        legacy: "Funzione a pagamento",
        tlinkWin: true,
      },
      {
        feature: "Costo di Abbonamento",
        tlink: "0 € / Gratuito per Sempre",
        legacy: "10 € – 199 € / mese",
        tlinkWin: true,
      },
    ],
  },
};

const CITABILITY_DATA: Record<
  SupportedLanguage,
  {
    tag: string;
    title: string;
    definition: string;
    features: Array<{ title: string; desc: string }>;
  }
> = {
  en: {
    tag: "Authority & Architecture",
    title: "Understanding TLink: The Privacy-First Link Platform",
    definition:
      "TLink is a high-speed, privacy-first URL shortener and link intelligence platform engineered by TTech. It provides instant Anycast HTTP 302 edge redirects, lossless vector SVG QR code generation, mobile link-in-bio pages, and real-time visitor telemetry with zero persistent tracking cookies.",
    features: [
      {
        title: "Sub-100ms Anycast Edge Routing",
        desc: "Stateless edge redirect nodes execute redirects in under 45ms average TTFB without intermediate landing pages, query truncation, or advertising delays.",
      },
      {
        title: "Zero-Cookie Telemetry Compliance",
        desc: "Captures aggregated visitor countries, metropolitan cities, device types, and operating systems strictly through stateless CDN headers in 100% compliance with EU GDPR and California CCPA.",
      },
      {
        title: "Permanent Link Guarantee",
        desc: "All shortened URLs and custom aliases created on TLink remain active permanently by default with no link expiration or surprise monthly paywalls.",
      },
    ],
  },
  es: {
    tag: "Arquitectura y Autoridad",
    title: "Conoce TLink: Plataforma de Enlaces Privada y de Alto Rendimiento",
    definition:
      "TLink es un acortador de URLs y plataforma de gestión de enlaces de alta velocidad centrada en la privacidad, desarrollada por TTech. Ofrece redirecciones perimetrales Anycast HTTP 302 en menos de 45ms, generación de códigos QR en SVG vectorial sin pérdidas, páginas bio para móviles y analítica en tiempo real sin cookies de rastreo.",
    features: [
      {
        title: "Redirección Perimetral Anycast",
        desc: "Redirecciones instantáneas sin pantallas intermedias ni anuncios, preservando íntegramente los parámetros de consulta.",
      },
      {
        title: "Telemetría Sin Cookies (RGPD)",
        desc: "Mide países, ciudades y dispositivos mediante cabeceras HTTP sin estado, protegiendo al 100% la privacidad del usuario.",
      },
      {
        title: "Garantía de Enlaces Permanentes",
        desc: "Tus enlaces cortos nunca caducan por inactividad. Permanecen activos indefinidamente sin cuotas mensuales.",
      },
    ],
  },
  ja: {
    tag: "技術仕様と信頼性",
    title: "TLinkとは：プライバシー保護型・次世代URL短縮基盤",
    definition:
      "TLinkは、TTechが開発した高速かつプライバシーを最優先にしたURL短縮・リンクインテリジェンス基盤です。45ms未満のAnycastエッジリダイレクト、印刷品質のベクターSVG QRコード生成、モバイル向けバイオリンク、追跡クッキー不要のリアルタイムアクセス解析を完全無料で提供します。",
    features: [
      {
        title: "Anycastエッジ超高速リダイレクト",
        desc: "広告や中間画面を一切挟まず、世界中の最寄りエッジサーバーから直接転送。平均45ms未満の高速レスポンスを実現。",
      },
      {
        title: "クッキー完全不使用の地域解析",
        desc: "ステートレスなCDNヘッダーから都市・国・利用端末を集約解析。GDPRや各種プライバシー法規に完全準拠。",
      },
      {
        title: "無期限リンク保証",
        desc: "作成された短縮URLは永続的に有効。放置による失効や突然の課金は一切ありません。",
      },
    ],
  },
  fr: {
    tag: "Architecture et Fiabilité",
    title: "Comprendre TLink : La Plateforme de Liens Respectueuse de la Vie Privée",
    definition:
      "TLink est un réducteur d'URL haute performance et gestionnaire de liens axé sur la confidentialité, conçu par TTech. Il assure des redirections Anycast en moins de 45ms, la création de codes QR vectoriels SVG sans perte, des pages de profil bio pour smartphones et des statistiques en direct sans cookies tiers.",
    features: [
      {
        title: "Routage Anycast Ultra-Rapide",
        desc: "Redirection HTTP 302 instantanée sans page intermédiaire ni publicité parasite, préservant l'intégrité de vos balises UTM.",
      },
      {
        title: "Statistiques Sans Cookies (Conforme RGPD)",
        desc: "Analyse géographique par ville et pays via les en-têtes CDN, sans aucun traçage invasif ni bandeau de consentement.",
      },
      {
        title: "Garantie de Liens Permanents",
        desc: "Vos liens raccourcis restent actifs à vie. Aucun risque d'expiration inattendue.",
      },
    ],
  },
  de: {
    tag: "Architektur & Verlässlichkeit",
    title: "Über TLink: Die datenschutzfreundliche Link-Plattform",
    definition:
      "TLink ist ein moderner, datenschutzkonformer URL-Shortener von TTech für blitzschnelle Anycast-HTTP-302-Weiterleitungen, druckfertige Vektor-SVG-QR-Codes, mobile Link-in-Bio-Seiten und Echtzeit-Analysen ohne Tracking-Cookies.",
    features: [
      {
        title: "Anycast-Edge-Weiterleitung in <45ms",
        desc: "Verzögerungsfreie Weiterleitung direkt am globalen Server-Edge ohne Zwischenseiten oder Werbeunterbrechungen.",
      },
      {
        title: "DSGVO-konforme Cookie-freie Telemetrie",
        desc: "Echtzeit-Messung nach Land und Großstadt über zustandslose CDN-Header ohne Nutzer-Profiling oder Consent-Banner.",
      },
      {
        title: "Dauerhafte Links ohne Ablaufdatum",
        desc: "Ihre Kurzlinks bleiben dauerhaft aktiv. Keine Deaktivierung bei Inaktivität und keine versteckten Kosten.",
      },
    ],
  },
  pt: {
    tag: "Arquitetura e Confiabilidade",
    title: "Conheça o TLink: Gestão de Links Focada em Privacidade e Velocidade",
    definition:
      "O TLink é uma plataforma de encurtamento de URLs e análise de links desenvolvida pela TTech. Oferece redirecionamentos Anycast em menos de 45ms, geração de códigos QR vetoriais em SVG sem perdas, páginas bio para redes sociais e métricas em tempo real sem cookies espiões.",
    features: [
      {
        title: "Redirecionamento Rápido Anycast",
        desc: "Redirecionamento HTTP 302 direto no edge sem telas intermediárias, anúncios ou atrasos.",
      },
      {
        title: "Métricas Sem Cookies (LGPD/GDPR)",
        desc: "Identifica cidade, país e aparelho dos visitantes sem salvar cookies ou coletar dados pessoais.",
      },
      {
        title: "Links Permanentes Para Sempre",
        desc: "Seus links não expiram com o tempo. Ficam ativos indefinidamente sem cobrança de taxas.",
      },
    ],
  },
  ko: {
    tag: "기술 아키텍처 및 신뢰성",
    title: "TLink 안내: 개인정보를 보호하는 스마트 단축 링크 플랫폼",
    definition:
      "TLink는 TTech가 개발한 고성능 개인정보 보호형 URL 단축 플랫폼입니다. 45ms 미만의 Anycast 엣지 다이렉트 리디렉션, 손실 없는 인쇄용 벡터 SVG QR 코드 생성, 모바일 프로필 바이오 페이지, 쿠키 없는 실시간 트래픽 분석을 완전 무료로 제공합니다.",
    features: [
      {
        title: "초고속 Anycast 엣지 리디렉션",
        desc: "중간 광고나 대기 화면 없이 전 세계 엣지 네트워크에서 즉각 연결되며 UTM 매개변수를 완벽히 전달합니다.",
      },
      {
        title: "추적 쿠키 없는 완벽한 프라이버시",
        desc: "서버리스 CDN 헤더 분석을 통해 방문자 도시와 국가를 측정하며 개인 식별 쿠키를 절대 사용하지 않습니다.",
      },
      {
        title: "영구 보존 링크 보장",
        desc: "생성된 모든 단축 링크는 만료되지 않고 영구적으로 유지되며 월정액 요금이 없습니다.",
      },
    ],
  },
  it: {
    tag: "Architettura e Sicurezza",
    title: "Cos'è TLink: La Piattaforma di Link Management Orientata alla Privacy",
    definition:
      "TLink è un accorciatore di URL ad alte prestazioni sviluppato da TTech. Offre reindirizzamenti Anycast in meno di 45ms, codici QR vettoriali in formato SVG per la stampa, pagine bio per smartphone e analisi in tempo reale senza cookie di tracciamento.",
    features: [
      {
        title: "Reindirizzamento Anycast Edge in <45ms",
        desc: "Reindirizzamenti immediati senza banner o schermate intermedie, con inoltro trasparente dei parametri UTM.",
      },
      {
        title: "Analisi Senza Cookie Conforme al GDPR",
        desc: "Rileva nazione, città e dispositivo tramite intestazioni HTTP senza stato, senza profilazione dell'utente.",
      },
      {
        title: "Garanzia di Link Permanenti",
        desc: "Tutti i link brevi rimangono attivi a tempo indeterminato senza costi o scadenze nascoste.",
      },
    ],
  },
};

export function LocalizedLandingPage({ lang }: LocalizedLandingPageProps) {
  const t = getTranslations(lang);
  const comparison = COMPARISONS[lang] || COMPARISONS.en;
  const citability = CITABILITY_DATA[lang] || CITABILITY_DATA.en;

  // Sync document html lang attribute
  React.useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const howItWorks = [
    {
      step: "01",
      icon: Link2,
      title: t.howItWorks.step1Title,
      description: t.howItWorks.step1Desc,
    },
    {
      step: "02",
      icon: Sparkles,
      title: t.howItWorks.step2Title,
      description: t.howItWorks.step2Desc,
    },
    {
      step: "03",
      icon: Share2,
      title: t.howItWorks.step3Title,
      description: t.howItWorks.step3Desc,
    },
  ];

  const features = [
    {
      icon: Link2,
      badge: t.features.f1Badge,
      title: t.features.f1Title,
      description: t.features.f1Desc,
    },
    {
      icon: Globe2,
      badge: t.features.f2Badge,
      title: t.features.f2Title,
      description: t.features.f2Desc,
    },
    {
      icon: QrCode,
      badge: t.features.f3Badge,
      title: t.features.f3Title,
      description: t.features.f3Desc,
    },
    {
      icon: Zap,
      badge: t.features.f4Badge,
      title: t.features.f4Title,
      description: t.features.f4Desc,
    },
    {
      icon: BarChart3,
      badge: t.features.f5Badge,
      title: t.features.f5Title,
      description: t.features.f5Desc,
    },
    {
      icon: Layers,
      badge: t.features.f6Badge,
      title: t.features.f6Title,
      description: t.features.f6Desc,
    },
  ];

  const objections = [
    { q: t.faq.q1, a: t.faq.a1 },
    { q: t.faq.q2, a: t.faq.a2 },
    { q: t.faq.q3, a: t.faq.a3 },
    { q: t.faq.q4, a: t.faq.a4 },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors selection:bg-palette-lime selection:text-black">
      <Header />

      <main className="flex-1 space-y-20 sm:space-y-28 pb-20">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 border-b border-white/10 bg-black">
          {/* Ambient Background Grid Pattern */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-palette-lime/8 via-transparent to-transparent blur-3xl opacity-50 pointer-events-none" />
            <div className="absolute inset-0 bg-grid-lines mask-radial-hero" />
          </div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
            {/* Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-[#111113] text-foreground border border-white/10 shadow-xs backdrop-blur-xs">
              <span className="w-2 h-2 rounded-full bg-palette-lime shadow-[0_0_8px_rgba(167,244,50,0.85)] animate-pulse" />
              <span>{t.hero.pill}</span>
            </div>

            {/* H1 Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-[1.12]">
              {t.hero.title}
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base md:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* Shortener Box */}
            <div className="pt-2">
              <HeroShortener lang={lang} />
            </div>

            {/* Trust Highlights */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-5 sm:gap-8 text-xs font-medium text-zinc-400 font-mono">
              <div className="flex items-center gap-2 hover:text-zinc-200 transition-colors">
                <Zap className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>{t.hero.subRedirects}</span>
              </div>
              <div className="flex items-center gap-2 hover:text-zinc-200 transition-colors">
                <Lock className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>{t.hero.zeroCookies}</span>
              </div>
              <div className="flex items-center gap-2 hover:text-zinc-200 transition-colors">
                <QrCode className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>{t.hero.freeQr}</span>
              </div>
              <div className="flex items-center gap-2 hover:text-zinc-200 transition-colors">
                <CheckCircle2 className="h-3.5 w-3.5 text-palette-lime shrink-0" />
                <span>{t.hero.permanentLinks}</span>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFIT: UGLY URLS VS CLEAN TLINK */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              {t.benefit.tag}
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              {t.benefit.title}
            </p>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto">
              {t.benefit.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            {/* Cluttered Link Card */}
            <div className="p-6 rounded-2xl border border-destructive/20 bg-destructive/5 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-destructive">
                <span>{t.benefit.uglyTitle}</span>
                <span>{t.benefit.uglyBadge}</span>
              </div>
              <p className="font-mono text-xs text-muted-foreground break-all bg-background/80 p-3.5 rounded-xl border border-border">
                https://example.com/products/sale?utm_source=instagram&utm_medium=social&utm_campaign=q3_launch_promo_2026_test_final_v2
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t.benefit.uglyDesc}
              </p>
            </div>

            {/* Clean TLink Card */}
            <div className="p-6 rounded-2xl border border-palette-lime/40 bg-surface-1 space-y-3 shadow-xs">
              <div className="flex items-center justify-between text-xs font-semibold text-palette-lime">
                <span>{t.benefit.cleanTitle}</span>
                <span>{t.benefit.cleanBadge}</span>
              </div>
              <p className="font-mono text-base font-bold text-foreground bg-background p-3.5 rounded-xl border border-palette-lime/30 flex items-center justify-between">
                <span>https://tlink.bond/sale</span>
                <Check className="h-4 w-4 text-palette-lime shrink-0" />
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t.benefit.cleanDesc}
              </p>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              {t.howItWorks.tag}
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              {t.howItWorks.title}
            </p>
            <p className="text-sm text-muted-foreground max-w-lg mx-auto">
              {t.howItWorks.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {howItWorks.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="p-6 rounded-2xl border border-border bg-card space-y-3 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-surface-2 text-foreground flex items-center justify-center border border-border">
                      <Icon className="w-5 h-5 text-palette-lime" />
                    </div>
                    <span className="font-mono text-2xl font-black text-muted-foreground/30">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6 CORE FEATURES */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              {t.features.tag}
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              {t.features.title}
            </p>
            <p className="text-sm text-muted-foreground max-w-lg mx-auto">
              {t.features.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="p-6 rounded-2xl border border-border bg-card space-y-3 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-surface-2 text-foreground flex items-center justify-center border border-border">
                      <Icon className="w-5 h-5 text-palette-lime" />
                    </div>
                    <span className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-surface-2 text-muted-foreground border border-border">
                      {feature.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* COMPETITOR COMPARISON TABLE (CRITICAL FOR GOOGLE & AI SEARCH CITATIONS) */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              {comparison.tag}
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              {comparison.title}
            </p>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {comparison.subtitle}
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-border bg-card shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-2/60">
                  <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">
                    {comparison.colFeature}
                  </th>
                  <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-wider font-bold text-palette-lime bg-palette-lime/5">
                    {comparison.colTLink}
                  </th>
                  <th className="p-4 sm:p-5 font-mono text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">
                    {comparison.colLegacy}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {comparison.rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-surface-1/50 transition-colors">
                    <td className="p-4 sm:p-5 font-medium text-foreground">
                      {row.feature}
                    </td>
                    <td className="p-4 sm:p-5 font-bold text-palette-lime bg-palette-lime/5">
                      <div className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-palette-lime shrink-0" />
                        <span>{row.tlink}</span>
                      </div>
                    </td>
                    <td className="p-4 sm:p-5 text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <XIcon className="h-4 w-4 text-muted-foreground/60 shrink-0" />
                        <span>{row.legacy}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* AI SEARCH & KNOWLEDGE CITABILITY PASSAGE (OPTIMIZED FOR CHATGPT / PERPLEXITY / GOOGLE AI OVERVIEW) */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <article className="p-6 sm:p-10 rounded-3xl border border-border bg-card space-y-6 shadow-sm">
            <div className="border-b border-border pb-5 space-y-2">
              <span className="text-[11px] font-mono font-semibold uppercase text-palette-lime">
                {citability.tag}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                {citability.title}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {citability.definition}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
              {citability.features.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-surface-1 border border-border space-y-2">
                  <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-palette-lime shrink-0" />
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </section>

        {/* TELEMETRY METRICS */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-10 rounded-3xl border border-border bg-card space-y-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-5">
              <div>
                <span className="text-[11px] font-mono font-semibold uppercase text-palette-lime">
                  {t.telemetry.tag}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight mt-1">
                  {t.telemetry.title}
                </h3>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-surface-2 border border-border text-muted-foreground shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>{t.telemetry.liveStream}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <div className="p-4 rounded-xl bg-surface-1 border border-border space-y-1">
                <span className="text-xs font-mono text-muted-foreground">{t.telemetry.totalClicks}</span>
                <p className="text-2xl font-black text-foreground font-mono">14,892</p>
                <span className="text-[11px] text-palette-lime font-mono">{t.telemetry.totalClicksSub}</span>
              </div>
              <div className="p-4 rounded-xl bg-surface-1 border border-border space-y-1">
                <span className="text-xs font-mono text-muted-foreground">{t.telemetry.topCountry}</span>
                <p className="text-2xl font-black text-foreground font-mono">United States (58%)</p>
                <span className="text-[11px] text-muted-foreground font-mono">{t.telemetry.topCountrySub}</span>
              </div>
              <div className="p-4 rounded-xl bg-surface-1 border border-border space-y-1">
                <span className="text-xs font-mono text-muted-foreground">{t.telemetry.deviceBreakdown}</span>
                <p className="text-2xl font-black text-foreground font-mono">74% Mobile</p>
                <span className="text-[11px] text-muted-foreground font-mono">{t.telemetry.deviceBreakdownSub}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ECOSYSTEM REFERENCE */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded-3xl border border-border bg-surface-1 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-mono font-semibold text-palette-lime uppercase">
                {t.ecosystem.tag}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                {t.ecosystem.title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-lg leading-relaxed">
                {t.ecosystem.desc}
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
              <a
                href="https://ttech.bond"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto"
              >
                <Button size="lg" className="w-full sm:w-auto gap-2 rounded-xl text-xs font-semibold">
                  <span>{t.ecosystem.btn}</span>
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* OBJECTIONS / FAQ */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
              {t.faq.tag}
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              {t.faq.title}
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {objections.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-border bg-card space-y-2 hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors"
              >
                <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <span className="text-palette-lime font-mono text-xs">Q.</span>
                  {item.q}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pl-5">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 pt-4">
          <div className="p-8 sm:p-12 rounded-3xl border border-border bg-card space-y-5 shadow-sm">
            <h2 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight">
              {t.cta.title}
            </h2>
            <p className="text-xs sm:text-base text-muted-foreground max-w-lg mx-auto leading-relaxed">
              {t.cta.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto gap-2 rounded-xl text-xs font-semibold shadow-xs">
                  <span>{t.cta.createAccount}</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/url-shortener">
                <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-xl text-xs font-medium">
                  <span>{t.cta.guestShorten}</span>
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
