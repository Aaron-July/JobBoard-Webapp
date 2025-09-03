import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Translation resources  
const en = {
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
  auth: {
    login: {
      title: "Welcome Back",
      subtitle: "Sign in to your account to continue",
      email: "Email",
      password: "Password",
      signInButton: "Sign In",
      noAccount: "Don't have an account?",
      signUpLink: "Sign up here",
      success: "Login successful!",
      error: "Login failed. Please check your credentials."
    },
    signup: {
      title: "Create Your Account", 
      subtitle: "Join thousands of job seekers and employers",
      name: "Full Name",
      email: "Email",
      password: "Password",
      confirmPassword: "Confirm Password",
      role: "I am a",
      jobSeeker: "Job Seeker",
      employer: "Employer",
      company: "Company Name (for employers)",
      signUpButton: "Create Account",
      hasAccount: "Already have an account?",
      signInLink: "Sign in here",
      success: "Account created successfully!",
      error: "Registration failed. Please try again."
    }
  },
  jobs: {
    title: "Browse Jobs",
    subtitle: "Discover opportunities that match your skills and career goals",
    searchPlaceholder: "Search by job title, company, or keywords...",
    locationPlaceholder: "Location",
    filters: {
      type: "Job Type",
      experience: "Experience Level",
      all: "All",
      fullTime: "Full Time",
      partTime: "Part Time",
      contract: "Contract",
      remote: "Remote",
      entry: "Entry Level",
      mid: "Mid Level", 
      senior: "Senior Level",
      executive: "Executive"
    },
    noResults: "No jobs found",
    noResultsDesc: "Try adjusting your search criteria or browse all available positions.",
    premium: "Premium",
    apply: "Apply Now",
    viewDetails: "View Details",
    postedOn: "Posted on",
    company: "Company",
    location: "Location",
    type: "Type",
    experience: "Experience",
    salary: "Salary",
    skills: "Required Skills",
    description: "Job Description",
    subscriptionRequired: "Subscription Required",
    subscriptionRequiredDesc: "Please subscribe to access foreign jobs",
    sortRecent: "Most Recent",
    sortRelevant: "Most Relevant", 
    sortSalaryHigh: "Salary: High to Low",
    sortSalaryLow: "Salary: Low to High"
  },
  resumeBuilder: {
    title: "AI Resume Builder",
    subtitle: "Create a professional resume in minutes using the power of artificial intelligence. Just fill in your details and let AI craft the perfect resume for you.",
    form: {
      personalInfo: "Personal Information",
      fullName: "Full Name",
      fullNamePlaceholder: "John Doe",
      email: "Email Address",
      emailPlaceholder: "john@example.com",
      phone: "Phone Number",
      phonePlaceholder: "+234 80 1234 5678",
      careerObjective: "Career Objective",
      careerObjectivePlaceholder: "Describe your career goals and what you aim to achieve...",
      workExperience: "Work Experience",
      workExperiencePlaceholder: "List your previous jobs, responsibilities, and achievements...",
      education: "Education Background", 
      educationPlaceholder: "List your educational qualifications, degrees, certifications...",
      skills: "Skills",
      addSkill: "Add",
      addSkillPlaceholder: "Add a skill (e.g., JavaScript, Python)",
      additionalSkills: "Additional Skills (Optional)",
      additionalSkillsPlaceholder: "Any additional skills, tools, or technologies...",
      generateButton: "Generate AI Resume",
      generating: "Generating Resume..."
    },
    preview: {
      title: "Resume Preview",
      subtitle: "Your AI-generated professional resume will appear here",
      noResume: "No Resume Generated Yet",
      noResumeDesc: "Fill in your information and click \"Generate AI Resume\" to create your professional resume.",
      downloadPdf: "Download PDF"
    },
    messages: {
      success: "Resume Generated Successfully!",
      successDesc: "Your professional resume has been created using AI.",
      error: "Generation Failed",
      errorDesc: "Failed to generate resume. Please try again.",
      pdfSuccess: "PDF Downloaded!",
      pdfSuccessDesc: "Your resume has been saved as a PDF file.",
      pdfError: "Download Failed",
      pdfErrorDesc: "Failed to generate PDF. Please try again.",
      missingFields: "Missing required fields: Full Name, Email, and Phone Number are required"
    }
  },
  dashboard: {
    welcome: "Welcome back",
    jobSeeker: {
      title: "Job Seeker Dashboard",
      applications: "My Applications",
      savedJobs: "Saved Jobs", 
      profileViews: "Profile Views",
      recommendations: "Recommended for You"
    },
    employer: {
      title: "Employer Dashboard",
      activeJobs: "Active Jobs",
      applications: "Applications",
      views: "Job Views"
    }
  },
  profile: {
    title: "My Profile",
    personalInfo: "Personal Information",
    updateButton: "Update Profile",
    success: "Profile updated successfully!",
    error: "Failed to update profile. Please try again."
  },
  contact: {
    title: "Get In Touch",
    subtitle: "Have a question or need assistance? We're here to help!",
    name: "Your Name",
    email: "Email Address",
    subject: "Subject",
    message: "Message",
    sendButton: "Send Message",
    success: "Message sent successfully!",
    successDesc: "We'll get back to you as soon as possible.",
    error: "Failed to send message. Please try again."
  },
  pricing: {
    title: "Choose Your Plan",
    subtitle: "Unlock premium features and advanced job search capabilities",
    free: {
      name: "Free",
      price: "Free",
      description: "Perfect for getting started",
      features: [
        "Access to local jobs",
        "Basic job search",
        "Standard resume builder",
        "Email support"
      ]
    },
    premium: {
      name: "Premium", 
      price: "$19",
      period: "/month",
      description: "Everything you need for serious job hunting",
      features: [
        "Access to all foreign jobs",
        "Advanced job filtering",
        "AI-powered resume builder",
        "Priority customer support",
        "Job application tracking",
        "Salary insights"
      ],
      popular: "Most Popular"
    },
    getStarted: "Get Started",
    choosePlan: "Choose Plan"
  },
  aboutUs: {
    title: "About JobConnect",
    subtitle: "We're revolutionizing the way people find careers and companies discover talent. Our mission is to create meaningful connections that drive success for everyone.",
    mission: "Our Mission",
    missionText: "To democratize access to career opportunities by creating an intelligent, user-friendly platform that connects talented individuals with companies that value their skills. We believe everyone deserves a job they love and every company deserves the right talent to grow.",
    vision: "Our Vision",
    visionText: "To become the world's most trusted career platform, where AI-powered matching creates perfect synergies between talent and opportunity. We envision a future where job searching is seamless, hiring is efficient, and career growth is accessible to all.",
    story: "Our Story", 
    storyText: "Founded with the vision of making job searching more efficient and accessible, JobConnect bridges the gap between job seekers and employers globally.",
    values: "Our Values",
    valuesText: "We believe in transparency, innovation, and creating meaningful connections that advance careers and build stronger organizations."
  },
  subscription: {
    title: "Upgrade to Premium",
    subtitle: "Access exclusive foreign job opportunities",
    description: "Unlock international career opportunities with our premium subscription.",
    upgradeButton: "Upgrade Now",
    cancelButton: "Maybe Later"
  },
  common: {
    loading: "Loading...",
    error: "An error occurred",
    tryAgain: "Try Again",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    view: "View",
    back: "Back",
    next: "Next",
    previous: "Previous",
    search: "Search",
    filter: "Filter",
    clear: "Clear",
    apply: "Apply",
    submit: "Submit",
    close: "Close",
    yes: "Yes",
    no: "No",
    confirm: "Confirm",
    success: "Success",
    failed: "Failed",
    required: "Required",
    optional: "Optional"
  }
};

