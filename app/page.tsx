'use client';

import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Download, RotateCcw, Zap, Database, Cpu, Loader2, FaChevronDown } from 'react-icons/fa6';

interface CalculationResult {
  architecture: {
    agents: number;
    knowledgeBases: number;
    tools: number;
    description: string;
  };
  components: {
    type: string;
    quantity: number;
    unitCost: number;
    subtotal: number;
  }[];
  tokenEstimation: {
    model: string;
    estimatedInputTokens: number;
    estimatedOutputTokens: number;
    inputTokenCost: number;
    outputTokenCost: number;
  };
  costSummary: {
    setupCost: number;
    monthlyCost: number;
    annualCost: number;
    confidence: string;
  };
}

export default function CreditCalculator() {
  const [problemStatement, setProblemStatement] = useState('');
  const [monthlySessions, setMonthlySessions] = useState(1000);
  const [queriesPerSession, setQueriesPerSession] = useState(5);
  const [modelPreference, setModelPreference] = useState('GPT-5');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [openCollapsible, setOpenCollapsible] = useState(true);

  const charCount = problemStatement.length;
  const charLimit = 500;

  const handleCalculate = useCallback(async () => {
    if (!problemStatement.trim()) {
      alert('Please describe your agentic app idea');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problemStatement,
          monthlySessions,
          queriesPerSession,
          modelPreference,
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Error:', error);
      alert('Error calculating estimate. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [problemStatement, monthlySessions, queriesPerSession, modelPreference]);

  const handleReset = useCallback(() => {
    setProblemStatement('');
    setMonthlySessions(1000);
    setQueriesPerSession(5);
    setModelPreference('GPT-5');
    setResult(null);
  }, []);

  const generatePDF = useCallback(() => {
    if (!result) return;

    const content = `
LYZR CREDIT CALCULATOR REPORT
Generated: ${new Date().toLocaleDateString()}

PROBLEM STATEMENT:
${problemStatement}

USAGE PARAMETERS:
- Monthly Sessions: ${monthlySessions}
- Queries per Session: ${queriesPerSession}
- Model Preference: ${modelPreference}

ARCHITECTURE OVERVIEW:
- Agents: ${result.architecture.agents}
- Knowledge Bases: ${result.architecture.knowledgeBases}
- Tools: ${result.architecture.tools}
- Description: ${result.architecture.description}

COMPONENT INVENTORY:
${result.components
  .map(
    (c) =>
      `${c.type}: Qty ${c.quantity} x $${c.unitCost.toFixed(2)} = $${c.subtotal.toFixed(2)}`
  )
  .join('\n')}

TOKEN ESTIMATION:
- Model: ${result.tokenEstimation.model}
- Estimated Input Tokens: ${result.tokenEstimation.estimatedInputTokens}
- Estimated Output Tokens: ${result.tokenEstimation.estimatedOutputTokens}
- Input Token Cost: $${result.tokenEstimation.inputTokenCost.toFixed(2)}
- Output Token Cost: $${result.tokenEstimation.outputTokenCost.toFixed(2)}

COST SUMMARY:
- Setup Cost: $${result.costSummary.setupCost.toFixed(2)}
- Monthly Cost: $${result.costSummary.monthlyCost.toFixed(2)}
- Annual Projection: $${result.costSummary.annualCost.toFixed(2)}
- Confidence: ${result.costSummary.confidence}
    `;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `credit-calculator-report-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }, [result, problemStatement, monthlySessions, queriesPerSession, modelPreference]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1f36] to-[#2a2f46]">
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Lyzr Credit Calculator</h1>
          <p className="text-gray-300">Estimate costs for your agentic applications</p>
        </div>

        <div className="grid grid-cols-[40%_60%] gap-6">
          {/* LEFT PANEL - INPUT SECTION */}
          <div className="space-y-6">
            {/* Problem Statement */}
            <Card className="bg-[#252b42] border-[#3b82f6] border-opacity-30">
              <CardHeader>
                <CardTitle className="text-white">Problem Statement</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Textarea
                  placeholder="Describe your agentic app idea..."
                  value={problemStatement}
                  onChange={(e) => setProblemStatement(e.target.value.slice(0, charLimit))}
                  rows={6}
                  className="bg-[#1a1f36] text-white border-gray-600 placeholder:text-gray-500 resize-none"
                />
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">Character count</span>
                  <span
                    className={`font-medium ${
                      charCount >= charLimit ? 'text-red-400' : 'text-gray-300'
                    }`}
                  >
                    {charCount}/{charLimit}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Usage Parameters */}
            <Collapsible open={openCollapsible} onOpenChange={setOpenCollapsible}>
              <Card className="bg-[#252b42] border-[#3b82f6] border-opacity-30">
                <CollapsibleTrigger asChild>
                  <CardHeader className="cursor-pointer hover:bg-[#2a3050] transition-colors">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white">Usage Parameters</CardTitle>
                      <FaChevronDown
                        className={`text-[#3b82f6] transition-transform ${
                          openCollapsible ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </CardHeader>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent className="space-y-6 pt-0">
                    {/* Monthly Sessions */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-baseline">
                        <Label className="text-gray-200 text-sm font-medium">Monthly Sessions</Label>
                        <span className="text-[#3b82f6] font-bold text-lg">{monthlySessions}</span>
                      </div>
                      <Slider
                        value={[monthlySessions]}
                        onValueChange={(v) => setMonthlySessions(v[0])}
                        min={100}
                        max={10000}
                        step={100}
                        className="w-full"
                      />
                      <p className="text-xs text-gray-500">Typical: 1000 sessions/month</p>
                    </div>

                    {/* Queries per Session */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-baseline">
                        <Label className="text-gray-200 text-sm font-medium">Queries per Session</Label>
                        <span className="text-[#3b82f6] font-bold text-lg">{queriesPerSession}</span>
                      </div>
                      <Slider
                        value={[queriesPerSession]}
                        onValueChange={(v) => setQueriesPerSession(v[0])}
                        min={1}
                        max={20}
                        step={1}
                        className="w-full"
                      />
                      <p className="text-xs text-gray-500">Average queries per user session</p>
                    </div>

                    {/* Model Preference */}
                    <div className="space-y-3">
                      <Label className="text-gray-200 text-sm font-medium">Model Preference</Label>
                      <Select value={modelPreference} onValueChange={setModelPreference}>
                        <SelectTrigger className="bg-[#1a1f36] text-white border-gray-600">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-[#1a1f36] border-gray-600">
                          <SelectItem value="GPT-5" className="text-white">
                            GPT-5 (Most Advanced)
                          </SelectItem>
                          <SelectItem value="Mini" className="text-white">
                            Mini (Balanced)
                          </SelectItem>
                          <SelectItem value="Nano" className="text-white">
                            Nano (Cost-Effective)
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-gray-500">Choose based on complexity needs</p>
                    </div>
                  </CardContent>
                </CollapsibleContent>
              </Card>
            </Collapsible>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                onClick={handleCalculate}
                disabled={isLoading || !problemStatement.trim()}
                className="w-full bg-[#3b82f6] hover:bg-[#2563eb] text-white font-semibold py-2 h-auto"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing architecture...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-4 w-4" />
                    Calculate Estimate
                  </>
                )}
              </Button>
              <Button
                onClick={handleReset}
                variant="outline"
                className="w-full text-white border-gray-600 hover:bg-[#2a3050]"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>
            </div>
          </div>

          {/* RIGHT PANEL - RESULTS SECTION */}
          <div className="space-y-6">
            {result ? (
              <>
                {/* Architecture Overview */}
                <Card className="bg-[#252b42] border-[#3b82f6] border-opacity-30">
                  <CardHeader>
                    <CardTitle className="text-white">Architecture Overview</CardTitle>
                    <CardDescription className="text-gray-400 mt-2">
                      {result.architecture.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-[#1a1f36] rounded-lg p-4 border border-[#3b82f6] border-opacity-20 text-center">
                        <Cpu className="text-[#3b82f6] mx-auto mb-2 h-6 w-6" />
                        <div className="text-2xl font-bold text-white">
                          {result.architecture.agents}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">Agents</div>
                      </div>
                      <div className="bg-[#1a1f36] rounded-lg p-4 border border-[#3b82f6] border-opacity-20 text-center">
                        <Database className="text-[#3b82f6] mx-auto mb-2 h-6 w-6" />
                        <div className="text-2xl font-bold text-white">
                          {result.architecture.knowledgeBases}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">Knowledge Bases</div>
                      </div>
                      <div className="bg-[#1a1f36] rounded-lg p-4 border border-[#3b82f6] border-opacity-20 text-center">
                        <Zap className="text-[#3b82f6] mx-auto mb-2 h-6 w-6" />
                        <div className="text-2xl font-bold text-white">
                          {result.architecture.tools}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">Tools</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Component Inventory Table */}
                <Card className="bg-[#252b42] border-[#3b82f6] border-opacity-30">
                  <CardHeader>
                    <CardTitle className="text-white">Component Inventory</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow className="border-gray-700 hover:bg-transparent">
                          <TableHead className="text-gray-300">Component Type</TableHead>
                          <TableHead className="text-gray-300 text-right">Quantity</TableHead>
                          <TableHead className="text-gray-300 text-right">Unit Cost</TableHead>
                          <TableHead className="text-gray-300 text-right">Subtotal</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {result.components.map((component, idx) => (
                          <TableRow
                            key={idx}
                            className={`border-gray-700 ${
                              idx % 2 === 0 ? 'bg-[#1a1f36]' : 'bg-transparent'
                            }`}
                          >
                            <TableCell className="text-gray-300 font-medium">
                              {component.type}
                            </TableCell>
                            <TableCell className="text-gray-300 text-right">
                              {component.quantity}
                            </TableCell>
                            <TableCell className="text-gray-300 text-right">
                              ${component.unitCost.toFixed(2)}
                            </TableCell>
                            <TableCell className="text-[#3b82f6] font-semibold text-right">
                              ${component.subtotal.toFixed(2)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                {/* Token Estimation */}
                <Card className="bg-[#252b42] border-[#3b82f6] border-opacity-30">
                  <CardHeader>
                    <CardTitle className="text-white">Token Estimation</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Model</span>
                      <Badge className="bg-[#3b82f6] text-white">
                        {result.tokenEstimation.model}
                      </Badge>
                    </div>
                    <Separator className="bg-gray-700" />
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">
                          Input Tokens
                        </p>
                        <p className="text-lg font-semibold text-white mt-1">
                          {result.tokenEstimation.estimatedInputTokens.toLocaleString()}
                        </p>
                        <p className="text-sm text-[#3b82f6] mt-1">
                          ${result.tokenEstimation.inputTokenCost.toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">
                          Output Tokens
                        </p>
                        <p className="text-lg font-semibold text-white mt-1">
                          {result.tokenEstimation.estimatedOutputTokens.toLocaleString()}
                        </p>
                        <p className="text-sm text-[#3b82f6] mt-1">
                          ${result.tokenEstimation.outputTokenCost.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Cost Summary */}
                <Card className="bg-gradient-to-br from-[#3b82f6] to-[#2563eb] border-none">
                  <CardHeader>
                    <CardTitle className="text-white">Cost Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-gray-200 text-sm uppercase tracking-wide mb-1">
                        One-Time Setup
                      </p>
                      <p className="text-3xl font-bold text-white">
                        ${result.costSummary.setupCost.toFixed(2)}
                      </p>
                    </div>
                    <Separator className="bg-white/20" />
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-200 text-sm uppercase tracking-wide mb-1">
                          Monthly
                        </p>
                        <p className="text-2xl font-bold text-white">
                          ${result.costSummary.monthlyCost.toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-200 text-sm uppercase tracking-wide mb-1">
                          Annual
                        </p>
                        <p className="text-2xl font-bold text-white">
                          ${result.costSummary.annualCost.toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-white/20">
                      <span className="text-gray-200">Confidence</span>
                      <Badge className="bg-white/20 text-white hover:bg-white/30">
                        {result.costSummary.confidence}
                      </Badge>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      onClick={generatePDF}
                      className="w-full bg-white text-[#3b82f6] hover:bg-gray-100 font-semibold"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download PDF Report
                    </Button>
                  </CardFooter>
                </Card>
              </>
            ) : (
              <Card className="bg-[#252b42] border-[#3b82f6] border-opacity-30 border-2 border-dashed">
                <CardContent className="flex items-center justify-center h-96">
                  <div className="text-center">
                    <Zap className="h-12 w-12 text-gray-500 mx-auto mb-4 opacity-50" />
                    <h3 className="text-gray-300 font-semibold mb-2">No Results Yet</h3>
                    <p className="text-gray-500 text-sm">
                      Fill in your problem statement and click "Calculate Estimate"
                      <br />
                      to see the architecture and cost breakdown
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
