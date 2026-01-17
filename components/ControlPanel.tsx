"use client";

import React from 'react';
import { Download, Send, Calendar } from 'lucide-react';

export default function ControlPanel() {
    const handlePrint = () => {
        window.print();
    };

    const handleSendEmail = () => {
        alert('Report Sent!');
    };

    return (
        <div className="control-panel no-print max-w-[850px] mx-auto mb-6 flex justify-between items-center">
            <div className="flex items-center gap-4">
                <div className="relative">
                    <select className="appearance-none bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-700 font-bold shadow-sm pr-8 cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500">
                        <option>Jan 2026</option>
                        <option>Dec 2025</option>
                    </select>
                    <Calendar className="w-4 h-4 text-slate-500 absolute right-2.5 top-2.5 pointer-events-none" />
                </div>

                <div className="flex items-center gap-2 bg-white px-3 py-2 rounded border border-slate-300 shadow-sm">
                    <span className="text-xs font-bold text-slate-500 uppercase">Auto-Send (1st of Month)</span>
                    <input type="checkbox" defaultChecked className="w-4 h-4 accent-emerald-500 cursor-pointer" />
                </div>
            </div>

            <div className="flex gap-2">
                <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded text-sm font-bold hover:bg-slate-700 transition"
                >
                    <Download className="w-4 h-4" />
                    Download PDF
                </button>
                <button
                    onClick={handleSendEmail}
                    className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded text-sm font-bold hover:bg-emerald-500 shadow-lg transition"
                >
                    <Send className="w-4 h-4" />
                    Send Email Now
                </button>
            </div>
        </div>
    );
}