const ja = {
  nav: {
    home: "ホーム",
    jobs: "求人を検索",
    resumeBuilder: "履歴書作成",
    aboutUs: "会社概要",
    pricing: "料金プラン",
    contact: "お問い合わせ",
    dashboard: "ダッシュボード",
    postJob: "求人投稿",
    profile: "プロフィール",
    signIn: "ログイン",
    signUp: "新規登録",
    logout: "ログアウト",
    jobConnect: "ジョブコネクト"
  },
  home: {
    heroTitle: "理想の仕事を今日見つけよう",
    heroSubtitle: "一流企業と繋がり、あなたのスキルと野心にマッチした機会を発見しましょう。",
    localJobs: "国内求人",
    foreignJobs: "海外求人",
    featuredJobs: "おすすめ求人",
    recentJobs: "新着求人",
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
  auth: {
    login: {
      title: "おかえりなさい",
      subtitle: "アカウントにサインインして続行",
      email: "メールアドレス",
      password: "パスワード",
      signInButton: "サインイン",
      noAccount: "アカウントをお持ちでない方",
      signUpLink: "こちらから登録",
      success: "ログインに成功しました！",
      error: "ログインに失敗しました。認証情報を確認してください。"
    },
    signup: {
      title: "アカウント作成",
      subtitle: "数千人の求職者と雇用主に参加",
      name: "氏名",
      email: "メールアドレス",
      password: "パスワード",
      confirmPassword: "パスワード確認",
      role: "登録者区分",
      jobSeeker: "求職者",
      employer: "雇用主",
      company: "会社名（雇用主の場合）",
      signUpButton: "アカウント作成",
      hasAccount: "既にアカウントをお持ちの方",
      signInLink: "こちらからサインイン",
      success: "アカウントが正常に作成されました！",
      error: "登録に失敗しました。もう一度お試しください。"
    }
  },
  jobs: {
    title: "求人を検索",
    subtitle: "あなたのスキルとキャリア目標にマッチした機会を発見",
    searchPlaceholder: "職種、企業名、キーワードで検索...",
    locationPlaceholder: "勤務地",
    filters: {
      type: "雇用形態",
      experience: "経験レベル",
      all: "すべて",
      fullTime: "正社員",
      partTime: "アルバイト",
      contract: "契約社員",
      remote: "リモート",
      entry: "新卒・第二新卒",
      mid: "中堅",
      senior: "シニア",
      executive: "エグゼクティブ"
    },
    noResults: "該当する求人がありません",
    noResultsDesc: "検索条件を調整するか、すべての求人をご覧ください。",
    premium: "プレミアム",
    apply: "今すぐ応募",
    viewDetails: "詳細を見る",
    postedOn: "投稿日",
    company: "企業名",
    location: "勤務地",
    type: "雇用形態",
    experience: "経験",
    salary: "給与",
    skills: "必要スキル", 
    description: "仕事内容",
    subscriptionRequired: "サブスクリプション必須",
    subscriptionRequiredDesc: "海外求人をご覧になるにはサブスクリプションが必要です",
    sortRecent: "最新順",
    sortRelevant: "関連度順",
    sortSalaryHigh: "給与: 高い順",
    sortSalaryLow: "給与: 安い順"
  },
  resumeBuilder: {
    title: "AI履歴書作成",
    subtitle: "AI技術を使って数分でプロフェッショナルな履歴書を作成。詳細を入力するだけで、AIが完璧な履歴書を作成します。",
    form: {
      personalInfo: "個人情報",
      fullName: "氏名",
      fullNamePlaceholder: "田中太郎",
      email: "メールアドレス",
      emailPlaceholder: "tanaka@example.com",
      phone: "電話番号",
      phonePlaceholder: "090-1234-5678",
      careerObjective: "志望動機",
      careerObjectivePlaceholder: "キャリア目標と達成したいことを記述してください...",
      workExperience: "職歴",
      workExperiencePlaceholder: "これまでの職歴、担当業務、実績を記載してください...",
      education: "学歴",
      educationPlaceholder: "学歴、学位、資格を記載してください...",
      skills: "スキル",
      addSkill: "追加",
      addSkillPlaceholder: "スキルを追加 (例: JavaScript, Python)",
      additionalSkills: "その他のスキル（任意）",
      additionalSkillsPlaceholder: "追加のスキル、ツール、技術...",
      generateButton: "AI履歴書を生成",
      generating: "履歴書を生成中..."
    },
    preview: {
      title: "履歴書プレビュー",
      subtitle: "AI生成されたプロの履歴書がここに表示されます",
      noResume: "履歴書がまだ生成されていません",
      noResumeDesc: "情報を入力し、「AI履歴書を生成」をクリックしてプロの履歴書を作成してください。",
      downloadPdf: "PDFをダウンロード"
    },
    messages: {
      success: "履歴書が正常に生成されました！",
      successDesc: "AIによってプロの履歴書が作成されました。",
      error: "生成に失敗しました",
      errorDesc: "履歴書の生成に失敗しました。もう一度お試しください。",
      pdfSuccess: "PDFがダウンロードされました！",
      pdfSuccessDesc: "履歴書がPDFファイルとして保存されました。",
      pdfError: "ダウンロードに失敗しました",
      pdfErrorDesc: "PDFの生成に失敗しました。もう一度お試しください。",
      missingFields: "必須項目が不足しています：氏名、メールアドレス、電話番号は必須です"
    }
  },
  dashboard: {
    welcome: "おかえりなさい",
    jobSeeker: {
      title: "求職者ダッシュボード",
      applications: "応募履歴",
      savedJobs: "保存した求人",
      profileViews: "プロフィール閲覧数",
      recommendations: "おすすめ求人"
    },
    employer: {
      title: "雇用主ダッシュボード",
      activeJobs: "アクティブ求人",
      applications: "応募者数",
      views: "求人閲覧数"
    }
  },
  profile: {
    title: "マイプロフィール",
    personalInfo: "個人情報",
    updateButton: "プロフィールを更新",
    success: "プロフィールが正常に更新されました！",
    error: "プロフィールの更新に失敗しました。もう一度お試しください。"
  },
  contact: {
    title: "お問い合わせ",
    subtitle: "ご質問やサポートが必要でしたら、お気軽にお問い合わせください！",
    name: "お名前",
    email: "メールアドレス",
    subject: "件名",
    message: "メッセージ",
    sendButton: "メッセージを送信",
    success: "メッセージが正常に送信されました！",
    successDesc: "できるだけ早くご返信いたします。",
    error: "メッセージの送信に失敗しました。もう一度お試しください。"
  },
  pricing: {
    title: "プランを選択",
    subtitle: "プレミアム機能と高度な求人検索機能をアンロック",
    free: {
      name: "無料",
      price: "無料",
      description: "始めるのに最適",
      features: [
        "国内求人へのアクセス",
        "基本的な求人検索",
        "標準履歴書作成",
        "メールサポート"
      ]
    },
    premium: {
      name: "プレミアム",
      price: "¥1,980",
      period: "/月",
      description: "本格的な転職活動に必要なすべて",
      features: [
        "すべての海外求人へのアクセス",
        "高度な求人フィルタリング",
        "AI搭載履歴書作成",
        "優先カスタマーサポート",
        "応募追跡機能",
        "給与インサイト"
      ],
      popular: "人気プラン"
    },
    getStarted: "今すぐ始める",
    choosePlan: "プランを選択"
  },
  aboutUs: {
    title: "ジョブコネクトについて",
    mission: "私たちの使命",
    missionText: "世界中の優秀な人材と素晴らしい機会を結びつけること。",
    story: "私たちのストーリー",
    storyText: "転職をより効率的でアクセスしやすくするビジョンを持って設立され、ジョブコネクトは求職者と雇用主を世界規模で橋渡しします。",
    values: "私たちの価値観",
    valuesText: "透明性、革新性、そしてキャリアを発展させ、より強い組織を築く有意義な繋がりを創造することを信じています。"
  },
  subscription: {
    title: "プレミアムにアップグレード",
    subtitle: "独占的な海外求人機会にアクセス",
    description: "プレミアムサブスクリプションで国際的なキャリア機会をアンロック。",
    upgradeButton: "今すぐアップグレード",
    cancelButton: "後で"
  },
  common: {
    loading: "読み込み中...",
    error: "エラーが発生しました",
    tryAgain: "再試行",
    save: "保存",
    cancel: "キャンセル",
    delete: "削除",
    edit: "編集",
    view: "表示",
    back: "戻る",
    next: "次へ",
    previous: "前へ",
    search: "検索",
    filter: "フィルター",
    clear: "クリア",
    apply: "適用",
    submit: "送信",
    close: "閉じる",
    yes: "はい",
    no: "いいえ",
    confirm: "確認",
    success: "成功",
    failed: "失敗",
    required: "必須",
    optional: "任意"
  }
};

const es = {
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
    stats: {
      activeJobs: "Empleos Activos",
      companies: "Empresas"
    }
  },
  common: {
    loading: "Cargando...",
    error: "Ocurrió un error",
    tryAgain: "Intentar de Nuevo",
    save: "Guardar",
    cancel: "Cancelar",
    delete: "Eliminar",
    edit: "Editar",
    view: "Ver",
    back: "Atrás",
    next: "Siguiente",
    previous: "Anterior",
    search: "Buscar",
    filter: "Filtrar",
    clear: "Limpiar",
    apply: "Aplicar",
    submit: "Enviar",
    close: "Cerrar"
  }
};

