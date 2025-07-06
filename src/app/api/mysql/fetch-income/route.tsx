import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.execute(`
    SELECT 
    i.income_id,
    i.user_id,
    i.amount,
    i.description,
    i.date,
    i.tax_year,
    i.fed_taxable,
    i.state_taxable,
    i.fed_wth,
    i.state_wth,
    i.state,
    i.type
    FROM income i 
    `);
    connection.release();

    return NextResponse.json(rows);
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message },
      { status: 500 }
    );
  }
}