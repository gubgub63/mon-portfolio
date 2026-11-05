import { gr441Project } from './gr441-project';

/** Goals are ambitions supplied by Enzo, not confirmed race entries or completed records.
 * Descriptions live in `trail-copy.ts` (EN and FR).
 */
export const trailGoals = [
    {
        id: 'utlac',
        title: 'UTLAC 120K',
        location: 'Lake Como, Italy',
        timing: '2027',
        type: 'Race goal',
        distance: '120 km',
        elevation: '6,200 m+',
        href: 'https://www.utlactrail.com/gare/120k/',
        linkLabel: 'Explore UTLAC',
    },
    {
        id: 'gr441',
        title: 'GR441 · FKT attempt',
        location: 'Chaîne des Puys, Auvergne',
        timing: gr441Project.timing.en,
        type: 'Personal challenge',
        image: '/images/trail/auvergne.webp',
        imageAlt: 'The volcanic landscape of the Chaîne des Puys, seen from Puy de Dôme',
        distance: '114 km',
        elevation: '2,782 m+',
        href: 'https://fastestknowntime.com/route/gr441-france',
        linkLabel: 'View the FKT route',
    },
    {
        id: 'vda',
        title: 'Val d’Aran · VDA 160K',
        location: 'Pyrenees, Spain',
        timing: '2027',
        type: 'Race goal',
        distance: '160 km',
        elevation: '10,000 m+',
        href: 'https://valdaran.utmb.world/races/VDA',
        linkLabel: 'Explore Val d’Aran',
    },
];
