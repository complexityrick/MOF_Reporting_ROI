import React from 'react';

export default function ReportHeader() {
    return (
        <div className="report-header bg-[#0f172a] text-white p-8 flex justify-between items-center">
            <div>
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-sky-500 rounded flex items-center justify-center text-white font-bold">M</div>
                    <span className="font-bold text-lg tracking-wide opacity-90">Medical Office Force</span>
                </div>
                <h1 className="text-3xl font-bold font-heading">Monthly Performance Report</h1>
                <p className="text-slate-400 text-sm mt-1">Prepared for: <strong>Athens Family Practice</strong></p>
            </div>
            <div className="text-right">
                <p className="text-sm font-mono text-slate-400">Period Ending</p>
                <p className="text-xl font-bold">Jan 31, 2026</p>
            </div>
        </div>
    );
}
