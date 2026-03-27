import { useState, type ChangeEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, FileUp, Linkedin, LockKeyhole, Upload } from "lucide-react";

import { Badge, Button, CardContent, GlassCard, Input } from "@openapply/ui";

import { getSafeRedirectPath } from "@/features/auth/lib/preview-session";
import {
  buildOnboardingPath,
  formatFileSize,
  getImportSourceLabel,
  validateResumeFile,
  type ResumeSelection,
} from "@/features/onboarding/lib/onboarding-draft";
import { useOnboardingDraft } from "@/features/onboarding/lib/use-onboarding-draft";

function ImportStepPage() {
  const { draft, commitDraft } = useOnboardingDraft();
  const navigate = useNavigate();
  const location = useLocation();
  const redirect = getSafeRedirectPath(
    new URLSearchParams(location.search).get("redirect"),
  );
  const [resumeError, setResumeError] = useState<string | null>(null);

  function handleStartLinkedIn() {
    commitDraft((currentDraft) => ({
      ...currentDraft,
      importSource: "linkedin",
      completedAt: null,
      updatedAt: new Date().toISOString(),
    }));

    navigate(buildOnboardingPath("review", redirect));
  }

  function handleResumeSelection(event: ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) {
      setResumeError(null);
      return;
    }

    const validationError = validateResumeFile(selectedFile);

    if (validationError) {
      setResumeError(validationError);
      commitDraft((currentDraft) => ({
        ...currentDraft,
        importSource: null,
        resumeFile: null,
        completedAt: null,
        updatedAt: new Date().toISOString(),
      }));
      return;
    }

    const resumeSelection: ResumeSelection = {
      name: selectedFile.name,
      size: selectedFile.size,
      type: selectedFile.type,
      lastModified: selectedFile.lastModified,
    };

    setResumeError(null);
    commitDraft((currentDraft) => ({
      ...currentDraft,
      importSource: "resume",
      resumeFile: resumeSelection,
      completedAt: null,
      updatedAt: new Date().toISOString(),
    }));
  }

  function handleContinueWithResume() {
    if (!draft.resumeFile) {
      setResumeError("Choose a PDF or DOCX resume before continuing.");
      return;
    }

    navigate(buildOnboardingPath("review", redirect));
  }

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <Badge variant="aiMatch">Step 1 of 3</Badge>
        <h1>Choose how to start your profile foundation.</h1>
        <p className="max-w-2xl text-base text-muted-foreground">
          Pick the source that should anchor your OpenApply workspace first. You
          can come back later and add the other path once live import and upload
          wiring are in place.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <GlassCard>
          <CardContent className="space-y-5 pt-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
              <Linkedin className="h-5 w-5" />
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="statusWarning">Primary path</Badge>
              {draft.importSource === "linkedin" ? (
                <Badge variant="statusNeutral">Selected</Badge>
              ) : null}
            </div>
            <div className="space-y-2">
              <h2>Import your LinkedIn profile</h2>
              <p className="text-sm text-muted-foreground">
                Keep LinkedIn as the main source for headline, work history, and
                skills. In this preview, you will confirm those details
                manually in the next step.
              </p>
            </div>
            <Button onClick={handleStartLinkedIn} variant="glow">
              Use LinkedIn as my source
              <ArrowRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </GlassCard>

        <GlassCard>
          <CardContent className="space-y-5 pt-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
              <FileUp className="h-5 w-5" />
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="statusNeutral">Resume path</Badge>
              {draft.importSource === "resume" ? (
                <Badge variant="statusNeutral">Selected</Badge>
              ) : null}
            </div>
            <div className="space-y-2">
              <h2>Upload your base resume</h2>
              <p className="text-sm text-muted-foreground">
                Choose the resume you want OpenApply to build from once upload
                and parsing are connected. This preview keeps the selection on
                your device only.
              </p>
            </div>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-foreground">
                Resume file
              </span>
              <Input
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                aria-describedby={resumeError ? "resume-file-error" : "resume-file-help"}
                aria-invalid={resumeError ? "true" : "false"}
                onChange={handleResumeSelection}
                type="file"
              />
            </label>

            <p
              className="text-sm text-muted-foreground"
              id={resumeError ? undefined : "resume-file-help"}
            >
              PDF or DOCX only, up to 10 MB.
            </p>

            {draft.resumeFile ? (
              <div className="rounded-2xl border border-white/[0.08] bg-card-inner px-4 py-3 text-sm text-muted-foreground">
                <p className="font-medium text-foreground">
                  {draft.resumeFile.name}
                </p>
                <p>{formatFileSize(draft.resumeFile.size)}</p>
              </div>
            ) : null}

            {resumeError ? (
              <p className="text-sm text-destructive" id="resume-file-error">
                {resumeError}
              </p>
            ) : null}

            <Button
              disabled={!draft.resumeFile}
              onClick={handleContinueWithResume}
              variant="glow"
            >
              Continue with this resume
              <Upload className="h-4 w-4" />
            </Button>
          </CardContent>
        </GlassCard>
      </div>

      <GlassCard>
        <CardContent className="space-y-4 pt-6">
          <div className="flex items-start gap-3">
            <div className="rounded-xl border border-primary/20 bg-primary/10 p-2 text-primary">
              <LockKeyhole className="h-4 w-4" />
            </div>
            <div className="space-y-2">
              <p className="font-medium text-foreground">What this unlocks next</p>
              <p className="text-sm text-muted-foreground">
                The next two steps confirm the profile details and job
                preferences OpenApply should use once saved LinkedIn roles start
                arriving in the workspace.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge variant="statusNeutral">
              {getImportSourceLabel(draft.importSource)}
            </Badge>
            <Badge variant="statusNeutral">Profile review next</Badge>
            <Badge variant="statusNeutral">Preferences after that</Badge>
          </div>
        </CardContent>
      </GlassCard>
    </div>
  );
}

export default ImportStepPage;
