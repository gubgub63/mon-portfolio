import type { Language } from './language';

/**
 * Every race shown as a patch on the trail page.
 *
 * To tick a race off: change its `status` to 'done'. Its patch is then fully
 * embroidered at the top of the page. The race being prepared has the status
 * 'next' and a `preparation` block. `intro` below is the text under the name.
 * Race facts for 2027 and the checklist were read on
 * 26 December 2026; organisers can change them from one year to the next.
 */
export type RaceStatus = 'done' | 'next' | 'wish';
type Localized = Record<Language, string>;

export interface Race {
    id: string;
    status: RaceStatus;
    name: string;
    distance: Localized;
    place: Localized;
    detail: Localized;
    /** Races that belong together are shown side by side. */
    series?: 'triple-crown';
    /** Only for the race with the status 'next'. */
    preparation?: {
        /** The patch is empty on this date and complete at the start of the race. */
        sewingFrom: string;
        start: string;
        url: string;
        heading: Localized;
        text: Localized;
    };
}

const same = (text: string): Localized => ({ fr: text, en: text });

export const races: Race[] = [
    {
        id: 'gta',
        status: 'done',
        name: 'Grands Trails d’Auvergne',
        distance: same('80\u00a0km'),
        place: { fr: 'Octobre 2026', en: 'October 2026' },
        detail: {
            fr: '3\u00a0200\u00a0m de dénivelé en 8\u00a0h 55. J’ai fini 38e sur 822 et 2e Espoir. L’année d’avant, j’avais mis 10\u00a0h 51 pour 82\u00a0km.',
            en: '3,200\u00a0m of climbing in 8\u00a0h 55. I finished 38th out of 822 and 2nd in the Espoir category. The year before, 82\u00a0km took me 10\u00a0h 51.',
        },
    },
    {
        id: 'utpma',
        status: 'done',
        name: 'Ultra Trail du Puy Mary Aurillac',
        distance: same('114\u00a0km'),
        place: { fr: 'Juin 2026', en: 'June 2026' },
        detail: {
            fr: '5\u00a0500\u00a0m de dénivelé en 21\u00a0h 42. 248e sur 456 et 2e Espoir. C’est ma plus longue course pour l’instant.',
            en: '5,500\u00a0m of climbing in 21\u00a0h 42. 248th out of 456 and 2nd in the Espoir category. My longest race so far.',
        },
    },
    {
        id: 'vda',
        status: 'next',
        name: 'Val d’Aran by UTMB',
        preparation: {
            sewingFrom: '2026-10-10T00:00:00+02:00',
            start: '2027-07-09T16:00:00+02:00',
            url: 'https://valdaran.utmb.world/races/VDA',
            heading: { fr: 'Cet été, le Val d’Aran', en: 'Next up, Val d’Aran' },
            text: {
                fr: '163\u00a0km et 10\u00a0000\u00a0m de dénivelé dans les Pyrénées, en boucle depuis Vielha. J’aurai 48\u00a0heures pour revenir. Le départ est le 9 juillet 2027 à 16\u00a0h, et d’ici là l’écusson se brode un peu plus chaque jour.',
                en: '163\u00a0km and 10,000\u00a0m of climbing in the Pyrenees, a loop from Vielha. I will have 48\u00a0hours to get back. The start is on 9 July 2027 at 4\u00a0pm, and until then the patch gets a little more thread every day.',
            },
        },
        distance: same('163\u00a0km'),
        place: { fr: '9 juillet 2027', en: '9 July 2027' },
        detail: {
            fr: '10\u00a0000\u00a0m de dénivelé dans les Pyrénées, au départ de Vielha.',
            en: '10,000\u00a0m of climbing in the Pyrenees, starting from Vielha.',
        },
    },
    {
        id: 'tahoe',
        status: 'wish',
        series: 'triple-crown',
        name: 'Tahoe 200',
        distance: same('200\u00a0miles'),
        place: { fr: 'États-Unis, en juin', en: 'United States, in June' },
        detail: { fr: 'Environ 320\u00a0km', en: 'About 320\u00a0km' },
    },
    {
        id: 'bigfoot',
        status: 'wish',
        series: 'triple-crown',
        name: 'Bigfoot 200',
        distance: same('200\u00a0miles'),
        place: { fr: 'États-Unis, en août', en: 'United States, in August' },
        detail: { fr: 'Environ 320\u00a0km', en: 'About 320\u00a0km' },
    },
    {
        id: 'moab',
        status: 'wish',
        series: 'triple-crown',
        name: 'Moab 240',
        distance: same('240\u00a0miles'),
        place: { fr: 'États-Unis, en octobre', en: 'United States, in October' },
        detail: { fr: 'Environ 385\u00a0km', en: 'About 385\u00a0km' },
    },
    {
        id: 'tor',
        status: 'wish',
        name: 'Tor des Géants',
        distance: same('330\u00a0km'),
        place: { fr: 'Courmayeur, Italie', en: 'Courmayeur, Italy' },
        detail: {
            fr: '24\u00a0000\u00a0m de dénivelé, à finir en 150\u00a0heures.',
            en: '24,000\u00a0m of climbing, with 150\u00a0hours to finish.',
        },
    },
    {
        id: 'swisspeaks',
        status: 'wish',
        name: 'Swiss Peaks',
        distance: same('380\u00a0km'),
        place: { fr: 'Valais, Suisse', en: 'Valais, Switzerland' },
        detail: {
            fr: 'Arrivée au Bouveret, au bord du Léman.',
            en: 'Finishes in Le Bouveret, on Lake Geneva.',
        },
    },
    {
        id: 'diagonale',
        status: 'wish',
        name: 'Diagonale des Fous',
        distance: same('180\u00a0km'),
        place: { fr: 'La Réunion', en: 'Réunion Island' },
        detail: {
            fr: '10\u00a0200\u00a0m de dénivelé, de Saint-Pierre à Saint-Denis.',
            en: '10,200\u00a0m of climbing, from Saint-Pierre to Saint-Denis.',
        },
    },
];

export const intro: Localized = {
    fr: 'Je fais du trail en Auvergne. J’ai fini un 80\u00a0km et un 114\u00a0km, et je prépare les 163\u00a0km du Val d’Aran. Une course finie, un écusson cousu. Pour les autres, je garde la place.',
    en: 'I run trails in Auvergne. I have finished an 80\u00a0km and a 114\u00a0km, and I am preparing for the 163\u00a0km Val d’Aran. Each race I finish gets its patch sewn on. I keep a spot for the others.',
};

/** Readable names for the results imported from UTMB, by race date. */
export const resultNames: Record<string, string> = {
    '2026-10-10': 'Grands Trails d’Auvergne, X-Ultra',
    '2026-08-08': 'Trail de La Gentiane',
    '2026-06-12': 'Ultra Trail du Puy Mary Aurillac',
    '2026-05-15': 'Expérience Terres Volcaniques, Volvic',
    '2026-03-01': 'Ultra Volcanique, Trail de Vulcain',
    '2025-11-16': 'La Traversée de la Faille, Royat',
    '2025-10-11': 'Grands Trails d’Auvergne, X-Ultra',
    '2025-05-30': 'Trail Expérience Impluvium, Volvic',
};
