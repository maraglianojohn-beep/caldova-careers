import { describe, it, expect } from 'vitest';
import {
    filterByDepartment,
    filterByLocation,
    filterJobs,
    formatPostedDate,
    getDepartments,
    getLocations,
    sortByNewest,
} from './jobs';
import type { Job } from '../types/job';

function makeJob(
    slug: string,
    postedDate: string,
    department = 'Technology',
    location = 'Remote',
): Job {
    return {
        slug,
        title: `Role ${slug}`,
        department,
        location,
        type: 'Full-time',
        remote: true,
        postedDate,
        summary: 'A role.',
    };
}

describe('role filters', () => {
    const jobs = [
        makeJob('a', '2027-01-01', 'Technology', 'Remote'),
        makeJob('b', '2027-03-15', 'Finance', 'Woodinville, WA, USA'),
        makeJob('c', '2027-02-10', 'Technology', 'Woodinville, WA, USA'),
    ];

    it('filters jobs by department', () => {
        expect(filterByDepartment(jobs, 'Technology').map((job) => job.slug)).toEqual([
            'a',
            'c',
        ]);
    });

    it('filters jobs by location', () => {
        expect(filterByLocation(jobs, 'Woodinville, WA, USA').map((job) => job.slug)).toEqual([
            'b',
            'c',
        ]);
    });

    it('combines department and location filters', () => {
        expect(
            filterJobs(jobs, 'Technology', 'Woodinville, WA, USA').map((job) => job.slug),
        ).toEqual(['c']);
    });

    it('returns all jobs when filters are reset', () => {
        expect(filterJobs(jobs, '', '')).toEqual(jobs);
    });

    it('returns an empty result when no jobs match', () => {
        expect(filterJobs(jobs, 'Security', 'Remote')).toEqual([]);
    });

    it('returns sorted unique filter options', () => {
        expect(getDepartments(jobs)).toEqual(['Finance', 'Technology']);
        expect(getLocations(jobs)).toEqual(['Remote', 'Woodinville, WA, USA']);
    });
});

describe('sortByNewest', () => {
    it('orders jobs by posted date, newest first', () => {
        const jobs = [
            makeJob('a', '2027-01-01'),
            makeJob('b', '2027-03-15'),
            makeJob('c', '2027-02-10'),
        ];
        expect(sortByNewest(jobs).map((j) => j.slug)).toEqual(['b', 'c', 'a']);
    });

    it('does not mutate the input array', () => {
        const jobs = [makeJob('a', '2027-01-01'), makeJob('b', '2027-03-15')];
        const original = jobs.map((j) => j.slug);
        sortByNewest(jobs);
        expect(jobs.map((j) => j.slug)).toEqual(original);
    });
});

describe('formatPostedDate', () => {
    it('formats an ISO date as a readable string', () => {
        expect(formatPostedDate('2027-01-05')).toBe('January 5, 2027');
    });

    it('returns the raw value when the date is unparseable', () => {
        expect(formatPostedDate('not-a-date')).toBe('not-a-date');
    });
});
