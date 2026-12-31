import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;

export const dbPool = connectionString
  ? new Pool({ connectionString, max: 10, idleTimeoutMillis: 30000 })
  : null;

export async function checkDbHealth(): Promise<'connected' | 'in_memory_fallback'> {
  if (!dbPool) return 'in_memory_fallback';
  try {
    await dbPool.query('SELECT 1');
    return 'connected';
  } catch {
    return 'in_memory_fallback';
  }
}
