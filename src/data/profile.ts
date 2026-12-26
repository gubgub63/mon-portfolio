/** Public profile truth: https://github.com/gubgub63 (retrieved October 4, 2026).
 * Name, email, current employment and its start (September 2026) were confirmed directly by the user.
 */
export type Localized<T = string> = { en: T; fr: T };

export const profile = {
    name: 'Enzo Gubbiotti',
    firstName: 'Enzo',
    email: 'enzogubbiotti63@gmail.com',
    handle: 'gubgub63',
    role: 'Software Engineer',
    roleFr: 'Ingénieur logiciel',
    location: 'Clermont-Ferrand, France',
    bio: 'Software Engineer at Accenture, building web applications and e-commerce experiences.',
    about: [
        "I'm Enzo, a software engineer based in Clermont-Ferrand, currently working at Accenture. I graduated with a BUT Informatique from Université Clermont Auvergne and started out as a full-stack apprentice at De Bussac Multimédia.",
        "I work across frontend and backend, with a particular fondness for clear interfaces, reliable services, and things that make everyday life a little easier. These days, I'm also exploring data engineering, Python, and modern data workflows.",
        "Away from the keyboard, you'll find me on the trails. Running and ultra-trail inspire some of my favourite side projects — bringing the things I love to build closer to the things I love to do.",
    ],
    github: 'https://github.com/gubgub63',
    tiktok: 'https://www.tiktok.com/@enzo_gubbiotti',
    tiktokHandle: '@enzo_gubbiotti',
    utmb: 'https://utmb.world/fr/runner/7379898.enzo.gubbiotti',
    linkedin: 'https://www.linkedin.com/in/enzo-gubbiotti-48567632a/',
    // TODO(enzo): add your Strava athlete URL (e.g. https://www.strava.com/athletes/…).
    strava: '',
    // TODO(enzo): add the public path of each CV PDF once the files are in public/cv/.
    // Example: { en: '/cv/enzo-gubbiotti-cv-en.pdf', fr: '/cv/enzo-gubbiotti-cv-fr.pdf' }
    cv: { en: '', fr: '' } satisfies Localized,
    avatar: '/images/profile.png',
    interests: ['Trail running', 'Ultra-trail', 'Building side projects'],
};

export interface ExperienceItem {
    id: string;
    role: Localized;
    company: string;
    contract: Localized;
    location?: string;
    start?: { month: number; year: number };
    end?: { month: number; year: number };
    period?: Localized;
    current: boolean;
    summary: Localized;
    highlights: Localized<string[]>;
    technologies: string[];
}

export interface EducationItem {
    degree: Localized;
    subtitle: Localized;
    period: Localized;
    detail: Localized;
    start?: { month: number; year: number };
    end?: { month: number; year: number };
    year?: number;
    institution?: Localized;
}

export const experience: ExperienceItem[] = [
    {
        id: 'accenture',
        role: { en: 'Software Engineer', fr: 'Ingénieur logiciel' },
        company: 'Accenture',
        contract: { en: 'Full-time', fr: 'CDI' },
        location: 'Clermont-Ferrand, France',
        start: { month: 9, year: 2026 },
        current: true,
        summary: {
            en: 'Software engineer on a full-time contract, building web applications.',
            fr: 'Ingénieur logiciel en CDI, conception d’applications web.',
        },
        highlights: { en: [], fr: [] },
        technologies: [],
    },
    {
        id: 'debussac',
        role: { en: 'Full-Stack Developer', fr: 'Développeur full stack' },
        company: 'DBM – De Bussac Multimédia',
        contract: { en: 'Apprenticeship', fr: 'Alternance' },
        location: 'Auvergne-Rhône-Alpes, France',
        start: { month: 9, year: 2024 },
        end: { month: 9, year: 2026 },
        current: false,
        summary: {
            en: 'Maintained production websites and deployed WordPress projects, working with PHP and WordPress.',
            fr: 'Maintenance de sites en production et déploiement de projets WordPress, en PHP/WordPress.',
        },
        highlights: { en: [], fr: [] },
        technologies: ['PHP', 'WordPress'],
    },
];

export const education: EducationItem[] = [
    {
        degree: { en: 'BUT Informatique', fr: 'BUT Informatique' },
        subtitle: {
            en: 'Bachelor Universitaire de Technologie',
            fr: 'Bachelor Universitaire de Technologie',
        },
        period: { en: 'Sep 2023 – Jul 2026', fr: 'sept. 2023 – juil. 2026' },
        start: { month: 9, year: 2023 },
        end: { month: 7, year: 2026 },
        institution: {
            en: 'Université Clermont Auvergne',
            fr: 'Université Clermont Auvergne',
        },
        detail: {
            en: 'Software development and hands-on project work.',
            fr: 'Développement logiciel et projets concrets.',
        },
    },
];

