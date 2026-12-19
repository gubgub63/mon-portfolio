import type { Localized } from './profile';

export interface MaintainedProject {
    repo: string;
    url: string;
    description: Localized;
    language: string;
    role: Localized;
}

export interface MergedPullRequest {
    repo: string;
    number: number;
    title: Localized;
    url: string;
    mergedAt: string;
}

export const openSource: {
    maintained: MaintainedProject[];
    mergedPrs: MergedPullRequest[];
} = {
    maintained: [
        // TODO(enzo): list maintained open-source repositories.
    ],
    mergedPrs: [
        // TODO(enzo): list merged pull requests (repo, number, title, url, mergedAt).
    ],
};
