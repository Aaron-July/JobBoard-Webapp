import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Define translation resources directly to avoid loading issues
const resources = {
  en: {
    translation: {
      nav: {
        home: "Home",
        jobs: "Browse Jobs",
        resumeBuilder: "Resume Builder",
        aboutUs: "About Us",
        pricing: "Pricing",
        contact: "Contact",
        dashboard: "Dashboard",
        postJob: "Post a Job",
        profile: "Profile",
        signIn: "Sign In",
        signUp: "Sign Up",
        logout: "Logout",
        jobConnect: "JobConnect"
      },
      home: {
        heroTitle: "Find Your Dream Job Today",
        heroSubtitle: "Connect with top employers and discover opportunities that match your skills and ambitions.",
        localJobs: "Local Jobs",
        foreignJobs: "Foreign Jobs",
        featuredJobs: "Featured Jobs",
        recentJobs: "Recent Job Postings",
        viewAllJobs: "View All Jobs",
        searchPlaceholder: "Search jobs, companies, or skills...",
        searchButton: "Search Jobs",
        stats: {
          activeJobs: "Active Jobs",
          companies: "Companies",
          jobSeekers: "Job Seekers",
          successfulPlacements: "Successful Placements"
        },
        features: {
          title: "Why Choose JobConnect?",
          subtitle: "Discover the features that make our platform the preferred choice for job seekers and employers alike.",
          search: {
            title: "Smart Job Search",
            description: "Advanced filters and AI-powered search help you find the perfect job opportunities that match your skills and preferences."
          },
          ai: {
            title: "AI-Powered Recommendations",
            description: "Get personalized job recommendations based on your profile, experience, and career goals using our intelligent matching system."
          },
          tracking: {
            title: "Application Tracking",
            description: "Keep track of all your job applications in one place. Monitor status updates and never miss an opportunity."
          },
          security: {
            title: "Secure & Trusted",
            description: "Your data is protected with enterprise-grade security. All employers are verified to ensure legitimate opportunities."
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
  ng: {
    translation: {
      nav: {
        home: "Home",
        jobs: "Find Work",
        resumeBuilder: "CV Builder",
        aboutUs: "About Us",
        pricing: "How Much",
        contact: "Talk to Us",
        dashboard: "My Space",
        postJob: "Post Work",
        profile: "My Profile",
        signIn: "Enter",
        signUp: "Join Us",
        logout: "Comot",
        jobConnect: "JobConnect"
      },
      home: {
        heroTitle: "Find Your Dream Work Today",
        heroSubtitle: "Connect with top employers and find opportunities wey match your skills and dreams.",
        localJobs: "Local Work",
        foreignJobs: "Foreign Work",
        featuredJobs: "Top Work",
        recentJobs: "New Work",
        viewAllJobs: "See All Work",
        searchPlaceholder: "Search work, company, or skills...",
        searchButton: "Search Work",
        stats: {
          activeJobs: "Active Work",
          companies: "Companies",
          jobSeekers: "People Dey Find Work",
          successfulPlacements: "Success Stories"
        },
        features: {
          title: "Why Choose JobConnect?",
          subtitle: "See the features wey make our platform the best choice for people wey dey find work and employers.",
          search: {
            title: "Smart Work Search",
            description: "Advanced filters and AI-powered search go help you find the perfect work opportunities wey match your skills."
          },
          ai: {
            title: "AI-Powered Recommendations",
            description: "Get personalized work recommendations based on your profile, experience, and career goals using our smart matching system."
          },
          tracking: {
            title: "Application Tracking",
            description: "Keep track of all your work applications for one place. Monitor status updates and no miss any opportunity."
          },
          security: {
            title: "Secure & Trusted",
            description: "Your data dey protected with enterprise-grade security. All employers dey verified to ensure legitimate opportunities."
          }
        },
        testimonials: {
          title: "Wetin Our Users Talk",
          subtitle: "Hear from people wey dey find work and employers wey don find success through our platform."
        },
        cta: {
          title: "Ready to Start?",
          subtitle: "Join thousands of professionals wey don already find success for our platform.",
          button: "Start Today"
        }
      },
      jobs: {
        title: "3 local work found",
        showing: "Showing all available local positions",
        filters: "Filters",
        jobType: "Work Type",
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
        title: "AI CV Builder",
        subtitle: "Create professional CV for minutes using artificial intelligence power.",
        description: "Just fill your details make AI craft the perfect CV for you.",
        yourInformation: "Your Information",
        fillDetails: "Fill your details to generate professional CV",
        personalInfo: "Personal Information",
        fullName: "Full Name",
        emailAddress: "Email Address",
        phoneNumber: "Phone Number",
        careerObjective: "Career Objective",
        careerObjectiveText: "Career Objective",
        workExperience: "Work Experience",
        workExperienceText: "Work Experience",
        resumePreview: "CV Preview",
        previewText: "Your AI-generated professional CV go appear here",
        noResumeGenerated: "No CV Generated Yet",
        fillInformation: "Fill your information and click \"Generate AI CV\" to create your professional CV."
      },
      aboutUs: {
        mission: "Wetin start as weekend project quick grow into mission. We gather team of passionate people wey share our vision to transform employment landscape through technology and genuine care for user experience.",
        journey: "Today, we dey proud to serve thousands of people wey dey find work and hundreds of companies, facilitating meaningful career connections every day. Our journey just dey start, and we dey excited to continue building the future of work.",
        teamTitle: "Meet Our Team",
        teamSubtitle: "The passionate individuals wey dey work every day to revolutionize how people find careers and companies discover talent.",
        valuesTitle: "Our Values",
        valuesSubtitle: "The principles wey guide everything we do for JobConnect.",
        humanCentered: "Human-Centered",
        humanCenteredDesc: "We put people first for everything we design and build, ensuring technology serve humanity, not the other way around.",
        resultsDriven: "Results-Driven",
        resultsDrivenDesc: "We measure our success by the success of our users - every job match and career advancement dey drive us forward.",
        authentic: "Authentic",
        authenticDesc: "We believe for transparency, honesty, and building genuine relationships between job seekers and employers.",
        ctaTitle: "Ready to Start Your Journey?",
        ctaSubtitle: "Join thousands of professionals wey don already discover their next opportunity through JobConnect.",
        browseJobs: "Browse Work"
      },
      pricing: {
        title: "Choose Your Perfect Plan",
        subtitle: "Whether you dey search for your dream work or looking to hire top talent, we get the right plan to accelerate your success.",
        noSetupFees: "No Setup Fees",
        cancelAnytime: "Cancel Anytime",
        dayGuarantee: "30-Day Guarantee",
        jobSeekers: "People Wey Dey Find Work",
        employers: "Employers",
        plansForJobSeekers: "Plans for People Wey Dey Find Work",
        findDreamJob: "Find your dream work with tools designed to accelerate your career growth.",
        free: "Free",
        forever: "Forever",
        getStarted: "Get Started",
        pro: "Pro",
        mostPopular: "Most Popular",
        perMonth: "/per month",
        accelerateJobSearch: "Accelerate your work search with premium features"
      },
      footer: {
        companyDescription: "The leading platform for connecting talent with opportunities. Find your next career move or discover your next hire.",
        forJobSeekers: "For People Wey Dey Find Work",
        browseJobs: "Browse Work",
        dashboard: "My Space",
        profile: "My Profile",
        careerAdvice: "Career Advice",
        forEmployers: "For Employers",
        postJobs: "Post Work",
        findCandidates: "Find Candidates",
        pricing: "How Much",
        employerResources: "Employer Resources",
        company: "Company",
        aboutUs: "About Us",
        contact: "Talk to Us",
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
        jobs: "求人検索",
        resumeBuilder: "履歴書作成",
        aboutUs: "会社概要",
        pricing: "料金プラン",
        contact: "お問い合わせ",
        dashboard: "ダッシュボード",
        postJob: "求人投稿",
        profile: "プロフィール",
        signIn: "ログイン",
        signUp: "会員登録",
        logout: "ログアウト",
        jobConnect: "JobConnect"
      },
      home: {
        heroTitle: "今日、理想の仕事を見つけよう",
        heroSubtitle: "一流の雇用主とつながり、あなたのスキルと野心にマッチする機会を発見しましょう。",
        localJobs: "国内求人",
        foreignJobs: "海外求人",
        featuredJobs: "注目の求人",
        recentJobs: "最新の求人",
        viewAllJobs: "すべての求人を見る",
        searchPlaceholder: "求人、企業、スキルを検索...",
        searchButton: "求人を検索",
        stats: {
          activeJobs: "アクティブ求人数",
          companies: "企業数",
          jobSeekers: "求職者数",
          successfulPlacements: "成功事例数"
        },
        features: {
          title: "なぜJobConnectを選ぶのか？",
          subtitle: "求職者と雇用主の両方から愛される、私たちのプラットフォームの特徴をご紹介します。",
          search: {
            title: "スマート求人検索",
            description: "高度なフィルターとAI搭載検索で、あなたのスキルと好みに完璧にマッチする求人を見つけましょう。"
          },
          ai: {
            title: "AI求人推薦",
            description: "あなたのプロフィール、経験、キャリア目標に基づいて、インテリジェントなマッチングシステムによる個別の求人推薦を受け取りましょう。"
          },
          tracking: {
            title: "応募追跡",
            description: "すべての求人応募を一箇所で管理し、ステータスの更新を監視して機会を逃しません。"
          },
          security: {
            title: "安全で信頼できる",
            description: "あなたのデータは企業レベルのセキュリティで保護されています。すべての雇用主は検証済みで、正当な機会を保証します。"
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
  },
  fr: {
    translation: {
      nav: {
        home: "Accueil",
        jobs: "Parcourir les Emplois",
        resumeBuilder: "Créateur de CV",
        aboutUs: "À Propos",
        pricing: "Tarifs",
        contact: "Contact",
        dashboard: "Tableau de Bord",
        postJob: "Publier un Emploi",
        profile: "Profil",
        signIn: "Se Connecter",
        signUp: "S'Inscrire",
        logout: "Se Déconnecter",
        jobConnect: "JobConnect"
      },
      home: {
        heroTitle: "Trouvez Votre Emploi de Rêve Aujourd'hui",
        heroSubtitle: "Connectez-vous avec les meilleurs employeurs et découvrez des opportunités qui correspondent à vos compétences et ambitions.",
        localJobs: "Emplois Locaux",
        foreignJobs: "Emplois à l'Étranger",
        featuredJobs: "Emplois en Vedette",
        recentJobs: "Offres d'Emploi Récentes",
        viewAllJobs: "Voir Tous les Emplois",
        searchPlaceholder: "Rechercher emplois, entreprises, ou compétences...",
        searchButton: "Rechercher des Emplois",
        stats: {
          activeJobs: "Emplois Actifs",
          companies: "Entreprises",
          jobSeekers: "Chercheurs d'Emploi",
          successfulPlacements: "Placements Réussis"
        },
        features: {
          title: "Pourquoi Choisir JobConnect ?",
          subtitle: "Découvrez les fonctionnalités qui font de notre plateforme le choix privilégié des chercheurs d'emploi et des employeurs.",
          search: {
            title: "Recherche d'Emploi Intelligente",
            description: "Des filtres avancés et une recherche alimentée par l'IA vous aident à trouver les opportunités d'emploi parfaites qui correspondent à vos compétences et préférences."
          },
          ai: {
            title: "Recommandations Alimentées par l'IA",
            description: "Obtenez des recommandations d'emploi personnalisées basées sur votre profil, votre expérience et vos objectifs de carrière grâce à notre système de correspondance intelligent."
          },
          tracking: {
            title: "Suivi des Candidatures",
            description: "Gardez une trace de toutes vos candidatures d'emploi en un seul endroit. Surveillez les mises à jour de statut et ne manquez jamais une opportunité."
          },
          security: {
            title: "Sécurisé et Fiable",
            description: "Vos données sont protégées par une sécurité de niveau entreprise. Tous les employeurs sont vérifiés pour garantir des opportunités légitimes."
          }
        },
        testimonials: {
          title: "Ce que Disent Nos Utilisateurs",
          subtitle: "Écoutez les chercheurs d'emploi et les employeurs qui ont trouvé le succès grâce à notre plateforme."
        },
        cta: {
          title: "Prêt à Commencer ?",
          subtitle: "Rejoignez des milliers de professionnels qui ont déjà trouvé le succès sur notre plateforme.",
          button: "Commencer Aujourd'hui"
        }
      },
      jobs: {
        title: "3 emplois locaux trouvés",
        showing: "Affichage de tous les postes locaux disponibles",
        filters: "Filtres",
        jobType: "Type d'Emploi",
        experienceLevel: "Niveau d'Expérience",
        salaryRange: "Fourchette de Salaire",
        clearFilters: "Effacer les Filtres",
        fullTime: "Temps plein",
        partTime: "Temps partiel",
        contract: "Contrat",
        remote: "Télétravail",
        entryLevel: "Niveau Débutant",
        midLevel: "Niveau Intermédiaire",
        seniorLevel: "Niveau Senior",
        applyNow: "Postuler Maintenant"
      },
      resumeBuilder: {
        title: "Créateur de CV IA",
        subtitle: "Créez un CV professionnel en quelques minutes en utilisant la puissance de l'intelligence artificielle.",
        description: "Il suffit de remplir vos détails et laisser l'IA créer le CV parfait pour vous.",
        yourInformation: "Vos Informations",
        fillDetails: "Remplissez vos détails pour générer un CV professionnel",
        personalInfo: "Informations Personnelles",
        fullName: "Nom Complet",
        emailAddress: "Adresse E-mail",
        phoneNumber: "Numéro de Téléphone",
        careerObjective: "Objectif de Carrière",
        careerObjectiveText: "Objectif de Carrière",
        workExperience: "Expérience Professionnelle",
        workExperienceText: "Expérience Professionnelle",
        resumePreview: "Aperçu du CV",
        previewText: "Votre CV professionnel généré par l'IA apparaîtra ici",
        noResumeGenerated: "Aucun CV Généré",
        fillInformation: "Remplissez vos informations et cliquez sur \"Générer un CV IA\" pour créer votre CV professionnel."
      },
      aboutUs: {
        mission: "Ce qui a commencé comme un projet de week-end s'est rapidement transformé en mission. Nous avons assemblé une équipe d'individus passionnés qui partageaient notre vision de transformer le paysage de l'emploi grâce à la technologie et un véritable souci de l'expérience utilisateur.",
        journey: "Aujourd'hui, nous sommes fiers de servir des milliers de chercheurs d'emploi et des centaines d'entreprises, facilitant des connexions de carrière significatives chaque jour. Notre voyage ne fait que commencer, et nous sommes excités de continuer à construire l'avenir du travail.",
        teamTitle: "Rencontrez Notre Équipe",
        teamSubtitle: "Les individus passionnés qui travaillent chaque jour pour révolutionner la façon dont les gens trouvent des carrières et les entreprises découvrent les talents.",
        valuesTitle: "Nos Valeurs",
        valuesSubtitle: "Les principes qui guident tout ce que nous faisons chez JobConnect.",
        humanCentered: "Centré sur l'Humain",
        humanCenteredDesc: "Nous mettons les gens au premier plan dans tout ce que nous concevons et construisons, en veillant à ce que la technologie serve l'humanité, et non l'inverse.",
        resultsDriven: "Axé sur les Résultats",
        resultsDrivenDesc: "Nous mesurons notre succès par le succès de nos utilisateurs - chaque correspondance d'emploi et avancement de carrière nous pousse vers l'avant.",
        authentic: "Authentique",
        authenticDesc: "Nous croyons en la transparence, l'honnêteté et la construction de relations authentiques entre les chercheurs d'emploi et les employeurs.",
        ctaTitle: "Prêt à Commencer Votre Voyage ?",
        ctaSubtitle: "Rejoignez des milliers de professionnels qui ont déjà découvert leur prochaine opportunité grâce à JobConnect.",
        browseJobs: "Parcourir les Emplois"
      },
      pricing: {
        title: "Choisissez Votre Plan Parfait",
        subtitle: "Que vous recherchiez l'emploi de vos rêves ou souhaitiez embaucher des talents de premier plan, nous avons le bon plan pour accélérer votre succès.",
        noSetupFees: "Pas de Frais d'Installation",
        cancelAnytime: "Annuler à Tout Moment",
        dayGuarantee: "Garantie 30 Jours",
        jobSeekers: "Chercheurs d'Emploi",
        employers: "Employeurs",
        plansForJobSeekers: "Plans pour les Chercheurs d'Emploi",
        findDreamJob: "Trouvez l'emploi de vos rêves avec des outils conçus pour accélérer votre croissance de carrière.",
        free: "Gratuit",
        forever: "Pour Toujours",
        getStarted: "Commencer",
        pro: "Pro",
        mostPopular: "Le Plus Populaire",
        perMonth: "/par mois",
        accelerateJobSearch: "Accélérez votre recherche d'emploi avec des fonctionnalités premium"
      },
      footer: {
        companyDescription: "La plateforme leader pour connecter les talents aux opportunités. Trouvez votre prochain mouvement de carrière ou découvrez votre prochain recrutement.",
        forJobSeekers: "Pour les Chercheurs d'Emploi",
        browseJobs: "Parcourir les Emplois",
        dashboard: "Tableau de Bord",
        profile: "Profil",
        careerAdvice: "Conseils de Carrière",
        forEmployers: "Pour les Employeurs",
        postJobs: "Publier des Emplois",
        findCandidates: "Trouver des Candidats",
        pricing: "Tarifs",
        employerResources: "Ressources Employeur",
        company: "Entreprise",
        aboutUs: "À Propos",
        contact: "Contact",
        privacyPolicy: "Politique de Confidentialité",
        termsOfService: "Conditions d'Utilisation",
        copyright: "© 2024 JobConnect. Tous droits réservés."
      }
    }
  },
  es: {
    translation: {
      nav: {
        home: "Inicio",
        jobs: "Buscar Empleos",
        resumeBuilder: "Creador de CV",
        aboutUs: "Acerca de",
        pricing: "Precios",
        contact: "Contacto",
        dashboard: "Panel",
        postJob: "Publicar Empleo",
        profile: "Perfil",
        signIn: "Iniciar Sesión",
        signUp: "Registrarse",
        logout: "Cerrar Sesión",
        jobConnect: "JobConnect"
      },
      home: {
        heroTitle: "Encuentra tu Trabajo Soñado Hoy",
        heroSubtitle: "Conéctate con los mejores empleadores y descubre oportunidades que coincidan con tus habilidades y ambiciones.",
        localJobs: "Empleos Locales",
        foreignJobs: "Empleos en el Extranjero",
        featuredJobs: "Empleos Destacados",
        recentJobs: "Ofertas de Empleo Recientes",
        viewAllJobs: "Ver Todos los Empleos",
        searchPlaceholder: "Buscar empleos, empresas, o habilidades...",
        searchButton: "Buscar Empleos",
        stats: {
          activeJobs: "Empleos Activos",
          companies: "Empresas",
          jobSeekers: "Buscadores de Empleo",
          successfulPlacements: "Colocaciones Exitosas"
        },
        features: {
          title: "¿Por Qué Elegir JobConnect?",
          subtitle: "Descubre las características que hacen de nuestra plataforma la opción preferida tanto para buscadores de empleo como para empleadores.",
          search: {
            title: "Búsqueda Inteligente de Empleos",
            description: "Filtros avanzados y búsqueda potenciada por IA te ayudan a encontrar las oportunidades de empleo perfectas que coincidan con tus habilidades y preferencias."
          },
          ai: {
            title: "Recomendaciones Potenciadas por IA",
            description: "Obtén recomendaciones personalizadas de empleos basadas en tu perfil, experiencia y objetivos profesionales usando nuestro sistema inteligente de emparejamiento."
          },
          tracking: {
            title: "Seguimiento de Aplicaciones",
            description: "Mantén un registro de todas tus aplicaciones de empleo en un solo lugar. Monitorea actualizaciones de estado y nunca pierdas una oportunidad."
          },
          security: {
            title: "Seguro y Confiable",
            description: "Tus datos están protegidos con seguridad de nivel empresarial. Todos los empleadores están verificados para asegurar oportunidades legítimas."
          }
        },
        testimonials: {
          title: "Lo que Dicen Nuestros Usuarios",
          subtitle: "Escucha a buscadores de empleo y empleadores que han encontrado éxito a través de nuestra plataforma."
        },
        cta: {
          title: "¿Listo para Empezar?",
          subtitle: "Únete a miles de profesionales que ya han encontrado éxito en nuestra plataforma.",
          button: "Empezar Hoy"
        }
      },
      jobs: {
        title: "3 empleos locales encontrados",
        showing: "Mostrando todas las posiciones locales disponibles",
        filters: "Filtros",
        jobType: "Tipo de Empleo",
        experienceLevel: "Nivel de Experiencia",
        salaryRange: "Rango Salarial",
        clearFilters: "Limpiar Filtros",
        fullTime: "Tiempo completo",
        partTime: "Tiempo parcial",
        contract: "Contrato",
        remote: "Remoto",
        entryLevel: "Nivel Inicial",
        midLevel: "Nivel Intermedio",
        seniorLevel: "Nivel Senior",
        applyNow: "Aplicar Ahora"
      },
      resumeBuilder: {
        title: "Creador de CV con IA",
        subtitle: "Crea un currículum profesional en minutos usando el poder de la inteligencia artificial.",
        description: "Solo completa tus detalles y deja que la IA cree el currículum perfecto para ti.",
        yourInformation: "Tu Información",
        fillDetails: "Completa tus detalles para generar un currículum profesional",
        personalInfo: "Información Personal",
        fullName: "Nombre Completo",
        emailAddress: "Dirección de Correo",
        phoneNumber: "Número de Teléfono",
        careerObjective: "Objetivo Profesional",
        careerObjectiveText: "Objetivo Profesional",
        workExperience: "Experiencia Laboral",
        workExperienceText: "Experiencia Laboral",
        resumePreview: "Vista Previa del CV",
        previewText: "Tu currículum profesional generado por IA aparecerá aquí",
        noResumeGenerated: "Aún No Se Ha Generado CV",
        fillInformation: "Completa tu información y haz clic en \"Generar CV con IA\" para crear tu currículum profesional."
      },
      aboutUs: {
        mission: "Lo que comenzó como un proyecto de fin de semana rápidamente se convirtió en una misión. Reunimos un equipo de individuos apasionados que compartían nuestra visión de transformar el panorama laboral a través de la tecnología y el cuidado genuino por la experiencia del usuario.",
        journey: "Hoy, estamos orgullosos de servir a miles de buscadores de empleo y cientos de empresas, facilitando conexiones profesionales significativas cada día. Nuestro viaje apenas comienza, y estamos emocionados de continuar construyendo el futuro del trabajo.",
        teamTitle: "Conoce Nuestro Equipo",
        teamSubtitle: "Los individuos apasionados que trabajan cada día para revolucionar cómo las personas encuentran carreras y las empresas descubren talento.",
        valuesTitle: "Nuestros Valores",
        valuesSubtitle: "Los principios que guían todo lo que hacemos en JobConnect.",
        humanCentered: "Centrado en el Humano",
        humanCenteredDesc: "Ponemos a las personas primero en todo lo que diseñamos y construimos, asegurando que la tecnología sirva a la humanidad, no al revés.",
        resultsDriven: "Orientado a Resultados",
        resultsDrivenDesc: "Medimos nuestro éxito por el éxito de nuestros usuarios - cada coincidencia de trabajo y avance profesional nos impulsa hacia adelante.",
        authentic: "Auténtico",
        authenticDesc: "Creemos en la transparencia, honestidad y construir relaciones genuinas entre buscadores de empleo y empleadores.",
        ctaTitle: "¿Listo para Comenzar tu Viaje?",
        ctaSubtitle: "Únete a miles de profesionales que ya han descubierto su próxima oportunidad a través de JobConnect.",
        browseJobs: "Explorar Empleos"
      },
      pricing: {
        title: "Elige tu Plan Perfecto",
        subtitle: "Ya sea que busques el trabajo de tus sueños o quieras contratar talento excepcional, tenemos el plan correcto para acelerar tu éxito.",
        noSetupFees: "Sin Tarifas de Instalación",
        cancelAnytime: "Cancelar en Cualquier Momento",
        dayGuarantee: "Garantía de 30 Días",
        jobSeekers: "Buscadores de Empleo",
        employers: "Empleadores",
        plansForJobSeekers: "Planes para Buscadores de Empleo",
        findDreamJob: "Encuentra el trabajo de tus sueños con herramientas diseñadas para acelerar tu crecimiento profesional.",
        free: "Gratis",
        forever: "Para Siempre",
        getStarted: "Comenzar",
        pro: "Pro",
        mostPopular: "Más Popular",
        perMonth: "/por mes",
        accelerateJobSearch: "Acelera tu búsqueda de empleo con características premium"
      },
      footer: {
        companyDescription: "La plataforma líder para conectar talento con oportunidades. Encuentra tu próximo movimiento profesional o descubre tu próxima contratación.",
        forJobSeekers: "Para Buscadores de Empleo",
        browseJobs: "Explorar Empleos",
        dashboard: "Panel",
        profile: "Perfil",
        careerAdvice: "Consejos Profesionales",
        forEmployers: "Para Empleadores",
        postJobs: "Publicar Empleos",
        findCandidates: "Encontrar Candidatos",
        pricing: "Precios",
        employerResources: "Recursos para Empleadores",
        company: "Empresa",
        aboutUs: "Acerca de",
        contact: "Contacto",
        privacyPolicy: "Política de Privacidad",
        termsOfService: "Términos de Servicio",
        copyright: "© 2024 JobConnect. Todos los derechos reservados."
      }
    }
  },
  ar: {
    translation: {
      nav: {
        home: "الرئيسية",
        jobs: "تصفح الوظائف",
        resumeBuilder: "منشئ السيرة الذاتية",
        aboutUs: "من نحن",
        pricing: "الأسعار",
        contact: "اتصل بنا",
        dashboard: "لوحة التحكم",
        postJob: "انشر وظيفة",
        profile: "الملف الشخصي",
        signIn: "تسجيل الدخول",
        signUp: "إنشاء حساب",
        logout: "تسجيل الخروج",
        jobConnect: "JobConnect"
      },
      home: {
        heroTitle: "اعثر على وظيفة أحلامك اليوم",
        heroSubtitle: "تواصل مع كبار أصحاب العمل واكتشف الفرص التي تتناسب مع مهاراتك وطموحاتك.",
        localJobs: "الوظائف المحلية",
        foreignJobs: "الوظائف الخارجية",
        featuredJobs: "الوظائف المميزة",
        recentJobs: "أحدث الوظائف",
        viewAllJobs: "عرض جميع الوظائف",
        searchPlaceholder: "ابحث عن وظائف أو شركات أو مهارات...",
        searchButton: "البحث عن وظائف",
        stats: {
          activeJobs: "الوظائف النشطة",
          companies: "الشركات",
          jobSeekers: "الباحثين عن عمل",
          successfulPlacements: "التوظيفات الناجحة"
        },
        features: {
          title: "لماذا تختار JobConnect؟",
          subtitle: "اكتشف المميزات التي تجعل منصتنا الخيار المفضل لكل من الباحثين عن عمل وأصحاب العمل.",
          search: {
            title: "البحث الذكي عن الوظائف",
            description: "المرشحات المتقدمة والبحث المدعوم بالذكاء الاصطناعي يساعدانك في العثور على فرص العمل المثالية التي تتناسب مع مهاراتك وتفضيلاتك."
          },
          ai: {
            title: "التوصيات المدعومة بالذكاء الاصطناعي",
            description: "احصل على توصيات وظائف مخصصة بناءً على ملفك الشخصي وخبرتك وأهدافك المهنية باستخدام نظام المطابقة الذكي."
          },
          tracking: {
            title: "تتبع الطلبات",
            description: "تتبع جميع طلبات العمل الخاصة بك في مكان واحد. راقب تحديثات الحالة ولا تفوت أي فرصة."
          },
          security: {
            title: "آمن وموثوق",
            description: "بياناتك محمية بأمان على مستوى المؤسسات. جميع أصحاب العمل تم التحقق منهم لضمان الفرص المشروعة."
          }
        },
        testimonials: {
          title: "ماذا يقول مستخدمونا",
          subtitle: "استمع إلى الباحثين عن عمل وأصحاب العمل الذين وجدوا النجاح من خلال منصتنا."
        },
        cta: {
          title: "مستعد للبدء؟",
          subtitle: "انضم إلى آلاف المحترفين الذين وجدوا النجاح بالفعل على منصتنا.",
          button: "ابدأ اليوم"
        }
      },
      jobs: {
        title: "تم العثور على 3 وظائف محلية",
        showing: "عرض جميع الوظائف المحلية المتاحة",
        filters: "الفلاتر",
        jobType: "نوع الوظيفة",
        experienceLevel: "مستوى الخبرة",
        salaryRange: "نطاق الراتب",
        clearFilters: "مسح الفلاتر",
        fullTime: "دوام كامل",
        partTime: "دوام جزئي",
        contract: "عقد",
        remote: "عن بُعد",
        entryLevel: "مستوى مبتدئ",
        midLevel: "مستوى متوسط",
        seniorLevel: "مستوى كبير",
        applyNow: "تقدم الآن"
      },
      resumeBuilder: {
        title: "منشئ السيرة الذاتية بالذكاء الاصطناعي",
        subtitle: "أنشئ سيرة ذاتية مهنية خلال دقائق باستخدام قوة الذكاء الاصطناعي.",
        description: "فقط املأ تفاصيلك ودع الذكاء الاصطناعي يصنع السيرة الذاتية المثالية لك.",
        yourInformation: "معلوماتك",
        fillDetails: "املأ تفاصيلك لإنشاء سيرة ذاتية مهنية",
        personalInfo: "المعلومات الشخصية",
        fullName: "الاسم الكامل",
        emailAddress: "عنوان البريد الإلكتروني",
        phoneNumber: "رقم الهاتف",
        careerObjective: "الهدف المهني",
        careerObjectiveText: "الهدف المهني",
        workExperience: "الخبرة العملية",
        workExperienceText: "الخبرة العملية",
        resumePreview: "معاينة السيرة الذاتية",
        previewText: "ستظهر سيرتك الذاتية المهنية المولدة بالذكاء الاصطناعي هنا",
        noResumeGenerated: "لم يتم إنشاء سيرة ذاتية بعد",
        fillInformation: "املأ معلوماتك وانقر على \"إنشاء سيرة ذاتية بالذكاء الاصطناعي\" لإنشاء سيرتك الذاتية المهنية."
      },
      aboutUs: {
        mission: "ما بدأ كمشروع نهاية أسبوع نما بسرعة إلى مهمة. جمعنا فريقًا من الأفراد المتحمسين الذين تشاركوا رؤيتنا لتحويل المشهد الوظيفي من خلال التكنولوجيا والرعاية الحقيقية لتجربة المستخدم.",
        journey: "اليوم، نحن فخورون بخدمة آلاف الباحثين عن عمل ومئات الشركات، مما يسهل الاتصالات المهنية الهادفة كل يوم. رحلتنا بدأت للتو، ونحن متحمسون لمواصلة بناء مستقبل العمل.",
        teamTitle: "تعرف على فريقنا",
        teamSubtitle: "الأفراد المتحمسون الذين يعملون كل يوم لثورة كيفية العثور على المهن واكتشاف الشركات للمواهب.",
        valuesTitle: "قيمنا",
        valuesSubtitle: "المبادئ التي توجه كل ما نقوم به في JobConnect.",
        humanCentered: "محوره الإنسان",
        humanCenteredDesc: "نضع الناس أولاً في كل ما نصممه ونبنيه، مما يضمن أن التكنولوجيا تخدم الإنسانية، وليس العكس.",
        resultsDriven: "مدفوع بالنتائج",
        resultsDrivenDesc: "نقيس نجاحنا بنجاح مستخدمينا - كل مطابقة وظيفة وتقدم مهني يدفعنا إلى الأمام.",
        authentic: "أصيل",
        authenticDesc: "نؤمن بالشفافية والصدق وبناء علاقات حقيقية بين الباحثين عن عمل وأصحاب العمل.",
        ctaTitle: "مستعد لبدء رحلتك؟",
        ctaSubtitle: "انضم إلى آلاف المحترفين الذين اكتشفوا بالفعل فرصتهم التالية من خلال JobConnect.",
        browseJobs: "تصفح الوظائف"
      },
      pricing: {
        title: "اختر خطتك المثالية",
        subtitle: "سواء كنت تبحث عن وظيفة أحلامك أو تريد توظيف أفضل المواهب، لدينا الخطة المناسبة لتسريع نجاحك.",
        noSetupFees: "لا توجد رسوم إعداد",
        cancelAnytime: "إلغاء في أي وقت",
        dayGuarantee: "ضمان 30 يوم",
        jobSeekers: "الباحثين عن عمل",
        employers: "أصحاب العمل",
        plansForJobSeekers: "خطط للباحثين عن عمل",
        findDreamJob: "اعثر على وظيفة أحلامك بأدوات مصممة لتسريع نمو حياتك المهنية.",
        free: "مجاني",
        forever: "إلى الأبد",
        getStarted: "ابدأ",
        pro: "برو",
        mostPopular: "الأكثر شعبية",
        perMonth: "/في الشهر",
        accelerateJobSearch: "عجل من بحثك عن عمل بميزات مميزة"
      },
      footer: {
        companyDescription: "المنصة الرائدة لربط المواهب بالفرص. اعثر على خطوتك المهنية التالية أو اكتشف توظيفك القادم.",
        forJobSeekers: "للباحثين عن عمل",
        browseJobs: "تصفح الوظائف",
        dashboard: "لوحة التحكم",
        profile: "الملف الشخصي",
        careerAdvice: "نصائح مهنية",
        forEmployers: "لأصحاب العمل",
        postJobs: "انشر وظائف",
        findCandidates: "ابحث عن مرشحين",
        pricing: "الأسعار",
        employerResources: "موارد أصحاب العمل",
        company: "الشركة",
        aboutUs: "من نحن",
        contact: "اتصل بنا",
        privacyPolicy: "سياسة الخصوصية",
        termsOfService: "شروط الخدمة",
        copyright: "© 2024 JobConnect. جميع الحقوق محفوظة."
      }
    }
  },
  zh: {
    translation: {
      nav: {
        home: "首页",
        jobs: "浏览职位",
        resumeBuilder: "简历生成器",
        aboutUs: "关于我们",
        pricing: "价格",
        contact: "联系我们",
        dashboard: "仪表板",
        postJob: "发布职位",
        profile: "个人资料",
        signIn: "登录",
        signUp: "注册",
        logout: "退出",
        jobConnect: "JobConnect"
      },
      home: {
        heroTitle: "今天找到您的理想工作",
        heroSubtitle: "与顶级雇主建立联系，发现与您技能和志向相匹配的机会。",
        localJobs: "本地职位",
        foreignJobs: "海外职位",
        featuredJobs: "精选职位",
        recentJobs: "最新职位发布",
        viewAllJobs: "查看所有职位",
        searchPlaceholder: "搜索职位、公司或技能...",
        searchButton: "搜索职位",
        stats: {
          activeJobs: "活跃职位",
          companies: "企业",
          jobSeekers: "求职者",
          successfulPlacements: "成功安置"
        },
        features: {
          title: "为什么选择JobConnect？",
          subtitle: "发现让我们的平台成为求职者和雇主首选的功能。",
          search: {
            title: "智能职位搜索",
            description: "高级过滤器和AI驱动的搜索帮助您找到与您技能和偏好完美匹配的工作机会。"
          },
          ai: {
            title: "AI驱动的推荐",
            description: "基于您的个人资料、经验和职业目标，通过我们的智能匹配系统获得个性化的职位推荐。"
          },
          tracking: {
            title: "申请跟踪",
            description: "在一个地方跟踪您所有的工作申请。监控状态更新，永不错过机会。"
          },
          security: {
            title: "安全可信",
            description: "您的数据受到企业级安全保护。所有雇主都经过验证，确保合法的机会。"
          }
        },
        testimonials: {
          title: "用户评价",
          subtitle: "听听通过我们平台找到成功的求职者和雇主的声音。"
        },
        cta: {
          title: "准备开始了吗？",
          subtitle: "加入已经在我们平台上找到成功的数千名专业人士。",
          button: "今天开始"
        }
      },
      jobs: {
        title: "找到3个本地职位",
        showing: "显示所有可用的本地职位",
        filters: "筛选器",
        jobType: "工作类型",
        experienceLevel: "经验水平",
        salaryRange: "薪资范围",
        clearFilters: "清除筛选器",
        fullTime: "全职",
        partTime: "兼职",
        contract: "合同",
        remote: "远程",
        entryLevel: "入门级",
        midLevel: "中级",
        seniorLevel: "高级",
        applyNow: "立即申请"
      },
      resumeBuilder: {
        title: "AI简历生成器",
        subtitle: "使用人工智能的力量，在几分钟内创建专业简历。",
        description: "只需填写您的详细信息，让AI为您制作完美的简历。",
        yourInformation: "您的信息",
        fillDetails: "填写您的详细信息以生成专业简历",
        personalInfo: "个人信息",
        fullName: "全名",
        emailAddress: "邮箱地址",
        phoneNumber: "电话号码",
        careerObjective: "职业目标",
        careerObjectiveText: "职业目标",
        workExperience: "工作经验",
        workExperienceText: "工作经验",
        resumePreview: "简历预览",
        previewText: "您的AI生成的专业简历将在这里显示",
        noResumeGenerated: "尚未生成简历",
        fillInformation: "填写您的信息并点击\"生成AI简历\"以创建您的专业简历。"
      },
      aboutUs: {
        mission: "从一个周末项目开始的想法很快发展成为一个使命。我们组建了一支充满激情的团队，他们分享我们通过技术和对用户体验的真正关怀来改变就业格局的愿景。",
        journey: "今天，我们自豪地为数千名求职者和数百家公司提供服务，每天促进有意义的职业联系。我们的旅程才刚刚开始，我们很兴奋继续构建工作的未来。",
        teamTitle: "认识我们的团队",
        teamSubtitle: "每天努力工作的充满激情的个人，致力于革命性地改变人们寻找职业和公司发现人才的方式。",
        valuesTitle: "我们的价值观",
        valuesSubtitle: "指导我们在JobConnect所做一切的原则。",
        humanCentered: "以人为本",
        humanCenteredDesc: "我们在设计和构建的一切中都将人们放在首位，确保技术为人类服务，而不是相反。",
        resultsDriven: "结果导向",
        resultsDrivenDesc: "我们通过用户的成功来衡量我们的成功 - 每一个工作匹配和职业发展都推动我们前进。",
        authentic: "真实",
        authenticDesc: "我们相信透明度、诚实，以及在求职者和雇主之间建立真正的关系。",
        ctaTitle: "准备开始您的旅程吗？",
        ctaSubtitle: "加入已经通过JobConnect发现下一个机会的数千名专业人士。",
        browseJobs: "浏览职位"
      },
      pricing: {
        title: "选择您的完美计划",
        subtitle: "无论您是在寻找梦想工作还是希望雇用顶尖人才，我们都有合适的计划来加速您的成功。",
        noSetupFees: "无设置费用",
        cancelAnytime: "随时取消",
        dayGuarantee: "30天保证",
        jobSeekers: "求职者",
        employers: "雇主",
        plansForJobSeekers: "求职者计划",
        findDreamJob: "使用专为加速职业发展而设计的工具找到您的梦想工作。",
        free: "免费",
        forever: "永久",
        getStarted: "开始",
        pro: "专业版",
        mostPopular: "最受欢迎",
        perMonth: "/每月",
        accelerateJobSearch: "使用高级功能加速您的求职"
      },
      footer: {
        companyDescription: "连接人才与机会的领先平台。找到您的下一个职业发展或发现您的下一次招聘。",
        forJobSeekers: "求职者",
        browseJobs: "浏览职位",
        dashboard: "仪表板",
        profile: "个人资料",
        careerAdvice: "职业建议",
        forEmployers: "雇主",
        postJobs: "发布职位",
        findCandidates: "寻找候选人",
        pricing: "价格",
        employerResources: "雇主资源",
        company: "公司",
        aboutUs: "关于我们",
        contact: "联系我们",
        privacyPolicy: "隐私政策",
        termsOfService: "服务条款",
        copyright: "© 2024 JobConnect. 版权所有。"
      }
    }
  }
};

// Configure language detector
const detectionOptions = {
  order: ['localStorage', 'navigator', 'htmlTag'],
  caches: ['localStorage'],
  lookupLocalStorage: 'i18nextLng',
  checkWhitelist: true
};

// Initialize i18next
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,
    
    detection: detectionOptions,
    
    // Allow only specific languages
    supportedLngs: ['en', 'ng', 'ja', 'fr', 'es', 'ar', 'zh'],
    
    interpolation: {
      escapeValue: false // React already escapes
    },
    
    react: {
      useSuspense: false
    }
  });

// Handle RTL for Arabic
i18n.on('languageChanged', (lng) => {
  const isRTL = lng === 'ar';
  document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang', lng);
});

export default i18n;