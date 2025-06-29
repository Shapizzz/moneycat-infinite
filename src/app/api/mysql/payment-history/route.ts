import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.execute(`
    SELECT 
        p.payment_id, 
        p.description, 
        p.date, 
        p.amount, 
        sc.name AS spending_category_name 
    FROM payments p 
    JOIN spending_categories sc ON p.spending_category = sc.spending_category_id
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