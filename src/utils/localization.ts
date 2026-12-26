export type SupportedLanguage = "en" | "es" | "fr" | "de" | "ja";

export interface LocaleStrings {
  dashboard: string;
  workspace: string;
  learningHub: string;
  microSessions: string;
  myPortfolios: string;
  playground: string;
  interviewPrep: string;
  signOut: string;
  verifiedLearner: string;
  profileSettings: string;
  closeSettings: string;
  theme: string;
  lightTheme: string;
  darkTheme: string;
  notifications: string;
  inAppNotifications: string;
  emailAchievements: string;
  weeklyReports: string;
  exportData: string;
  exportDesc: string;
  deleteAccount: string;
  deleteDesc: string;
  welcomeBack: string;
  currentStreak: string;
  xpPoints: string;
  masteredSkills: string;
  saveChanges: string;
  notificationCenter: string;
  clearAll: string;
  noNotifications: string;
  settings: string;
}

export const LOCALES: Record<SupportedLanguage, LocaleStrings> = {
  en: {
    dashboard: "Overview",
    workspace: "Analyze",
    learningHub: "Learn",
    microSessions: "Detective",
    myPortfolios: "Showcase",
    playground: "Code",
    interviewPrep: "Prepare",
    signOut: "Sign Out",
    verifiedLearner: "Verified Learner",
    profileSettings: "Profile Settings",
    closeSettings: "Close Settings",
    theme: "Appearance Theme",
    lightTheme: "Light Theme",
    darkTheme: "Dark Theme",
    notifications: "Notification Settings",
    inAppNotifications: "In-App Alerts",
    emailAchievements: "Milestone Achievement Emails",
    weeklyReports: "Weekly Progress Reports",
    exportData: "Export All My Data",
    exportDesc: "Download a full local JSON copy of your profile statistics, completion charts, and saved portfolios.",
    deleteAccount: "Delete Account Permanently",
    deleteDesc: "Completely purge your profile, saved models, XP, streak history, and achievements from DataStride.",
    welcomeBack: "Welcome back",
    currentStreak: "Current Streak",
    xpPoints: "XP Earned",
    masteredSkills: "Mastered Skills",
    saveChanges: "Save Preferences",
    notificationCenter: "In-App Notification Center",
    clearAll: "Mark all as read",
    noNotifications: "No unread alerts.",
    settings: "Settings"
  },
  es: {
    dashboard: "Resumen",
    workspace: "Analizar",
    learningHub: "Aprender",
    microSessions: "Detective",
    myPortfolios: "Presentar",
    playground: "Código",
    interviewPrep: "Preparar",
    signOut: "Cerrar Sesión",
    verifiedLearner: "Estudiante Verificado",
    profileSettings: "Configuración de Perfil",
    closeSettings: "Cerrar Configuración",
    theme: "Tema de Apariencia",
    lightTheme: "Tema Claro",
    darkTheme: "Tema Oscuro",
    notifications: "Configuración de Notificaciones",
    inAppNotifications: "Alertas en la Aplicación",
    emailAchievements: "Correos de Logros de Hitos",
    weeklyReports: "Informes Semanales de Progreso",
    exportData: "Exportar Todos mis Datos",
    exportDesc: "Descargue una copia JSON local de sus estadísticas de perfil, tablas de finalización y portafolios.",
    deleteAccount: "Eliminar Cuenta Permanentemente",
    deleteDesc: "Depure por completo su perfil, modelos guardados, XP, historial de rachas y logros de DataStride.",
    welcomeBack: "Bienvenido de nuevo",
    currentStreak: "Racha Actual",
    xpPoints: "XP Ganado",
    masteredSkills: "Habilidades Dominadas",
    saveChanges: "Guardar Preferencias",
    notificationCenter: "Centro de Notificaciones",
    clearAll: "Marcar como leídos",
    noNotifications: "No hay alertas sin leer.",
    settings: "Configuración"
  },
  fr: {
    dashboard: "Aperçu",
    workspace: "Analyser",
    learningHub: "Apprendre",
    microSessions: "Détective",
    myPortfolios: "Présenter",
    playground: "Code",
    interviewPrep: "Préparer",
    signOut: "Se Déconnecter",
    verifiedLearner: "Apprenant Vérifié",
    profileSettings: "Paramètres du Profil",
    closeSettings: "Fermer les Paramètres",
    theme: "Thème d'Apparence",
    lightTheme: "Thème Clair",
    darkTheme: "Thème Sombre",
    notifications: "Paramètres de Notification",
    inAppNotifications: "Alertes intégrées",
    emailAchievements: "E-mails de réussite des jalons",
    weeklyReports: "Rapports de progrès hebdomadaires",
    exportData: "Exporter Toutes Mes Données",
    exportDesc: "Téléchargez une copie JSON locale complète de vos statistiques de profil, graphiques et portefeuilles.",
    deleteAccount: "Supprimer Définitivement le Compte",
    deleteDesc: "Purgez complètement votre profil, modèles enregistrés, XP, historique de séries et réalisations de DataStride.",
    welcomeBack: "Bon retour",
    currentStreak: "Série Actuelle",
    xpPoints: "XP Gagné",
    masteredSkills: "Compétences Maîtrisées",
    saveChanges: "Enregistrer les Préférences",
    notificationCenter: "Centre de Notifications",
    clearAll: "Tout marquer comme lu",
    noNotifications: "Aucune alerte non lue.",
    settings: "Paramètres"
  },
  de: {
    dashboard: "Übersicht",
    workspace: "Analysieren",
    learningHub: "Lernen",
    microSessions: "Detektiv",
    myPortfolios: "Präsentieren",
    playground: "Code",
    interviewPrep: "Vorbereiten",
    signOut: "Abmelden",
    verifiedLearner: "Verifizierter Lerner",
    profileSettings: "Profileinstellungen",
    closeSettings: "Einstellungen Schließen",
    theme: "Erscheinungsbild",
    lightTheme: "Helles Design",
    darkTheme: "Dunkles Design",
    notifications: "Benachrichtigungseinstellungen",
    inAppNotifications: "In-App-Benachrichtigungen",
    emailAchievements: "Meilenstein-Erfolgs-E-Mails",
    weeklyReports: "Wöchentliche Fortschrittsberichte",
    exportData: "Alle Meine Daten Exportieren",
    exportDesc: "Laden Sie eine vollständige lokale JSON-Kopie Ihrer Profilstatistiken, Abschlussdiagramme und Portfolios herunter.",
    deleteAccount: "Konto Dauerhaft Löschen",
    deleteDesc: "Löschen Sie Ihr Profil, Ihre gespeicherten Modelle, XP, Ihre Serie und Ihre Erfolge vollständig von DataStride.",
    welcomeBack: "Willkommen zurück",
    currentStreak: "Aktuelle Serie",
    xpPoints: "Erhaltene XP",
    masteredSkills: "Meisterhafte Fähigkeiten",
    saveChanges: "Einstellungen Speichern",
    notificationCenter: "Benachrichtigungszentrum",
    clearAll: "Alle als gelesen markieren",
    noNotifications: "Keine ungelesenen Benachrichtigungen.",
    settings: "Einstellungen"
  },
  ja: {
    dashboard: "概要",
    workspace: "分析する",
    learningHub: "学ぶ",
    microSessions: "探偵",
    myPortfolios: "ショーケース",
    playground: "コード",
    interviewPrep: "準備する",
    signOut: "サインアウト",
    verifiedLearner: "認定学習者",
    profileSettings: "プロファイル設定",
    closeSettings: "設定を閉じる",
    theme: "テーマ設定",
    lightTheme: "ライトテーマ",
    darkTheme: "ダークテーマ",
    notifications: "通知設定",
    inAppNotifications: "アプリ内通知",
    emailAchievements: "実績メール配信",
    weeklyReports: "週次進捗レポート",
    exportData: "すべてのデータをエクスポート",
    exportDesc: "プロファイル統計、進捗状況、作成したポートフォリオを含む完全なJSONデータをダウンロードします。",
    deleteAccount: "アカウントを永久に削除",
    deleteDesc: "DataStrideからアカウント情報、XP、学習履歴、作成したポートフォリオを完全に消去します。",
    welcomeBack: "おかえりなさい",
    currentStreak: "現在の連続日数",
    xpPoints: "獲得XP",
    masteredSkills: "マスターしたスキル",
    saveChanges: "設定を保存する",
    notificationCenter: "通知センター",
    clearAll: "すべて既読にする",
    noNotifications: "未読の通知はありません。",
    settings: "設定"
  }
};
