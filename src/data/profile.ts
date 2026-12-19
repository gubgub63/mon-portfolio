/** Public profile truth: https://github.com/gubgub63 (retrieved October 4, 2026).
 * Name, email, current employment and its start (September 2026) were confirmed directly by the user.
 */
export type Localized<T = string> = { en: T; fr: T };

export const profile = {
    name: 'Enzo Gubbiotti',
    firstName: 'Enzo',
    email: 'enzogubbiotti63@gmail.com',
    handle: 'gubgub63',
    role: 'Full-Stack Developer',
    roleFr: 'Développeur full-stack',
    location: 'France',
    bio: 'Building thoughtful web experiences, from e-commerce to the trails.',
    about: [
        "I'm Enzo, a full-stack developer based in France, currently working at Accenture. I graduated with a BUT in Computer Science and started out building e-commerce experiences at De Bussac Multimedia.",
        "I work across frontend and backend, with a particular fondness for clear interfaces, reliable services, and things that make everyday life a little easier. These days, I'm also exploring data engineering, Python, and modern data workflows.",
        "Away from the keyboard, you'll find me on the trails. Running and ultra-trail inspire some of my favourite side projects — bringing the things I love to build closer to the things I love to do.",
    ],
    github: 'https://github.com/gubgub63',
    tiktok: 'https://www.tiktok.com/@enzo_gubbiotti',
    tiktokHandle: '@enzo_gubbiotti',
    utmb: 'https://utmb.world/fr/runner/7379898.enzo.gubbiotti',
    // TODO(enzo): add your LinkedIn profile URL (e.g. https://www.linkedin.com/in/…).
    // The contact card appears automatically once this is filled in.
    linkedin: '',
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
    // TODO(enzo): add De Bussac Multimedia start/end dates once confirmed.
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
    // TODO(enzo): add the graduation year once confirmed.
    year?: number;
    // TODO(enzo): add the institution name once confirmed.
    institution?: Localized;
}

export const experience: ExperienceItem[] = [
    {
        id: 'accenture',
        role: { en: 'Full-Stack Developer', fr: 'Développeur full-stack' },
        company: 'Accenture',
        contract: { en: 'Permanent contract', fr: 'CDI' },
        location: 'France',
        /** Start month (1–12) and year, displayed in full words in EN and FR. */
        start: { month: 9, year: 2026 },
        current: true,
        summary: {
            en: 'Working across frontend and backend to build web applications, on a permanent contract.',
            fr: 'Développement frontend et backend d’applications web dans le cadre d’un CDI.',
        },
        highlights: { en: [], fr: [] },
        technologies: [],
    },
    {
        id: 'debussac',
        role: { en: 'Full-Stack Developer', fr: 'Développeur full-stack' },
        company: 'De Bussac Multimedia',
        contract: { en: 'Apprenticeship', fr: 'Alternance' },
        period: { en: 'Previously', fr: 'Auparavant' },
        current: false,
        summary: {
            en: 'Built e-commerce experiences with WordPress and WooCommerce, working with ACF, Gutenberg, and Timber.',
            fr: 'Création de sites e-commerce avec WordPress et WooCommerce, ACF, Gutenberg et Timber.',
        },
        highlights: { en: [], fr: [] },
        technologies: ['WordPress', 'WooCommerce', 'ACF', 'Gutenberg', 'Timber'],
    },
];

export const education: EducationItem[] = [
    {
        degree: { en: 'BUT Informatique', fr: 'BUT Informatique' },
        subtitle: {
            en: 'Bachelor Universitaire de Technologie',
            fr: 'Bachelor Universitaire de Technologie',
        },
        period: { en: 'Graduated', fr: 'Diplômé' },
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
