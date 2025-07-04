import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.execute(`
    SELECT 
        us.user_id,
        us.net_worth,
        us.total_invested,
        us.total_cash,
        us.age,
        us.fire_date,
        us.projected_inflation,
        us.projected_returns,
        us.monthly_budget,
        us.monthly_deposit
    FROM user_stats us 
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