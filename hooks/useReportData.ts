import { useMemo } from 'react';

export interface ReportData {
    newPatients: number;
    avgVisitValue: number;
    staffHoursSaved: number;
    totalCalls: number;
    pickupRate: number;
    callOutcomes: {
        booked: number;
        messages: number;
        refills: number;
        escalated: number;
    };
    costs: {
        humanLabor: number;
        aiCost: number;
        usageFees: number;
    };
    survey: {
        totalSurveys: number;
        averageScore: number;
        metrics: {
            label: string;
            score: number;
            percentage: number;
        }[];
    };
}

export function useReportData() {
    // In a real app, this would fetch from an API
    // For now, we return static/mock data that matches the design

    const data: ReportData = useMemo(() => ({
        newPatients: 83,
        avgVisitValue: 150,
        staffHoursSaved: 128,
        totalCalls: 2140,
        pickupRate: 98.5,
        callOutcomes: {
            booked: 45,
            messages: 25,
            refills: 18,
            escalated: 12,
        },
        costs: {
            humanLabor: 2816.00,
            aiCost: 500.00,
            usageFees: 342.00,
        },
        survey: {
            totalSurveys: 45,
            averageScore: 4.8,
            metrics: [
                { label: "Ease of Booking", score: 4.9, percentage: 96 },
                { label: "Staff Friendliness", score: 4.6, percentage: 92 },
                { label: "Wait Time", score: 4.4, percentage: 88 },
            ]
        }
    }), []);

    const calculations = useMemo(() => {
        const revenueGenerated = data.newPatients * data.avgVisitValue;
        const netSavings = data.costs.humanLabor - (data.costs.aiCost + data.costs.usageFees);
        const aiResolutionRate = 100 - ((data.callOutcomes.escalated / (data.callOutcomes.booked + data.callOutcomes.messages + data.callOutcomes.refills + data.callOutcomes.escalated)) * 100);

        return {
            revenueGenerated,
            netSavings,
            aiResolutionRate: Math.round(aiResolutionRate) // simplified calculation for display
        };
    }, [data]);

    return { data, calculations };
}
