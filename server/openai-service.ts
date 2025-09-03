import OpenAI from "openai";

export interface ResumeData {
  fullName: string;
  email: string;
  phoneNumber: string;
  careerObjective: string;
  workExperience: string;
  education: string;
  skills: string;
  skillTags?: string[];
}

export interface GeneratedResume {
  content: string;
  formattedHtml: string;
}

export async function generateResume(data: ResumeData): Promise<GeneratedResume> {
  try {
    // If OpenAI API key is not available, use fallback immediately
    if (!process.env.OPENAI_API_KEY) {
      console.log('OpenAI API key not available, using fallback resume generator');
      return generateFallbackResume(data);
    }

    // Create OpenAI client only when needed
    const openai = new OpenAI({ 
      apiKey: process.env.OPENAI_API_KEY 
    });

    // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: `You are a professional resume writer with expertise in creating compelling, ATS-friendly resumes. 
          Create a professional resume based on the provided information. The resume should be:
          - Well-structured and professional
          - ATS-friendly with clear sections
          - Tailored to highlight the candidate's strengths
          - Include relevant keywords for their field
          - Formatted for readability
          
          Return the response in JSON format with two fields:
          1. "content" - Plain text version of the resume
          2. "formattedHtml" - HTML formatted version with proper styling for web display
          
          For the HTML version, use clean, professional styling with:
          - Clear section headers
          - Consistent formatting
          - Proper spacing and typography
          - Professional color scheme (blacks, grays, and subtle blues)
          - Responsive design elements`
        },
        {
          role: "user",
          content: `Please create a professional resume for:
          
          Name: ${data.fullName}
          Email: ${data.email}
          Phone: ${data.phoneNumber}
          
          Career Objective:
          ${data.careerObjective}
          
          Work Experience:
          ${data.workExperience}
          
          Education:
          ${data.education}
          
          Skills: ${data.skills}${data.skillTags?.length ? '\nAdditional Skills: ' + data.skillTags.join(', ') : ''}
          
          Please make this resume stand out while maintaining professionalism. Focus on achievements and impact where possible.`
        }
      ],
      response_format: { type: "json_object" },
      max_tokens: 2000,
      temperature: 0.7
    });

    const result = JSON.parse(response.choices[0].message.content || '{}');
    
    if (!result.content || !result.formattedHtml) {
      throw new Error("Invalid response format from AI service");
    }

    return {
      content: result.content,
      formattedHtml: result.formattedHtml
    };

  } catch (error) {
    console.error('OpenAI API Error:', error);
    
    // Fallback resume generation
    const fallbackResume = generateFallbackResume(data);
    return fallbackResume;
  }
}

// Fallback resume generator in case OpenAI API fails
function generateFallbackResume(data: ResumeData): GeneratedResume {
  const allSkills = [
    ...(data.skillTags || []),
    ...(data.skills ? data.skills.split(',').map(s => s.trim()) : [])
  ].filter(Boolean).join(', ');

  const content = `
${data.fullName}
${data.email} | ${data.phoneNumber}

CAREER OBJECTIVE
${data.careerObjective}

WORK EXPERIENCE
${data.workExperience}

EDUCATION
${data.education}

SKILLS
${allSkills}
  `.trim();

  const formattedHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; line-height: 1.6; color: #333;">
      <header style="text-align: center; border-bottom: 2px solid #2563eb; padding-bottom: 20px; margin-bottom: 30px;">
        <h1 style="margin: 0; font-size: 2.5em; color: #1e40af; font-weight: bold;">${data.fullName}</h1>
        <p style="margin: 10px 0 0 0; font-size: 1.1em; color: #6b7280;">
          ${data.email} | ${data.phoneNumber}
        </p>
      </header>

      <section style="margin-bottom: 30px;">
        <h2 style="color: #1e40af; font-size: 1.4em; border-bottom: 1px solid #e5e7eb; padding-bottom: 5px; margin-bottom: 15px;">
          CAREER OBJECTIVE
        </h2>
        <p style="margin: 0; text-align: justify;">${data.careerObjective}</p>
      </section>

      <section style="margin-bottom: 30px;">
        <h2 style="color: #1e40af; font-size: 1.4em; border-bottom: 1px solid #e5e7eb; padding-bottom: 5px; margin-bottom: 15px;">
          WORK EXPERIENCE
        </h2>
        <div style="white-space: pre-line;">${data.workExperience}</div>
      </section>

      <section style="margin-bottom: 30px;">
        <h2 style="color: #1e40af; font-size: 1.4em; border-bottom: 1px solid #e5e7eb; padding-bottom: 5px; margin-bottom: 15px;">
          EDUCATION
        </h2>
        <div style="white-space: pre-line;">${data.education}</div>
      </section>

      <section style="margin-bottom: 30px;">
        <h2 style="color: #1e40af; font-size: 1.4em; border-bottom: 1px solid #e5e7eb; padding-bottom: 5px; margin-bottom: 15px;">
          SKILLS
        </h2>
        <p style="margin: 0;">${allSkills}</p>
      </section>
    </div>
  `;

  return { content, formattedHtml };
}