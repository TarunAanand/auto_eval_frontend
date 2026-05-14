import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function AboutPage() {
  return (
    <div className="container max-w-6xl mx-auto px-4 py-12 md:py-24 space-y-20">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <div className="inline-flex items-center rounded-full border px-4 py-1.5 text-sm text-muted-foreground bg-background/60 backdrop-blur">
          GE23621 - Design Thinking and Innovation
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          About AEGS
        </h1>

        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          The <span className="font-semibold text-foreground">Automatic Grading and Evaluation System (AEGS)</span>
          is an AI-assisted academic project developed to modernize and improve
          the evaluation of student answer scripts using intelligent automated
          assessment techniques.
        </p>
      </section>

      {/* Project Information */}
      <section className="grid lg:grid-cols-2 gap-10">
        <Card className="shadow-sm border-border/60">
          <CardHeader>
            <CardTitle>Project Overview</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              AEGS is designed to reduce the manual effort involved in
              evaluating descriptive answer papers while improving grading
              consistency and fairness across students.
            </p>

            <p>
              Traditional paper correction can be repetitive, time-consuming,
              and susceptible to human bias or evaluator fatigue. Our system
              aims to address these challenges by combining modern Natural
              Language Processing (NLP) techniques with AI-based evaluation
              methods.
            </p>

            <p>
              Instead of depending solely on keyword detection, AEGS evaluates
              answers through multiple intelligent scoring mechanisms to better
              understand conceptual correctness and contextual meaning.
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-border/60">
          <CardHeader>
            <CardTitle>Institution & Course</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
            <div>
              <h3 className="font-semibold text-foreground mb-1">
                Course
              </h3>

              <p>GE23621 - Design Thinking and Innovation</p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-1">
                Department
              </h3>

              <p>
                Department of Artificial Intelligence and Machine Learning
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-1">
                Institution
              </h3>

              <p>
                Rajalakshmi Engineering College
                <br />
                Thandalam, Chennai - 602105
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator className="opacity-50" />

      {/* Evaluation Techniques */}
      <section className="space-y-10">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">
            Evaluation Methodology
          </h2>

          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            AEGS combines multiple evaluation techniques to improve scoring
            accuracy and better understand student responses beyond simple word
            matching.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">
                Keyword Matching
              </CardTitle>
            </CardHeader>

            <CardContent className="text-muted-foreground leading-relaxed">
              Identifies important keywords, domain-specific terminology, and
              essential concepts present in the model answer and compares them
              with the student response.
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">
                Semantic Evaluation
              </CardTitle>
            </CardHeader>

            <CardContent className="text-muted-foreground leading-relaxed">
              Uses semantic similarity techniques to analyze the meaning and
              contextual relevance of answers, enabling the system to recognize
              correct responses even when phrased differently.
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">
                AI-Based Assessment
              </CardTitle>
            </CardHeader>

            <CardContent className="text-muted-foreground leading-relaxed">
              Advanced AI models evaluate answer quality, completeness,
              structure, and conceptual understanding to provide more intelligent
              and human-like scoring assistance.
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="opacity-50" />

      {/* Objectives */}
      <section className="space-y-10">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">
            Project Objectives
          </h2>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            The system is designed with the goal of creating a scalable and
            efficient academic evaluation platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="pt-6 text-muted-foreground leading-relaxed">
              • Reduce the time required for evaluating descriptive answer
              papers.
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-muted-foreground leading-relaxed">
              • Improve consistency and fairness in student assessment.
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-muted-foreground leading-relaxed">
              • Minimize human errors caused by repetitive manual correction.
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-muted-foreground leading-relaxed">
              • Explore the use of AI and NLP in educational technology systems.
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-muted-foreground leading-relaxed">
              • Provide scalable automated evaluation for institutions handling
              large numbers of answer scripts.
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-muted-foreground leading-relaxed">
              • Generate reliable marks and performance insights automatically.
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="opacity-50" />

      {/* Team Section */}
      <section className="space-y-10">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">
            Team Members
          </h2>

          <p className="text-muted-foreground text-lg">
            Developed as part of the Design Thinking and Innovation course.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="text-center">
            <CardHeader>
              <CardTitle>Tarun Aanand S G</CardTitle>
            </CardHeader>

            <CardContent className="text-muted-foreground">
              231501172
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <CardTitle>Tanish P S</CardTitle>
            </CardHeader>

            <CardContent className="text-muted-foreground">
              231501170
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <CardTitle>Vijay M</CardTitle>
            </CardHeader>

            <CardContent className="text-muted-foreground">
              231501182
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="opacity-50" />

      {/* References */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">
            References
          </h2>

          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            The development of AEGS was supported by research studies and
            literature in the fields of automated essay scoring, natural
            language processing, and AI-based educational systems.
          </p>
        </div>

        <Card className="shadow-sm">
          <CardContent className="pt-6">
            <ol className="space-y-5 text-muted-foreground leading-relaxed list-decimal pl-5">
              <li>
                D. Ramesh and S. K. Sanampudi,
                “An automated essay scoring systems: A systematic literature
                review,” Artificial Intelligence Review, 2021.
              </li>

              <li>
                M. A. Hussein,
                “Automated essay scoring using natural language processing:
                A literature review,” Journal of Educational Technology, 2019.
              </li>

              <li>
                M. Eguchi,
                “Automated writing evaluation and scoring using NLP and AI,”
                Encyclopedia of Applied Linguistics, 2025.
              </li>

              <li>
                A. Mizumoto,
                “Exploring the potential of AI language models for automated
                essay scoring,” Computers & Education, 2023.
              </li>

              <li>
                A. Ayaan et al.,
                “Automated grading using natural language processing and machine
                learning,” Education and Information Technologies, 2025.
              </li>

              <li>
                J. Sun et al.,
                “A survey of automated essay scoring: Challenges and
                advancements,” Neurocomputing, 2025.
              </li>

              <li>
                J. Osaka et al.,
                “Reliable and efficient automated short-answer scoring using
                deep learning,” Interactive Learning Environments, 2025.
              </li>

              <li>
                A. Faseeh et al.,
                “Hybrid approach to automated essay scoring using deep learning
                models,” Mathematics Journal, 2024.
              </li>

              <li>
                Y. Wang et al.,
                “On the use of BERT for automated essay scoring,” Proceedings
                of NLP Research, 2022.
              </li>

              <li>
                M. Cozma et al.,
                “Automated essay scoring with string kernels and word
                embeddings,” ACL Conference, 2018.
              </li>
            </ol>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
