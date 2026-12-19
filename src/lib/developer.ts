import { experience, type Localized } from '../data/profile';

export type DeveloperLang = 'en' | 'fr';

export const developerCopy = {
    en: {
        roleLine: 'Software Engineer · Accenture',
        intro: 'Software Engineer · Accenture. Web applications, e-commerce and data engineering.',
        shortBio:
            'Software Engineer at Accenture, building web applications and e-commerce experiences.',
        status: 'Employed',
        experience: 'Experience',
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
        skip: 'Skip to content',
        language: 'Site language',
        openSource: 'Open Source',
        osMaintained: 'Maintained repositories',
        osMergedPrs: 'Merged pull requests',
        cvLabel: 'CV / Resume',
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
        roleLine: 'Ingénieur logiciel · Accenture',
        intro: 'Ingénieur logiciel · Accenture. Applications web, e-commerce et data engineering.',
        shortBio:
            'Ingénieur logiciel chez Accenture, je conçois des applications web et des sites e-commerce.',
        status: 'En poste',
        experience: 'Parcours',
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
        skip: 'Aller au contenu',
        language: 'Langue du site',
        openSource: 'Open Source',
        osMaintained: 'Dépôts maintenus',
        osMergedPrs: 'Pull requests mergées',
        cvLabel: 'CV',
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

export function homePath(lang: DeveloperLang): string {
    return lang === 'fr' ? '/fr/' : '/';
}

export function trailPath(lang: DeveloperLang): string {
    return lang === 'fr' ? '/fr/trail/' : '/trail/';
}

export function formatCareerPeriod(
    lang: DeveloperLang,
    item: {
        start?: { month: number; year: number };
        end?: { month: number; year: number };
        current?: boolean;
        period?: Localized;
    },
): string {
    const copy = developerCopy[lang];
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

export function nourinoAlts(lang: DeveloperLang): string[] {
    return lang === 'fr'
        ? ['Journal Nourino', 'Analyse d’un repas Nourino', 'Statistiques Nourino']
        : ['Nourino food journal', 'Nourino meal analysis', 'Nourino statistics'];
}
