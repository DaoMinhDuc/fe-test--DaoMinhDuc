import type { ThemeConfig } from 'antd'
export const COLORS = {
  primary: '#ec4899',       
  primaryHover: '#db2777',  
  secondary: '#f472b6',     
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#38bdf8',
  textPrimary: '#1e293b',
  textSecondary: '#64748b',
  textMuted: '#94a3b8',
  bgPage: '#fdf2f8',        
  bgCard: '#ffffff',
  bgSidebar: 'linear-gradient(180deg, #be185d 0%, #db2777 60%, #ec4899 100%)', 
  border: '#fce7f3',        
  borderLight: '#fdf2f8',

  // --- MÀU TRẠNG THÁI ƯU TIÊN (PRIORITY) ---
  priorityLowBg: '#f0fdf4',
  priorityLowBorder: '#86efac',
  priorityLowText: '#166534',
  priorityLowIcon: '#22c55e',
  
  priorityMediumBg: '#fffbeb',
  priorityMediumBorder: '#fcd34d',
  priorityMediumText: '#92400e',
  priorityMediumIcon: '#eab308',

  priorityHighBg: '#fff1f2',
  priorityHighBorder: '#fca5a5',
  priorityHighText: '#991b1b',
  priorityHighIcon: '#ef4444',

  // --- DẢI MÀU (GRADIENTS) ---
  btnGradientPurple: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  btnShadowPurple: '0 4px 12px rgba(99,102,241,0.4)',

  // --- Auth Pages (Login - Violet) ---
  authLoginBgLeft: 'linear-gradient(145deg, #4c1d95 0%, #5b21b6 50%, #6d28d9 100%)',
  authLoginIconGradient: 'linear-gradient(135deg, #c084fc, #a855f7)',
  authLoginBtnGradient: 'linear-gradient(135deg, #a855f7, #9333ea)',
  authLoginTextLight: '#f3e8ff',
  authLoginTextMuted: '#e9d5ff',
  authLoginTextHighlight: '#d8b4fe',

  // --- Auth Pages (Register - Emerald) ---
  authRegBgLeft: 'linear-gradient(145deg, #064e3b 0%, #065f46 50%, #047857 100%)',
  authRegIconGradient: 'linear-gradient(135deg, #34d399, #10b981)',
  authRegBtnGradient: 'linear-gradient(135deg, #10b981, #059669)',
  authRegTextLight: '#d1fae5',
  authRegTextMuted: '#a7f3d0',
  authRegTextHighlight: '#6ee7b7',

  // --- Common ---
  textDark: '#374151',
  textGray: '#6b7280',
  linkBlue: '#6366f1',
  bgLight: '#f1f5f9',
  bgLightAlt: '#f8fafc',
}
export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: COLORS.primary,
    colorSuccess: COLORS.success,
    colorWarning: COLORS.warning,
    colorError: COLORS.error,
    colorInfo: COLORS.info,
    borderRadius: 8,
    borderRadiusLG: 12,
    borderRadiusSM: 6,
    fontFamily:
      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    colorBgLayout: COLORS.bgPage,
    colorBgContainer: COLORS.bgCard,
    colorText: COLORS.textPrimary,
    colorTextSecondary: COLORS.textSecondary,
    colorBorder: COLORS.border,
    boxShadow: '0 4px 24px rgba(236, 72, 153, 0.08)',
    boxShadowSecondary: '0 2px 12px rgba(236, 72, 153, 0.06)',
  },
  components: {
    Layout: {
      siderBg: 'transparent',
      headerBg: '#ffffff',
      bodyBg: COLORS.bgPage,
    },
    Table: {
      headerBg: '#fdf2f8',
      rowHoverBg: '#fbcfe8',
      borderColor: '#fce7f3',
      headerColor: '#9d174d',
      headerSortActiveBg: '#fdf2f8',
    },
    Menu: {
      darkItemSelectedBg: 'rgba(255,255,255,0.2)',
      darkItemHoverBg: 'rgba(255,255,255,0.1)',
      darkItemColor: '#fbcfe8',
      darkItemSelectedColor: '#ffffff',
      itemBorderRadius: 8,
    },
    Card: {
      borderRadiusLG: 16,
    },
    Button: {
      borderRadius: 8,
      fontWeight: 500,
    },
    Input: {
      borderRadius: 8,
    },
    Select: {
      borderRadius: 8,
    },
    Modal: {
      borderRadiusLG: 16,
    },
    Form: {
      labelColor: COLORS.textPrimary,
      labelFontSize: 13,
    },
  },
}
