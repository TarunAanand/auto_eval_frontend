"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Upload, ChevronRight, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function EvaluatePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  // Subject info
  const [subjectName, setSubjectName] = useState("");
  const [course, setCourse] = useState("");
  const [questionPaper, setQuestionPaper] = useState<File | null>(null);

  // Reference materials (up to 5)
  const [referenceMaterials, setReferenceMaterials] = useState([
    { id: 1, file: null as File | null },
  ]);

  // Single student
  const [student, setStudent] = useState({
    name: "",
    regNo: "",
    file: null as File | null,
  });

  // Difficulty selection
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("medium");

  // ----- Reference material handlers -----
  const addReferenceMaterial = () => {
    if (referenceMaterials.length >= 5) return;
    setReferenceMaterials([...referenceMaterials, { id: Date.now(), file: null }]);
  };

  const removeReferenceMaterial = (id: number) => {
    setReferenceMaterials(referenceMaterials.filter((item) => item.id !== id));
  };

  const updateReferenceFile = (id: number, file: File | null) => {
    setReferenceMaterials((prev) =>
      prev.map((item) => (item.id === id ? { ...item, file } : item))
    );
  };

  // ----- Student handler -----
  const updateStudentField = (field: string, value: string | File | null) => {
    setStudent((prev) => ({ ...prev, [field]: value }));
  };

  // ----- JSON payload -----
  // const handleGenerateJSON = () => {
  //   const data = {
  //     subject: {
  //       subjectName,
  //       course,
  //       questionPaper: questionPaper?.name ?? null,
  //       referenceMaterials: referenceMaterials.map((m) => m.file?.name ?? null),
  //     },
  //     student: {
  //       name: student.name,
  //       regNo: student.regNo,
  //       file: student.file?.name ?? null,
  //     },
  //     difficulty,
  //   };
  //   console.log(JSON.stringify(data, null, 2));

  // };


  const handleGenerateJSON = async () => {
    // For file uploads, use FormData instead of JSON
    const formData = new FormData();

    // Add text data
    formData.append('subjectName', subjectName);
    formData.append('course', course);
    formData.append('difficulty', difficulty);
    formData.append('studentName', student.name);
    formData.append('studentRegNo', student.regNo);

    // Add files
    if (questionPaper) {
      formData.append('questionPaper', questionPaper);
    }

    if (student.file) {
      formData.append('studentAnswerScript', student.file);
    }

    // Add reference materials
    referenceMaterials.forEach((material, index) => {
      if (material.file) {
        formData.append(`referenceMaterial_${index}`, material.file);
      }
    });

    try {
      const response = await fetch('http://localhost:5000/api/evaluate', {
        method: 'POST',
        // Don't set Content-Type header - browser will set it with boundary
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log('Success:', result);
    } catch (error) {
      console.error('Error sending data:', error);
    }
  };

  // ----- UI helpers -----
  const renderQuestionPaperUpload = () => (
    <div className="space-y-3">
      <div>
        <Label>Question Paper</Label>
        <p className="text-sm text-muted-foreground">Mandatory • PDF only</p>
      </div>
      {questionPaper ? (
        <div className="flex items-center justify-between border rounded-xl p-4 bg-muted/20">
          <div className="flex items-center gap-3">
            <Upload className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm font-medium">{questionPaper.name}</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setQuestionPaper(null)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div className="border-2 border-dashed rounded-xl p-8 bg-muted/20 hover:bg-muted/40 transition-colors">
          <Input
            type="file"
            accept=".pdf"
            id="question-paper"
            className="hidden"
            onChange={(e) => setQuestionPaper(e.target.files?.[0] ?? null)}
          />
          <Label
            htmlFor="question-paper"
            className="cursor-pointer flex flex-col items-center gap-3"
          >
            <Upload className="h-8 w-8 text-muted-foreground" />
            <div className="text-center">
              <p className="font-medium">Upload Question Paper</p>
              <p className="text-sm text-muted-foreground">
                Only PDF files accepted
              </p>
            </div>
          </Label>
        </div>
      )}
    </div>
  );

  // const renderReferenceMaterialItem = (
  //   item: { id: number; file: File | null },
  //   index: number
  // ) => (
  //   <div key={item.id} className="flex items-center gap-3">
  //     <div className="flex-1 border rounded-xl p-5 bg-muted/20">
  //       {item.file ? (
  //         <div className="flex items-center justify-between">
  //           <span className="text-sm">{item.file.name}</span>
  //           <Button
  //             variant="ghost"
  //             size="icon"
  //             onClick={() => updateReferenceFile(item.id, null)}
  //           >
  //             <X className="h-4 w-4" />
  //           </Button>
  //         </div>
  //       ) : (
  //         <div>
  //           <Label htmlFor={`ref-${item.id}`} className="sr-only">
  //             Reference file {index + 1}
  //           </Label>
  //           <Input
  //             id={`ref-${item.id}`}
  //             type="file"
  //             accept=".pdf"
  //             onChange={(e) =>
  //               updateReferenceFile(item.id, e.target.files?.[0] ?? null)
  //             }
  //           />
  //         </div>
  //       )}
  //     </div>
  //     {index !== 0 && (
  //       <Button
  //         size="icon"
  //         variant="destructive"
  //         onClick={() => removeReferenceMaterial(item.id)}
  //       >
  //         <Trash2 className="h-4 w-4" />
  //       </Button>
  //     )}
  //   </div>
  // );

  const renderStudentFileUpload = () => (
    <div className="space-y-3">
      <Label htmlFor="student-file">Upload Answer Script</Label>
      {student.file ? (
        <div className="flex items-center justify-between border rounded-xl p-4 bg-muted/20">
          <div className="flex items-center gap-3">
            <Upload className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm font-medium">{student.file.name}</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => updateStudentField("file", null)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <Input
          id="student-file"
          type="file"
          accept=".pdf"
          onChange={(e) => updateStudentField("file", e.target.files?.[0] ?? null)}
        />
      )}
    </div>
  );

  // ----- Render -----
  return (
    <div className="container max-w-5xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-10 space-y-3">
        <h1 className="text-4xl font-bold tracking-tight">Start Evaluation Process</h1>
        <p className="text-muted-foreground text-lg">
          Configure the evaluation workflow, upload materials, and automate answer script grading.
        </p>
      </div>

      {/* Stepper */}
      <div className="flex items-center justify-between mb-10">
        {[
          { id: 1, title: "Setup" },
          { id: 2, title: "Student Script" },
          { id: 3, title: "Evaluation" },
        ].map((item, index) => (
          <div key={item.id} className="flex items-center w-full">
            <div className="flex items-center gap-3">
              <div
                className={`h-10 w-10 rounded-full flex items-center justify-center text-sm font-semibold border transition-all ${
                  step >= item.id
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background border-border text-muted-foreground"
                }`}
              >
                {item.id}
              </div>
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-xs text-muted-foreground">Step {item.id}</p>
              </div>
            </div>
            {index !== 2 && (
              <div className="flex-1 px-4">
                <div
                  className={`h-[2px] w-full ${
                    step > item.id ? "bg-primary" : "bg-border"
                  }`}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* STEP 1 – Setup */}
      {step === 1 && (
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle>Evaluation Setup</CardTitle>
            <CardDescription>
              Configure the subject and upload all required materials.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Subject Name */}
            <div className="space-y-3">
              <Label htmlFor="subject-name">Subject Name</Label>
              <Input
                id="subject-name"
                placeholder="Enter subject name"
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
              />
            </div>

            {/* Course */}
            <div className="space-y-3">
              <Label>Course</Label>
              <Select value={course} onValueChange={(value) => setCourse(value ?? "")}>
                <SelectTrigger>
                  <SelectValue placeholder="Select course" />
                </SelectTrigger>
                <SelectContent>
                  {[
                    "Computer Science",
                    "Biology",
                    "Physics",
                    "Chemistry",
                    "Mathematics",
                  ].map((c) => (
                    <SelectItem key={c.toLowerCase()} value={c.toLowerCase()}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Question Paper */}
            {renderQuestionPaperUpload()}

            {/* Reference Material */}
            {/*<div className="space-y-5">
              <div>
                <Label>Reference Material</Label>
                <p className="text-sm text-muted-foreground">
                  Recommended • Add notes, books, or answer keys
                </p>
              </div>
              {referenceMaterials.map((item, index) =>
                renderReferenceMaterialItem(item, index)
              )}
              <Button
                variant="outline"
                onClick={addReferenceMaterial}
                disabled={referenceMaterials.length >= 5}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Material
              </Button>
            </div>*/}

            <Separator />
            <div className="flex justify-end">
              <Button size="lg" onClick={() => setStep(2)}>
                Proceed
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* STEP 2 – Student Script */}
      {step === 2 && (
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle>Student Answer Script</CardTitle>
            <CardDescription>
              Enter student details and upload the answer PDF.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Single student form */}
            <Card className="border border-border/60">
              <CardContent className="pt-6 space-y-5">
                <h3 className="font-semibold text-lg">Student Details</h3>
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="student-name">Student Name</Label>
                    <Input
                      id="student-name"
                      placeholder="Enter student name"
                      value={student.name}
                      onChange={(e) => updateStudentField("name", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="student-reg">Registration Number</Label>
                    <Input
                      id="student-reg"
                      placeholder="Enter registration number"
                      value={student.regNo}
                      onChange={(e) => updateStudentField("regNo", e.target.value)}
                    />
                  </div>
                </div>
                {renderStudentFileUpload()}
              </CardContent>
            </Card>

            <Separator />

            {/* Difficulty Tabs */}
            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-semibold">Evaluation Configuration</h2>
                <p className="text-muted-foreground text-sm">
                  Select how strictly the answer script should be evaluated.
                </p>
              </div>
              <div className="space-y-3">
                <Label>Correction Strictness</Label>
                <div className="flex gap-2">
                  {(["easy", "medium", "hard"] as const).map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setDifficulty(level)}
                      className={`flex-1 py-2 px-4 rounded-lg border text-sm font-medium transition-all ${
                        difficulty === level
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background border-border hover:bg-muted"
                      }`}
                    >
                      {level.charAt(0).toUpperCase() + level.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Separator />
            <div className="flex items-center justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button
                size="lg"
                onClick={() => {
                  setStep(3);
                  handleGenerateJSON();
                }}
              >
                Proceed
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* STEP 3 – Confirmation */}
      {step === 3 && (
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle>Ready for Evaluation</CardTitle>
            <CardDescription>
              All configurations have been completed successfully.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-xl border bg-muted/30 p-6">
              <h3 className="font-semibold mb-3">Generated JSON Payload</h3>
              <Textarea
                className="min-h-[300px] font-mono text-sm"
                readOnly
                value={JSON.stringify(
                  {
                    subject: {
                      subjectName,
                      course,
                      questionPaper: questionPaper?.name ?? null,
                    },
                    referenceMaterials: referenceMaterials.map(
                      (m) => m.file?.name ?? null
                    ),
                    student: {
                      name: student.name,
                      regNo: student.regNo,
                      file: student.file?.name ?? null,
                    },
                    difficulty,
                  },
                  null,
                  2
                )}
              />
            </div>
            <div className="flex items-center justify-between">
              <Button variant="outline" onClick={() => setStep(2)}>
                Back
              </Button>
              <Button size="lg" onClick={() => router.push('/results')}>Start Evaluation</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
