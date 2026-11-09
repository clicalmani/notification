import { useEffect, useRef, useState, type ReactNode } from "react";

type IconProps = { className?: string };

function CheckIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.1 3.1 6.8-6.8a1 1 0 011.4 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path d="M10 4v12M4 10h12" strokeLinecap="round" />
    </svg>
  );
}

function ArrowRightIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Counter({ to, className }: { to: number; className: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();

        const duration = 1400;
        const start = performance.now();

        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(to * eased).toLocaleString("fr-FR");
          if (progress < 1) requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [to]);

  return (
    <p ref={ref} className={className}>
      0
    </p>
  );
}

const NAV_LINKS = [
  { href: "#solution", label: "Solution" },
  { href: "#fonctionnement", label: "Fonctionnement" },
  { href: "#securite", label: "Sécurité" },
  { href: "#tarifs", label: "Tarifs" },
  { href: "#feuille-de-route", label: "Feuille de route" },
  { href: "#faq", label: "FAQ" },
];

const HERO_BULLETS = [
  "Sans carte internationale",
  "Paiement à la livraison disponible",
  "Annonce relue avant diffusion",
];

const PROBLEMS = [
  {
    tone: "bg-red-50 text-red-600",
    title: "Pas de page de vente digne de ce nom",
    body: "Un lien WhatsApp ou une photo Instagram ne convertit pas. Il manque une page produit claire, avec prix, contact, conditions de retour.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path
          d="M3 7h14M5 7v9a2 2 0 002 2h6a2 2 0 002-2V7M8 7V5a2 2 0 012-2h0a2 2 0 012 2v2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    tone: "bg-amber-50 text-amber-700",
    title: "Encaisser reste un casse-tête",
    body: "Le mobile money est partout, mais l'intégrer soi-même demande un contrat agrégateur, des webhooks, de la gestion d'échecs. La plupart des vendeurs abandonnent.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path d="M3 10h14M3 10l4-4M3 10l4 4M17 6l-4 4M17 14l-4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    tone: "bg-red-50 text-red-600",
    title: "La pub TikTok, un luxe inaccessible",
    body: "Le Bénin ne figure pas parmi les pays en libre-service TikTok Ads. Et même quand c'est possible, il faut une carte internationale en devise étrangère. Zémi lève ces deux freins.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path d="M10 3v6m0 3v3m-7-6h3m8 0h3" strokeLinecap="round" />
        <circle cx="10" cy="10" r="8" />
      </svg>
    ),
  },
];

const SOLUTION_CARDS = [
  {
    number: "01",
    title: "Page de vente en 5 minutes",
    body: (
      <>
        Éditeur mobile-first, modèles prêts, votre adresse dédiée{" "}
        <span className="font-medium text-brand-primary">boutique.zemi.app</span>. Aucune compétence technique.
      </>
    ),
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path d="M3 5h14v10H3z M3 9h14 M7 5v10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Encaissement mobile money",
    body: "MTN MoMo et Moov Money via un agrégateur agréé. Option paiement à la livraison. Webhooks idempotents, validation côté serveur.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path d="M3 10h14M10 3v14M6 6l8 8M14 6l-8 8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Publicité TikTok contrôlée",
    body: "Vos campagnes diffusées depuis le compte unique Zémi. Chaque annonce est relue avant lancement. Vous payez votre budget en mobile money.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M16.5 3.5A8.7 8.7 0 0010 1a8.7 8.7 0 00-6.5 2.5A8.5 8.5 0 003.6 14l-1.6 4 4.2-1.4a8.5 8.5 0 0010.3-13.1zM10 15.2a5.2 5.2 0 110-10.4 5.2 5.2 0 010 10.4z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Tableau de bord en temps réel",
    body: "Visites, commandes, paiements, coût par vente. Suivi UTM et ttclid conservé du clic TikTok jusqu'à la commande payée.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path d="M3 16h14M5 16V8m4 8V5m4 11v-6m4 6V9" strokeLinecap="round" />
      </svg>
    ),
  },
];

const SELLER_STEPS = [
  {
    title: "Créez votre page produit",
    body: (
      <>
        Photo, prix, description, politique de retour. Votre boutique est publiée sur{" "}
        <span className="font-medium text-brand-primary">boutique.zemi.app</span> avec un certificat SSL automatique.
      </>
    ),
  },
  {
    title: "Rechargez en mobile money",
    body: "MTN ou Moov, directement depuis votre tableau de bord. Votre budget publicitaire est prépayé : aucune campagne ne démarre sans solde suffisant, aucun mauvaise surprise.",
  },
  {
    title: "Nous contrôlons votre annonce",
    body: "Produit, promesses, page de destination : chaque annonce est relue par un humain avant diffusion. C'est ce qui protège votre compte et celui de tous les vendeurs de la plateforme.",
  },
  {
    title: "Vos clients paient, vous suivez",
    body: "Le client arrive sur votre page, paie en mobile money. La commande est confirmée après validation de l'opérateur. L'événement de conversion est envoyé à TikTok pour optimiser la campagne.",
  },
];

const SECURITY_POINTS = [
  {
    title: "Identité vérifiée",
    body: "Chaque vendeur est identifié et validé avant sa première campagne. Aucun anonyme sur la plateforme.",
  },
  {
    title: "Annonces relues par un humain",
    body: "Produit, promesses et page de destination sont contrôlés avant chaque diffusion.",
  },
  {
    title: "Budget plafonné au départ",
    body: "Un plafond journalier protège les nouveaux vendeurs, relevé progressivement selon les résultats.",
  },
  {
    title: "Paiements sécurisés côté serveur",
    body: "Une commande n'est confirmée qu'après validation du webhook de l'opérateur, avec clé d'idempotence.",
  },
];

