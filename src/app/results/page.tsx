"use client";

import { useState, useEffect } from "react";
import {
  Loader2, ChevronLeft, BarChart3, Target, Award,
  FileText, CheckCircle2, XCircle, ExternalLink,
  Brain, Zap, GraduationCap, AlertCircle, Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { useRouter } from "next/navigation";

interface ResultsData {
  questions: string[];
  model_answers: string[];
  student_answers: string[];
  tfidf_similarities: number[];
  st_similarities: number[];
  rouge1: number[];
  groq_scores: number[];
  marks: number[];
  total: number;
  difficulty: string;
}

// Helper functions
const calculateGrade = (totalMarks: number, maxMarks: number) => {
  const percentage = (totalMarks / maxMarks) * 100;
  if (percentage >= 90) return { grade: "A+", colorKey: "emerald" };
  if (percentage >= 80) return { grade: "A", colorKey: "green" };
  if (percentage >= 70) return { grade: "B+", colorKey: "teal" };
  if (percentage >= 60) return { grade: "B", colorKey: "blue" };
  if (percentage >= 50) return { grade: "C", colorKey: "yellow" };
  if (percentage >= 40) return { grade: "D", colorKey: "orange" };
  return { grade: "F", colorKey: "red" };
};

const getPassFail = (totalMarks: number, maxMarks: number) => {
  const percentage = (totalMarks / maxMarks) * 100;
  return percentage >= 50;
};

const getDifficultyDisplay = (difficulty: string) => {
  switch (difficulty) {
    case "easy":
      return {
        level: "Easy",
        bgClass: "bg-emerald-500/10",
        textClass: "text-emerald-600",
        iconClass: "text-emerald-500",
        icon: Zap
      };
    case "medium":
      return {
        level: "Medium",
        bgClass: "bg-yellow-500/10",
        textClass: "text-yellow-600",
        iconClass: "text-yellow-500",
        icon: Brain
      };
    case "hard":
      return {
        level: "Hard",
        bgClass: "bg-red-500/10",
        textClass: "text-red-600",
        iconClass: "text-red-500",
        icon: AlertCircle
      };
    default:
      return {
        level: `${difficulty}`,
        bgClass: "bg-gray-500/10",
        textClass: "text-gray-600",
        iconClass: "text-gray-500",
        icon: AlertCircle
      };
  }
};

const getGradeDisplay = (colorKey: string) => {
  const map: Record<string, string> = {
    emerald: "text-emerald-600",
    green: "text-green-600",
    teal: "text-teal-600",
    blue: "text-blue-600",
    yellow: "text-yellow-600",
    orange: "text-orange-600",
    red: "text-red-600",
  };
  return map[colorKey] || "text-gray-600";
};

const formatScore = (score: number) => `${(score * 100).toFixed(0)}%`;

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

  // Compute derived values AFTER data is loaded
  const maxMarksPerQuestion = 10;
  const totalMaxMarks = data.questions.length * maxMarksPerQuestion;
  const avgSemantic = data.st_similarities.reduce((a, b) => a + b, 0) / data.st_similarities.length;
  const gradeInfo = calculateGrade(data.total, totalMaxMarks);
  const gradeTextClass = getGradeDisplay(gradeInfo.colorKey);
  const isPass = getPassFail(data.total, totalMaxMarks);
  const percentage = (data.total / totalMaxMarks) * 100;
  const difficultyDisplay = getDifficultyDisplay(data.difficulty);
  console.log(difficultyDisplay)

  return (
    <div className="container max-w-7xl mx-auto px-4 py-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Navigation and Header */}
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

        {/* Total Score Compact Card */}
        <Card className="border-primary/20 bg-primary/5 shadow-sm overflow-hidden relative min-w-[180px]">
          <div className="absolute right-0 top-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Award className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Total Score</p>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-primary">{data.total}</span>
                <span className="text-sm text-muted-foreground">/{totalMaxMarks}</span>
              </div>
              <Progress value={percentage} className="h-1.5 mt-1 w-24" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stats Row: Difficulty, Grade, Pass/Fail, Questions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Difficulty Card - now uses difficultyDisplay */}
        <Card className="shadow-sm hover:shadow-md transition-all">
          <CardContent className="p-5 flex items-center gap-4">
            <div className={`p-3 rounded-lg ${difficultyDisplay.bgClass}`}>
              <difficultyDisplay.icon className={`h-5 w-5 ${difficultyDisplay.iconClass}`} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Difficulty</p>
              <p className={`text-2xl font-semibold ${difficultyDisplay.textClass}`}>{difficultyDisplay.level}</p>
              <p className="text-xs text-muted-foreground">Based on chosen difficulty</p>
            </div>
          </CardContent>
        </Card>

        {/* Grade Card - fixed Tailwind class */}
        <Card className="shadow-sm hover:shadow-md transition-all">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-indigo-500/10 rounded-lg">
              <GraduationCap className="h-5 w-5 text-indigo-500" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Grade</p>
              <p className={`text-2xl font-bold ${gradeTextClass}`}>{gradeInfo.grade}</p>
              <p className="text-xs text-muted-foreground">{percentage.toFixed(1)}%</p>
            </div>
          </CardContent>
        </Card>

        {/* Pass/Fail Card */}
        <Card className="shadow-sm hover:shadow-md transition-all">
          <CardContent className="p-5 flex items-center gap-4">
            <div className={`p-3 rounded-lg ${isPass ? 'bg-emerald-500/10' : 'bg-red-500/10'}`}>
              {isPass ? <CheckCircle2 className="h-5 w-5 text-emerald-500" /> : <XCircle className="h-5 w-5 text-red-500" />}
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Status</p>
              <p className={`text-2xl font-semibold ${isPass ? 'text-emerald-600' : 'text-red-600'}`}>
                {isPass ? 'Pass' : 'Fail'}
              </p>
              <p className="text-xs text-muted-foreground">{isPass ? 'Above threshold' : 'Below 50%'}</p>
            </div>
          </CardContent>
        </Card>

        {/* Questions Count Card */}
        <Card className="shadow-sm hover:shadow-md transition-all">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-amber-500/10 rounded-lg">
              <Target className="h-5 w-5 text-amber-500" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Questions</p>
              <p className="text-2xl font-semibold">{data.questions.length}</p>
              <p className="text-xs text-muted-foreground">Evaluated</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Table - Simplified View */}
      <Card className="overflow-hidden border-border/60 shadow-sm">
        <CardHeader className="bg-muted/20 border-b border-border/40 py-5">
          <CardTitle className="text-xl">Question Breakdown</CardTitle>
          <CardDescription>Click on &quot;View Details&quot; to see complete answers and similarity metrics.</CardDescription>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase bg-muted/40 text-muted-foreground border-b border-border/60">
              <tr>
                <th className="px-6 py-4 font-semibold w-16">#</th>
                <th className="px-6 py-4 font-semibold">Question & Student Answer</th>
                <th className="px-6 py-4 font-semibold text-center w-24">Marks</th>
                <th className="px-6 py-4 font-semibold text-center w-28">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {data.questions.map((qn, i) => (
                <tr key={i} className="hover:bg-muted/30 transition-colors group">
                  <td className="px-6 py-5 font-medium text-muted-foreground align-top">
                    {i + 1}
                  </td>
                  <td className="px-6 py-5">
                    <div className="space-y-2">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1 font-medium">Question:</p>
                        <p className="text-foreground/90 text-sm leading-relaxed line-clamp-2">
                          {qn}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1 font-medium">Student Answer:</p>
                        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                          {data.student_answers[i] || "No answer provided"}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center align-middle">
                    <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-primary/10 text-primary font-bold text-base">
                      {data.marks[i]}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-center align-middle">
                    <Dialog>
                      <DialogTrigger>
                        <Button variant="outline" size="sm" className="gap-1.5">
                          <ExternalLink className="h-3.5 w-3.5" />
                          View Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="w-6xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="text-xl flex items-center gap-2">
                            <FileText className="h-5 w-5 text-primary" />
                            Question {i + 1} Detailed Analysis
                          </DialogTitle>
                          <DialogDescription>
                            Complete evaluation breakdown including reference answer and similarity metrics.
                          </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-6 mt-4">
                          {/* Question Section */}
                          <div className="space-y-2">
                            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
                              <Badge variant="secondary">Question</Badge>
                            </h4>
                            <p className="text-base leading-relaxed bg-muted/30 p-4 rounded-lg">{qn}</p>
                          </div>

                          {/* Model Answer */}
                          <div className="space-y-2">
                            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
                              <Badge variant="outline" className="border-green-500 text-green-600">Model Answer</Badge>
                            </h4>
                            <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
                              <p className="text-sm leading-relaxed">{data.model_answers[i]}</p>
                            </div>
                          </div>

                          {/* Student Answer */}
                          <div className="space-y-2">
                            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
                              <Badge variant="outline" className="border-blue-500 text-blue-600">Student Answer</Badge>
                            </h4>
                            <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                              <p className="text-sm leading-relaxed">{data.student_answers[i] || "No answer provided"}</p>
                            </div>
                          </div>

                          {/* Metrics Grid */}
                          <div className="space-y-3">
                            <h4 className="text-sm font-semibold">Similarity & Performance Metrics</h4>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                              <Card className="bg-muted/30">
                                <CardContent className="p-3 text-center">
                                  <p className="text-xs text-muted-foreground">TF-IDF</p>
                                  <p className="text-xl font-bold">{formatScore(data.tfidf_similarities[i] ?? 0)}</p>
                                </CardContent>
                              </Card>
                              <Card className="bg-muted/30">
                                <CardContent className="p-3 text-center">
                                  <p className="text-xs text-muted-foreground">ST score</p>
                                  <p className="text-xl font-bold text-indigo-600">{formatScore(data.st_similarities[i] ?? 0)}</p>
                                </CardContent>
                              </Card>
                              <Card className="bg-muted/30">
                                <CardContent className="p-3 text-center">
                                  <p className="text-xs text-muted-foreground">ROUGE1</p>
                                  <p className="text-xl font-bold">{formatScore(data.rouge1[i] ?? 0)}</p>
                                </CardContent>
                              </Card>
                              <Card className="bg-muted/30">
                                <CardContent className="p-3 text-center">
                                  <p className="text-xs text-muted-foreground">Gen AI Score</p>
                                  <p className="text-xl font-bold text-pink-600">{formatScore(data.groq_scores[i]/10)}</p>
                                </CardContent>
                              </Card>
                            </div>
                          </div>

                          {/* Marks & Overall */}
                          <div className="flex items-center justify-between pt-4 border-t">
                            <div className="flex items-center gap-2">
                              <Info className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm text-muted-foreground">Max marks per question: {maxMarksPerQuestion}</span>
                            </div>
                            <div className="flex items-center gap-3 bg-primary/5 px-4 py-2 rounded-full">
                              <span className="text-sm font-medium">Marks Awarded:</span>
                              <span className="text-2xl font-bold text-primary">{data.marks[i]}</span>
                              <span className="text-sm text-muted-foreground">/{maxMarksPerQuestion}</span>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Additional Insights Footer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        <Card className="bg-gradient-to-br from-blue-50/50 to-transparent dark:from-blue-950/10">
          <CardContent className="p-4 flex items-center gap-3">
            <BarChart3 className="h-5 w-5 text-blue-500" />
            <div>
              <p className="text-xs text-muted-foreground">Avg Semantic Similarity</p>
              <p className="text-lg font-semibold">{formatScore(avgSemantic)}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-pink-50/50 to-transparent dark:from-pink-950/10">
          <CardContent className="p-4 flex items-center gap-3">
            <Zap className="h-5 w-5 text-pink-500" />
            <div>
              <p className="text-xs text-muted-foreground">Avg Gen AI Score</p>
              <p className="text-lg font-semibold">
                {formatScore((data.groq_scores.reduce((a, b) => a + b, 0) / data.groq_scores.length) / 10)}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-emerald-50/50 to-transparent dark:from-emerald-950/10">
          <CardContent className="p-4 flex items-center gap-3">
            <Target className="h-5 w-5 text-emerald-500" />
            <div>
              <p className="text-xs text-muted-foreground">Passing Threshold</p>
              <p className="text-lg font-semibold">50% ({(totalMaxMarks / 2).toFixed(0)}/{totalMaxMarks})</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
