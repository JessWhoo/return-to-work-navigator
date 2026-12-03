import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Upload, Sparkles, Briefcase, MapPin, DollarSign,
  CheckCircle2, FileText, Loader2, ClipboardList
} from 'lucide-react';
import ResumeAnalyzer from '@/components/career/ResumeAnalyzer';
import BrandChoice from '@/components/brand/BrandChoice';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

const MOCK_JOBS = [
  { id: 1, title: 'HR Coordinator', company: 'HealthFirst', location: 'Remote', salary: '$55k–$70k', match: 94, tags: ['Part-Time', 'Flexible', 'Healthcare'] },
  { id: 2, title: 'Patient Advocate', company: 'CareConnect', location: 'Denver, CO', salary: '$50k–$65k', match: 89, tags: ['Cancer-Friendly', 'Hybrid'] },
  { id: 3, title: 'Program Coordinator', company: 'Non-Profit Alliance', location: 'Remote', salary: '$48k–$60k', match: 85, tags: ['Remote', 'Mission-Driven'] },
  { id: 4, title: 'Benefits Specialist', company: 'Acme Corp', location: 'Boulder, CO', salary: '$60k–$75k', match: 78, tags: ['Disability Inclusive', 'Hybrid'] },
];

export default function ApplyIQ() {
  const [activeTab, setActiveTab] = useState('agent');
  const [sharedResumeUrl, setSharedResumeUrl] = useState('');
  const [sharedResumeFile, setSharedResumeFile] = useState(null);
  const [step, setStep] = useState('setup'); // setup | results
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeUrl, setResumeUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [preferences, setPreferences] = useState({
    jobTitle: '',
    location: '',
    jobType: [],
    salary: '',
  });
  const [applications, setApplications] = useState({});
  const [matchedJobs, setMatchedJobs] = useState([]);

  const jobTypes = ['Remote', 'Hybrid', 'In-Person', 'Part-Time', 'Full-Time', 'Flexible Hours'];

  const toggleJobType = (type) => {
    setPreferences(prev => ({
      ...prev,
      jobType: prev.jobType.includes(type)
        ? prev.jobType.filter(t => t !== type)
        : [...prev.jobType, type]
    }));
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setResumeFile(file);
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      setResumeUrl(file_url);
      setSharedResumeUrl(file_url);
      setSharedResumeFile(file);
    } catch (err) {
      setResumeFile(null);
      toast.error('Could not upload resume: ' + (err?.message || 'please try again'));
    } finally {
      setUploading(false);
    }
  };

  const handleFindJobs = async () => {
    setGenerating(true);
    // Simulate AI matching delay
    await new Promise(r => setTimeout(r, 2000));
    setMatchedJobs(MOCK_JOBS);
    setGenerating(false);
    setStep('results');
  };

  const handleApply = async (job) => {
    setApplications(prev => ({ ...prev, [job.id]: 'applying' }));
    await new Promise(r => setTimeout(r, 1500));
    setApplications(prev => ({ ...prev, [job.id]: 'applied' }));
  };

  const statusIcon = (status) => {
    if (status === 'applying') return <Loader2 className="h-4 w-4 animate-spin text-brand-primary" />;
    if (status === 'applied') return <CheckCircle2 className="h-4 w-4 text-brand-primary" />;
    return null;
  };

  const agentContent = step === 'setup' ? (
      <div className="space-y-6 max-w-2xl mx-auto">
        {/* Hero Banner */}
        <div className="nv-card nv-card--muted p-5 sm:p-6">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="h-7 w-7 text-brand-primary" />
            <h2 className="text-2xl font-bold">ApplyIQ</h2>
            <Badge variant="secondary" className="rounded-pill text-xs font-bold">FREE</Badge>
          </div>
          <p className="text-brand-muted-foreground text-sm">
            Your personal AI job application agent. Upload your resume, tell us what you're looking for,
            and our smart AI will match you to the best jobs.
          </p>
        </div>

        {/* Resume Upload */}
        <Card className="">
          <CardHeader className="pb-3">
            <CardTitle className="text-brand-text flex items-center gap-2 text-base">
              <FileText className="h-5 w-5 text-brand-primary" />
              Step 1: Upload Your Resume
            </CardTitle>
          </CardHeader>
          <CardContent>
            <label className="flex min-h-36 flex-col items-center justify-center gap-1 rounded-brand border border-dashed border-brand-primary bg-brand-background p-6 text-center cursor-pointer hover:bg-brand-muted transition-colors">
              <input type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleResumeUpload} />
              {uploading ? (
                <Loader2 className="h-8 w-8 text-brand-primary animate-spin mb-2" />
              ) : resumeFile ? (
                <CheckCircle2 className="h-8 w-8 text-brand-primary mb-2" />
              ) : (
                <Upload className="h-8 w-8 text-brand-muted-foreground mb-2" />
              )}
              <span className="text-sm text-brand-text font-medium">
                {uploading ? 'Uploading...' : resumeFile ? resumeFile.name : 'Click to upload PDF or Word doc'}
              </span>
              {!resumeFile && <span className="text-xs text-brand-muted-foreground mt-1">PDF, DOC, DOCX supported</span>}
            </label>
            <p className="mt-3 text-xs leading-relaxed text-brand-muted-foreground">
              <strong>Before uploading:</strong> Uploaded resumes are currently stored at a public link that anyone with the link can open. Remove unnecessary personal or medical details before uploading. Deleting a saved record does not remove an uploaded file.{' '}
              <Link to="/PrivacySecurity" className="font-semibold text-brand-primary underline underline-offset-2">
                Read our privacy policy
              </Link>
              .
            </p>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card className="">
          <CardHeader className="pb-3">
            <CardTitle className="text-brand-text flex items-center gap-2 text-base">
              <Briefcase className="h-5 w-5 text-brand-primary" />
              Step 2: Job Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-brand-muted-foreground mb-1 block">Job Title / Role</label>
                <Input
                  placeholder="e.g. HR Coordinator, Nurse"
                  value={preferences.jobTitle}
                  onChange={e => setPreferences(p => ({ ...p, jobTitle: e.target.value }))}
                  className="h-11"
                />
              </div>
              <div>
                <label className="text-xs text-brand-muted-foreground mb-1 block">Location</label>
                <Input
                  placeholder="City, State or Remote"
                  value={preferences.location}
                  onChange={e => setPreferences(p => ({ ...p, location: e.target.value }))}
                  className="h-11"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-brand-muted-foreground mb-2 block">Work Style (select all that apply)</label>
              <div className="flex flex-wrap gap-2">
                {jobTypes.map(type => <BrandChoice key={type} selected={preferences.jobType.includes(type)} onClick={() => toggleJobType(type)}>{type}</BrandChoice>)}
              </div>
            </div>
            <div>
              <label className="text-xs text-brand-muted-foreground mb-1 block">Target Salary (optional)</label>
              <Input
                placeholder="e.g. $50,000 – $70,000"
                value={preferences.salary}
                onChange={e => setPreferences(p => ({ ...p, salary: e.target.value }))}
                className="h-11"
              />
            </div>
          </CardContent>
        </Card>

        <Button
          onClick={handleFindJobs}
          disabled={!resumeUrl || !preferences.jobTitle || generating}
          className="min-h-12 w-full !whitespace-normal"
        >
          {generating ? (
            <><Loader2 className="h-5 w-5 animate-spin mr-2" /> Finding your best matches...</>
          ) : (
            <><Sparkles className="h-5 w-5 mr-2" /> Find My Jobs with AI</>
          )}
        </Button>
      </div>
  ) : (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-brand-text flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-brand-primary" />
            Your AI-Matched Jobs
          </h2>
          <p className="text-sm text-brand-muted-foreground">{matchedJobs.length} jobs matched to your profile</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setStep('setup')} className="!whitespace-normal">
          Edit Preferences
        </Button>
      </div>

      <div className="space-y-4">
        {matchedJobs.map(job => (
          <Card key={job.id} className="">
            <CardContent className="p-4">
              <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3 className="font-semibold text-brand-text">{job.title}</h3>
                    <Badge variant="secondary" className="rounded-pill text-xs">
                      {job.match}% match
                    </Badge>
                  </div>
                  <p className="text-sm text-brand-text mb-2">{job.company}</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-brand-muted-foreground mb-3">
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{job.location}</span>
                    <span className="flex items-center gap-1"><DollarSign className="h-3 w-3" />{job.salary}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {job.tags.map(tag => (
                      <span key={tag} className="nv-chip nv-chip--muted">{tag}</span>
                    ))}
                  </div>
                </div>
                <Button
                  size="sm"
                  onClick={() => handleApply(job)}
                  disabled={!!applications[job.id]}
                  variant={applications[job.id] === 'applied' ? 'secondary' : 'default'}
                  className="shrink-0 !whitespace-normal"
                >
                  {statusIcon(applications[job.id])}
                  {!applications[job.id] && 'Apply'}
                  {applications[job.id] === 'applying' && 'Applying...'}
                  {applications[job.id] === 'applied' && 'Applied!'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <p className="text-xs text-brand-muted-foreground">
          Applied to {Object.values(applications).filter(s => s === 'applied').length} of {matchedJobs.length} jobs
        </p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="nv-tabs h-auto">
          <TabsTrigger
            value="agent"
            className="nv-tab !whitespace-normal"
          >
            <Sparkles className="h-4 w-4 mr-2" />
            Job Agent
          </TabsTrigger>
          <TabsTrigger
            value="analyzer"
            className="nv-tab !whitespace-normal"
          >
            <ClipboardList className="h-4 w-4 mr-2" />
            Resume Analyzer
          </TabsTrigger>
        </TabsList>

        <TabsContent value="agent">
          {agentContent}
        </TabsContent>
        <TabsContent value="analyzer">
          <ResumeAnalyzer
            sharedResumeUrl={sharedResumeUrl}
            sharedResumeFile={sharedResumeFile}
            onResumeUploaded={(url, file) => { setSharedResumeUrl(url); setSharedResumeFile(file); }}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}