const MODERATION_CHECKS = [
  "Vendeur vérifié",
  "Produit autorisé par TikTok",
  "Page conforme : prix, contact, retours",
  "Solde publicitaire disponible",
];

const DASHBOARD_NAV = [
  {
    label: "Vue d'ensemble",
    active: true,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M3 3h6v6H3zM11 3h6v6h-6zM3 11h6v6H3zM11 11h6v6h-6z" />
      </svg>
    ),
  },
  {
    label: "Campagnes",
    active: false,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path d="M3 5h14v10H3z" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Commandes",
    active: false,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path d="M3 7h14v10H3z M3 11h14" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Paiements",
    active: false,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path d="M3 10h14M10 3v14" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Rapports",
    active: false,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path d="M3 16h14M5 16V8m4 8V5m4 11v-6" strokeLinecap="round" />
      </svg>
    ),
  },
];

const CHART_BARS = [
  { day: "L", revenue: 38, ads: 18 },
  { day: "M", revenue: 52, ads: 22 },
  { day: "M", revenue: 48, ads: 25 },
  { day: "J", revenue: 68, ads: 30 },
  { day: "V", revenue: 75, ads: 32 },
  { day: "S", revenue: 92, ads: 35 },
  { day: "D", revenue: 88, ads: 33 },
];

const PLANS: {
  name: string;
  price: ReactNode;
  description: string;
  features: string[];
  cta: { label: string; href: string };
  highlighted?: boolean;
}[] = [
  {
    name: "Démarrage",
    price: "Gratuit",
    description: "Pour tester et valider votre offre.",
    features: [
      "1 page de vente sur sous-domaine zemi.app",
      "Paiement mobile money (MTN, Moov)",
      "Tableau de bord simple",
      "Commission 3% sur les ventes encaissées",
    ],
    cta: { label: "Commencer gratuitement", href: "#inscription" },
  },
  {
    name: "Pro",
    price: (
      <>
        9 500 <span className="text-base font-normal text-brand-muted">F / mois</span>
      </>
    ),
    description: "Pour vendre régulièrement et lancer vos premières pubs.",
    features: [
      "Tout le plan Démarrage",
      "Jusqu'à 20 produits et variantes",
      "Publicité TikTok avec budget en mobile money",
      "Suivi ttclid + Events API (conversions)",
      "Commission 2% sur les ventes",
      "Support prioritaire en français",
    ],
    cta: { label: "Choisir Pro", href: "#inscription" },
    highlighted: true,
  },
  {
    name: "Business",
    price: "Sur devis",
    description: "Pour les boutiques à volume et les revendeurs.",
    features: [
      "Produits illimités",
      "Domaine personnalisé",
      "Plafonds publicitaires relevés",
      "Accompagnement création de contenu",
      "Export comptable et API",
      "Account manager dédié",
    ],
    cta: { label: "Parler à l'équipe", href: "#contact" },
  },
];

const TESTIMONIALS = [
  {
    initial: "A",
    name: "Atia B.",
    shop: "Atia Boutique · Cotonou",
    quote:
      "« Avant, je renvoyais mes abonnés TikTok sur WhatsApp. Trois messages sur quatre se perdaient. Avec Zémi, ils cliquent, ils voient le prix, ils paient en MoMo. J'ai fait 9 ventes la première semaine. »",
    stat: "9 ventes en semaine 1 · Robe wax",
  },
  {
    initial: "K",
    name: "Kossi M.",
    shop: "Kossi Store · Calavi",
    quote:
      "« Je voulais faire de la pub TikTok mais je n'ai pas de carte internationale. Zémi m'a pris 5 000 F en MoMo, a contrôlé ma vidéo, et la campagne tournait le soir même. C'est ça qui m'a convaincu. »",
    stat: "Coût par vente : 1 240 F · Accessoires",
  },
  {
    initial: "R",
    name: "Ramatou O.",
    shop: "Beauté Naturelle · Cotonou",
    quote:
      "« Ce que j'aime, c'est qu'ils contrôlent avant de diffuser. Une fois ils m'ont demandé de retirer une promesse sur ma page. J'ai compris qu'ils protègent vraiment mon compte, pas juste le leur. »",
    stat: "0 annonce rejetée par TikTok · Cosmétiques",
  },
];

const ROADMAP = [
  {
    status: "En cours",
    statusClass: "bg-brand-primary text-white",
    period: "Sem. 3-10",
    title: "Phase 1 — MVP",
    body: "Comptes vendeurs, pages produit, sous-domaines, paiement mobile money, suivi UTM. 5 à 10 vendeurs pilotes à Cotonou.",
    current: true,
  },
  {
    status: "À venir",
    statusClass: "bg-brand-accent/30 text-brand-primary",
    period: "Mois 3-5",
    title: "Phase 2 — Pub en mode service",
    body: "Campagnes lancées manuellement depuis un compte obtenu. Portefeuille publicitaire et règles de prépaiement. Études de cas chiffrées.",
  },
  {
    status: "Planifié",
    statusClass: "bg-brand-accent/30 text-brand-primary",
    period: "Mois 5-8",
    title: "Phase 3 — Intégration API",
    body: "Application TikTok for Developers (Technology Company). Pixel + Events API. Création, pause et rapports de campagnes depuis la plateforme.",
  },
  {
    status: "Objectif",
    statusClass: "bg-brand-accent/30 text-brand-primary",
    period: "Mois 8-12",
    title: "Phase 4 — Partenaire officiel",
    body: "Candidature au TikTok Marketing Partner Program (Marketing Technology). Cadre officiel, risque de suspension réduit, crédibilité accrue.",
  },
];

