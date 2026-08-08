import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, ChevronLeft, ChevronRight, Upload } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PROGRAMS, getProgram } from "@/data/site";
import { applicationsStore } from "@/lib/applications";

const STEP_LABELS = [
  "Personal Details",
  "Education",
  "Internship Selection",
  "Resume & Links",
  "Submit",
];

const schemas = [
  z.object({
    fullName: z.string().trim().min(2, "Enter your full name").max(80),
    email: z.string().trim().email("Enter a valid email").max(160),
    phone: z.string().trim().min(8, "Enter a valid phone number").max(20),
  }),
  z.object({
    college: z.string().trim().min(2, "Enter your college or university").max(120),
    degree: z.string().trim().min(2, "Enter your degree or course").max(120),
    gradYear: z.string().regex(/^(19|20)\d{2}$/, "Enter a 4-digit year"),
  }),
  z.object({
    programSlug: z.string().min(1, "Select an internship"),
    level: z.string().min(1, "Select your skill level"),
  }),
  z.object({
    resumeName: z.string().min(1, "Upload your resume"),
    linkedin: z.string().trim().max(200).optional().or(z.literal("")),
    github: z.string().trim().max(200).optional().or(z.literal("")),
  }),
  z.object({
    intro: z.string().trim().min(20, "Tell us at least a couple of sentences").max(600),
    terms: z.literal(true, { errorMap: () => ({ message: "Please accept the terms" }) }),
  }),
];

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  college: string;
  degree: string;
  gradYear: string;
  programSlug: string;
  level: string;
  resumeName: string;
  linkedin: string;
  github: string;
  intro: string;
  terms: boolean;
};

const empty: FormState = {
  fullName: "",
  email: "",
  phone: "",
  college: "",
  degree: "",
  gradYear: "",
  programSlug: "",
  level: "",
  resumeName: "",
  linkedin: "",
  github: "",
  intro: "",
  terms: false,
};

