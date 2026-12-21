import type { BookActivities } from '../types';
import { stars2Part1 } from './stars-2-part1';
import { stars2Part2 } from './stars-2-part2';

export const stars2: BookActivities = { ...stars2Part1, ...stars2Part2 };