const fr = {
  nav: {
    home: "Accueil",
    jobs: "Rechercher des Emplois",
    resumeBuilder: "Créateur de CV",
    aboutUs: "À Propos", 
    pricing: "Tarifs",
    contact: "Contact",
    dashboard: "Tableau de Bord",
    postJob: "Publier un Emploi",
    profile: "Profil",
    signIn: "Se Connecter",
    signUp: "S'inscrire",
    logout: "Se Déconnecter",
    jobConnect: "JobConnect"
  },
  home: {
    heroTitle: "Trouvez Votre Emploi de Rêve Aujourd'hui",
    heroSubtitle: "Connectez-vous avec les meilleurs employeurs et découvrez des opportunités qui correspondent à vos compétences et ambitions.",
    localJobs: "Emplois Locaux",
    foreignJobs: "Emplois Internationaux",
    featuredJobs: "Emplois En Vedette",
    recentJobs: "Emplois Récents",
    viewAllJobs: "Voir Tous les Emplois",
    searchPlaceholder: "Rechercher emplois, entreprises, ou compétences...",
    searchButton: "Rechercher des Emplois",
    stats: {
      activeJobs: "Emplois Actifs",
      companies: "Entreprises",
      jobSeekers: "Chercheurs d'Emploi",
      successfulPlacements: "Placements Réussis"
    }
  },
  auth: {
    login: {
      title: "Bon Retour",
      subtitle: "Connectez-vous à votre compte pour continuer",
      email: "Email",
      password: "Mot de Passe",
      signInButton: "Se Connecter",
      noAccount: "Vous n'avez pas de compte ?",
      signUpLink: "Inscrivez-vous ici",
      success: "Connexion réussie !",
      error: "Échec de la connexion. Veuillez vérifier vos informations d'identification."
    },
    signup: {
      title: "Créez Votre Compte",
      subtitle: "Rejoignez des milliers de chercheurs d'emploi et d'employeurs",
      name: "Nom Complet",
      email: "Email",
      password: "Mot de Passe",
      confirmPassword: "Confirmer le Mot de Passe",
      role: "Je suis un",
      jobSeeker: "Chercheur d'Emploi",
      employer: "Employeur",
      company: "Nom de l'Entreprise (pour les employeurs)",
      signUpButton: "Créer un Compte",
      hasAccount: "Vous avez déjà un compte ?",
      signInLink: "Connectez-vous ici",
      success: "Compte créé avec succès !",
      error: "Échec de l'inscription. Veuillez réessayer."
    }
  },
  jobs: {
    title: "Parcourir les Emplois",
    subtitle: "Découvrez des opportunités qui correspondent à vos compétences et objectifs de carrière",
    searchPlaceholder: "Rechercher par titre d'emploi, entreprise ou mots-clés...",
    locationPlaceholder: "Lieu",
    filters: {
      type: "Type d'Emploi",
      experience: "Niveau d'Expérience",
      all: "Tous",
      fullTime: "Temps Plein",
      partTime: "Temps Partiel",
      contract: "Contrat",
      remote: "Télétravail",
      entry: "Niveau Débutant",
      mid: "Niveau Intermédiaire",
      senior: "Niveau Senior",
      executive: "Exécutif"
    },
    noResults: "Aucun emploi trouvé",
    noResultsDesc: "Essayez d'ajuster vos critères de recherche ou parcourez tous les postes disponibles.",
    premium: "Premium",
    apply: "Postuler Maintenant",
    viewDetails: "Voir les Détails",
    postedOn: "Publié le",
    company: "Entreprise",
    location: "Lieu",
    type: "Type",
    experience: "Expérience",
    salary: "Salaire",
    skills: "Compétences Requises",
    description: "Description du Poste",
    subscriptionRequired: "Abonnement requis pour voir ces emplois."
  },
  subscription: {
    title: "Passer au Premium",
    subtitle: "Accédez aux opportunités d'emploi exclusives à l'étranger",
    description: "Débloquez les opportunités de carrière internationales avec notre abonnement premium.",
    upgradeButton: "Mettre à Niveau Maintenant",
    cancelButton: "Peut-être Plus Tard"
  },
  common: {
    loading: "Chargement...",
    error: "Une erreur s'est produite",
    tryAgain: "Réessayer",
    save: "Sauvegarder",
    cancel: "Annuler",
    delete: "Supprimer",
    edit: "Modifier",
    view: "Voir",
    back: "Retour",
    next: "Suivant",
    previous: "Précédent",
    search: "Rechercher",
    filter: "Filtrer",
    clear: "Effacer",
    apply: "Appliquer",
    submit: "Soumettre",
    close: "Fermer",
    yes: "Oui",
    no: "Non",
    confirm: "Confirmer",
    success: "Succès",
    failed: "Échoué",
    required: "Requis",
    optional: "Optionnel"
  }
};

