import type { BookActivities } from '../types';
import { stars4Part1 } from './stars-4-part1';
import { stars4Part2 } from './stars-4-part2';

export const stars4: BookActivities = { ...stars4Part1, ...stars4Part2 };
