import type { BookActivities } from '../types';
import { project1Part1 } from './project-1-part1';
import { project1Part2 } from './project-1-part2';

export const project1: BookActivities = { ...project1Part1, ...project1Part2 };
