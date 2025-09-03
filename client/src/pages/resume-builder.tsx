import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { FileDown, Brain, Loader2, User, Briefcase, GraduationCap, Target, X } from "lucide-react";
import Navigation from "@/components/navigation";
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Resume form schema
const resumeSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phoneNumber: z.string().min(10, "Please enter a valid phone number"),
  careerObjective: z.string().min(20, "Career objective must be at least 20 characters"),
  workExperience: z.string().min(10, "Please provide your work experience"),
  education: z.string().min(10, "Please provide your education background"),
  skills: z.string().min(5, "Please list your skills")
});

type ResumeFormData = z.infer<typeof resumeSchema>;

interface GeneratedResume {
  content: string;
  formattedHtml: string;
}

export default function ResumeBuilder() {
  const [generatedResume, setGeneratedResume] = useState<GeneratedResume | null>(null);
  const [skillTags, setSkillTags] = useState<string[]>([]);
  const [currentSkill, setCurrentSkill] = useState("");
  const { toast } = useToast();
  const { t } = useTranslation();

  const form = useForm<ResumeFormData>({
    resolver: zodResolver(resumeSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
      careerObjective: "",
      workExperience: "",
      education: "",
      skills: ""
    }
  });

  // Generate resume mutation
  const generateResumeMutation = useMutation({
    mutationFn: async (data: ResumeFormData): Promise<GeneratedResume> => {
      const response = await fetch("/api/resume/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          skillTags: skillTags
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || t('resumeBuilder.messages.errorDesc'));
      }

      return response.json();
    },
    onSuccess: (data: GeneratedResume) => {
      setGeneratedResume(data);
      toast({
        title: "Resume Generated Successfully!",
        description: "Your professional resume has been created using AI.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Generation Failed",
        description: error.message || "Failed to generate resume. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleAddSkill = () => {
    if (currentSkill.trim() && !skillTags.includes(currentSkill.trim())) {
      setSkillTags([...skillTags, currentSkill.trim()]);
      setCurrentSkill("");
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkillTags(skillTags.filter(skill => skill !== skillToRemove));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddSkill();
    }
  };

  const onSubmit = (data: ResumeFormData) => {
    // Add skill tags to the skills field
    const enhancedData = {
      ...data,
      skills: skillTags.length > 0 ? skillTags.join(", ") + (data.skills ? ", " + data.skills : "") : data.skills
    };
    generateResumeMutation.mutate(enhancedData);
  };

  const downloadAsPDF = async () => {
    if (!generatedResume) return;

    try {
      const resumeElement = document.getElementById('resume-preview');
      if (!resumeElement) return;

      const canvas = await html2canvas(resumeElement, {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      const fullName = form.getValues("fullName") || "Resume";
      pdf.save(`${fullName.replace(/\s+/g, '_')}_Resume.pdf`);

      toast({
        title: "PDF Downloaded!",
        description: "Your resume has been saved as a PDF file.",
      });
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast({
        title: "Download Failed",
        description: "Failed to generate PDF. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 flex items-center justify-center gap-2">
            <Brain className="w-8 h-8 text-blue-600" />
            AI Resume Builder
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Create a professional resume in minutes using the power of artificial intelligence.
            Just fill in your details and let AI craft the perfect resume for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Resume Form */}
          <Card className="shadow-lg border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center gap-2 justify-center">
                <User className="w-5 h-5 text-blue-600" />
                Your Information
              </CardTitle>
              <CardDescription>
                Fill in your details to generate a professional resume
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Personal Information
                    </h3>
                    
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" data-testid="input-full-name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="john@example.com" data-testid="input-email" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phoneNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="+234 80 1234 5678" data-testid="input-phone" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <Separator />

                  {/* Career Objective */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      Career Objective
                    </h3>
                    
                    <FormField
                      control={form.control}
                      name="careerObjective"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Career Objective</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Describe your career goals and what you aim to achieve..."
                              className="min-h-[100px]"
                              data-testid="textarea-career-objective"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Separator />

                  {/* Work Experience */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                      <Briefcase className="w-4 h-4" />
                      Work Experience
                    </h3>
                    
                    <FormField
                      control={form.control}
                      name="workExperience"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Work Experience</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="List your previous jobs, responsibilities, and achievements..."
                              className="min-h-[120px]"
                              data-testid="textarea-work-experience"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Separator />

                  {/* Education */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                      <GraduationCap className="w-4 h-4" />
                      Education
                    </h3>
                    
                    <FormField
                      control={form.control}
                      name="education"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Education Background</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="List your educational qualifications, degrees, certifications..."
                              className="min-h-[100px]"
                              data-testid="textarea-education"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Separator />

                  {/* Skills */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Skills</h3>
                    
                    {/* Skill Tags */}
                    {skillTags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {skillTags.map((skill, index) => (
                          <Badge 
                            key={index}
                            variant="secondary"
                            className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 flex items-center gap-1"
                          >
                            {skill}
                            <button
                              type="button"
                              onClick={() => handleRemoveSkill(skill)}
                              className="ml-1 hover:bg-blue-200 dark:hover:bg-blue-800 rounded-full p-0.5"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                    )}

                    {/* Add Skills */}
                    <div className="flex gap-2">
                      <Input
                        placeholder="Add a skill (e.g., JavaScript, Python)"
                        value={currentSkill}
                        onChange={(e) => setCurrentSkill(e.target.value)}
                        onKeyPress={handleKeyPress}
                        data-testid="input-add-skill"
                      />
                      <Button 
                        type="button" 
                        onClick={handleAddSkill}
                        variant="outline"
                        data-testid="button-add-skill"
                      >
                        Add
                      </Button>
                    </div>

                    <FormField
                      control={form.control}
                      name="skills"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Additional Skills (Optional)</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Any additional skills, tools, or technologies..."
                              className="min-h-[80px]"
                              data-testid="textarea-additional-skills"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Generate Button */}
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium py-3"
                    disabled={generateResumeMutation.isPending}
                    data-testid="button-generate-resume"
                  >
                    {generateResumeMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Generating Resume...
                      </>
                    ) : (
                      <>
                        <Brain className="w-4 h-4 mr-2" />
                        Generate AI Resume
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Resume Preview */}
          <Card className="shadow-lg border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center gap-2 justify-center">
                <FileDown className="w-5 h-5 text-green-600" />
                Resume Preview
              </CardTitle>
              <CardDescription>
                Your AI-generated professional resume will appear here
              </CardDescription>
            </CardHeader>
            <CardContent>
              {generatedResume ? (
                <div className="space-y-4">
                  {/* Download Button */}
                  <div className="flex justify-end">
                    <Button 
                      onClick={downloadAsPDF}
                      className="bg-green-600 hover:bg-green-700 text-white"
                      data-testid="button-download-pdf"
                    >
                      <FileDown className="w-4 h-4 mr-2" />
                      Download PDF
                    </Button>
                  </div>

                  {/* Resume Content */}
                  <div 
                    id="resume-preview"
                    className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 text-black"
                    style={{ minHeight: '600px' }}
                    dangerouslySetInnerHTML={{ __html: generatedResume.formattedHtml }}
                  />
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                  <Brain className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg font-medium mb-2">No Resume Generated Yet</p>
                  <p>Fill in your information and click "Generate AI Resume" to create your professional resume.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        </div>
      </div>
    </>
  );
}