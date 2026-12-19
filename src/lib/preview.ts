import { education, experience, profile, type Localized } from '../data/profile';

export type PreviewLang = 'en' | 'fr';
export type PreviewTrack = 'a' | 'b';

export const previewCopy = {
    en: {
        role: 'Software Engineer',
        roleLine: 'Software Engineer · Accenture',
        intro: 'Software Engineer at Accenture in Clermont-Ferrand. I build web applications and e-commerce experiences, and I am exploring data engineering.',
        shortBio:
            'Software Engineer at Accenture, building web applications and e-commerce experiences.',
        status: 'Employed',
        contactCta: 'Contact me',
        githubCta: 'GitHub',
        experience: 'Experience',
        education: 'Education',
        projects: 'Projects',
        featuredLabel: 'Featured · Mobile & web',
        visitSite: 'Visit nourino.com',
        technicalNotes: 'Technical notes',
        stack: 'Stack',
        stackCore: 'Core · Production',
        outside: 'Outside the IDE',
        outsideCopy:
            'Away from the keyboard, I run on the trails. That practice lives in a separate journal.',
        trailRunning: 'Trail running',
        ultraTrail: 'Ultra-trail',
        exploreTrail: 'Open the trail journal',
        trailJournal: 'Trail Journal',
        contactTitle: 'Contact',
        contactCopy:
            'If you have a web project or a technical problem to discuss, write to me and we can start from there.',
        copy: 'Copy',
        copied: 'Copied',
        copyEmail: 'Copy email address',
        portraitToggle: 'Toggle portrait color',
        present: 'Present',
        day: 'Day',
        night: 'Night',
        themeToDark: 'Switch to dark theme',
        themeToLight: 'Switch to light theme',
        skip: 'Skip to content',
        language: 'Site language',
        identity: 'Identity',
        roleFact: 'Role: Accenture (Full-time)',
        educationFact: 'Education: BUT Info UCA',
        outsideFact: 'Outside the IDE: Trail Journal',
        experienceContext: 'Accenture · DBM · Université Clermont Auvergne',
        projectsContext: 'Nourino and selected work',
        stackContext: 'Core production tools and current exploration',
        outsideContext: 'Trail journal and ways to get in touch',
        trackA: 'Track A',
        trackB: 'Track B',
        months: [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
            'Jul',
            'Aug',
            'Sep',
            'Oct',
            'Nov',
            'Dec',
        ],
    },
    fr: {
        role: 'Ingénieur logiciel',
        roleLine: 'Ingénieur logiciel · Accenture',
        intro: 'Ingénieur logiciel chez Accenture à Clermont-Ferrand. Je conçois des applications web et des sites e-commerce, et j’explore le data engineering.',
        shortBio:
            'Ingénieur logiciel chez Accenture, je conçois des applications web et des sites e-commerce.',
        status: 'En poste',
        contactCta: 'Me contacter',
        githubCta: 'GitHub',
        experience: 'Parcours',
        education: 'Formation',
        projects: 'Projets',
        featuredLabel: 'Projet phare · Mobile & web',
        visitSite: 'Visiter nourino.com',
        technicalNotes: 'Notes techniques',
        stack: 'Stack',
        stackCore: 'Core · Au quotidien',
        outside: 'Hors code',
        outsideCopy:
            'Quand je quitte le clavier, je cours sur les sentiers. Cette pratique a son propre carnet.',
        trailRunning: 'Trail',
        ultraTrail: 'Ultra-trail',
        exploreTrail: 'Ouvrir le carnet trail',
        trailJournal: 'Carnet Trail',
        contactTitle: 'Contact',
        contactCopy:
            'Si vous avez un projet web ou un problème technique à discuter, écrivez-moi et nous pourrons partir de là.',
        copy: 'Copier',
        copied: 'Copié',
        copyEmail: 'Copier l’adresse e-mail',
        portraitToggle: 'Basculer la couleur du portrait',
        present: 'présent',
        day: 'Jour',
        night: 'Nuit',
        themeToDark: 'Activer le thème sombre',
        themeToLight: 'Activer le thème clair',
        skip: 'Aller au contenu',
        language: 'Langue du site',
        identity: 'Identité',
        roleFact: 'Poste : Accenture CDI',
        educationFact: 'Formation : BUT Info UCA',
        outsideFact: 'Hors code : Carnet Trail',
        experienceContext: 'Accenture · DBM · Université Clermont Auvergne',
        projectsContext: 'Nourino et autres projets',
        stackContext: 'Outils du quotidien et explorations en cours',
        outsideContext: 'Carnet trail et moyens de contact',
        trackA: 'Piste A',
        trackB: 'Piste B',
        months: [
            'janv.',
            'févr.',
            'mars',
            'avr.',
            'mai',
            'juin',
            'juil.',
            'août',
            'sept.',
            'oct.',
            'nov.',
            'déc.',
        ],
    },
} as const;

export function previewPath(track: PreviewTrack, lang: PreviewLang): string {
    return lang === 'fr' ? `/fr/preview-${track}` : `/preview-${track}`;
}

export function trailPath(lang: PreviewLang): string {
    return lang === 'fr' ? '/fr/trail/' : '/trail/';
}

export function formatCareerPeriod(
    lang: PreviewLang,
    item: {
        start?: { month: number; year: number };
        end?: { month: number; year: number };
        current?: boolean;
        period?: Localized;
    },
): string {
    const copy = previewCopy[lang];
    const formatMonth = ({ month, year }: { month: number; year: number }) =>
        `${copy.months[month - 1]} ${year}`;
    if (item.start && item.current) return `${formatMonth(item.start)} – ${copy.present}`;
    if (item.start && item.end) return `${formatMonth(item.start)} – ${formatMonth(item.end)}`;
    if (item.start) return formatMonth(item.start);
    return item.period?.[lang] || '';
}

export function currentCompany(): string {
    return experience.find((item) => item.current)?.company || 'Accenture';
}

export function nourinoAlts(lang: PreviewLang): string[] {
    return lang === 'fr'
        ? ['Journal Nourino', 'Analyse d’un repas Nourino', 'Statistiques Nourino']
        : ['Nourino food journal', 'Nourino meal analysis', 'Nourino statistics'];
}

export const previewIdentity = {
    name: profile.name,
    location: profile.location,
    email: profile.email,
    education: education[0],
};
