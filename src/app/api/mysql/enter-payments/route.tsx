import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Ensure spending_category is a number
    const spendingCategory = Number(body.spending_category_name);
    if (isNaN(spendingCategory)) {
      throw new Error('Invalid spending category ID');
    }

    const [result] = await pool.execute(
      'INSERT INTO payments (payment_id, description, date, amount, spending_category) VALUES (?, ?, ?, ?, ?)',
      [
        Number(body.payment_id),
        body.description,
        body.date,
        Number(body.amount),
        spendingCategory
      ]
    );

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error('Detailed error:', error);
    return NextResponse.json(
      { 
        message: 'Payment creation failed',
      },
      { status: 500 }
    );
  }
}