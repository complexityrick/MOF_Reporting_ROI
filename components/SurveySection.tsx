import React from 'react';
import { ReportData } from '@/hooks/useReportData';

interface SurveySectionProps {
    data: ReportData;
}

export default function SurveySection({ data }: SurveySectionProps) {
    return (
        <div className="p-8 bg-slate-50 border-t border-slate-200">
            <div className="flex justify-between items-end mb-6">
                <div>
                    <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest border-l-4 border-purple-500 pl-2">Patient Satisfaction</h3>
                    <p className="text-xs text-slate-500 mt-1">Data from {data.survey.totalSurveys} automated post-visit survey calls.</p>
                </div>
                <div className="text-right">
                    <span className="text-2xl font-bold text-purple-600">{data.survey.averageScore}</span>
                    <span className="text-slate-400 text-sm">/5.0</span>
                </div>
            </div>

            <div className="space-y-3">
                {data.survey.metrics.map((metric, index) => (
                    <div key={index} className="flex items-center">
                        <div className="w-[150px] text-xs font-bold text-slate-600 uppercase tracking-wide">{metric.label}</div>
                        <div className="flex-1 h-2 bg-slate-200 rounded-full mx-4 overflow-hidden">
                            <div
                                className="h-full bg-purple-500 rounded-full"
                                style={{ width: `${metric.percentage}%` }}
                            ></div>
                        </div>
                        <div className="w-10 text-right font-bold text-slate-900">{metric.score}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
