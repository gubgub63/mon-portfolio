/** Public profile truth: https://github.com/gubgub63 (retrieved October 4, 2026).
 * Name, email, current employment and its start (September 2026) were confirmed directly by the user.
 */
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
    // The contact card appears automatically once this is filled in.
    strava: '',
    avatar: '/images/profile.png',
    interests: ['Trail running', 'Ultra-trail', 'Building side projects'],
};

export const experience = [
    {
        role: 'Full-Stack Developer',
        company: 'Accenture',
        /** Start month (1–12) and year, displayed in full words in EN and FR. */
        start: { month: 9, year: 2026 },
        current: true,
        description:
            'Working across frontend and backend to build web applications, on a permanent contract.',
    },
    {
        role: 'Full-Stack Developer · Apprenticeship',
        company: 'De Bussac Multimedia',
        period: 'Previously',
        current: false,
        description:
            'Built e-commerce experiences with WordPress and WooCommerce, working with ACF, Gutenberg, and Timber.',
    },
    {
        role: 'BUT in Computer Science',
        company: 'Education',
        period: 'Graduated',
        current: false,
        description:
            'A university technology degree in computer science, combining software development with hands-on project work.',
    },
];

export const stackGroups = [
    {
        label: 'Frontend',
        items: ['Angular', 'React', 'React Native', 'Vue', 'Astro', 'Tailwind CSS'],
    },
    { label: 'Backend', items: ['Java', 'Spring Boot', 'PHP', 'Symfony', 'Node.js'] },
    { label: 'E-commerce', items: ['WordPress', 'WooCommerce', 'ACF', 'Gutenberg', 'Timber'] },
    { label: 'Data & tools', items: ['Python', 'Pandas', 'Streamlit', 'SQL', 'Docker', 'Git'] },
    {
        label: 'Currently exploring',
        items: ['Snowflake', 'Databricks', 'Data engineering', 'ETL / ELT'],
    },
];

export const projects = [
    {
        slug: 'nourino',
        title: 'Nourino',
        summary: 'A simpler way to track meals and macros.',
        description:
            'A nutrition journal that estimates calories and macros from meal descriptions, photos, and barcodes, with native iOS and Android apps.',
        repo: '',
        website: 'https://nourino.com/',
        featureImage: '/images/nourino-journal.webp',
        featureImages: [
            '/images/nourino-journal.webp',
            '/images/nourino-meal.webp',
            '/images/nourino-stats.webp',
        ],
        technologies: ['SwiftUI', 'Jetpack Compose', 'Django', 'Astro'],
        source: 'Official Nourino website and local project README',
    },
    {
        slug: 'portfolio',
        title: 'Personal Portfolio',
        summary: 'A little about me and the things I build.',
        description:
            'My personal portfolio, built with Astro and TypeScript, featuring a pixelated avatar, accessible interactions, and a bilingual trail section.',
        repo: 'https://github.com/gubgub63/mon-portfolio',
        technologies: ['Astro', 'TypeScript', 'CSS'],
        year: 2026,
        source: 'Current portfolio source code',
    },
    {
        slug: 'dansenity',
        title: 'Dansenity',
        summary: 'Connecting dance classes, teachers, and students.',
        description:
            'A dance-class platform with course discovery, bookings, payments, and dedicated tools for teachers and administrators.',
        repo: 'https://github.com/gubgub63/dansenity',
        technologies: ['Symfony', 'PHP', 'Stripe'],
        source: 'Public repository controllers and dependency manifests',
    },
];
