"use client";

import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { ReportData } from '@/hooks/useReportData';

ChartJS.register(ArcElement, Tooltip, Legend);

interface OperationalChartsProps {
    data: ReportData;
    calculations: {
        netSavings: number;
        aiResolutionRate: number;
    };
}

export default function OperationalCharts({ data, calculations }: OperationalChartsProps) {
    const chartData = {
        labels: ['Appts Booked', 'Messages', 'Refills', 'Escalated'],
        datasets: [{
            data: [
                data.callOutcomes.booked,
                data.callOutcomes.messages,
                data.callOutcomes.refills,
                data.callOutcomes.escalated
            ],
            backgroundColor: ['#0ea5e9', '#64748b', '#10b981', '#f59e0b'],
            borderWidth: 0,
            hoverOffset: 4
        }]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'right' as const,
                labels: { boxWidth: 10, font: { size: 10 }, usePointStyle: true, pointStyle: 'circle' as const }
            }
        }
    };

    const formatCurrency = (val: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
    };

    // Format negative numbers with parenthesis for accounting style
    const formatAccounting = (val: number) => {
        return `(${formatCurrency(val)})`;
    };

    return (
        <div className="p-8 grid grid-cols-2 gap-12 border-b border-slate-100">
            <div>
                <h3 className="text-sm font-bold text-slate-700 uppercase mb-4 tracking-widest border-l-4 border-sky-500 pl-2">Call Outcomes</h3>
                <div className="relative h-48">
                    <Doughnut data={chartData} options={chartOptions} />
                </div>
                <p className="text-xs text-slate-500 mt-4 text-center">
                    AI successfully resolved <strong className="text-slate-900">{calculations.aiResolutionRate}%</strong> of inbound volume without human intervention.
                </p>
            </div>

            <div>
                <h3 className="text-sm font-bold text-slate-700 uppercase mb-4 tracking-widest border-l-4 border-emerald-500 pl-2">AI ROI Calculator</h3>
                <div className="bg-slate-50 rounded-lg p-6 border border-slate-200 h-48 flex flex-col justify-center">
                    <div className="flex justify-between text-sm mb-3">
                        <span className="text-slate-500">Cost of Human Labor:</span>
                        <span className="font-bold text-slate-900">{formatCurrency(data.costs.humanLabor)}</span>
                    </div>
                    <div className="flex justify-between text-sm mb-3">
                        <span className="text-slate-500">MOF AI Cost (Adv):</span>
                        <span className="font-bold text-slate-900">{formatAccounting(data.costs.aiCost)}</span>
                    </div>
                    <div className="flex justify-between text-sm mb-4">
                        <span className="text-slate-500">Usage Fees:</span>
                        <span className="font-bold text-slate-900">{formatAccounting(data.costs.usageFees)}</span>
                    </div>
                    <div className="border-t border-slate-300 pt-3 flex justify-between items-center">
                        <span className="font-bold text-slate-700">Net Savings:</span>
                        <span className="text-2xl font-bold text-emerald-600">{formatCurrency(calculations.netSavings)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
