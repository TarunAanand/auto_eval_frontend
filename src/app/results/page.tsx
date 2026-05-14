"use client";

import { useState, useEffect } from "react";
import { Loader2, ChevronLeft, BarChart3, Target, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useRouter } from "next/navigation";

interface ResultsData {
  questions: string[];
  model_answers: string[];
  student_answers: string[];
  tfidf_similarities: number[];
  st_similarities: number[];
  rouge1: number[];
  groq_sims: number[];
  marks: number[];
  total: number;
}

export default function ResultsPage() {
  const [data, setData] = useState<ResultsData | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    let isMounted = true;
    let pollInterval: NodeJS.Timeout;

    const fetchResults = async () => {
      try {
        const response = await fetch("http://localhost:5000/results");
        if (!response.ok) {
          throw new Error("Results not ready");
        }
        const jsonData = await response.json();
        
        if (jsonData && jsonData.questions && jsonData.questions.length > 0) {
          if (isMounted) {
            setData(jsonData);
            setLoading(false);
            if (pollInterval) clearInterval(pollInterval);
          }
        }
      } catch (err) {
        console.log("Waiting for results...", err);
      }
    };

    fetchResults();
    pollInterval = setInterval(fetchResults, 3000);

    return () => {
      isMounted = false;
      if (pollInterval) clearInterval(pollInterval);
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4 animate-in fade-in duration-500">
        <div className="relative flex items-center justify-center mb-8">
          <div className="absolute inset-0 rounded-full blur-xl bg-primary/20 animate-pulse"></div>
          <div className="h-24 w-24 rounded-full border-4 border-primary/20 border-t-primary animate-spin"></div>
          <Loader2 className="absolute h-8 w-8 text-primary animate-pulse" />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight mb-2">Analyzing Answer Script</h2>
        <p className="text-muted-foreground text-center max-w-sm">
          Our AI grading engine is comparing student answers against reference materials and evaluating conceptual similarity. This may take a moment.
        </p>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="container max-w-7xl mx-auto px-4 py-10 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="mb-2 -ml-2 text-muted-foreground hover:text-foreground"
            onClick={() => router.push('/evaluate')}
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to Evaluation
          </Button>
          <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
            Evaluation Results
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Detailed breakdown of the automated assessment.
          </p>
        </div>

        {/* Total Score Card */}
        <Card className="border-primary/20 bg-primary/5 shadow-sm overflow-hidden relative">
          <div className="absolute right-0 top-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
          <CardContent className="p-6 flex items-center gap-6">
            <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Award className="h-8 w-8 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1 uppercase tracking-wider">Total Score</p>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold text-primary tracking-tighter">{data.total}</span>
                <span className="text-xl text-muted-foreground font-medium">marks</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-lg">
              <Target className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Questions Evaluated</p>
              <p className="text-2xl font-semibold">{data.questions.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-indigo-500/10 rounded-lg">
              <BarChart3 className="h-5 w-5 text-indigo-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg. Semantic Sim.</p>
              <p className="text-2xl font-semibold">
                {data.st_similarities.length > 0 
                  ? (data.st_similarities.reduce((a, b) => Number(a) + Number(b), 0) / data.st_similarities.length).toFixed(2) 
                  : 0}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-pink-500/10 rounded-lg">
              <BarChart3 className="h-5 w-5 text-pink-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg. Groq Score</p>
              <p className="text-2xl font-semibold">
                {data.groq_sims.length > 0 
                  ? (data.groq_sims.reduce((a, b) => Number(a) + Number(b), 0) / data.groq_sims.length).toFixed(2) 
                  : 0}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Table */}
      <Card className="overflow-hidden border-border/60 shadow-sm">
        <CardHeader className="bg-muted/20 border-b border-border/40 py-5">
          <CardTitle className="text-xl">Question Breakdown</CardTitle>
          <CardDescription>Comprehensive analysis of each answer with granular similarity metrics.</CardDescription>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase bg-muted/40 text-muted-foreground border-b border-border/60">
              <tr>
                <th className="px-6 py-4 font-semibold">Q.No</th>
                <th className="px-6 py-4 font-semibold w-[25%]">Question</th>
                <th className="px-6 py-4 font-semibold w-[30%]">Student Answer</th>
                <th className="px-4 py-4 font-semibold whitespace-nowrap text-center">TF-IDF</th>
                <th className="px-4 py-4 font-semibold whitespace-nowrap text-center">Semantic (ST)</th>
                <th className="px-4 py-4 font-semibold whitespace-nowrap text-center">Rouge-1</th>
                <th className="px-4 py-4 font-semibold whitespace-nowrap text-center">Groq Sim</th>
                <th className="px-6 py-4 font-semibold whitespace-nowrap text-right text-primary">Marks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {data.questions.map((qn, i) => (
                <tr key={i} className="hover:bg-muted/30 transition-colors group">
                  <td className="px-6 py-5 font-medium text-muted-foreground">{i + 1}</td>
                  <td className="px-6 py-5">
                    <p className="text-foreground/90 font-medium line-clamp-3 group-hover:line-clamp-none transition-all duration-300">{qn}</p>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                      {data.student_answers[i]}
                    </p>
                  </td>
                  <td className="px-4 py-5 text-center font-mono">
                    <span className="inline-flex items-center justify-center bg-blue-500/10 text-blue-600 dark:text-blue-400 py-1 px-2.5 rounded-full text-xs font-medium min-w-[3rem]">
                      {Number(data.tfidf_similarities[i] ?? 0).toFixed(2)}
                    </span>
                  </td>
                  <td className="px-4 py-5 text-center font-mono">
                    <span className="inline-flex items-center justify-center bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 py-1 px-2.5 rounded-full text-xs font-medium min-w-[3rem]">
                      {Number(data.st_similarities[i] ?? 0).toFixed(2)}
                    </span>
                  </td>
                  <td className="px-4 py-5 text-center font-mono">
                    <span className="inline-flex items-center justify-center bg-purple-500/10 text-purple-600 dark:text-purple-400 py-1 px-2.5 rounded-full text-xs font-medium min-w-[3rem]">
                      {Number(data.rouge1[i] ?? 0).toFixed(2)}
                    </span>
                  </td>
                  <td className="px-4 py-5 text-center font-mono">
                    <span className="inline-flex items-center justify-center bg-pink-500/10 text-pink-600 dark:text-pink-400 py-1 px-2.5 rounded-full text-xs font-medium min-w-[3rem]">
                      {Number(data.groq_sims[i] ?? 0).toFixed(2)}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right font-bold text-lg text-primary">
                    <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-primary/10">
                      {data.marks[i]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
