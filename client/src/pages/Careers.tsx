import { useState, useEffect } from 'react';
import Hero from '@/components/Hero';
import JobCard from '@/components/JobCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Download, Upload, Shield, Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

import teamImage from '@assets/generated_images/Kitchen_team_collaboration_841e77b2.png';

interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  jobType: string;
  description: string;
  salary?: string;
  postedDate: Date;
  isOpen: boolean;
}

const ADMIN_PASSWORD = 'admin123'; // todo: remove mock functionality
const STORAGE_KEY = 'himalayan_fusion_jobs';

const sampleJobs: Job[] = [
  {
    id: '1',
    title: 'Head Chef',
    department: 'Kitchen',
    location: 'Samakhusi, Kathmandu',
    jobType: 'Full-time',
    description: "We're seeking an experienced Head Chef with expertise in Himalayan and fusion cuisine. Lead our culinary team in creating innovative dishes that blend traditional flavors with modern techniques. Must have 8+ years of culinary experience, strong leadership skills, and passion for excellence.",
    salary: 'NPR 45,000/month',
    postedDate: new Date('2025-01-10'),
    isOpen: true
  },
  {
    id: '2',
    title: 'Bartender',
    department: 'Bar',
    location: 'Samakhusi, Kathmandu',
    jobType: 'Full-time',
    description: 'Join our bar team and craft signature cocktails using premium spirits and Himalayan-inspired ingredients. Must have mixology experience, knowledge of spirits, and excellent customer service skills. Training provided for signature drinks.',
    salary: 'NPR 56,000/month',
    postedDate: new Date('2025-01-15'),
    isOpen: true
  },
];

