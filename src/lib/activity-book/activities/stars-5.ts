import type { BookActivities } from '../types';
import { stars5Part1 } from './stars-5-part1';
import { stars5Part2 } from './stars-5-part2';

export const stars5: BookActivities = { ...stars5Part1, ...stars5Part2 };
