import * as fs from 'fs';
import * as path from 'path';

/**
 * Read a JSON file and return parsed data
 */
export const readJsonFile = <T>(filePath: string): T => {
  const absolutePath = path.resolve(filePath);
  const data = fs.readFileSync(absolutePath, 'utf-8');
  return JSON.parse(data) as T;
};

/**
 * Write data to a JSON file
 */
export const writeJsonFile = (filePath: string, data: unknown): void => {
  const absolutePath = path.resolve(filePath);
  fs.writeFileSync(absolutePath, JSON.stringify(data, null, 2), 'utf-8');
};
