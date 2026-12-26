import { neon } from "@neondatabase/serverless";

interface Env {
  DATABASE_URL: string;
}

export default {
  async fetch(_request: Request, env: Env): Promise<Response> {
    const sql = neon(env.DATABASE_URL);
    const rows = await sql`SELECT count(*)::int AS count FROM bank_lines`;
    return Response.json({ table: "bank_lines", rows: rows[0].count });
  },
};
