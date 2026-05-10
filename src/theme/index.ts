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
