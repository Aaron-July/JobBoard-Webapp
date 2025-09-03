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
        contact: "Contact",
        dashboard: "Dashboard",
        postJob: "Post Job",
        jobConnect: "JobConnect",
        profile: "Profile",
        logout: "Logout",
        signIn: "Sign In",
        signUp: "Sign Up"
      },
      common: {
        loading: "Loading...",
        error: "An error occurred"
      },
      home: {
        heroTitle: "Find Your Next Opportunity",
        heroSubtitle: "Connect with thousands of opportunities from leading companies to build your career.",
        localJobs: "Local Jobs",
        foreignJobs: "Foreign Jobs", 
        stats: {
          activeJobs: "Active Jobs",
          companies: "Companies Hiring"
        },
        features: {
          title: "Why Choose Our Platform?",
          subtitle: "Everything you need to succeed in your career journey.",
          search: {
            title: "Smart Job Search",
            description: "Our AI algorithm matches you with the perfect opportunities based on your skills and preferences."
          },
          ai: {
            title: "AI Resume Builder",
            description: "Create professional resumes in minutes using the power of artificial intelligence."
          },
          tracking: {
            title: "Application Tracking",
            description: "Keep track of all your job applications in one place with real-time updates."
          },
          security: {
            title: "Secure & Private",
            description: "Your data is protected with enterprise-grade security and privacy measures."
          }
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
        title: "Find Your Dream Job",
        subtitle: "Discover opportunities that match your skills and career goals",
        premium: "Premium",
        sortRecent: "Most Recent",
        sortRelevant: "Most Relevant", 
        sortSalaryHigh: "Salary: High to Low",
        sortSalaryLow: "Salary: Low to High",
        subscriptionRequired: "Premium Feature",
        subscriptionRequiredDesc: "This feature requires a premium subscription to access."
      },
      auth: {
        login: {
          title: "Welcome Back",
          subtitle: "Sign in to your account to continue",
          email: "Email Address",
          password: "Password",
          signInButton: "Sign In",
          signUpLink: "Sign Up",
          noAccount: "Don't have an account?",
          success: "Successfully signed in!",
          error: "Invalid email or password"
        },
        signup: {
          title: "Create Your Account",
          subtitle: "Join thousands of professionals finding their dream jobs",
          name: "Full Name",
          email: "Email Address", 
          password: "Password",
          company: "Company Name",
          role: "I am a",
          jobSeeker: "Job Seeker",
          employer: "Employer",
          signUpButton: "Create Account",
          signInLink: "Sign In",
          hasAccount: "Already have an account?",
          success: "Account created successfully!",
          error: "Failed to create account"
        }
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
      },
      aboutUs: {
        title: "About JobConnect",
        subtitle: "Transforming how people find careers and companies discover talent",
        mission: "Our Mission",
        missionText: "What started as a weekend project quickly grew into a mission. We assembled a team of passionate individuals who shared our vision of transforming the employment landscape through technology and genuine care for user experience.",
        story: "Our Story",
        vision: "Our Vision",
        visionText: "Today, we're proud to serve thousands of job seekers and hundreds of companies, facilitating meaningful career connections every day. Our journey is just beginning, and we're excited to continue building the future of work."
      },
      pricing: {
        free: {
          name: "Free",
          price: "$0",
          description: "Perfect for getting started with job searching"
        }
      },
      resumeBuilder: {
        messages: {
          errorDesc: "Failed to generate resume. Please try again."
        }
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
        contact: "お問い合わせ",
        dashboard: "ダッシュボード",
        postJob: "求人投稿",
        jobConnect: "JobConnect",
        profile: "プロフィール",
        logout: "ログアウト",
        signIn: "サインイン",
        signUp: "サインアップ"
      },
      common: {
        loading: "読み込み中...",
        error: "エラーが発生しました"
      },
      home: {
        heroTitle: "次の機会を見つけよう",
        heroSubtitle: "一流企業からの何千もの機会とつながり、キャリアを築きましょう。",
        localJobs: "地域の求人",
        foreignJobs: "海外の求人",
        stats: {
          activeJobs: "掲載中の求人",
          companies: "採用企業数"
        },
        features: {
          title: "私たちのプラットフォームを選ぶ理由",
          subtitle: "キャリアの旅で成功するために必要なすべて。",
          search: {
            title: "スマート求人検索",
            description: "私たちのAIアルゴリズムが、あなたのスキルと好みに基づいて完璧な機会をマッチングします。"
          },
          ai: {
            title: "AI履歴書ビルダー",
            description: "人工知能の力を使って、数分でプロフェッショナルな履歴書を作成しましょう。"
          },
          tracking: {
            title: "応募追跡",
            description: "リアルタイム更新で、すべての求人応募を一箇所で追跡できます。"
          },
          security: {
            title: "安全＆プライベート",
            description: "あなたのデータは企業グレードのセキュリティとプライバシー対策で保護されています。"
          }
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
        title: "理想の仕事を見つけよう",
        subtitle: "あなたのスキルとキャリア目標にマッチする機会を発見しましょう",
        premium: "プレミアム",
        sortRecent: "最新順",
        sortRelevant: "関連性順",
        sortSalaryHigh: "給与: 高い順",
        sortSalaryLow: "給与: 安い順",
        subscriptionRequired: "プレミアム機能",
        subscriptionRequiredDesc: "この機能にアクセスするにはプレミアムサブスクリプションが必要です。"
      },
      auth: {
        login: {
          title: "おかえりなさい",
          subtitle: "アカウントにサインインして続行してください",
          email: "メールアドレス",
          password: "パスワード",
          signInButton: "サインイン",
          signUpLink: "サインアップ",
          noAccount: "アカウントをお持ちでない方",
          success: "正常にサインインしました！",
          error: "メールアドレスまたはパスワードが無効です"
        },
        signup: {
          title: "アカウントを作成",
          subtitle: "理想の仕事を見つける何千人もの専門家に参加しましょう",
          name: "氏名",
          email: "メールアドレス",
          password: "パスワード",
          company: "会社名",
          role: "私は",
          jobSeeker: "求職者",
          employer: "雇用主",
          signUpButton: "アカウント作成",
          signInLink: "サインイン",
          hasAccount: "すでにアカウントをお持ちの方",
          success: "アカウントが正常に作成されました！",
          error: "アカウントの作成に失敗しました"
        }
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
      },
      aboutUs: {
        title: "JobConnectについて",
        subtitle: "人々がキャリアを見つけ、企業が才能を発見する方法を変革する",
        mission: "私たちのミッション",
        missionText: "週末のプロジェクトとして始まったものが、すぐにミッションに成長しました。私たちは、テクノロジーとユーザーエクスペリエンスへの真の配慮を通じて雇用状況を変革するというビジョンを共有する情熱的な個人のチームを結成しました。",
        story: "私たちのストーリー",
        vision: "私たちのビジョン",
        visionText: "今日、私たちは何千人もの求職者と何百もの企業にサービスを提供し、毎日意味のあるキャリアのつながりを促進していることを誇りに思っています。私たちの旅は始まったばかりで、仕事の未来を築き続けることに興奮しています。"
      },
      pricing: {
        free: {
          name: "無料",
          price: "¥0",
          description: "求職活動を始めるのに最適"
        }
      },
      resumeBuilder: {
        messages: {
          errorDesc: "履歴書の生成に失敗しました。もう一度お試しください。"
        }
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