const de = {
  nav: {
    home: "Startseite",
    jobs: "Jobs",
    resumeBuilder: "Lebenslauf Erstellen",
    aboutUs: "Über Uns",
    pricing: "Preise",
    contact: "Kontakt",
    dashboard: "Dashboard",
    postJob: "Job Veröffentlichen",
    profile: "Profil", 
    signIn: "Anmelden",
    signUp: "Registrieren",
    logout: "Abmelden",
    jobConnect: "JobConnect"
  },
  common: {
    loading: "Laden...",
    error: "Ein Fehler ist aufgetreten",
    tryAgain: "Erneut Versuchen",
    save: "Speichern",
    cancel: "Abbrechen",
    delete: "Löschen",
    edit: "Bearbeiten",
    view: "Anzeigen",
    back: "Zurück",
    next: "Weiter",
    previous: "Vorherige",
    search: "Suchen",
    filter: "Filtern", 
    clear: "Löschen",
    apply: "Anwenden",
    submit: "Senden",
    close: "Schließen"
  }
};

const zh = {
  nav: {
    home: "首页",
    jobs: "职位",
    resumeBuilder: "简历制作",
    aboutUs: "关于我们",
    pricing: "价格",
    contact: "联系我们",
    dashboard: "仪表板",
    postJob: "发布职位",
    profile: "个人资料",
    signIn: "登录",
    signUp: "注册",
    logout: "退出",
    jobConnect: "职位连接"
  },
  common: {
    loading: "加载中...",
    error: "发生错误",
    tryAgain: "重试",
    save: "保存",
    cancel: "取消",
    delete: "删除",
    edit: "编辑",
    view: "查看", 
    back: "返回",
    next: "下一步",
    previous: "上一步",
    search: "搜索",
    filter: "筛选",
    clear: "清除",
    apply: "应用",
    submit: "提交",
    close: "关闭"
  }
};

