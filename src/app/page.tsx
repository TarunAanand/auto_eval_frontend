import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 py-24 md:py-32 bg-gradient-to-b from-background to-background/80">
        <div className="max-w-5xl space-y-8">
          <div className="inline-flex items-center rounded-full border px-4 py-1.5 text-sm text-muted-foreground bg-background/60 backdrop-blur">
            AI-Powered Automatic Answer Script Evaluation System
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground leading-tight">
            Smarter, Faster & More Consistent
            <span className="block text-primary">
              Answer Script Evaluation
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our platform automates the evaluation of student answer scripts by
            combining <span className="font-medium text-foreground">Keyword Matching</span>,
            <span className="font-medium text-foreground"> Semantic Evaluation Metrics</span>,
            and <span className="font-medium text-foreground">AI-Based Assessment</span>.
            The system compares student responses against a model answer key to
            deliver fair, scalable, and accurate grading assistance for educators.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/evaluate">
              <Button
                size="lg"
                className="h-12 px-8 text-base shadow-md transition-all hover:scale-105"
              >
                Start Evaluation
              </Button>
            </Link>

            <Link href="/about">
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-8 text-base shadow-sm"
              >
                Explore Project
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Separator className="w-1/2 mx-auto opacity-50" />

      {/* Problem Statement */}
      <section className="py-24 px-4 sm:px-6 max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">
              The Problem We Aim to Solve
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed">
              Traditional answer paper correction is time-consuming, repetitive,
              and often affected by evaluator fatigue or subjective bias.
              Educational institutions handling hundreds or thousands of answer
              scripts face major challenges in maintaining consistency,
              transparency, and evaluation speed.
            </p>

            <p className="text-muted-foreground text-lg leading-relaxed">
              Our system addresses these challenges by automating the assessment
              process using intelligent evaluation techniques. Instead of relying
              on a single method, the platform combines multiple scoring
              strategies to better understand both the correctness and quality
              of student responses.
            </p>
          </div>

          <div className="grid gap-6">
            <Card className="bg-card/50 backdrop-blur border-border/50">
              <CardHeader>
                <CardTitle>Challenges in Manual Evaluation</CardTitle>
              </CardHeader>

              <CardContent className="space-y-3 text-muted-foreground">
                <p>• Large volume of answer scripts to evaluate</p>
                <p>• Inconsistent grading between evaluators</p>
                <p>• Difficulty identifying conceptual understanding</p>
                <p>• Increased evaluation time during examinations</p>
                <p>• Human errors caused by fatigue and repetition</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Separator className="w-1/2 mx-auto opacity-50" />

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 max-w-screen-2xl mx-auto w-full">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight mb-4">
            Intelligent Evaluation Techniques
          </h2>

          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            The system combines multiple evaluation methodologies to achieve
            more accurate and balanced grading results compared to traditional
            keyword-only approaches.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="bg-card/50 backdrop-blur border-border/50 shadow-sm transition-all hover:shadow-md hover:border-border">
            <CardHeader>
              <CardTitle>Keyword Matching</CardTitle>

              <CardDescription>
                Detecting important concepts and terminology
              </CardDescription>
            </CardHeader>

            <CardContent className="text-muted-foreground leading-relaxed">
              The system identifies essential keywords, technical terms, and
              important phrases from the answer key to determine whether the
              student has included the core concepts required for the answer.
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur border-border/50 shadow-sm transition-all hover:shadow-md hover:border-border">
            <CardHeader>
              <CardTitle>Semantic Evaluation</CardTitle>

              <CardDescription>
                Understanding meaning beyond exact words
              </CardDescription>
            </CardHeader>

            <CardContent className="text-muted-foreground leading-relaxed">
              Semantic similarity metrics are used to compare the meaning of the
              student answer with the model answer, allowing the system to
              recognize conceptually correct responses even when phrased
              differently.
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur border-border/50 shadow-sm transition-all hover:shadow-md hover:border-border">
            <CardHeader>
              <CardTitle>AI-Based Assessment</CardTitle>

              <CardDescription>
                Context-aware intelligent grading assistance
              </CardDescription>
            </CardHeader>

            <CardContent className="text-muted-foreground leading-relaxed">
              Advanced AI models analyze answer structure, completeness,
              contextual relevance, and conceptual depth to provide more human-like
              evaluation and scoring recommendations.
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="w-1/2 mx-auto opacity-50" />

      {/* Workflow Section */}
      <section className="py-24 px-4 sm:px-6 max-w-6xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">
            How the System Works
          </h2>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A streamlined workflow designed for efficient and scalable answer
            script evaluation.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <Card className="text-center">
            <CardHeader>
              <CardTitle>1. Upload</CardTitle>
            </CardHeader>

            <CardContent className="text-muted-foreground">
              Upload the question paper, answer key, and student answer scripts
              in PDF or text format.
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <CardTitle>2. Extract</CardTitle>
            </CardHeader>

            <CardContent className="text-muted-foreground">
              The system processes and extracts structured text from uploaded
              documents automatically.
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <CardTitle>3. Evaluate</CardTitle>
            </CardHeader>

            <CardContent className="text-muted-foreground">
              Multiple evaluation engines analyze answers using keywords,
              semantic similarity, and AI scoring.
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <CardTitle>4. Generate Results</CardTitle>
            </CardHeader>

            <CardContent className="text-muted-foreground">
              Detailed marks, feedback, and performance insights are generated
              instantly for review.
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="w-1/2 mx-auto opacity-50" />

      {/* Benefits Section */}
      <section className="py-24 px-4 sm:px-6 max-w-6xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">
            Why This System Matters
          </h2>

          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Designed for educational institutions, universities, and online
            learning platforms seeking faster and more reliable evaluation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Reduced Evaluation Time</CardTitle>
            </CardHeader>

            <CardContent className="text-muted-foreground">
              Process large volumes of answer scripts in minutes instead of
              hours.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Fair & Consistent Grading</CardTitle>
            </CardHeader>

            <CardContent className="text-muted-foreground">
              Every student answer is evaluated against the same standardized
              criteria.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Scalable Architecture</CardTitle>
            </CardHeader>

            <CardContent className="text-muted-foreground">
              Suitable for schools, colleges, competitive exams, and e-learning
              systems.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Detailed Performance Insights</CardTitle>
            </CardHeader>

            <CardContent className="text-muted-foreground">
              Generate evaluation reports and identify strengths and weaknesses
              in student responses.
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
