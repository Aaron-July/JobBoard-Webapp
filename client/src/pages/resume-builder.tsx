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
        title: t('resumeBuilder.messages.success'),
        description: t('resumeBuilder.messages.successDesc'),
      });
    },
    onError: (error: any) => {
      toast({
        title: t('resumeBuilder.messages.error'),
        description: error.message || t('resumeBuilder.messages.errorDesc'),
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
        title: t('resumeBuilder.messages.pdfSuccess'),
        description: t('resumeBuilder.messages.pdfSuccessDesc'),
      });
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast({
        title: t('resumeBuilder.messages.pdfError'),
        description: t('resumeBuilder.messages.pdfErrorDesc'),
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
            {t('resumeBuilder.title')}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('resumeBuilder.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Resume Form */}
          <Card className="shadow-lg border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center gap-2 justify-center">
                <User className="w-5 h-5 text-blue-600" />
                {t('resumeBuilder.formTitle')}
              </CardTitle>
              <CardDescription>
                {t('resumeBuilder.formSubtitle')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                      <User className="w-4 h-4" />
                      {t('resumeBuilder.sections.personalInfo')}
                    </h3>
                    
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('resumeBuilder.form.fullName')}</FormLabel>
                          <FormControl>
                            <Input placeholder={t('resumeBuilder.form.fullNamePlaceholder')} data-testid="input-full-name" {...field} />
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
                            <FormLabel>{t('resumeBuilder.form.email')}</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder={t('resumeBuilder.form.emailPlaceholder')} data-testid="input-email" {...field} />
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
                            <FormLabel>{t('resumeBuilder.form.phone')}</FormLabel>
                            <FormControl>
                              <Input placeholder={t('resumeBuilder.form.phonePlaceholder')} data-testid="input-phone" {...field} />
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
                      {t('resumeBuilder.sections.careerObjective')}
                    </h3>
                    
                    <FormField
                      control={form.control}
                      name="careerObjective"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('resumeBuilder.form.careerObjective')}</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder={t('resumeBuilder.form.careerObjectivePlaceholder')}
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
                      {t('resumeBuilder.sections.workExperience')}
                    </h3>
                    
                    <FormField
                      control={form.control}
                      name="workExperience"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('resumeBuilder.form.workExperience')}</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder={t('resumeBuilder.form.workExperiencePlaceholder')}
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
                      {t('resumeBuilder.sections.education')}
                    </h3>
                    
                    <FormField
                      control={form.control}
                      name="education"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('resumeBuilder.form.education')}</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder={t('resumeBuilder.form.educationPlaceholder')}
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
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{t('resumeBuilder.sections.skills')}</h3>
                    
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
                        placeholder={t('resumeBuilder.form.addSkillPlaceholder')}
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
                        {t('resumeBuilder.form.addButton')}
                      </Button>
                    </div>

                    <FormField
                      control={form.control}
                      name="skills"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('resumeBuilder.form.additionalSkills')}</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder={t('resumeBuilder.form.additionalSkillsPlaceholder')}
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
                        {t('resumeBuilder.form.generating')}
                      </>
                    ) : (
                      <>
                        <Brain className="w-4 h-4 mr-2" />
                        {t('resumeBuilder.form.generateButton')}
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
                {t('resumeBuilder.preview.title')}
              </CardTitle>
              <CardDescription>
                {t('resumeBuilder.preview.subtitle')}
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
                      {t('resumeBuilder.preview.downloadPdf')}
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
                  <p className="text-lg font-medium mb-2">{t('resumeBuilder.preview.noResumeTitle')}</p>
                  <p>{t('resumeBuilder.preview.noResumeDesc')}</p>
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