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
    stats: {
      activeJobs: "Active Jobs",
      companies: "Companies"
    }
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
    close: "Close"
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
    stats: {
      activeJobs: "アクティブ求人数",
      companies: "企業数"
    }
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
    close: "閉じる"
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
    jobs: "Emplois",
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
    close: "Fermer"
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

const resources = {
  en: { translation: en },
  ja: { translation: ja },
  es: { translation: es },
  fr: { translation: fr },
  de: { translation: de },
  zh: { translation: zh },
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