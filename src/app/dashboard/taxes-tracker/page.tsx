'use client';

import * as React from 'react';
import type { Metadata } from 'next';
import { useState, useEffect } from 'react';
// Display
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import { Budget } from '@/components/dashboard/overview/budget';
// Table Stuff
import { BuildTable } from '@/components/data/build-table';
import { Cols } from '@/components/data/build-table';
import { Fields } from '@/components/data/input-income';
// Projections and Calcualations
import AddIncomeModal from '@/components/data/input-income';
import EstimateIncomeModal from '@/components/data/estimate-income';
import { calculateFederalTax } from '@/lib/calc/fedTaxCaclulation';
import { calculateStateTax } from '@/lib/calc/stateTaxCalculation';
import { addCurrency } from '@/lib/calc/addCurrency';
import { formatDollars } from '@/lib/formatting/formatDollars';

export interface Stats {
    totalIncome: number ;
    totalCapGains: number ;
    totalFedTaxable: number ;
    totalFedWithhold: number ;
    totalStateTaxable: number ;
    totalStateWithhold: number ;
}

export default function Page(): React.JSX.Element {
    const [tableData, setTableData] = useState<Fields[]>([]);
    const [loading, setLoading] = useState(true);
    const page = 0;
    const rowsPerPage = 10;
    const [sortColumn, setSortColumn] = React.useState<string>('date');
    const [sortDirection, setSortDirection] = React.useState<'asc' | 'desc'>('desc');
    const [incomeStats, setincomeStats] = useState<Stats>();
    

    const tableColumns: Cols<Fields>[] = [
        { key: 'date', header: 'Date' },
        { key: 'description', header: 'Description' },
        { key: 'amount', header: 'Amount', render: (item) => formatDollars(item.amount) },
        { key: 'type', header: 'Type', render: (item) => item.type === 'I' ? 'Income' : 'Capital Gains' },
        { key: 'tax_year', header: 'Tax Year' },
        { key: 'state', header: 'State' },
        { key: 'fed_taxable', header: 'Fed Taxable?', render: (item) => item.fed_taxable === 'Y' ? 'Yes' : 'No' },
        { key: 'state_taxable', header: 'State Taxable?', render: (item) => item.state_taxable === 'Y' ? 'Yes' : 'No' },
        { key: 'fed_wth', header: 'Fed Withholding', render: (item) => formatDollars(item.fed_wth) },
        { key: 'state_wth', header: 'State Withholding', render: (item) => formatDollars(item.state_wth) },
    ];

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);

                const response = await fetch('/api/mysql/fetch-income');
                const results = await response.json();
                
                const mappedResults = results.map((result: any) => ({
                amount: (result.amount*1),
                description: result.description,
                date: new Date(result.date).toLocaleDateString(),
                tax_year: result.tax_year,
                fed_taxable: result.fed_taxable,
                state_taxable: result.state_taxable,
                fed_wth: result.fed_wth,
                state_wth: result.state_wth,
                state: result.state,
                type: result.type,
                }));
                setTableData(mappedResults);

                // Calculate totals
                const currentYear = new Date().getFullYear().toString(); // eventually allow year to be selected from dropdown
                const totalIncome = mappedResults.reduce((sum:number, item:any) => 
                    item.fed_taxable == 'Y' && item.tax_year == currentYear && item.type == 'I' ? addCurrency(sum, item.amount) : sum, 0);
                const totalCapGains = mappedResults.reduce((sum:number, item:any) => 
                    item.fed_taxable == 'Y' && item.tax_year == currentYear && item.type == 'C' ? addCurrency(sum, item.amount) : sum, 0);
                const totalFedTaxable = mappedResults.reduce((sum:number, item:any) => 
                    item.fed_taxable === 'Y' && item.tax_year == currentYear ? addCurrency(sum, item.amount) : sum, 0);
                const totalFedWithhold = mappedResults.reduce((sum:number, item:any) => 
                    item.fed_taxable === 'Y' && item.tax_year == currentYear ? addCurrency(sum, item.fed_wth) : sum, 0);
                const totalStateTaxable = mappedResults.reduce((sum:number, item:any) => 
                    item.state_taxable === 'Y' && item.tax_year == currentYear ? addCurrency(sum, item.amount) : sum, 0);
                const totalStateWithhold = mappedResults.reduce((sum:number, item:any) => 
                    item.state_taxable === 'Y' && item.tax_year == currentYear ? addCurrency(sum, item.state_wth) : sum, 0);

                setincomeStats({
                    totalIncome,
                    totalCapGains,
                    totalFedTaxable,
                    totalFedWithhold,
                    totalStateTaxable,
                    totalStateWithhold,
                });
                
            } catch (err) {
                console.error('Error fetching data:', err);
            } finally {
                setLoading(false);
            }
        }
        
        fetchData();
    }, []);

    const handleStatsSubmit = (newStats: Stats) => {
        if (!incomeStats) return; 

        setincomeStats({
            totalIncome: addCurrency(incomeStats.totalIncome, newStats.totalIncome),
            totalCapGains: addCurrency(incomeStats.totalCapGains, newStats.totalCapGains),
            totalFedTaxable: addCurrency(incomeStats.totalFedTaxable, newStats.totalFedTaxable),
            totalFedWithhold: addCurrency(incomeStats.totalFedWithhold, newStats.totalFedWithhold),
            totalStateTaxable: addCurrency(incomeStats.totalStateTaxable, newStats.totalStateTaxable),
            totalStateWithhold: addCurrency(incomeStats.totalStateWithhold, newStats.totalStateWithhold)
        });
    };

    if (loading) {
        return <div>Loading data...</div>;
    }

    if (!incomeStats) {
        return <div>Loading...</div>; 
    }

    return (
    <Grid container spacing={3}>
        <Grid xs={12}>
        <Typography variant="h4">Income Overview</Typography>
        </Grid>

        <Grid container spacing={3} sx={{ width: '100%', margin: 0, alignItems: 'center' }}>
        <Grid lg={3} sm={6} xs={12}>
            <Budget 
            title="Total Income (MAGI)" 
            value={formatDollars(incomeStats?.totalIncome + incomeStats?.totalCapGains)}
            sx={{ height: '100%' }}
            />
        </Grid>
        <Grid lg={3} sm={6} xs={12}>
            <Budget 
            title="Total Withholding" 
            value={formatDollars(incomeStats?.totalFedWithhold + incomeStats?.totalStateWithhold)}
            sx={{ height: '100%' }}
            />
        </Grid>
        <Grid lg={3} sm={6} xs={12}>
            <Budget 
            title="Total Federal Tax Due" 
            value={formatDollars(calculateFederalTax(incomeStats?.totalFedTaxable, 'single') - incomeStats?.totalFedWithhold)}
            sx={{ height: '100%' }}
            />
        </Grid>
        <Grid lg={3} sm={6} xs={12}>
            <Budget 
            title="Total State Tax Due (NJ)" 
            value={formatDollars(calculateStateTax(incomeStats?.totalFedTaxable, 'single', 'NJ') - incomeStats?.totalStateWithhold)}
            sx={{ height: '100%' }}
            />
        </Grid>
        <Grid xs={12} sx={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
            <AddIncomeModal />
            <EstimateIncomeModal onSubmit={handleStatsSubmit} />
        </Grid>                 
        </Grid>

        <Grid xs={12}>
        <BuildTable
            columns={tableColumns}
            data={tableData}
            initialSortColumn={sortColumn}
            initialSortDirection={sortDirection}
            initialRowsPerPage={rowsPerPage}
        />
        </Grid>
    </Grid>
    );
}