export interface StackCategory {
    id: string;
    label: Localized;
    items: string[];
}

export const stack = {
    core: [
        {
            id: 'frontend',
            label: { en: 'Frontend', fr: 'Frontend' },
            items: ['Angular', 'React', 'React Native', 'Vue', 'Astro', 'Tailwind CSS'],
        },
        {
            id: 'backend',
            label: { en: 'Backend', fr: 'Backend' },
            items: ['Java', 'Spring Boot', 'PHP', 'Symfony', 'Node.js'],
        },
        {
            id: 'ecommerce',
            label: { en: 'E-commerce', fr: 'E-commerce' },
            items: ['WordPress', 'WooCommerce', 'ACF', 'Gutenberg', 'Timber'],
        },
        {
            id: 'data-tools',
            label: { en: 'Data & Tools', fr: 'Data & Outils' },
            items: ['Python', 'Pandas', 'Streamlit', 'SQL', 'Docker', 'Git'],
        },
    ] satisfies StackCategory[],
    exploring: {
        label: { en: 'Currently exploring', fr: "En cours d'exploration" },
        note: {
            en: 'Building hands-on foundations in modern data engineering.',
            fr: 'Montée en compétence sur les workflows data modernes.',
        },
        items: ['Snowflake', 'Databricks', 'Data engineering', 'ETL / ELT'],
    },
};

export interface ProjectCaseStudy {
    problem: Localized;
    architecture: Localized;
    tradeoffs: Localized;
    outcome: Localized;
}

export interface Project {
    slug: string;
    title: Localized;
    summary: Localized;
    description: Localized;
    repo?: string;
    website?: string;
    featured?: boolean;
    featureImage?: string;
    featureImages?: string[];
    technologies: string[];
    year?: number;
    caseStudy?: ProjectCaseStudy;
}

export const projects: Project[] = [
    {
        slug: 'nourino',
        title: { en: 'Nourino', fr: 'Nourino' },
        summary: {
            en: 'A simpler way to track meals and macros.',
            fr: 'Suivre ses repas et leurs apports en toute simplicité.',
        },
        description: {
            en: 'A nutrition journal that estimates calories and macros from meal descriptions, photos, and barcodes. Native iOS and Android apps are planned.',
            fr: 'Un journal alimentaire qui estime les calories et les nutriments à partir d’une description, d’une photo ou d’un code-barres. Des applications iOS et Android sont également prévues.',
        },
        repo: '',
        website: 'https://nourino.com/',
        featured: true,
        featureImage: '/images/nourino-journal.webp',
        featureImages: [
            '/images/nourino-journal.webp',
            '/images/nourino-meal.webp',
            '/images/nourino-stats.webp',
        ],
        technologies: ['SwiftUI', 'Jetpack Compose', 'Django', 'Astro'],
    },
    {
        slug: 'agentdeck',
        title: { en: 'AgentDeck', fr: 'AgentDeck' },
        summary: {
            en: 'Claude Code and Codex sessions side by side on macOS.',
            fr: 'Des sessions Claude Code et Codex côte à côte sur macOS.',
        },
        description: {
            en: 'A native macOS app that runs Claude Code and Codex sessions side by side, with diffs, isolated worktrees and a main agent you can write to or call to launch and follow the others.',
            fr: 'Une application macOS native pour faire tourner des sessions Claude Code et Codex côte à côte, avec les diffs, des worktrees isolés et un agent principal à qui on écrit ou qu’on appelle pour lancer et suivre les autres.',
        },
        repo: 'https://github.com/gubgub63/AgentDeck',
        technologies: ['Rust', 'GPUI', 'Swift'],
        year: 2026,
    },
    {
        slug: 'dansenity',
        title: { en: 'Dansenity', fr: 'Dansenity' },
        summary: {
            en: 'Connecting dance classes, teachers, and students.',
            fr: 'Cours de danse, professeurs et élèves réunis au même endroit.',
        },
        description: {
            en: 'A dance-class platform with course discovery, bookings, payments, and dedicated tools for teachers and administrators.',
            fr: 'Une plateforme qui permet de découvrir des cours de danse, de réserver et de payer en ligne. Elle propose aussi des outils pour les professeurs et les administrateurs.',
        },
        repo: '',
        technologies: ['Symfony', 'API Platform', 'Astro', 'React', 'Stripe'],
    },
];
