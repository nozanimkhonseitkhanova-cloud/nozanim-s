import type { BookActivities } from '../types';
import { stars3Part1 } from './stars-3-part1';
import { stars3Part2 } from './stars-3-part2';

export const stars3: BookActivities = { ...stars3Part1, ...stars3Part2 };