const FAQ_ITEMS: { question: string; answer: ReactNode }[] = [
  {
    question: "Ai-je besoin d'un compte TikTok Ads ?",
    answer:
      "Non. Zémi détient le compte publicitaire et diffuse vos campagnes depuis ce compte unique. Vous n'avez ni compte à créer, ni carte internationale à fournir. Vous payez votre budget en mobile money, sur la plateforme.",
  },
  {
    question: "Pourquoi un contrôle humain avant diffusion ?",
    answer:
      "Toutes les annonces passent par un compte publicitaire partagé. Une suspension frapperait tous les vendeurs. Le contrôle humain protège donc votre activité autant que la nôtre. Il porte sur le produit (autorisation TikTok), les promesses (pas d'allégations interdites) et la page de destination (prix, contact, conditions de retour).",
  },
  {
    question: "Comment sont sécurisés les paiements ?",
    answer:
      "La validation se fait uniquement côté serveur, par webhook puis vérification via l'API de l'agrégateur. Une clé d'idempotence sur l'identifiant de transaction évite tout double décompte. Les échecs sont relancés, et le paiement à la livraison reste disponible pour les clients qui préfèrent voir avant de payer.",
  },
  {
    question: "Zémi retient-il mes fonds ?",
    answer:
      "Les recharges publicitaires sont des prépaiements strictement encadrés, isolés et tracés. Les encaissements clients transitent par un agrégateur agréé. La plateforme travaille avec un juriste sur la conformité de la détention de fonds de tiers et publie ses conditions dans ses CGU.",
  },
  {
    question: "Puis-je vendre sans faire de publicité ?",
    answer:
      "Oui. La page de vente, le paiement et le tableau de bord fonctionnent sans publicité. Vous pouvez générer du trafic organique depuis votre TikTok ou WhatsApp et utiliser Zémi uniquement pour encaisser. La publicité est une option, pas une obligation.",
  },
  {
    question: "Quels produits sont interdits ?",
    answer: (
      <>
        Zémi suit les catégories restreintes par TikTok (santé, compléments, finance, etc.) et applique une liste interne de
        produits et d'allégations interdits, intégrée aux conditions d'utilisation. La liste est consultable sur la page{" "}
        <a href="#produits-interdits" className="underline-anim font-medium text-brand-primary">
          Produits interdits
        </a>{" "}
        et évolue avec les règles de TikTok.
      </>
    ),
  },
  {
    question: "Quand pourrais-je diffuser mes premières publicités ?",
    answer:
      "La publicité automatisée est en phase 2 (mois 3 à 5). Pendant la phase 1, vos ventes sont possibles immédiatement via le trafic organique TikTok et WhatsApp, avec page de vente, paiement et tableau de bord. Les vendeurs pilotes seront prioritaires pour la publicité dès son ouverture.",
  },
];

const FOOTER_GROUPS = [
  {
    title: "Produit",
    links: [
      { href: "#solution", label: "Solution" },
      { href: "#fonctionnement", label: "Fonctionnement" },
      { href: "#tarifs", label: "Tarifs" },
      { href: "#feuille-de-route", label: "Feuille de route" },
    ],
  },
  {
    title: "Ressources",
    links: [
      { href: "#faq", label: "FAQ" },
      { href: "#securite", label: "Sécurité" },
      { href: "#produits-interdits", label: "Produits interdits" },
      { href: "#contact", label: "Contacter l'équipe" },
    ],
  },
  {
    title: "Légal",
    links: [
      { href: "#conditions", label: "Conditions d'utilisation" },
      { href: "#confidentialite", label: "Confidentialité" },
      { href: "#mentions", label: "Mentions légales" },
      { href: "#cookies", label: "Cookies" },
    ],
  },
];

