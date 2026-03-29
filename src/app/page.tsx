"use client";

import { useState } from "react";
import { generateText } from "ai";
import { deepseek } from "@ai-sdk/deepseek";

function getDeepSeekClient() {
  return deepseek("deepseek-chat");
}

type GovType = "city" | "county" | "state" | "federal";
type EconContext = "growing" | "stable" | "declining";

export default function BudgetAnalysisPage() {
  const [govType, setGovType] = useState<GovType>("city");
  const [totalBudget, setTotalBudget] = useState("");
  const [deptBreakdown, setDeptBreakdown] = useState("");
  const [revenueSources, setRevenueSources] = useState("");
  const [priorBudget, setPriorBudget] = useState("");
  const [population, setPopulation] = useState("");
  const [econContext, setEconContext] = useState<EconContext>("stable");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!totalBudget.trim() || !deptBreakdown.trim()) {
      setError("Please provide the total budget and department breakdown.");
      return;
    }
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const { text } = await generateText({
        model: getDeepSeekClient(),
        prompt: `You are an expert government budget analyst and fiscal policy specialist. Analyze the following public sector budget and produce a comprehensive fiscal health assessment.

GOVERNMENT TYPE: ${govType}
TOTAL BUDGET: ${totalBudget}
DEPARTMENT BREAKDOWN:
${deptBreakdown}
REVENUE SOURCES:
${revenueSources || "Not specified"}
PRIOR YEAR(S) BUDGET DATA:
${priorBudget || "Not specified — trend analysis not available"}
POPULATION SERVED: ${population || "Not specified"}
ECONOMIC CONTEXT: ${econContext}

Produce a comprehensive budget analysis report with ALL of the following sections:

## 1. EXECUTIVE SUMMARY — FISCAL HEALTH SCORE
Provide an overall fiscal health score (1-10) with letter grade (A-F) and a brief narrative assessment of the government's financial condition. Highlight key strengths and concerns.

## 2. REVENUE ANALYSIS AND TRENDS
- Revenue composition breakdown (by source type: taxes, fees, intergovernmental, bonds, etc.)
- Year-over-year revenue trend (if prior data provided)
- Revenue diversification assessment — is the government too dependent on one source?
- Largest revenue sources and their stability
- Red flags in revenue structure

## 3. EXPENDITURE ANALYSIS BY DEPARTMENT
A detailed breakdown table:
| Department | Amount | % of Total Budget | Per Capita | YoY Change |
Analyze each major department's spending as a percentage of total budget and per capita.

## 4. YEAR-OVER-YEAR COMPARISON
If prior budget data provided:
- Overall change in total budget (%)
- Which departments grew vs. shrank
- Inflation-adjusted real change
- Whether spending growth is keeping pace with revenue growth

## 5. PER-CAPITA SPENDING BENCHMARKS
Calculate per-capita spending and compare to typical benchmarks for this government type:
- Police/Public Safety per capita
- Public Works/Infrastructure per capita
- Health & Human Services per capita
- General Administration per capita
- Total per-capita spending vs. peer municipalities

## 6. FISCAL STRESS INDICATORS
Flag any fiscal stress warning signs:
- Fund balance (rainy day fund) adequacy — is reserve ratio healthy (>15-20% for cities)?
- Debt service ratio — what % of budget goes to debt?
- Pension and OPEB (Other Post-Employment Benefits) liability exposure
- Budget volatility (reliance on one-time revenues)
- Structural imbalance (ongoing expenditures funded by temporary revenues)
- Personnel cost growth vs. revenue growth

## 7. KEY CONCERNS AND RISKS
Prioritized list of the most significant fiscal risks:
- Immediate concerns (next 1-2 years)
- Medium-term risks (3-5 years)
- Long-term sustainability issues

## 8. PRIORITIZED RECOMMENDATIONS
Actionable recommendations in order of priority:
1. Revenue optimization recommendations
2. Expenditure efficiency opportunities
3. Reserve/fund balance policy recommendations
4. Long-term liability management
5. Budget process improvements

## 9. CITIZEN GUIDE SUMMARY (PLAIN LANGUAGE)
A one-page plain-language summary suitable for public communication:
- What does this budget fund?
- How are we doing financially?
- What are the key tradeoffs?
- What challenges lie ahead?

Format all tables clearly. Use actual calculations where numbers allow. Be honest about fiscal challenges.`,
      });
      setOutput(text);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred generating the report.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-white">Public Budget Analysis & Recommendation Report</h1>
          </div>
          <p className="text-gray-400 text-sm">Analyze public sector budgets — fiscal health assessment, spending analysis, department comparison, fiscal stress indicators, and citizen-friendly summary.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Government Type</label>
              <select value={govType} onChange={(e) => setGovType(e.target.value as GovType)} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500">
                <option value="city">City</option>
                <option value="county">County</option>
                <option value="state">State</option>
                <option value="federal">Federal</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Total Budget Amount <span className="text-red-400">*</span></label>
              <input type="text" value={totalBudget} onChange={(e) => setTotalBudget(e.target.value)} placeholder="e.g., $450,000,000" className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Population Served</label>
              <input type="text" value={population} onChange={(e) => setPopulation(e.target.value)} placeholder="e.g., 125,000 residents" className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Budget Breakdown by Department <span className="text-red-400">*</span></label>
            <textarea value={deptBreakdown} onChange={(e) => setDeptBreakdown(e.target.value)} placeholder="e.g.:
Police Department: $85,000,000 (19%)
Fire Department: $62,000,000 (14%)
Public Works: $48,000,000 (11%)
Parks & Recreation: $18,000,000 (4%)
Health Department: $22,000,000 (5%)
General Government: $35,000,000 (8%)
Debt Service: $40,000,000 (9%)
Employee Benefits: $65,000,000 (14%)..." rows={8} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 font-mono text-sm" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Revenue Sources</label>
            <textarea value={revenueSources} onChange={(e) => setRevenueSources(e.target.value)} placeholder="e.g.:
Property Tax: $120,000,000 (27%)
Sales Tax: $65,000,000 (14%)
State/Federal Grants: $85,000,000 (19%)
User Fees: $45,000,000 (10%)
Other: $35,000,000 (8%)..." rows={5} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 font-mono text-sm" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Prior Year Budget (for trend analysis)</label>
              <textarea value={priorBudget} onChange={(e) => setPriorBudget(e.target.value)} placeholder="Prior year total and department breakdown..." rows={5} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 font-mono text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Economic Context</label>
              <select value={econContext} onChange={(e) => setEconContext(e.target.value as EconContext)} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500">
                <option value="growing">Growing Municipality</option>
                <option value="stable">Stable Municipality</option>
                <option value="declining">Declining Municipality</option>
              </select>
            </div>
          </div>

          {error && <div className="bg-red-900/20 border border-red-500/40 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>}

          <button type="submit" disabled={loading} className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 text-white font-semibold py-3 rounded-lg transition-colors">
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                Analyzing Budget...
              </span>
            ) : "Generate Budget Analysis Report"}
          </button>
        </form>

        {output && (
          <div className="bg-[#0f0f1a] border border-purple-500/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-purple-300">Budget Analysis Report</h2>
              <button onClick={() => navigator.clipboard.writeText(output)} className="text-sm text-purple-400 hover:text-purple-300 border border-purple-500/30 px-3 py-1 rounded-lg transition-colors">Copy</button>
            </div>
            <pre className="whitespace-pre-wrap text-sm text-gray-200 font-mono leading-relaxed">{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
