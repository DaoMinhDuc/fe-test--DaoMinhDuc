import React, { useState } from 'react'
import {
  Form,
  Input,
  Button,
  Typography,
  Alert,
  App,
} from 'antd'
import { Icon } from '@iconify/react'
import {
  MailOutlined,
  LockOutlined,
  UserOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
const { Title, Text } = Typography
interface RegisterForm {
  name: string
  email: string
  password: string
  confirmPassword: string
}
const RegisterPage: React.FC = () => {
  const [form] = Form.useForm<RegisterForm>()
  const { register, isLoading } = useAuth()
  const navigate = useNavigate()
  const { message } = App.useApp()
  const [error, setError] = useState<string | null>(null)
  const handleSubmit = async (values: RegisterForm) => {
    setError(null)
    const result = await register(values.name, values.email, values.password)
    if (result.success) {
      void message.success('Đăng ký thành công! Chào mừng bạn.')
      navigate('/', { replace: true })
    } else {
      setError(result.error ?? 'Đăng ký thất bại')
    }
  }
  return (
    <div className="min-h-screen flex" style={{ background: '#f1f5f9' }}>
      <div
        className="hidden lg:flex flex-col justify-between w-2/5 p-12"
        style={{
          background: 'linear-gradient(145deg, #064e3b 0%, #065f46 50%, #047857 100%)',
        }}
      >
        <div className="flex items-center gap-3">
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #34d399, #10b981)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(16,185,129,0.5)',
            }}
          >
            <ThunderboltOutlined style={{ color: '#fff', fontSize: 22 }} />
          </div>
          <Title level={3} style={{ color: '#d1fae5', margin: 0, fontWeight: 800 }}>
            TaskBoard
          </Title>
        </div>
        <div>
          <Title level={2} style={{ color: '#fff', fontWeight: 800, lineHeight: 1.3 }}>
            Bắt đầu miễn phí
            <br />
            <span style={{ color: '#6ee7b7' }}>ngay hôm nay.</span>
          </Title>
          <Text style={{ color: '#a7f3d0', fontSize: 16, lineHeight: 1.7 }}>
            Tham gia cùng hàng nghìn đội nhóm đang sử dụng TaskBoard để tăng năng suất làm việc.
          </Text>
          <div className="mt-8 space-y-4">
            {[
              'Quản lý không giới hạn task',
              'Phân quyền thành viên',
              'Thống kê tiến độ real-time',
              'Không cần thẻ tín dụng',
            ].map((feat) => (
              <div key={feat} style={{ color: '#d1fae5', fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon icon="lucide:check-circle-2" style={{ color: '#ec4899', fontSize: 20 }} /> {feat}
              </div>
            ))}
          </div>
        </div>
        <Text style={{ color: '#6b7280', fontSize: 13 }}>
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
                background: 'linear-gradient(135deg, #34d399, #10b981)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ThunderboltOutlined style={{ color: '#fff', fontSize: 20 }} />
            </div>
            <Title level={3} style={{ margin: 0, color: '#1e293b' }}>
              TaskBoard
            </Title>
          </div>
          <Title level={2} style={{ color: '#1e293b', marginBottom: 4, fontWeight: 800 }}>
            Tạo tài khoản mới 🚀
          </Title>
          <Text style={{ color: '#64748b' }}>
            Điền thông tin bên dưới để bắt đầu sử dụng TaskBoard
          </Text>
          {error && (
            <Alert
              message={error}
              type="error"
              showIcon
              closable
              onClose={() => setError(null)}
              style={{ marginTop: 16, marginBottom: 8, borderRadius: 8 }}
            />
          )}
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            requiredMark={false}
            size="large"
            style={{ marginTop: 24 }}
          >
            <Form.Item
              name="name"
              label={<span style={{ fontWeight: 600, color: '#374151' }}>Họ và tên</span>}
              rules={[
                { required: true, message: 'Vui lòng nhập họ tên' },
                { min: 2, message: 'Tên ít nhất 2 ký tự' },
              ]}
            >
              <Input
                id="register-name"
                prefix={<UserOutlined style={{ color: '#94a3b8' }} />}
                placeholder="Nguyễn Văn A"
                style={{ borderRadius: 10, height: 48 }}
              />
            </Form.Item>
            <Form.Item
              name="email"
              label={<span style={{ fontWeight: 600, color: '#374151' }}>Email</span>}
              rules={[
                { required: true, message: 'Vui lòng nhập email' },
                { type: 'email', message: 'Email không hợp lệ' },
              ]}
            >
              <Input
                id="register-email"
                prefix={<MailOutlined style={{ color: '#94a3b8' }} />}
                placeholder="you@example.com"
                style={{ borderRadius: 10, height: 48 }}
              />
            </Form.Item>
            <Form.Item
              name="password"
              label={<span style={{ fontWeight: 600, color: '#374151' }}>Mật khẩu</span>}
              rules={[
                { required: true, message: 'Vui lòng nhập mật khẩu' },
                { min: 6, message: 'Mật khẩu ít nhất 6 ký tự' },
              ]}
            >
              <Input.Password
                id="register-password"
                prefix={<LockOutlined style={{ color: '#94a3b8' }} />}
                placeholder="Tối thiểu 6 ký tự"
                style={{ borderRadius: 10, height: 48 }}
              />
            </Form.Item>
            <Form.Item
              name="confirmPassword"
              label={<span style={{ fontWeight: 600, color: '#374151' }}>Xác nhận mật khẩu</span>}
              dependencies={['password']}
              rules={[
                { required: true, message: 'Vui lòng xác nhận mật khẩu' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                      return Promise.resolve()
                    }
                    return Promise.reject(new Error('Mật khẩu không khớp'))
                  },
                }),
              ]}
            >
              <Input.Password
                id="register-confirm-password"
                prefix={<LockOutlined style={{ color: '#94a3b8' }} />}
                placeholder="Nhập lại mật khẩu"
                style={{ borderRadius: 10, height: 48 }}
              />
            </Form.Item>
            <Button
              id="register-submit-btn"
              type="primary"
              htmlType="submit"
              block
              loading={isLoading}
              style={{
                height: 48,
                borderRadius: 10,
                background: 'linear-gradient(135deg, #10b981, #059669)',
                border: 'none',
                fontSize: 16,
                fontWeight: 700,
                boxShadow: '0 4px 16px rgba(16,185,129,0.4)',
                marginTop: 8,
              }}
            >
              {isLoading ? 'Đang tạo tài khoản...' : 'Tạo tài khoản'}
            </Button>
          </Form>
          <Text style={{ display: 'block', textAlign: 'center', color: '#64748b', marginTop: 20 }}>
            Đã có tài khoản?{' '}
            <Link to="/login" style={{ color: '#6366f1', fontWeight: 600 }}>
              Đăng nhập
            </Link>
          </Text>
        </div>
      </div>
    </div>
  )
}
export default RegisterPage