export function ApplicationForm({ preselect }: { preselect?: string }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>({ ...empty, programSlug: preselect ?? "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const validate = () => {
    const result = schemas[step]!.safeParse(form);
    if (result.success) {
      setErrors({});
      return true;
    }
    const next: Record<string, string> = {};
    for (const issue of result.error.issues) next[String(issue.path[0])] = issue.message;
    setErrors(next);
    return false;
  };

  const next = () => {
    if (!validate()) return;
    if (step < STEP_LABELS.length - 1) {
      setStep(step + 1);
      return;
    }
    const program = getProgram(form.programSlug);
    const created = applicationsStore.add({
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      college: form.college,
      degree: form.degree,
      gradYear: form.gradYear,
      programSlug: form.programSlug,
      programName: program?.name ?? "General Program",
      level: form.level,
      resumeName: form.resumeName,
      linkedin: form.linkedin,
      github: form.github,
      intro: form.intro,
    });
    setSubmittedId(created.id);
  };

  if (submittedId) {
    return (
      <div className="rounded-3xl border border-border bg-card p-8 text-center shadow-soft sm:p-12">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="size-8" />
        </span>
        <h3 className="mt-6 text-2xl font-bold">Application Submitted Successfully!</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          Thank you for applying to BlueFinTech. Our team will review your application and contact
          you soon.
        </p>
        <p className="mt-4 text-sm">
          Your application ID: <span className="font-semibold text-primary">{submittedId}</span>
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild className="rounded-full px-6">
            <Link to="/dashboard">Go to Dashboard</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full px-6">
            <Link to="/courses">Browse More Programs</Link>
          </Button>
        </div>
      </div>
    );
  }

  const err = (k: string) =>
    errors[k] ? (
      <p className="mt-1.5 text-xs text-destructive" role="alert">
        {errors[k]}
      </p>
    ) : null;

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-semibold">
          Step {step + 1} of {STEP_LABELS.length} · {STEP_LABELS[step]}
        </p>
        <p className="text-xs text-muted-foreground">
          {Math.round(((step + 1) / STEP_LABELS.length) * 100)}% complete
        </p>
      </div>
      <Progress value={((step + 1) / STEP_LABELS.length) * 100} className="mt-3 h-2" />

      <div className="mt-8 space-y-5">
        {step === 0 && (
          <>
            <div>
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                value={form.fullName}
                onChange={(e) => set("fullName", e.target.value)}
                placeholder="Aarav Sharma"
                className="mt-2"
              />
              {err("fullName")}
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2"
                />
                {err("email")}
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="+91 98765 43210"
                  className="mt-2"
                />
                {err("phone")}
              </div>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <div>
              <Label htmlFor="college">College / University</Label>
              <Input
                id="college"
                value={form.college}
                onChange={(e) => set("college", e.target.value)}
                placeholder="Anna University"
                className="mt-2"
              />
              {err("college")}
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="degree">Degree / Course</Label>
                <Input
                  id="degree"
                  value={form.degree}
                  onChange={(e) => set("degree", e.target.value)}
                  placeholder="B.Tech Computer Science"
                  className="mt-2"
                />
                {err("degree")}
              </div>
              <div>
                <Label htmlFor="gradYear">Graduation Year</Label>
                <Input
                  id="gradYear"
                  inputMode="numeric"
                  value={form.gradYear}
                  onChange={(e) => set("gradYear", e.target.value)}
                  placeholder="2027"
                  className="mt-2"
                />
                {err("gradYear")}
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div>
              <Label htmlFor="program">Select Internship</Label>
              <Select value={form.programSlug} onValueChange={(v) => set("programSlug", v)}>
                <SelectTrigger id="program" className="mt-2">
                  <SelectValue placeholder="Choose a program" />
                </SelectTrigger>
                <SelectContent>
                  {PROGRAMS.map((p) => (
                    <SelectItem key={p.slug} value={p.slug}>
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {err("programSlug")}
            </div>
            <div>
              <Label htmlFor="level">Select Skill Level</Label>
              <Select value={form.level} onValueChange={(v) => set("level", v)}>
                <SelectTrigger id="level" className="mt-2">
                  <SelectValue placeholder="Your current level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Beginner">Beginner — new to this</SelectItem>
                  <SelectItem value="Intermediate">Intermediate — some practice</SelectItem>
                  <SelectItem value="Advanced">Advanced — confident already</SelectItem>
                </SelectContent>
              </Select>
              {err("level")}
            </div>
            {form.programSlug && (
              <p className="rounded-xl bg-accent/60 p-4 text-sm text-accent-foreground">
                {getProgram(form.programSlug)?.short}
              </p>
            )}
          </>
        )}

        {step === 3 && (
          <>
            <div>
              <Label htmlFor="resume">Resume Upload</Label>
              <label
                htmlFor="resume"
                className="mt-2 flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-border bg-background p-5 transition-colors hover:border-primary/50"
              >
                <Upload className="size-5 shrink-0 text-primary" />
                <span className="min-w-0 text-sm text-muted-foreground">
                  {form.resumeName || "Click to upload PDF or DOCX (max 5MB)"}
                </span>
              </label>
              <input
                id="resume"
                type="file"
                accept=".pdf,.doc,.docx"
                className="sr-only"
                onChange={(e) => set("resumeName", e.target.files?.[0]?.name ?? "")}
              />
              {err("resumeName")}
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="linkedin">LinkedIn Profile (optional)</Label>
                <Input
                  id="linkedin"
                  value={form.linkedin}
                  onChange={(e) => set("linkedin", e.target.value)}
                  placeholder="linkedin.com/in/username"
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="github">GitHub Profile (optional)</Label>
                <Input
                  id="github"
                  value={form.github}
                  onChange={(e) => set("github", e.target.value)}
                  placeholder="github.com/username"
                  className="mt-2"
                />
              </div>
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <div>
              <Label htmlFor="intro">Short Introduction</Label>
              <Textarea
                id="intro"
                rows={5}
                value={form.intro}
                onChange={(e) => set("intro", e.target.value)}
                placeholder="Tell us about your background, what you want to learn and why this program."
                className="mt-2"
              />
              {err("intro")}
            </div>
            <div className="rounded-xl border border-border bg-background p-4 text-sm">
              <p className="font-semibold">Review</p>
              <ul className="mt-2 space-y-1 text-muted-foreground">
                <li>{form.fullName} · {form.email}</li>
                <li>{form.college} · {form.degree} · {form.gradYear}</li>
                <li>
                  {getProgram(form.programSlug)?.name} · {form.level}
                </li>
                <li>{form.resumeName}</li>
              </ul>
            </div>
            <div className="flex items-start gap-3">
              <Checkbox
                id="terms"
                checked={form.terms}
                onCheckedChange={(v) => set("terms", v === true)}
                className="mt-0.5"
              />
              <Label htmlFor="terms" className="text-sm font-normal leading-relaxed">
                I agree to the BlueFinTech Terms &amp; Conditions and Privacy Policy.
              </Label>
            </div>
            {err("terms")}
          </>
        )}
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <Button
          variant="ghost"
          className="rounded-full"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
        >
          <ChevronLeft className="size-4" /> Back
        </Button>
        <Button className="rounded-full px-7" onClick={next}>
          {step === STEP_LABELS.length - 1 ? "Submit Application" : "Continue"}
          {step < STEP_LABELS.length - 1 && <ChevronRight className="size-4" />}
        </Button>
      </div>
    </div>
  );
}