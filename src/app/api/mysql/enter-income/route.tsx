// app/api/mysql/enter-income/route.ts
import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log('API Received:', body); // Should now appear in terminal
    
    const [result] = await pool.execute(
      `INSERT INTO income 
       (user_id, amount, description, date, tax_year, fed_taxable, state_taxable, fed_wth, state_wth, state, type) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        '01', // Hardcoded user_id
        Number(body.amount),
        body.description,
        body.date,
        Number(body.tax_year),
        body.fed_taxable,
        body.state_taxable,
        Number(body.fed_wth),
        Number(body.state_wth),
        body.state,
        body.type
      ]
    );

    return NextResponse.json(result, { status: 201 });
  } catch (error: any) {
    console.error('Database Error:', error);
    return NextResponse.json(
      { error: error.message || 'Database operation failed' },
      { status: 500 }
    );
  }
}