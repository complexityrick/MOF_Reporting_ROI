"use client";

import React from 'react';
import ControlPanel from '@/components/ControlPanel';
import ReportHeader from '@/components/ReportHeader';
import MetricsGrid from '@/components/MetricsGrid';
import OperationalCharts from '@/components/OperationalCharts';
import SurveySection from '@/components/SurveySection';
import { useReportData } from '@/hooks/useReportData';

export default function Home() {
  const { data, calculations } = useReportData();

  return (
    <main className="min-h-screen">
      <ControlPanel />

      <div className="report-paper">
        <ReportHeader />

        <MetricsGrid data={data} calculations={calculations} />

        <OperationalCharts data={data} calculations={calculations} />

        <SurveySection data={data} />

        <div className="p-6 text-center text-[10px] text-slate-400 border-t border-slate-200">
          &copy; 2026 Medical Office Force LLC. HIPAA Confidential Report. Generated automatically by MOF Intelligence Engine.
        </div>
      </div>
    </main>
  );
}