// Add the rest of the language objects
const ar = { nav: { home: "الرئيسية", jobs: "البحث عن وظائف", resumeBuilder: "منشئ السيرة الذاتية", aboutUs: "من نحن", pricing: "الأسعار", contact: "اتصل بنا", dashboard: "لوحة التحكم", postJob: "نشر وظيفة", profile: "الملف الشخصي", signIn: "تسجيل الدخول", signUp: "إنشاء حساب", logout: "تسجيل الخروج", jobConnect: "جوب كونكت" }, home: { heroTitle: "ابحث عن وظيفة أحلامك اليوم", heroSubtitle: "تواصل مع أفضل أصحاب العمل واكتشف الفرص التي تتناسب مع مهاراتك وطموحاتك.", stats: { activeJobs: "الوظائف النشطة", companies: "الشركات" } }, common: { loading: "جاري التحميل...", error: "حدث خطأ", tryAgain: "حاول مرة أخرى", save: "حفظ", cancel: "إلغاء", delete: "حذف", edit: "تعديل", view: "عرض", back: "رجوع", next: "التالي", previous: "السابق", search: "بحث", filter: "تصفية", clear: "مسح", apply: "تطبيق", submit: "إرسال", close: "إغلاق" } };
const hi = { nav: { home: "होम", jobs: "नौकरियां खोजें", resumeBuilder: "रेज्यूमे बिल्डर", aboutUs: "हमारे बारे में", pricing: "मूल्य निर्धारण", contact: "संपर्क करें", dashboard: "डैशबोर्ड", postJob: "नौकरी पोस्ट करें", profile: "प्रोफाइल", signIn: "साइन इन", signUp: "साइन अप", logout: "लॉग आउट", jobConnect: "जॉब कनेक्ट" }, home: { heroTitle: "आज अपना ड्रीम जॉब खोजें", heroSubtitle: "शीर्ष नियोक्ताओं के साथ जुड़ें और ऐसे अवसरों की खोज करें जो आपके कौशल और महत्वाकांक्षाओं से मेल खाते हों।", stats: { activeJobs: "सक्रिय नौकरियां", companies: "कंपनियां" } }, common: { loading: "लोड हो रहा है...", error: "एक त्रुटि हुई", tryAgain: "फिर कोशिश करें", save: "सहेजें", cancel: "रद्द करें", delete: "हटाएं", edit: "संपादित करें", view: "देखें", back: "वापस", next: "अगला", previous: "पिछला", search: "खोजें", filter: "फिल्टर", clear: "साफ करें", apply: "लागू करें", submit: "सबमिट करें", close: "बंद करें" } };
const pt = { nav: { home: "Início", jobs: "Buscar Empregos", resumeBuilder: "Criador de CV", aboutUs: "Sobre Nós", pricing: "Preços", contact: "Contato", dashboard: "Painel", postJob: "Publicar Emprego", profile: "Perfil", signIn: "Entrar", signUp: "Cadastrar", logout: "Sair", jobConnect: "JobConnect" }, home: { heroTitle: "Encontre seu Emprego dos Sonhos Hoje", heroSubtitle: "Conecte-se com os melhores empregadores e descubra oportunidades que combinam com suas habilidades e ambições.", stats: { activeJobs: "Empregos Ativos", companies: "Empresas" } }, common: { loading: "Carregando...", error: "Ocorreu um erro", tryAgain: "Tentar Novamente", save: "Salvar", cancel: "Cancelar", delete: "Excluir", edit: "Editar", view: "Ver", back: "Voltar", next: "Próximo", previous: "Anterior", search: "Pesquisar", filter: "Filtrar", clear: "Limpar", apply: "Aplicar", submit: "Enviar", close: "Fechar" } };
const ru = { nav: { home: "Главная", jobs: "Найти Работу", resumeBuilder: "Создатель Резюме", aboutUs: "О нас", pricing: "Цены", contact: "Контакты", dashboard: "Панель", postJob: "Разместить Вакансию", profile: "Профиль", signIn: "Войти", signUp: "Регистрация", logout: "Выйти", jobConnect: "JobConnect" }, home: { heroTitle: "Найдите работу мечты сегодня", heroSubtitle: "Свяжитесь с лучшими работодателями и откройте для себя возможности, которые соответствуют вашим навыкам и амбициям.", stats: { activeJobs: "Активные Вакансии", companies: "Компании" } }, common: { loading: "Загрузка...", error: "Произошла ошибка", tryAgain: "Попробовать Снова", save: "Сохранить", cancel: "Отмена", delete: "Удалить", edit: "Редактировать", view: "Просмотр", back: "Назад", next: "Далее", previous: "Предыдущий", search: "Поиск", filter: "Фильтр", clear: "Очистить", apply: "Применить", submit: "Отправить", close: "Закрыть" } };

const resources = {
  en: { translation: en },
  ja: { translation: ja },
  es: { translation: es },
  fr: { translation: fr },
  de: { translation: de },
  zh: { translation: zh },
  ar: { translation: ar },
  hi: { translation: hi },
  pt: { translation: pt },
  ru: { translation: ru },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,
    
    interpolation: {
      escapeValue: false,
    },
    
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  });

export default i18n;