export default function Careers() {
  const { toast } = useToast();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDept, setFilterDept] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showJobModal, setShowJobModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [adminPassword, setAdminPassword] = useState('');
  const [editingJob, setEditingJob] = useState<Partial<Job>>({});
  const [isSubmittingApp, setIsSubmittingApp] = useState(false);
  const [applicationForm, setApplicationForm] = useState({
    name: '',
    email: '',
    phone: '',
    coverLetter: ''
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      setJobs(parsed.map((j: any) => ({ ...j, postedDate: new Date(j.postedDate) })));
    } else {
      setJobs(sampleJobs);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleJobs));
    }

    const adminStatus = sessionStorage.getItem('isAdmin');
    if (adminStatus === 'true') {
      setIsAdmin(true);
    }
  }, []);

  const saveJobs = (newJobs: Job[]) => {
    setJobs(newJobs);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newJobs));
  };

  const handleAdminUnlock = () => {
    if (adminPassword === ADMIN_PASSWORD) {
      setIsAdmin(true);
      sessionStorage.setItem('isAdmin', 'true');
      setShowAdminModal(false);
      setAdminPassword('');
      toast({ title: 'Admin mode activated' });
    } else {
      toast({ title: 'Incorrect password', variant: 'destructive' });
    }
  };

  const handleAddJob = () => {
    if (!editingJob.title || !editingJob.department || !editingJob.description) {
      toast({ title: 'Please fill required fields', variant: 'destructive' });
      return;
    }

    const newJob: Job = {
      id: Date.now().toString(),
      title: editingJob.title!,
      department: editingJob.department!,
      location: editingJob.location || 'Samakhusi, Kathmandu',
      jobType: editingJob.jobType || 'Full-time',
      description: editingJob.description!,
      salary: editingJob.salary,
      postedDate: new Date(),
      isOpen: true
    };

    saveJobs([...jobs, newJob]);
    setShowJobModal(false);
    setEditingJob({});
    toast({ title: 'Job posted successfully' });
  };

  const handleEditJob = (job: Job) => {
    setEditingJob(job);
    setShowJobModal(true);
  };

  const handleUpdateJob = () => {
    if (!editingJob.id) return;
    
    const updated = jobs.map(j => 
      j.id === editingJob.id ? { ...j, ...editingJob } as Job : j
    );
    saveJobs(updated);
    setShowJobModal(false);
    setEditingJob({});
    toast({ title: 'Job updated successfully' });
  };

  const handleDeleteJob = (id: string) => {
    if (confirm('Are you sure you want to delete this job posting?')) {
      saveJobs(jobs.filter(j => j.id !== id));
      toast({ title: 'Job deleted' });
    }
  };

  const handleToggleStatus = (id: string) => {
    const updated = jobs.map(j => 
      j.id === id ? { ...j, isOpen: !j.isOpen } : j
    );
    saveJobs(updated);
    toast({ title: 'Job status updated' });
  };

  const handleExportJobs = () => {
    const dataStr = JSON.stringify(jobs, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'himalayan-fusion-jobs.json';
    link.click();
    toast({ title: 'Jobs exported successfully' });
  };

  const handleImportJobs = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        const parsed = imported.map((j: any) => ({ ...j, postedDate: new Date(j.postedDate) }));
        saveJobs(parsed);
        toast({ title: 'Jobs imported successfully' });
      } catch (error) {
        toast({ title: 'Invalid file format', variant: 'destructive' });
      }
    };
    reader.readAsText(file);
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = filterDept === 'all' || job.department === filterDept;
    const matchesType = filterType === 'all' || job.jobType === filterType;
    return matchesSearch && matchesDept && matchesType;
  });

  const departments = Array.from(new Set(jobs.map(j => j.department)));
  const jobTypes = Array.from(new Set(jobs.map(j => j.jobType)));

  return (
    <div className="min-h-screen flex flex-col">
      <Hero
        image={teamImage}
        title="Join Our Team"
        subtitle="Careers"
        description="Be part of a passionate team creating exceptional dining experiences"
        height="min-h-[350px] sm:min-h-[400px] md:min-h-[500px] lg:min-h-[40vh]"
      />

      {isAdmin && (
        <div className="fixed top-20 sm:top-24 right-3 sm:right-4 z-40">
          <Badge className="px-4 py-2 text-sm" data-testid="badge-admin-mode">
            <Shield className="h-4 w-4 mr-2" />
            Admin Mode On
          </Badge>
        </div>
      )}

      <section className="py-12 sm:py-14 md:py-18 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 items-stretch sm:items-center justify-between mb-6 sm:mb-8">
            <div className="flex-1 w-full sm:min-w-[250px] lg:min-w-[300px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
                <Input
                  placeholder="Search job titles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 sm:pl-10 text-sm sm:text-base"
                  data-testid="input-search-jobs"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-3 w-full sm:w-auto">
              <Select value={filterDept} onValueChange={setFilterDept}>
                <SelectTrigger className="w-[150px]" data-testid="select-department">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {departments.map(dept => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-[150px]" data-testid="select-job-type">
                  <SelectValue placeholder="Job Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {jobTypes.map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {!isAdmin && (
                <Button 
                  variant="outline" 
                  onClick={() => setShowAdminModal(true)}
                  data-testid="button-admin-unlock"
                >
                  <Shield className="h-4 w-4 mr-2" />
                  Admin
                </Button>
              )}

              {isAdmin && (
                <>
                  <Button onClick={() => { setEditingJob({}); setShowJobModal(true); }} data-testid="button-add-job">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Job
                  </Button>
                  <Button variant="outline" onClick={handleExportJobs} data-testid="button-export">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                  <Button variant="outline" asChild data-testid="button-import">
                    <label>
                      <Upload className="h-4 w-4 mr-2" />
                      Import
                      <input type="file" accept=".json" onChange={handleImportJobs} className="hidden" />
                    </label>
                  </Button>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
            {filteredJobs.map(job => (
              <JobCard
                key={job.id}
                {...job}
                isAdmin={isAdmin}
                onApply={() => { setSelectedJob(job); setShowApplyModal(true); }}
                onEdit={() => handleEditJob(job)}
                onDelete={() => handleDeleteJob(job.id)}
                onToggleStatus={() => handleToggleStatus(job.id)}
              />
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-12 sm:py-16">
              <p className="text-sm sm:text-base text-muted-foreground">No job postings match your criteria.</p>
            </div>
          )}
        </div>
      </section>

      <Dialog open={showAdminModal} onOpenChange={setShowAdminModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Admin Access</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Password</Label>
              <Input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAdminUnlock()}
                data-testid="input-admin-password"
              />
            </div>
            <Button onClick={handleAdminUnlock} className="w-full" data-testid="button-unlock">
              Unlock Admin Mode
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showApplyModal} onOpenChange={(open) => {
        setShowApplyModal(open);
        if (!open) {
          setApplicationForm({ name: '', email: '', phone: '', coverLetter: '' });
          setResumeFile(null);
        }
      }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Apply for {selectedJob?.title}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Full Name *</Label>
              <Input 
                placeholder="Your name" 
                value={applicationForm.name}
                onChange={(e) => setApplicationForm({ ...applicationForm, name: e.target.value })}
                data-testid="input-applicant-name" 
                required
              />
            </div>
            <div>
              <Label>Email *</Label>
              <Input 
                type="email" 
                placeholder="your.email@example.com" 
                value={applicationForm.email}
                onChange={(e) => setApplicationForm({ ...applicationForm, email: e.target.value })}
                data-testid="input-applicant-email"
                required
              />
            </div>
            <div>
              <Label>Phone *</Label>
              <Input 
                type="tel" 
                placeholder="+977..." 
                value={applicationForm.phone}
                onChange={(e) => setApplicationForm({ ...applicationForm, phone: e.target.value })}
                data-testid="input-applicant-phone"
                required
              />
            </div>
            <div>
              <Label>Resume * (PDF, DOC, or DOCX - Max 10MB)</Label>
              <Input 
                type="file" 
                accept=".pdf,.doc,.docx" 
                onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                data-testid="input-resume"
                required
              />
              {resumeFile && (
                <p className="text-sm text-muted-foreground mt-1">
                  Selected: {resumeFile.name}
                </p>
              )}
            </div>
            <div>
              <Label>Cover Letter</Label>
              <Textarea 
                rows={5} 
                placeholder="Tell us why you're a great fit..." 
                value={applicationForm.coverLetter}
                onChange={(e) => setApplicationForm({ ...applicationForm, coverLetter: e.target.value })}
                data-testid="input-cover-letter"
              />
            </div>
            <Button 
              className="w-full" 
              onClick={async () => {
                if (!applicationForm.name || !applicationForm.email || !applicationForm.phone || !resumeFile) {
                  toast({ 
                    title: 'Missing Required Fields', 
                    description: 'Please fill in all required fields and upload your resume.',
                    variant: 'destructive' 
                  });
                  return;
                }

                setIsSubmittingApp(true);
                
                try {
                  const formData = new FormData();
                  formData.append('name', applicationForm.name);
                  formData.append('email', applicationForm.email);
                  formData.append('phone', applicationForm.phone);
                  formData.append('jobTitle', selectedJob?.title || '');
                  formData.append('coverLetter', applicationForm.coverLetter);
                  formData.append('resume', resumeFile);

                  const response = await fetch('/api/applications', {
                    method: 'POST',
                    body: formData,
                  });

                  if (!response.ok) {
                    throw new Error('Failed to submit application');
                  }

                  toast({ 
                    title: 'Application Submitted!', 
                    description: "We'll review your application and be in touch soon." 
                  });
                  
                  setApplicationForm({ name: '', email: '', phone: '', coverLetter: '' });
                  setResumeFile(null);
                  setShowApplyModal(false);
                } catch (error) {
                  console.error('Failed to submit application:', error);
                  toast({ 
                    title: 'Submission Failed', 
                    description: 'Please try again or contact us directly.',
                    variant: 'destructive' 
                  });
                } finally {
                  setIsSubmittingApp(false);
                }
              }}
              data-testid="button-submit-application"
              disabled={isSubmittingApp}
            >
              {isSubmittingApp ? 'Submitting...' : 'Submit Application'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showJobModal} onOpenChange={setShowJobModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingJob.id ? 'Edit Job' : 'Add New Job'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Job Title *</Label>
              <Input
                value={editingJob.title || ''}
                onChange={(e) => setEditingJob({ ...editingJob, title: e.target.value })}
                data-testid="input-job-title"
              />
            </div>
            <div>
              <Label>Department *</Label>
              <Input
                value={editingJob.department || ''}
                onChange={(e) => setEditingJob({ ...editingJob, department: e.target.value })}
                data-testid="input-job-department"
              />
            </div>
            <div>
              <Label>Location</Label>
              <Input
                value={editingJob.location || 'Samakhusi, Kathmandu'}
                onChange={(e) => setEditingJob({ ...editingJob, location: e.target.value })}
                data-testid="input-job-location"
              />
            </div>
            <div>
              <Label>Job Type</Label>
              <Select 
                value={editingJob.jobType || 'Full-time'} 
                onValueChange={(value) => setEditingJob({ ...editingJob, jobType: value })}
              >
                <SelectTrigger data-testid="select-edit-job-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Full-time">Full-time</SelectItem>
                  <SelectItem value="Part-time">Part-time</SelectItem>
                  <SelectItem value="Contract">Contract</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Salary Range</Label>
              <Input
                value={editingJob.salary || ''}
                onChange={(e) => setEditingJob({ ...editingJob, salary: e.target.value })}
                placeholder="e.g., NPR 50,000 - 70,000/month"
                data-testid="input-job-salary"
              />
            </div>
            <div>
              <Label>Description *</Label>
              <Textarea
                rows={6}
                value={editingJob.description || ''}
                onChange={(e) => setEditingJob({ ...editingJob, description: e.target.value })}
                data-testid="input-job-description"
              />
            </div>
            <Button 
              className="w-full" 
              onClick={editingJob.id ? handleUpdateJob : handleAddJob}
              data-testid="button-save-job"
            >
              {editingJob.id ? 'Update Job' : 'Create Job'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
