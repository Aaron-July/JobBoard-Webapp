import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslation } from "react-i18next";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/navigation";
import { 
  Mail, 
  Phone, 
  MapPin,
  Send,
  Clock,
  MessageSquare,
  Building2,
  Zap
} from "lucide-react";

export default function Contact() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Contact form validation schema
  const contactSchema = z.object({
    name: z.string().min(2, t('contact.validation.nameMin')),
    email: z.string().email(t('contact.validation.invalidEmail')),
    subject: z.string().min(5, t('contact.validation.subjectMin')),
    message: z.string().min(10, t('contact.validation.messageMin')),
  });

  type ContactFormData = z.infer<typeof contactSchema>;

  // SEO optimization
  useEffect(() => {
    document.title = "Contact Us - JobConnect | Get in Touch for Support & Inquiries";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Get in touch with JobConnect for support, questions, or partnership opportunities. Our team is here to help job seekers and employers succeed. Contact us today.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Get in touch with JobConnect for support, questions, or partnership opportunities. Our team is here to help job seekers and employers succeed. Contact us today.';
      document.head.appendChild(meta);
    }

    // Add keywords meta tag
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'contact JobConnect, customer support, job search help, employer support, partnership inquiries, technical support');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'keywords';
      meta.content = 'contact JobConnect, customer support, job search help, employer support, partnership inquiries, technical support';
      document.head.appendChild(meta);
    }

    // Cleanup function
    return () => {
      document.title = "JobConnect - Find Your Dream Job or Hire Top Talent";
    };
  }, []);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast({
          title: t('contact.success'),
          description: t('contact.successDesc'),
        });
        form.reset();
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Contact form error:', error);
      toast({
        title: t('contact.error'),
        description: t('contact.errorDesc'),
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: t('contact.emailUs'),
      details: t('contact.emailAddress'),
      description: t('contact.emailDescription'),
    },
    {
      icon: Phone,
      title: t('contact.callUs'),
      details: t('contact.phoneNumber'),
      description: t('contact.phoneDescription'),
    },
    {
      icon: MapPin,
      title: t('contact.visitUs'),
      details: t('contact.address'),
      description: t('contact.addressDescription'),
    },
    {
      icon: Clock,
      title: t('contact.businessHours'),
      details: t('contact.hours'),
      description: t('contact.hoursDescription'),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5"></div>
        <div className="absolute inset-0 bg-dot-pattern opacity-20"></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-6xl font-bold text-foreground mb-6 leading-tight">
            <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              {t('contact.heroTitle')}
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            {t('contact.heroSubtitle')}
          </p>
          
          <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-primary" />
              <span>{t('contact.quickResponse')}</span>
            </div>
            <div className="flex items-center space-x-2">
              <MessageSquare className="w-5 h-5 text-primary" />
              <span>{t('contact.support247')}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Building2 className="w-5 h-5 text-primary" />
              <span>{t('contact.expertTeam')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Form */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">{t('contact.sendMessage')}</h2>
                <p className="text-muted-foreground text-lg">
                  {t('contact.formSubtitle')}
                </p>
              </div>
              
              <Card className="border-border/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Send className="w-5 h-5 text-primary" />
                    <span>{t('contact.contactForm')}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t('contact.fullName')}</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder={t('contact.fullNamePlaceholder')} 
                                  {...field}
                                  data-testid="input-contact-name"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t('contact.emailAddress')}</FormLabel>
                              <FormControl>
                                <Input 
                                  type="email"
                                  placeholder={t('contact.emailPlaceholder')} 
                                  {...field}
                                  data-testid="input-contact-email"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t('contact.subject')}</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder={t('contact.subjectPlaceholder')} 
                                {...field}
                                data-testid="input-contact-subject"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t('contact.message')}</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder={t('contact.messagePlaceholder')}
                                className="min-h-[120px]"
                                {...field}
                                data-testid="textarea-contact-message"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <Button 
                        type="submit" 
                        size="lg"
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                        disabled={isSubmitting}
                        data-testid="button-submit-contact"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 mr-2 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                            {t('contact.sending')}
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            {t('contact.sendButton')}
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">{t('contact.otherWays')}</h2>
                <p className="text-muted-foreground text-lg">
                  {t('contact.otherWaysSubtitle')}
                </p>
              </div>
              
              <div className="grid grid-cols-1 gap-6">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="border-border/50 hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <info.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-semibold text-foreground mb-1">{info.title}</h3>
                          <p className="text-foreground font-medium whitespace-pre-line mb-2">{info.details}</p>
                          <p className="text-muted-foreground text-sm">{info.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              {/* Map Embed */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>{t('contact.findUsHere')}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="w-full h-64 bg-muted/30 rounded-b-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        {t('contact.mapPlaceholder')}
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">
                        {t('contact.mapNote')}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">{t('contact.commonQuestions')}</h2>
            <p className="text-xl text-muted-foreground">
              {t('contact.questionsSubtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">{t('contact.faq.response.question')}</h3>
              <p className="text-muted-foreground">
                {t('contact.faq.response.answer')}
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">{t('contact.faq.support.question')}</h3>
              <p className="text-muted-foreground">
                {t('contact.faq.support.answer')}
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">{t('contact.faq.demo.question')}</h3>
              <p className="text-muted-foreground">
                {t('contact.faq.demo.answer')}
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">{t('contact.faq.partnerships.question')}</h3>
              <p className="text-muted-foreground">
                {t('contact.faq.partnerships.answer')}
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}