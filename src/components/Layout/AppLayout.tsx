import React from 'react'
import { Layout, Menu, Typography, Badge, Dropdown, Avatar, Button } from 'antd'
import { Icon } from '@iconify/react'
import {
  DashboardOutlined,
  UnorderedListOutlined,
  ThunderboltOutlined,
  LogoutOutlined,
  UserOutlined,
  SettingOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
} from '@ant-design/icons'
import { useNavigate, useLocation, Outlet } from 'react-router-dom'
import { useAppSelector, useAppDispatch } from '../../hooks/useAppStore'
import { selectTaskStats } from '../../store/tasksSlice'
import { selectIsDarkMode, toggleTheme } from '../../store/themeSlice'
import { useAuth } from '../../hooks/useAuth'
import { COLORS } from '../../theme'
const { Sider, Header, Content } = Layout
const { Title, Text } = Typography
const NAV_ITEMS = [
  { key: '/', icon: <DashboardOutlined />, label: 'Dashboard' },
  { key: '/tasks', icon: <UnorderedListOutlined />, label: 'Danh sách Task' },
]
const AppLayout: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useAppDispatch()
  const stats = useAppSelector(selectTaskStats)
  const isDarkMode = useAppSelector(selectIsDarkMode)
  const { user, logout } = useAuth()
  const [collapsed, setCollapsed] = React.useState(false)
  const [isMobile, setIsMobile] = React.useState(false)
  const selectedKey = location.pathname === '/' ? '/' : '/tasks'
  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Hồ sơ cá nhân',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Cài đặt',
    },
    { type: 'divider' as const },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Đăng xuất',
      danger: true,
    },
  ]
  const handleUserMenuClick = ({ key }: { key: string }) => {
    if (key === 'logout') logout()
  }
  const userInitial = user?.name?.charAt(0).toUpperCase() ?? 'U'
  const userAvatarBg = `hsl(${(user?.name?.charCodeAt(0) ?? 65) * 15 % 360}, 60%, 55%)`
  const pageTitles: Record<string, string> = {
    '/': 'Dashboard',
    '/tasks': 'Quản lý Task',
  }
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        width={240}
        breakpoint="lg"
        collapsedWidth={0}
        onBreakpoint={(broken) => {
          setIsMobile(broken)
          if (broken) setCollapsed(true)
        }}
        onCollapse={(value) => setCollapsed(value)}
        collapsed={collapsed}
        style={{
          background: COLORS.bgSidebar,
          boxShadow: '4px 0 20px rgba(236,72,153,0.15)',
          position: 'fixed',
          top: 0,
          left: 0,
          height: '100vh',
          zIndex: 100,
          overflowY: 'auto',
          overflowX: 'hidden',
        }}
        theme="dark"
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'flex-start',
            gap: 12,
            padding: collapsed ? '20px 0 16px' : '20px 20px 16px',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #fbcfe8, #f472b6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(244,114,182,0.5)',
              flexShrink: 0,
            }}
          >
            <ThunderboltOutlined style={{ color: '#be185d', fontSize: 18 }} />
          </div>
          {!collapsed && (
            <Title
              level={4}
              style={{
                color: COLORS.bgPage,
                margin: 0,
                fontWeight: 800,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
              }}
            >
              TaskBoard
            </Title>
          )}
        </div>
        {!collapsed && (
          <div
            style={{
              margin: '16px 12px',
              padding: '12px 16px',
              borderRadius: 12,
              background: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            <Text style={{ color: '#fbcfe8', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Tổng công việc
            </Text>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6 }}>
              <span style={{ color: COLORS.bgCard, fontSize: 28, fontWeight: 800, lineHeight: 1 }}>
                {stats.total}
              </span>
              <div>
                <div style={{ fontSize: 11, color: COLORS.authRegTextMuted, fontWeight: 500 }}>
                  ✓ {stats.done} done
                </div>
                <div style={{ fontSize: 11, color: '#fde047', fontWeight: 500 }}>
                  ⟳ {stats.inProgress} in progress
                </div>
              </div>
            </div>
          </div>
        )}
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedKey]}
          style={{
            background: 'transparent',
            border: 'none',
            padding: '0 8px',
            marginTop: collapsed ? 16 : 0,
          }}
          items={NAV_ITEMS.map((item) => ({
            key: item.key,
            icon: item.icon,
            label:
              item.key === '/tasks' && !collapsed ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span>{item.label}</span>
                  {stats.inProgress > 0 && (
                    <Badge
                      count={stats.inProgress}
                      size="small"
                      style={{ background: COLORS.primary, fontSize: 10, minWidth: 18, height: 18, lineHeight: '18px', boxShadow: 'none' }}
                    />
                  )}
                </span>
              ) : (
                item.label
              ),
            onClick: () => navigate(item.key),
            style: {
              borderRadius: 8,
              marginBottom: 2,
              height: 44,
            },
          }))}
        />
      </Sider>

      {isMobile && !collapsed && (
        <div
          onClick={() => setCollapsed(true)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0,0,0,0.4)',
            zIndex: 99,
          }}
        />
      )}

      <Layout style={{ marginLeft: isMobile ? 0 : (collapsed ? 0 : 240), minHeight: '100vh', background: COLORS.bgPage, transition: 'margin-left 0.2s' }}>
        <Header
          style={{
            background: COLORS.bgCard,
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 1px 8px rgba(0,0,0,0.06)',
            height: 64,
            position: 'sticky',
            top: 0,
            zIndex: 90,
            borderBottom: '1px solid #f1f5f9',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: '18px',
                width: 40,
                height: 40,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            />
            <Title level={4} style={{ margin: 0, color: COLORS.textPrimary, fontWeight: 700 }}>
              {pageTitles[selectedKey]}
            </Title>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Dropdown
              menu={{
                items: userMenuItems,
                onClick: handleUserMenuClick,
              }}
              placement="bottomRight"
              trigger={['click']}
            >
              <div
                style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
              >
                <Badge dot color={COLORS.priorityLowIcon} offset={[-2, 28]}>
                  <Avatar
                    style={{
                      background: userAvatarBg,
                      fontWeight: 700,
                      fontSize: 14,
                    }}
                    size={36}
                  >
                    {userInitial}
                  </Avatar>
                </Badge>
                <div style={{ lineHeight: 1.3 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, color: COLORS.textPrimary }}>
                    {user?.name ?? 'User'}
                  </div>
                  <div style={{ fontSize: 11, color: COLORS.textMuted, textTransform: 'capitalize' }}>
                    {user?.role ?? 'member'}
                  </div>
                </div>
              </div>
            </Dropdown>
            <Button
              type="text"
              icon={<Icon icon={isDarkMode ? "lucide:sun" : "lucide:moon"} fontSize={20} />}
              onClick={() => dispatch(toggleTheme())}
              style={{
                width: 40,
                height: 40,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isDarkMode ? '#fbbf24' : '#64748b'
              }}
            />
          </div>
        </Header>
        <Content style={{ minHeight: 'calc(100vh - 64px)' }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}
export default AppLayout
