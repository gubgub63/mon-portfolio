/**
 * UTMB Index: single source of truth for the trail pages.
 *
 * Update every value together with `retrievedAt`, copying them from the
 * public profile below. `null` means the category is not rated yet.
 *
 * TODO(enzo): update the general, 20K, 50K and 100K indexes and `retrievedAt`
 * once the 2026 GTA result (10 October 2026) appears on the UTMB profile.
 * The values below were retrieved on 4 October 2026, before the GTA.
 */
export const utmbIndex = {
    profileUrl: 'https://utmb.world/fr/runner/7379898.enzo.gubbiotti',
    /** ISO date (YYYY-MM-DD) on which the values below were read on the profile. */
    retrievedAt: '2026-10-04',
    general: 587,
    '20k': 589,
    '50k': 519,
    '100k': 504,
    '100m': null as number | null,
};

/** Display order of the index categories. */
export const utmbIndexCategories = ['general', '20k', '50k', '100k', '100m'] as const;

/** Personal UTMB Index ambition, quoted in the trail introduction. */
export const utmbIndexGoal = {
    target: 700,
    year: 2027,
};