export default function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const onScroll = () => {
      if (window.scrollY > 16) nav.classList.add("nav-scrolled");
      else nav.classList.remove("nav-scrolled");
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const elements = root.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="bg-brand-bg font-sans text-brand-primary antialiased selection:bg-brand-accent/30">
      {/* ============ NAVIGATION ============ */}
      <header ref={navRef} id="nav" className="fixed inset-x-0 top-0 z-50 transition-all duration-300">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex h-18 items-center justify-between py-4">
            <a href="#top" className="group flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-primary font-display text-lg font-semibold text-brand-accent">
                Z
              </span>
              <span className="font-display text-xl font-semibold tracking-tight">Zémi</span>
            </a>
            <nav className="hidden items-center gap-9 text-[15px] text-brand-primary/80 lg:flex">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="hover:text-brand-primary">
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <a href="#connexion" className="hidden text-[15px] text-brand-primary/80 hover:text-brand-primary sm:inline-block">
                Se connecter
              </a>
              <a
                href="#inscription"
                className="rounded-full bg-brand-primary px-5 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-primary-2"
              >
                Créer ma boutique
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ============ HERO ============ */}
      <section id="top" className="hero-glow relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div
                data-reveal
                className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white/60 px-3.5 py-1.5 text-[13px] font-medium text-brand-primary"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-accent" />
                </span>
                Lancé à Cotonou · Ouverture des boutiques pilotes
              </div>

              <h1
                data-reveal
                data-reveal-delay="1"
                className="mt-6 font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.2rem]"
              >
                Votre vidéo TikTok devient une <span className="italic text-brand-primary-2">commande payée</span> en mobile
                money.
              </h1>

              <p data-reveal data-reveal-delay="2" className="mt-7 max-w-xl text-lg leading-relaxed text-brand-muted">
                Zémi réunit sur une seule plateforme la page de vente, le paiement MTN/Moov et la publicité TikTok — contrôlée
                avant diffusion. Pensé pour les vendeurs béninois, en francs CFA, sans carte internationale.
              </p>

              <div data-reveal data-reveal-delay="3" className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#inscription"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand-accent px-7 py-3.5 text-base font-semibold text-brand-primary transition-colors hover:bg-brand-accent-2"
                >
                  Créer ma boutique gratuitement
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a href="#fonctionnement" className="underline-anim text-base font-medium text-brand-primary">
                  Voir comment ça marche
                </a>
              </div>

              <div
                data-reveal
                data-reveal-delay="4"
                className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-brand-muted"
              >
                {HERO_BULLETS.map((bullet) => (
                  <div key={bullet} className="flex items-center gap-2">
                    <CheckIcon className="h-4 w-4 text-brand-primary-2" />
                    {bullet}
                  </div>
                ))}
              </div>
            </div>

            {/* Visuel hero : mockup dashboard vendeur */}
            <div data-reveal data-reveal-delay="3" className="relative">
              <div className="absolute -top-8 -right-6 hidden h-28 w-28 rounded-2xl bg-brand-accent/20 blur-2xl lg:block" />
              <div className="absolute -bottom-6 -left-6 hidden h-32 w-32 rounded-2xl bg-brand-primary/10 blur-2xl lg:block" />

              <div className="relative rounded-2xl border border-brand-border bg-white p-5 shadow-[0_30px_80px_-30px_rgba(16,38,31,0.35)]">
                <div className="flex items-center justify-between border-b border-brand-border-2 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-brand-primary font-display font-semibold text-brand-accent">
                      A
                    </div>
                    <div>
                      <p className="text-sm font-semibold leading-tight">Atia Boutique</p>
                      <p className="text-xs text-brand-muted">atia.zemi.app</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    En ligne
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl bg-brand-bg p-3">
                    <p className="text-[11px] uppercase tracking-wide text-brand-muted">Visites</p>
                    <Counter to={1284} className="counter mt-1 font-display text-xl font-semibold" />
                    <p className="text-[11px] text-emerald-700">+18%</p>
                  </div>
                  <div className="rounded-xl bg-brand-bg p-3">
                    <p className="text-[11px] uppercase tracking-wide text-brand-muted">Commandes</p>
                    <Counter to={63} className="counter mt-1 font-display text-xl font-semibold" />
                    <p className="text-[11px] text-emerald-700">+9</p>
                  </div>
                  <div className="rounded-xl bg-brand-primary p-3 text-white">
                    <p className="text-[11px] uppercase tracking-wide text-white/60">Revenu</p>
                    <p className="mt-1 font-display text-xl font-semibold">
                      787<span className="text-sm">k</span>
                    </p>
                    <p className="text-[11px] text-brand-accent">FCFA</p>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-brand-border-2 p-3.5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">Campagne TikTok · Robe wax</p>
                    <span className="rounded-full bg-brand-accent/15 px-2 py-0.5 text-[11px] font-semibold text-brand-primary">
                      Active
                    </span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-brand-border-2">
                    <div className="h-full rounded-full bg-brand-accent" style={{ width: "64%" }} />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[12px] text-brand-muted">
                    <span>Budget : 5 000 F / jour</span>
                    <span>3 j restants</span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between rounded-xl bg-brand-bg p-3">
                  <div className="flex items-center gap-2.5">
                    <div className="grid h-7 w-7 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <p className="text-[13px] font-medium leading-tight">Commande #1042 — 12 500 F</p>
                      <p className="text-[11px] text-brand-muted">MTN MoMo · il y a 2 min</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-700">Payée</span>
                </div>
              </div>

              <div className="absolute top-1/3 -left-4 hidden items-center gap-2.5 rounded-xl border border-brand-border bg-white px-3.5 py-2.5 shadow-lg lg:flex">
                <div className="grid h-8 w-8 place-items-center rounded-lg bg-brand-primary text-brand-accent">
                  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M2.5 5A1.5 1.5 0 004 6.5h12A1.5 1.5 0 0017.5 5 1.5 1.5 0 0016 3.5H4A1.5 1.5 0 002.5 5zM3 9a1 1 0 011-1h12a1 1 0 011 1v6a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-[12px] font-semibold leading-tight">Paiement reçu</p>
                  <p className="text-[11px] text-brand-muted">MTN MoMo · 12 500 F</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ BANDEAU DE CONFIANCE ============ */}
      <section className="border-y border-brand-border bg-white">
        <div className="mx-auto max-w-7xl px-6 py-7">
          <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
            <p className="text-[13px] font-medium uppercase tracking-wider text-brand-muted">Pensé pour vendre au Bénin</p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-brand-primary/70">
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4 text-brand-primary-2" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <circle cx="10" cy="10" r="10" fill="#FFCC00" />
                  <path d="M6 8h8v2H6zM6 11h5v2H6z" fill="#005BBB" />
                </svg>{" "}
                MTN MoMo
              </span>
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <circle cx="10" cy="10" r="10" fill="#0046A8" />
                  <text x="10" y="14" fontSize="9" fill="#fff" textAnchor="middle" fontWeight="700">
                    M
                  </text>
                </svg>{" "}
                Moov Money
              </span>
              <span className="flex items-center gap-2">
                <svg
                  className="h-4 w-4 text-brand-primary-2"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    d="M3 7l7 4 7-4M3 7v8a2 2 0 002 2h10a2 2 0 002-2V7M3 7l2-2h10l2 2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>{" "}
                Paiement à la livraison
              </span>
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4 text-brand-primary-2" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.1 3.1 6.8-6.8a1 1 0 011.4 0z" />
                </svg>{" "}
                Conforme TikTok Ads
              </span>
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4 text-brand-primary-2" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M10 1l2.5 5.5L18 7l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" />
                </svg>{" "}
                Support en français
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PROBLÈME ============ */}
      <section className="bg-brand-bg py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p data-reveal className="text-[13px] font-semibold uppercase tracking-wider text-brand-primary-2">
              Le constat
            </p>
            <h2 data-reveal data-reveal-delay="1" className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-[2.6rem]">
              Vendre sur TikTok au Bénin, aujourd'hui, c'est bricolage sur bricolage.
            </h2>
            <p data-reveal data-reveal-delay="2" className="mt-5 text-lg leading-relaxed text-brand-muted">
              TikTok Shop n'est pas disponible. Les vendeurs renvoient vers WhatsApp, encaissent difficilement, et n'ont pas
              accès à la publicité TikTok sans carte internationale. La demande existe. L'infrastructure, non.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {PROBLEMS.map((problem, index) => (
              <div
                key={problem.title}
                data-reveal
                data-reveal-delay={index === 0 ? undefined : String(index)}
                className="card-hover rounded-2xl border border-brand-border bg-white p-7"
              >
                <div className={`grid h-11 w-11 place-items-center rounded-xl ${problem.tone}`}>{problem.icon}</div>
                <h3 className="mt-5 font-display text-xl font-semibold">{problem.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-brand-muted">{problem.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SOLUTION ============ */}
      <section id="solution" className="relative overflow-hidden bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p data-reveal className="text-[13px] font-semibold uppercase tracking-wider text-brand-primary-2">
                La solution Zémi
              </p>
              <h2
                data-reveal
                data-reveal-delay="1"
                className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-[2.6rem]"
              >
                Une seule plateforme, du clic TikTok au paiement confirmé.
              </h2>
            </div>
            <p data-reveal data-reveal-delay="2" className="text-lg leading-relaxed text-brand-muted">
              Quatre briques conçues ensemble, pensées pour le mobile et pour les connexions lentes de Cotonou. Aucune carte
              internationale, aucune compétence technique, tout en francs CFA.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SOLUTION_CARDS.map((card, index) => (
              <div
                key={card.number}
                data-reveal
                data-reveal-delay={index === 0 ? undefined : String(index)}
                className="card-hover group relative overflow-hidden rounded-2xl border border-brand-border bg-brand-bg p-7"
              >
                <div className="absolute -top-6 -right-6 h-20 w-20 rounded-full bg-brand-accent/10 transition-transform group-hover:scale-150" />
                <div className="relative">
                  <span className="font-display text-sm font-semibold text-brand-primary-2">{card.number}</span>
                  <div className="mt-3 grid h-11 w-11 place-items-center rounded-xl bg-brand-primary text-brand-accent">
                    {card.icon}
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold">{card.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-brand-muted">{card.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FONCTIONNEMENT ============ */}
      <section id="fonctionnement" className="bg-brand-bg py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p data-reveal className="text-[13px] font-semibold uppercase tracking-wider text-brand-primary-2">
              Le parcours vendeur
            </p>
            <h2 data-reveal data-reveal-delay="1" className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-[2.6rem]">
              De la vidéo à la vente, en quatre étapes.
            </h2>
          </div>

          <div className="mt-16 grid gap-x-12 gap-y-2 lg:grid-cols-[0.7fr_1.3fr]">
            <div data-reveal className="hidden lg:block">
              <div className="sticky top-32">
                <div className="rounded-2xl border border-brand-border bg-white p-6">
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-brand-muted">Aperçu du parcours</p>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="h-1.5 flex-1 rounded-full bg-brand-accent" />
                    <div className="h-1.5 flex-1 rounded-full bg-brand-accent" />
                    <div className="h-1.5 flex-1 rounded-full bg-brand-accent" />
                    <div className="h-1.5 flex-1 rounded-full bg-brand-border" />
                  </div>
                  <p className="mt-3 text-sm text-brand-muted">
                    Étape 3 sur 4 — Validation de l'annonce avant diffusion
                  </p>
                  <div className="mt-4 rounded-xl bg-brand-bg p-4">
                    <p className="text-[12px] text-brand-muted">Temps moyen pour démarrer</p>
                    <p className="font-display text-2xl font-semibold">~ 12 min</p>
                  </div>
                </div>
              </div>
            </div>

            <ol className="relative">
              {SELLER_STEPS.map((step, index) => (
                <li
                  key={step.title}
                  data-reveal
                  data-reveal-delay={index === 0 ? undefined : String(index)}
                  className={`step-line relative pl-16 ${index < SELLER_STEPS.length - 1 ? "pb-10" : ""}`}
                >
                  <div
                    className={`absolute top-0 left-0 grid h-14 w-14 place-items-center rounded-2xl font-display text-xl font-semibold text-brand-primary ${
                      index === SELLER_STEPS.length - 1 ? "bg-brand-accent" : "border border-brand-border bg-white"
                    }`}
                  >
                    {index + 1}
                  </div>
                  <div className="pt-2">
                    <h3 className="font-display text-xl font-semibold">{step.title}</h3>
                    <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-brand-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ============ SÉCURITÉ (DARK) ============ */}
      <section id="securite" className="grain relative overflow-hidden bg-brand-primary py-24 text-white">
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p data-reveal className="text-[13px] font-semibold uppercase tracking-wider text-brand-accent">
                Sécurité & conformité
              </p>
              <h2
                data-reveal
                data-reveal-delay="1"
                className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-[2.6rem]"
              >
                Une annonce refusée peut coûter cher. Nous la contrôlons{" "}
                <span className="italic text-brand-accent">avant</span> TikTok.
              </h2>
              <p data-reveal data-reveal-delay="2" className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                Zémi diffuse les annonces de tous les vendeurs depuis un compte publicitaire unique. Une suspension affecterait
                tout le monde. C'est pourquoi nous appliquons une discipline stricte : vérification des vendeurs, validation
                humaine des annonces, plafonds progressifs, traçabilité complète.
              </p>

              <dl className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                {SECURITY_POINTS.map((point, index) => (
                  <div
                    key={point.title}
                    data-reveal
                    data-reveal-delay={index === 0 ? undefined : String(index)}
                    className="border-t border-white/15 pt-4"
                  >
                    <dt className="font-display text-base font-semibold text-brand-accent">{point.title}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-white/70">{point.body}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div data-reveal data-reveal-delay="2" className="relative">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="font-display text-lg font-semibold">Annonce « Robe wax, 12 500 F »</p>
                    <p className="text-sm text-white/60">Contrôle avant diffusion</p>
                  </div>
                  <span className="rounded-full bg-brand-accent px-3 py-1 text-xs font-semibold text-brand-primary">
                    TikTok
                  </span>
                </div>

                <ul className="mt-5 space-y-4">
                  {MODERATION_CHECKS.map((check) => (
                    <li key={check} className="flex items-center gap-3 text-[15px]">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-500/20 text-emerald-300">
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                      {check}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-xl bg-brand-accent px-4 py-3 text-sm font-semibold text-brand-primary">
                  Annonce prête à diffuser · budget 5 000 F / jour
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[12px]">
                  <div className="rounded-lg bg-white/5 p-2.5">
                    <p className="text-white/50">Soumise</p>
                    <p className="mt-1 font-semibold">09:14</p>
                  </div>
                  <div className="rounded-lg bg-white/5 p-2.5">
                    <p className="text-white/50">Contrôlée</p>
                    <p className="mt-1 font-semibold text-brand-accent">09:31</p>
                  </div>
                  <div className="rounded-lg bg-white/5 p-2.5">
                    <p className="text-white/50">Diffusée</p>
                    <p className="mt-1 font-semibold">09:42</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ APERÇU DASHBOARD ============ */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p data-reveal className="text-[13px] font-semibold uppercase tracking-wider text-brand-primary-2">
              Pilotez votre boutique
            </p>
            <h2 data-reveal data-reveal-delay="1" className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-[2.6rem]">
              Chaque vente, chaque franc, suivis en temps réel.
            </h2>
            <p data-reveal data-reveal-delay="2" className="mt-5 text-lg leading-relaxed text-brand-muted">
              Plus qu'un tableau de bord : un outil de pilotage. Vous voyez ce qui marche, ce qui coûte, et où arrêter ou
              accélérer. Aucune compétence analytics requise.
            </p>
          </div>

          <div
            data-reveal
            data-reveal-delay="2"
            className="mt-14 overflow-hidden rounded-2xl border border-brand-border shadow-[0_30px_80px_-30px_rgba(16,38,31,0.25)]"
          >
            <div className="flex items-center justify-between border-b border-brand-border bg-brand-bg px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="grid h-8 w-8 place-items-center rounded-lg bg-brand-primary font-display font-semibold text-brand-accent">
                  A
                </div>
                <p className="font-display font-semibold">Atia Boutique · Tableau de bord</p>
              </div>
              <div className="hidden items-center gap-2 text-xs text-brand-muted sm:flex">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Données temps réel
              </div>
            </div>

            <div className="grid gap-0 lg:grid-cols-[260px_1fr]">
              <aside className="border-r border-brand-border bg-brand-bg/50 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">Navigation</p>
                <ul className="mt-3 space-y-1 text-sm">
                  {DASHBOARD_NAV.map((item) => (
                    <li
                      key={item.label}
                      className={`flex items-center gap-2.5 rounded-lg px-3 py-2 ${
                        item.active ? "bg-brand-primary text-white" : "text-brand-muted"
                      }`}
                    >
                      {item.icon}
                      {item.label}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-xl border border-brand-border bg-white p-4">
                  <p className="text-[11px] text-brand-muted">Solde publicitaire</p>
                  <p className="mt-1 font-display text-xl font-semibold">15 000 F</p>
                  <a
                    href="#inscription"
                    className="mt-2 block rounded-lg bg-brand-primary px-3 py-1.5 text-center text-[12px] font-semibold text-white"
                  >
                    Recharger
                  </a>
                </div>
              </aside>

              <div className="p-6">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-brand-border-2 p-4">
                    <p className="text-[11px] uppercase tracking-wide text-brand-muted">Visites (7 j)</p>
                    <Counter to={1284} className="counter mt-1 font-display text-2xl font-semibold" />
                    <p className="text-[12px] text-emerald-700">+18% vs sem. précédent</p>
                  </div>
                  <div className="rounded-xl border border-brand-border-2 p-4">
                    <p className="text-[11px] uppercase tracking-wide text-brand-muted">Commandes payées</p>
                    <Counter to={63} className="counter mt-1 font-display text-2xl font-semibold" />
                    <p className="text-[12px] text-emerald-700">+9 cette semaine</p>
                  </div>
                  <div className="rounded-xl border border-brand-border-2 p-4">
                    <p className="text-[11px] uppercase tracking-wide text-brand-muted">Coût par vente</p>
                    <p className="mt-1 font-display text-2xl font-semibold">
                      1 240 <span className="text-sm font-normal text-brand-muted">F</span>
                    </p>
                    <p className="text-[12px] text-emerald-700">-12% vs sem. précédent</p>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-brand-border-2 p-5">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-base font-semibold">Revenu et dépenses publicitaires</p>
                    <div className="flex items-center gap-3 text-[12px]">
                      <span className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-sm bg-brand-primary" />
                        Revenu
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-sm bg-brand-accent" />
                        Budget pub
                      </span>
                    </div>
                  </div>
                  <div className="mt-5 flex h-40 items-end gap-2">
                    {CHART_BARS.map((bar, index) => (
                      <div key={`${bar.day}-${index}`} className="flex flex-1 flex-col items-center gap-1">
                        <div className="flex h-36 w-full items-end gap-0.5">
                          <div className="flex-1 rounded-t bg-brand-primary" style={{ height: `${bar.revenue}%` }} />
                          <div className="flex-1 rounded-t bg-brand-accent" style={{ height: `${bar.ads}%` }} />
                        </div>
                        <span className="text-[10px] text-brand-muted">{bar.day}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-brand-border-2 p-5">
                  <p className="font-display text-base font-semibold">Dernières commandes</p>
                  <div className="mt-3 space-y-2.5">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-7 w-7 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        <div>
                          <p className="font-medium">#1042 · Robe wax</p>
                          <p className="text-[11px] text-brand-muted">MTN MoMo · il y a 2 min</p>
                        </div>
                      </div>
                      <span className="font-semibold">12 500 F</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-7 w-7 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        <div>
                          <p className="font-medium">#1041 · Sac en cuir</p>
                          <p className="text-[11px] text-brand-muted">Moov · il y a 18 min</p>
                        </div>
                      </div>
                      <span className="font-semibold">22 000 F</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-7 w-7 place-items-center rounded-full bg-amber-100 text-amber-700">
                          <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-2h2v2zm0-4H9V5h2v4z" />
                          </svg>
                        </span>
                        <div>
                          <p className="font-medium">#1040 · Boucles d'oreilles</p>
                          <p className="text-[11px] text-brand-muted">Paiement à la livraison · en attente</p>
                        </div>
                      </div>
                      <span className="font-semibold text-brand-muted">7 500 F</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TARIFS ============ */}
      <section id="tarifs" className="bg-brand-bg py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p data-reveal className="text-[13px] font-semibold uppercase tracking-wider text-brand-primary-2">
              Tarifs
            </p>
            <h2 data-reveal data-reveal-delay="1" className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-[2.6rem]">
              Des prix clairs, en francs CFA. Aucune carte internationale.
            </h2>
            <p data-reveal data-reveal-delay="2" className="mt-5 text-lg leading-relaxed text-brand-muted">
              Boutique gratuite pour démarrer. Vous ne payez que lorsque Zémi vous rapporte quelque chose : une vente
              encaissée ou un budget publicitaire consommé. Tous les frais sont affichés avant chaque paiement.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {PLANS.map((plan, index) => (
              <div
                key={plan.name}
                data-reveal
                data-reveal-delay={index === 0 ? undefined : String(index)}
                className={`card-hover relative flex flex-col rounded-2xl bg-white p-7 ${
                  plan.highlighted
                    ? "border-2 border-brand-primary shadow-[0_30px_80px_-30px_rgba(16,38,31,0.4)]"
                    : "border border-brand-border"
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-7 rounded-full bg-brand-accent px-3 py-1 text-[11px] font-semibold text-brand-primary">
                    Recommandé
                  </span>
                )}
                <p
                  className={`text-[13px] font-semibold uppercase tracking-wider ${
                    plan.highlighted ? "text-brand-primary-2" : "text-brand-muted"
                  }`}
                >
                  {plan.name}
                </p>
                <p className="mt-3 font-display text-4xl font-semibold">{plan.price}</p>
                <p className="mt-2 text-sm text-brand-muted">{plan.description}</p>
                <ul className="mt-6 space-y-3 text-sm text-brand-primary/90">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href={plan.cta.href}
                  className={`mt-8 inline-block rounded-full px-5 py-3 text-center text-sm font-semibold transition-colors ${
                    plan.highlighted
                      ? "bg-brand-accent text-brand-primary hover:bg-brand-accent-2"
                      : "border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
                  }`}
                >
                  {plan.cta.label}
                </a>
              </div>
            ))}
          </div>

          <p data-reveal className="mt-8 text-sm text-brand-muted">
            Les frais d'agrégateur mobile money (généralement 1 à 2%) sont indiqués avant chaque paiement. Zémi applique une
            marge de service transparente sur le budget publicitaire, validée par simulation de marge vendeur.
          </p>
        </div>
      </section>

      {/* ============ TÉMOIGNAGES PILOTES ============ */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p data-reveal className="text-[13px] font-semibold uppercase tracking-wider text-brand-primary-2">
              Les pilotes
            </p>
            <h2 data-reveal data-reveal-delay="1" className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-[2.6rem]">
              Les premiers vendeurs parlent de Zémi.
            </h2>
            <p data-reveal data-reveal-delay="2" className="mt-5 text-lg leading-relaxed text-brand-muted">
              Témoignages recueillis durant la phase pilote à Cotonou. Les chiffres sont vérifiables dans le tableau de bord
              de chaque vendeur.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((testimonial, index) => (
              <figure
                key={testimonial.name}
                data-reveal
                data-reveal-delay={index === 0 ? undefined : String(index)}
                className="card-hover flex flex-col rounded-2xl border border-brand-border bg-brand-bg p-7"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-brand-primary font-display font-semibold text-brand-accent">
                    {testimonial.initial}
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-xs text-brand-muted">{testimonial.shop}</p>
                  </div>
                </div>
                <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-brand-primary">
                  {testimonial.quote}
                </blockquote>
                <figcaption className="mt-5 border-t border-brand-border pt-4 text-sm text-brand-muted">
                  {testimonial.stat}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FEUILLE DE ROUTE ============ */}
      <section id="feuille-de-route" className="bg-brand-bg py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p data-reveal className="text-[13px] font-semibold uppercase tracking-wider text-brand-primary-2">
              Feuille de route
            </p>
            <h2 data-reveal data-reveal-delay="1" className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-[2.6rem]">
              Une trajectoire en quatre phases, assumée et transparente.
            </h2>
            <p data-reveal data-reveal-delay="2" className="mt-5 text-lg leading-relaxed text-brand-muted">
              Zémi ne naît pas avec toutes ses fonctions. Voici où nous en sommes et ce qui vient ensuite.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ROADMAP.map((phase, index) => (
              <div
                key={phase.title}
                data-reveal
                data-reveal-delay={index === 0 ? undefined : String(index)}
                className={`rounded-2xl bg-white p-6 ${phase.current ? "border-2 border-brand-primary" : "border border-brand-border"}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${phase.statusClass}`}>
                    {phase.status}
                  </span>
                  <span className="font-display text-sm font-semibold text-brand-muted">{phase.period}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{phase.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{phase.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p data-reveal className="text-[13px] font-semibold uppercase tracking-wider text-brand-primary-2">
                FAQ
              </p>
              <h2 data-reveal data-reveal-delay="1" className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-[2.6rem]">
                Vos questions, nos réponses.
              </h2>
              <p data-reveal data-reveal-delay="2" className="mt-5 text-[15px] leading-relaxed text-brand-muted">
                Une question non couverte ici ? Écrivez à{" "}
                <a href="mailto:contact@zemi.app" className="underline-anim font-medium text-brand-primary">
                  contact@zemi.app
                </a>{" "}
                — réponse sous 24 h ouvrées.
              </p>
            </div>

            <div data-reveal data-reveal-delay="2" className="divide-y divide-brand-border border-y border-brand-border">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openFaq === index;

                return (
                  <div key={item.question} className={`faq-item py-5 ${isOpen ? "open" : ""}`}>
                    <button
                      type="button"
                      className="faq-trigger flex w-full items-center justify-between gap-4 text-left"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                    >
                      <span className="font-display text-lg font-semibold">{item.question}</span>
                      <span className="faq-icon grid h-7 w-7 shrink-0 place-items-center rounded-full border border-brand-border text-brand-primary">
                        <PlusIcon />
                      </span>
                    </button>
                    <div className="faq-answer">
                      <p className="pt-3 text-[15px] leading-relaxed text-brand-muted">{item.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============ CTA FINAL ============ */}
      <section className="bg-brand-bg py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div
            data-reveal
            className="grain relative overflow-hidden rounded-3xl bg-brand-primary px-8 py-16 text-center text-white sm:px-16 sm:py-20"
          >
            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-brand-accent/15 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-brand-accent/10 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-3xl font-semibold leading-tight sm:text-[2.6rem]">
                Lancez votre boutique en moins de 15 minutes.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-white/75">
                Première page gratuite, sans carte internationale. Vous êtes en vente dès aujourd'hui sur boutique.zemi.app.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href="#inscription"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-8 py-4 text-base font-semibold text-brand-primary transition-colors hover:bg-brand-accent-2"
                >
                  Créer ma boutique
                  <ArrowRightIcon />
                </a>
                <a
                  href="#contact"
                  className="underline-anim text-base font-medium text-white"
                  style={{ backgroundImage: "linear-gradient(#fff,#fff)" }}
                >
                  Parler à l'équipe
                </a>
              </div>
              <p className="mt-6 text-sm text-white/50">
                5 places de vendeurs pilotes disponibles ce mois-ci · Cotonou
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-brand-border bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <a href="#top" className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-primary font-display text-lg font-semibold text-brand-accent">
                  Z
                </span>
                <span className="font-display text-xl font-semibold tracking-tight">Zémi</span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-muted">
                La plateforme qui transforme vos vidéos TikTok en commandes payées, en mobile money, au Bénin.
              </p>
              <p className="mt-5 text-sm text-brand-muted">
                Cotonou, Bénin ·{" "}
                <a href="mailto:contact@zemi.app" className="underline-anim text-brand-primary">
                  contact@zemi.app
                </a>
              </p>
            </div>

            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="text-[12px] font-semibold uppercase tracking-wider text-brand-muted">{group.title}</p>
                <ul className="mt-4 space-y-2.5 text-sm text-brand-primary/80">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="hover:text-brand-primary">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-brand-border pt-8 text-sm text-brand-muted sm:flex-row">
            <p>© {new Date().getFullYear()} Zémi. Tous droits réservés.</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Service opérationnel
              </span>
              <span>Conçu à Cotonou · Bénin</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
