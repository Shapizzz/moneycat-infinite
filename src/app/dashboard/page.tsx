'use client'

import * as React from 'react';
import type { Metadata } from 'next';
import Grid from '@mui/material/Unstable_Grid2';
import dayjs from 'dayjs';

import { config } from '@/config';
import { Budget } from '@/components/dashboard/overview/budget';
import { LatestOrders } from '@/components/dashboard/overview/latest-orders';
import { LatestProducts } from '@/components/dashboard/overview/latest-products';
import { Sales } from '@/components/dashboard/overview/sales';
import { TasksProgress } from '@/components/dashboard/overview/tasks-progress';
import { TotalCustomers } from '@/components/dashboard/overview/total-customers';
import { TotalProfit } from '@/components/dashboard/overview/total-profit';
import { Traffic } from '@/components/dashboard/overview/traffic';
import { useState, useEffect } from 'react';

// export const metadata = { title: `Overview | Dashboard | ${config.site.name}` } satisfies Metadata;

interface Fields {
  user_id: string,
  net_worth: number,
  total_invested: number,
  total_cash: number,
  age: number,
  fire_date: string,
  projected_inflation: number,
  projected_returns: number,
  monthly_budget: number,
  monthly_deposit: number
}

export default function Page(): React.JSX.Element {

  const [userStats, setUserStats] = useState<Fields>();

  useEffect(() => {
    async function fetchData() {
        try {
            const response = await fetch('/api/mysql/get-userstats');
            const results = await response.json();
            
            const mappedResults = results.map((result: any) => ({
                user_id: result.user_id,
                net_worth: formatDollars(result.net_worth),
                total_invested: result.total_invested,
                total_cash: formatDollars(result.total_cash),
                age: result.age,
                fire_date: new Date(result.fire_date).toLocaleDateString(),
                projected_inflation: result.projected_inflation,
                projected_returns: result.projected_returns,
                monthly_budget: formatDollars(result.monthly_budget),
                monthly_deposit: formatDollars(result.monthly_deposit),
            }));
            setUserStats(mappedResults[0]);
        } catch (err) {
            console.error('Error fetching data:', err);
        } 
    }

    fetchData();
  }, []);

  if (!userStats) {
    return <div>Loading...</div>; // Or a loading spinner
  }

  return (
    <Grid container spacing={3}>
      <Grid lg={3} sm={6} xs={12}>
        <Budget diff={12} trend="up" sx={{ height: '100%' }} title={'Net Worth'} value={userStats.net_worth} />
      </Grid>
      <Grid lg={3} sm={6} xs={12}>
        <Budget diff={12} trend="up" sx={{ height: '100%' }} title={'Invested Assets'} value={formatDollars(userStats.total_invested)} />
        {/* <TotalCustomers diff={16} trend="down" sx={{ height: '100%' }} value="1.6k" /> */}
      </Grid>
      <Grid lg={3} sm={6} xs={12}>
        <Budget diff={12} trend="up" sx={{ height: '100%' }} title={'Monthly Budget'} value={userStats.monthly_budget} /> 
        {/* <TasksProgress sx={{ height: '100%' }} value={75.5} /> */}
      </Grid>
      <Grid lg={3} sm={6} xs={12}>
        <Budget diff={12} trend="up" sx={{ height: '100%' }} title={'Monthly Passive Income'} value={ formatDollars(userStats.total_invested / 300)} />
        {/* <TotalProfit sx={{ height: '100%' }} value="$15k" /> */}
      </Grid>
      <Grid lg={8} xs={12}>
        <Sales
          chartSeries={[
            { name: 'This year', data: [18, 16, 5, 8, 3, 14, 14, 16, 17, 19, 18, 20] },
            { name: 'Last year', data: [12, 11, 4, 6, 2, 9, 9, 10, 11, 12, 13, 13] },
          ]}
          sx={{ height: '100%' }}
        />
      </Grid>
      <Grid lg={4} md={6} xs={12}>
        <Traffic chartSeries={[41, 34, 25]} labels={['Rent', 'Mandatory', 'Discretionary']} sx={{ height: '100%' }} />
      </Grid>
      <Grid lg={4} md={6} xs={12}>
        <LatestProducts
          // products={[
          //   {
          //     id: 'PRD-005',
          //     name: 'Soja & Co. Eucalyptus',
          //     image: '/assets/product-5.png',
          //     updatedAt: dayjs().subtract(18, 'minutes').subtract(5, 'hour').toDate(),
          //   },
          //   {
          //     id: 'PRD-004',
          //     name: 'Necessaire Body Lotion',
          //     image: '/assets/product-4.png',
          //     updatedAt: dayjs().subtract(41, 'minutes').subtract(3, 'hour').toDate(),
          //   },
          //   {
          //     id: 'PRD-003',
          //     name: 'Ritual of Sakura',
          //     image: '/assets/product-3.png',
          //     updatedAt: dayjs().subtract(5, 'minutes').subtract(3, 'hour').toDate(),
          //   },
          //   {
          //     id: 'PRD-002',
          //     name: 'Lancome Rouge',
          //     image: '/assets/product-2.png',
          //     updatedAt: dayjs().subtract(23, 'minutes').subtract(2, 'hour').toDate(),
          //   },
          //   {
          //     id: 'PRD-001',
          //     name: 'Erbology Aloe Vera',
          //     image: '/assets/product-1.png',
          //     updatedAt: dayjs().subtract(10, 'minutes').toDate(),
          //   },
          // ]}
          sx={{ height: '100%' }}
        />
      </Grid>
      <Grid lg={8} md={12} xs={12}>
        <LatestOrders
          // orders={[
          //   {
          //     id: 'ORD-007',
          //     customer: { name: 'Ekaterina Tankova' },
          //     amount: 30.5,
          //     status: 'pending',
          //     createdAt: dayjs().subtract(10, 'minutes').toDate(),
          //   },
          //   {
          //     id: 'ORD-006',
          //     customer: { name: 'Cao Yu' },
          //     amount: 25.1,
          //     status: 'delivered',
          //     createdAt: dayjs().subtract(10, 'minutes').toDate(),
          //   },
          //   {
          //     id: 'ORD-004',
          //     customer: { name: 'Alexa Richardson' },
          //     amount: 10.99,
          //     status: 'refunded',
          //     createdAt: dayjs().subtract(10, 'minutes').toDate(),
          //   },
          //   {
          //     id: 'ORD-003',
          //     customer: { name: 'Anje Keizer' },
          //     amount: 96.43,
          //     status: 'pending',
          //     createdAt: dayjs().subtract(10, 'minutes').toDate(),
          //   },
          //   {
          //     id: 'ORD-002',
          //     customer: { name: 'Clarke Gillebert' },
          //     amount: 32.54,
          //     status: 'delivered',
          //     createdAt: dayjs().subtract(10, 'minutes').toDate(),
          //   },
          //   {
          //     id: 'ORD-001',
          //     customer: { name: 'Adam Denisov' },
          //     amount: 16.76,
          //     status: 'delivered',
          //     createdAt: dayjs().subtract(10, 'minutes').toDate(),
          //   },
          // ]}
          sx={{ height: '100%' }}
        />
      </Grid>
    </Grid>
  );
}

function formatDollars(amount: number | string): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(num);
}