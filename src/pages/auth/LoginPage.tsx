import React, { useState } from 'react'
import {
  Form,
  Input,
  Button,
  Checkbox,
  Typography,
  Divider,
  Alert,
  App,
} from 'antd'
import {
  MailOutlined,
  LockOutlined,
  ThunderboltOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
} from '@ant-design/icons'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { COLORS } from '../../theme'
const { Title, Text } = Typography
interface LoginForm {
  email: string
  password: string
  remember: boolean
}
const LoginPage: React.FC = () => {
  const [form] = Form.useForm<LoginForm>()
  const { login, isLoading } = useAuth()
  const navigate = useNavigate()
  const { message } = App.useApp()
  const [error, setError] = useState<string | null>(null)
  const handleSubmit = async (values: LoginForm) => {
    setError(null)
    const result = await login(values.email, values.password)
    if (result.success) {
      void message.success('Đăng nhập thành công!')
      navigate('/', { replace: true })
    } else {
      setError(result.error ?? 'Đăng nhập thất bại')
    }
  }
  const fillDemo = (email: string, password: string) => {
    form.setFieldsValue({ email, password })
  }
  return (
    <div className="min-h-screen flex" style={{ background: COLORS.bgLight }}>
      <div
        className="hidden lg:flex flex-col justify-between w-2/5 p-12"
        style={{
          background: 'linear-gradient(145deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)',
        }}
      >
        <div className="flex items-center gap-3">
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #818cf8, #6366f1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(99,102,241,0.5)',
            }}
          >
            <ThunderboltOutlined style={{ color: COLORS.bgCard, fontSize: 22 }} />
          </div>
          <Title level={3} style={{ color: '#e0e7ff', margin: 0, fontWeight: 800 }}>
            TaskBoard
          </Title>
        </div>
        <div>
          <Title level={2} style={{ color: COLORS.bgCard, fontWeight: 800, lineHeight: 1.3 }}>
            Quản lý công việc
            <br />
            <span style={{ color: '#a5b4fc' }}>hiệu quả hơn.</span>
          </Title>
          <Text style={{ color: '#c7d2fe', fontSize: 16, lineHeight: 1.7 }}>
            TaskBoard giúp đội nhóm của bạn theo dõi tiến độ, phân công nhiệm vụ
            và hoàn thành dự án đúng hạn.
          </Text>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { value: '99%', label: 'Uptime' },
              { value: '500+', label: 'Teams' },
              { value: '10k+', label: 'Tasks done' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center p-4 rounded-2xl"
                style={{ background: 'rgba(255,255,255,0.08)' }}
              >
                <div style={{ fontSize: 24, fontWeight: 800, color: '#a5b4fc' }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: 12, color: '#c7d2fe' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <Text style={{ color: COLORS.textGray, fontSize: 13 }}>
          © 2026 TaskBoard. All rights reserved.
        </Text>
      </div>
      <div className="flex-1 flex items-center justify-center p-6 lg:p-16">
        <div style={{ width: '100%', maxWidth: 440 }}>
          <div className="flex lg:hidden items-center gap-3 mb-8 justify-center">
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: 'linear-gradient(135deg, #818cf8, #6366f1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ThunderboltOutlined style={{ color: COLORS.bgCard, fontSize: 20 }} />
            </div>
            <Title level={3} style={{ margin: 0, color: COLORS.textPrimary }}>
              TaskBoard
            </Title>
          </div>
          <Title level={2} style={{ color: COLORS.textPrimary, marginBottom: 4, fontWeight: 800 }}>
            Chào mừng trở lại 👋
          </Title>
          <Text style={{ color: COLORS.textSecondary }}>
            Đăng nhập vào tài khoản của bạn để tiếp tục
          </Text>
          <div
            className="mt-6 mb-4 p-4 rounded-xl"
            style={{ background: '#ede9fe', border: '1px dashed #c4b5fd' }}
          >
            <Text style={{ color: '#5b21b6', fontSize: 12, fontWeight: 600 }}>
              🎯 Tài khoản demo:
            </Text>
            <div className="flex gap-2 mt-2 flex-wrap">
              <Button
                size="small"
                style={{ fontSize: 11, borderRadius: 6 }}
                onClick={() => fillDemo('admin@taskboard.vn', 'admin123')}
              >
                Admin (admin@taskboard.vn / admin123)
              </Button>
              <Button
                size="small"
                style={{ fontSize: 11, borderRadius: 6 }}
                onClick={() => fillDemo('binh@taskboard.vn', '123456')}
              >
                Member
              </Button>
            </div>
          </div>
          {error && (
            <Alert
              message={error}
              type="error"
              showIcon
              closable
              onClose={() => setError(null)}
              style={{ marginBottom: 16, borderRadius: 8 }}
            />
          )}
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            requiredMark={false}
            size="large"
          >
            <Form.Item
              name="email"
              label={<span style={{ fontWeight: 600, color: COLORS.textDark }}>Email</span>}
              rules={[
                { required: true, message: 'Vui lòng nhập email' },
                { type: 'email', message: 'Email không hợp lệ' },
              ]}
            >
              <Input
                id="login-email"
                prefix={<MailOutlined style={{ color: COLORS.textMuted }} />}
                placeholder="you@example.com"
                style={{ borderRadius: 10, height: 48 }}
              />
            </Form.Item>
            <Form.Item
              name="password"
              label={<span style={{ fontWeight: 600, color: COLORS.textDark }}>Mật khẩu</span>}
              rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}
            >
              <Input.Password
                id="login-password"
                prefix={<LockOutlined style={{ color: COLORS.textMuted }} />}
                placeholder="Nhập mật khẩu..."
                style={{ borderRadius: 10, height: 48 }}
                iconRender={(visible) =>
                  visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                }
              />
            </Form.Item>
            <div className="flex items-center justify-between mb-4">
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>
                  <span style={{ color: COLORS.textDark, fontSize: 14 }}>Ghi nhớ đăng nhập</span>
                </Checkbox>
              </Form.Item>
              <Text style={{ color: COLORS.linkBlue, fontSize: 14, cursor: 'pointer', fontWeight: 500 }}>
                Quên mật khẩu?
              </Text>
            </div>
            <Button
              id="login-submit-btn"
              type="primary"
              htmlType="submit"
              block
              loading={isLoading}
              style={{
                height: 48,
                borderRadius: 10,
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                border: 'none',
                fontSize: 16,
                fontWeight: 700,
                boxShadow: '0 4px 16px rgba(99,102,241,0.4)',
              }}
            >
              {isLoading ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </Button>
          </Form>
          <Divider style={{ color: COLORS.textMuted, fontSize: 13 }}>hoặc</Divider>
          <Text style={{ display: 'block', textAlign: 'center', color: COLORS.textSecondary }}>
            Chưa có tài khoản?{' '}
            <Link to="/register" style={{ color: COLORS.linkBlue, fontWeight: 600 }}>
              Đăng ký ngay
            </Link>
          </Text>
        </div>
      </div>
    </div>
  )
}
export default LoginPage
