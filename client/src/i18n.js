import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Translation resources embedded directly
const resources = {
  en: {
    translation: {
      nav: {
        home: "Home",
        jobs: "Jobs",
        resumeBuilder: "Resume Builder",
        aboutUs: "About Us",
        pricing: "Pricing",
        employers: "Employers",
        jobConnect: "JobConnect"
      },
      home: {
        hero: {
          title: "Find Your Next Opportunity",
          subtitle: "Connect with thousands of opportunities from leading companies to build your career.",
          searchPlaceholder: "Search for jobs...",
          searchButton: "Search Jobs",
          getStarted: "Get Started",
          learnMore: "Learn More"
        },
        features: {
          title: "Why Choose Our Platform?",
          subtitle: "Everything you need to succeed in your career journey.",
          smartMatching: "Smart Matching",
          smartMatchingDesc: "Our AI algorithm matches you with the perfect opportunities based on your skills and preferences.",
          easyApplication: "Easy Application",
          easyApplicationDesc: "Apply to multiple jobs with just one click. Track your applications effortlessly.",
          realTimeUpdates: "Real-time Updates",
          realTimeUpdatesDesc: "Get instant notifications when employers view your profile or respond to your applications."
        },
        stats: {
          jobsPosted: "Active Jobs Listed",
          companiesHiring: "Companies Hiring",
          successfulPlacements: "Successful Placements"
        },
        testimonials: {
          title: "What Our Users Say",
          subtitle: "Hear from job seekers and employers who have found success through our platform."
        },
        cta: {
          title: "Ready to Get Started?",
          subtitle: "Join thousands of professionals who have already found success on our platform.",
          button: "Get Started Today"
        }
      },
      jobs: {
        title: "3 local jobs found",
        showing: "Showing all available local positions",
        filters: "Filters",
        jobType: "Job Type",
        experienceLevel: "Experience Level",
        salaryRange: "Salary Range",
        clearFilters: "Clear Filters",
        fullTime: "Full-time",
        partTime: "Part-time",
        contract: "Contract",
        remote: "Remote",
        entryLevel: "Entry Level",
        midLevel: "Mid Level",
        seniorLevel: "Senior Level",
        applyNow: "Apply Now"
      },
      resumeBuilder: {
        title: "AI Resume Builder",
        subtitle: "Create a professional resume in minutes using the power of artificial intelligence.",
        description: "Just fill in your details and let AI craft the perfect resume for you.",
        yourInformation: "Your Information",
        fillDetails: "Fill in your details to generate a professional resume",
        personalInfo: "Personal Information",
        fullName: "Full Name",
        emailAddress: "Email Address",
        phoneNumber: "Phone Number",
        careerObjective: "Career Objective",
        careerObjectiveText: "Career Objective",
        workExperience: "Work Experience",
        workExperienceText: "Work Experience",
        resumePreview: "Resume Preview",
        previewText: "Your AI-generated professional resume will appear here",
        noResumeGenerated: "No Resume Generated Yet",
        fillInformation: "Fill in your information and click \"Generate AI Resume\" to create your professional resume."
      },
      aboutUs: {
        mission: "What started as a weekend project quickly grew into a mission. We assembled a team of passionate individuals who shared our vision of transforming the employment landscape through technology and genuine care for user experience.",
        journey: "Today, we're proud to serve thousands of job seekers and hundreds of companies, facilitating meaningful career connections every day. Our journey is just beginning, and we're excited to continue building the future of work.",
        teamTitle: "Meet Our Team",
        teamSubtitle: "The passionate individuals working every day to revolutionize how people find careers and companies discover talent.",
        valuesTitle: "Our Values",
        valuesSubtitle: "The principles that guide everything we do at JobConnect.",
        humanCentered: "Human-Centered",
        humanCenteredDesc: "We put people first in everything we design and build, ensuring technology serves humanity, not the other way around.",
        resultsDriven: "Results-Driven", 
        resultsDrivenDesc: "We measure our success by the success of our users - every job match and career advancement drives us forward.",
        authentic: "Authentic",
        authenticDesc: "We believe in transparency, honesty, and building genuine relationships between job seekers and employers.",
        ctaTitle: "Ready to Start Your Journey?",
        ctaSubtitle: "Join thousands of professionals who have already discovered their next opportunity through JobConnect.",
        browseJobs: "Browse Jobs"
      },
      pricing: {
        title: "Choose Your Perfect Plan",
        subtitle: "Whether you're searching for your dream job or looking to hire top talent, we have the right plan to accelerate your success.",
        noSetupFees: "No Setup Fees",
        cancelAnytime: "Cancel Anytime",
        dayGuarantee: "30-Day Guarantee",
        jobSeekers: "Job Seekers",
        employers: "Employers",
        plansForJobSeekers: "Plans for Job Seekers",
        findDreamJob: "Find your dream job with tools designed to accelerate your career growth.",
        free: "Free",
        forever: "Forever",
        getStarted: "Get Started",
        pro: "Pro",
        mostPopular: "Most Popular",
        perMonth: "/per month",
        accelerateJobSearch: "Accelerate your job search with premium features"
      },
      footer: {
        companyDescription: "The leading platform for connecting talent with opportunities. Find your next career move or discover your next hire.",
        forJobSeekers: "For Job Seekers",
        browseJobs: "Browse Jobs",
        dashboard: "Dashboard",
        profile: "Profile",
        careerAdvice: "Career Advice",
        forEmployers: "For Employers",
        postJobs: "Post Jobs",
        findCandidates: "Find Candidates",
        pricing: "Pricing",
        employerResources: "Employer Resources",
        company: "Company",
        aboutUs: "About Us",
        contact: "Contact",
        privacyPolicy: "Privacy Policy",
        termsOfService: "Terms of Service",
        copyright: "© 2024 JobConnect. All rights reserved."
      }
    }
  },
  ja: {
    translation: {
      nav: {
        home: "ホーム",
        jobs: "求人",
        resumeBuilder: "履歴書ビルダー",
        aboutUs: "会社概要",
        pricing: "料金",
        employers: "雇用主",
        jobConnect: "JobConnect"
      },
      home: {
        hero: {
          title: "次の機会を見つけよう",
          subtitle: "一流企業からの何千もの機会とつながり、キャリアを築きましょう。",
          searchPlaceholder: "求人を検索...",
          searchButton: "求人検索",
          getStarted: "始める",
          learnMore: "詳細を見る"
        },
        features: {
          title: "私たちのプラットフォームを選ぶ理由",
          subtitle: "キャリアの旅で成功するために必要なすべて。",
          smartMatching: "スマートマッチング",
          smartMatchingDesc: "私たちのAIアルゴリズムが、あなたのスキルと好みに基づいて完璧な機会をマッチングします。",
          easyApplication: "簡単応募",
          easyApplicationDesc: "ワンクリックで複数の求人に応募。応募状況を簡単に追跡できます。",
          realTimeUpdates: "リアルタイム更新",
          realTimeUpdatesDesc: "雇用主があなたのプロフィールを見たり、応募に返信したりしたときに、即座に通知を受け取れます。"
        },
        stats: {
          jobsPosted: "掲載中の求人",
          companiesHiring: "採用企業数",
          successfulPlacements: "成功した就職"
        },
        testimonials: {
          title: "利用者の声",
          subtitle: "私たちのプラットフォームで成功を見つけた求職者と雇用主の声をお聞きください。"
        },
        cta: {
          title: "始める準備はできましたか？",
          subtitle: "すでに私たちのプラットフォームで成功を見つけた何千人もの専門家に参加しましょう。",
          button: "今すぐ始める"
        }
      },
      jobs: {
        title: "地域の求人3件が見つかりました",
        showing: "利用可能なすべての地域のポジションを表示中",
        filters: "フィルター",
        jobType: "雇用形態",
        experienceLevel: "経験レベル",
        salaryRange: "給与範囲",
        clearFilters: "フィルターをクリア",
        fullTime: "正社員",
        partTime: "パートタイム",
        contract: "契約社員",
        remote: "リモート",
        entryLevel: "エントリーレベル",
        midLevel: "中級レベル",
        seniorLevel: "シニアレベル",
        applyNow: "今すぐ応募"
      },
      resumeBuilder: {
        title: "AI履歴書ビルダー",
        subtitle: "人工知能の力を使って、数分でプロフェッショナルな履歴書を作成しましょう。",
        description: "詳細を記入するだけで、AIが完璧な履歴書を作成します。",
        yourInformation: "あなたの情報",
        fillDetails: "プロフェッショナルな履歴書を生成するために詳細を記入してください",
        personalInfo: "個人情報",
        fullName: "氏名",
        emailAddress: "メールアドレス",
        phoneNumber: "電話番号",
        careerObjective: "キャリア目標",
        careerObjectiveText: "キャリア目標",
        workExperience: "職歴",
        workExperienceText: "職歴",
        resumePreview: "履歴書プレビュー",
        previewText: "AI生成されたプロフェッショナルな履歴書がここに表示されます",
        noResumeGenerated: "履歴書がまだ生成されていません",
        fillInformation: "情報を記入して「AI履歴書を生成」をクリックして、プロフェッショナルな履歴書を作成してください。"
      },
      aboutUs: {
        mission: "週末のプロジェクトとして始まったものが、すぐにミッションに成長しました。私たちは、テクノロジーとユーザーエクスペリエンスへの真の配慮を通じて雇用状況を変革するというビジョンを共有する情熱的な個人のチームを結成しました。",
        journey: "今日、私たちは何千人もの求職者と何百もの企業にサービスを提供し、毎日意味のあるキャリアのつながりを促進していることを誇りに思っています。私たちの旅は始まったばかりで、仕事の未来を築き続けることに興奮しています。",
        teamTitle: "私たちのチーム",
        teamSubtitle: "人々がキャリアを見つけ、企業が才能を発見する方法を革命化するために毎日働いている情熱的な個人たち。",
        valuesTitle: "私たちの価値観",
        valuesSubtitle: "JobConnectで私たちが行うすべてを導く原則。",
        humanCentered: "人間中心",
        humanCenteredDesc: "私たちは設計と構築のすべてにおいて人々を第一に考え、テクノロジーが人類に奉仕し、その逆ではないことを保証します。",
        resultsDriven: "結果重視",
        resultsDrivenDesc: "私たちはユーザーの成功によって自分たちの成功を測ります - すべての仕事のマッチとキャリアの進歩が私たちを前進させます。",
        authentic: "本物",
        authenticDesc: "私たちは透明性、誠実さ、そして求職者と雇用主の間の真の関係の構築を信じています。",
        ctaTitle: "旅を始める準備はできましたか？",
        ctaSubtitle: "JobConnectを通じてすでに次の機会を発見した何千人もの専門家に参加しましょう。",
        browseJobs: "求人を閲覧"
      },
      pricing: {
        title: "完璧なプランを選択",
        subtitle: "夢の仕事を探している場合でも、トップタレントを雇用したい場合でも、成功を加速する適切なプランがあります。",
        noSetupFees: "初期費用なし",
        cancelAnytime: "いつでもキャンセル",
        dayGuarantee: "30日間保証",
        jobSeekers: "求職者",
        employers: "雇用主",
        plansForJobSeekers: "求職者向けプラン",
        findDreamJob: "キャリア成長を加速するツールで夢の仕事を見つけましょう。",
        free: "無料",
        forever: "永続",
        getStarted: "始める",
        pro: "プロ",
        mostPopular: "最も人気",
        perMonth: "/月",
        accelerateJobSearch: "プレミアム機能で求職活動を加速"
      },
      footer: {
        companyDescription: "才能と機会をつなぐ主要なプラットフォーム。次のキャリアムーブを見つけるか、次の採用を発見してください。",
        forJobSeekers: "求職者向け",
        browseJobs: "求人を閲覧",
        dashboard: "ダッシュボード",
        profile: "プロフィール",
        careerAdvice: "キャリアアドバイス",
        forEmployers: "雇用主向け",
        postJobs: "求人投稿",
        findCandidates: "候補者を探す",
        pricing: "料金",
        employerResources: "雇用主リソース",
        company: "会社",
        aboutUs: "会社概要",
        contact: "お問い合わせ",
        privacyPolicy: "プライバシーポリシー",
        termsOfService: "利用規約",
        copyright: "© 2024 JobConnect. 全著作権所有。"
      }
    }
  }
};

// Configure language detector
const detectionOptions = {
  order: ['localStorage', 'navigator'],
  lookupLocalStorage: 'language',
  caches: ['localStorage'],
  excludeCacheFor: ['cimode'],
  checkWhitelist: true
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    detection: detectionOptions,
    fallbackLng: 'en',
    whitelist: ['en', 'ja'],
    debug: false,
    interpolation: {
      escapeValue: false
    },
    react: {
      useSuspense: false
    }
  });

export default i18n;