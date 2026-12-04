import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { parse } from 'csv-parse/sync'
import type { z } from 'zod'


const loadFixture = async <T>(filename: string, schema: z.ZodType<T>): Promise<T[]> => {
  const path = resolve(import.meta.dirname, '..', '..', 'fixtures', filename);
  const contents = await readFile(path, { encoding: 'utf-8' })
  const parsedContent = path.endsWith('.csv') ? parse(contents, {
    columns: true,
    skipEmptyLines: true
  }) : JSON.parse(contents)

  return schema.array().parse(parsedContent)
}

export default loadFixture
