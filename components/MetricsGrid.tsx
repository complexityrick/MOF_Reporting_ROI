import React from 'react';
import { ReportData } from '@/hooks/useReportData';

interface MetricsGridProps {
    data: ReportData;
    calculations: {
        revenueGenerated: number;
    };
}

export default function MetricsGrid({ data, calculations }: MetricsGridProps) {
    // Format currency
    const formattedRevenue = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(calculations.revenueGenerated);

    return (
        <div className="metrics-grid grid grid-cols-3 gap-6 p-8 border-b border-slate-200">
            <div className="metric-box text-center">
                <div className="metric-val text-[2.5rem] font-bold font-heading text-emerald-500">
                    {formattedRevenue}
                </div>
                <div className="metric-lbl text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Est. Revenue Generated*</div>
                <p className="text-[10px] text-slate-400 mt-1">*From {data.newPatients} New Patient Appts</p>
            </div>

            <div className="metric-box text-center">
                <div className="metric-val text-[2.5rem] font-bold font-heading text-[#0f172a]">
                    {data.staffHoursSaved} hrs
                </div>
                <div className="metric-lbl text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Staff Time Saved</div>
                <p className="text-[10px] text-slate-400 mt-1">Equiv. to 0.8 Full-Time Employees</p>
            </div>

            <div className="metric-box text-center">
                <div className="metric-val text-[2.5rem] font-bold font-heading text-[#0f172a]">
                    {data.totalCalls.toLocaleString()}
                </div>
                <div className="metric-lbl text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Total Calls Handled</div>
                <p className="text-[10px] text-slate-400 mt-1">{data.pickupRate}% Pickup Rate</p>
            </div>
        </div>
    );
}
