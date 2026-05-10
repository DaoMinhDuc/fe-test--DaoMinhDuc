import {
  Statistic,
  Progress,
  Table,
  Tag,
  Typography,
  Tooltip,
  Row,
  Col,
} from 'antd'
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  SyncOutlined,
  UnorderedListOutlined,
  ArrowUpOutlined,
} from '@ant-design/icons'
import { Icon } from '@iconify/react'
import { useAppSelector } from '../../../store/hooks'
import {
  selectTaskStats,
  selectRecentTasks,
} from '../../../store/tasksSlice'
import { STATUS_COLORS, STATUS_LABELS, PRIORITY_COLORS, PRIORITY_LABELS, formatDate } from '../../../utils/taskUtils'
import type { Task } from '../../../types/task'
import type { ColumnsType } from 'antd/es/table'
import { AppCard } from '../../../components/shared/AppCard'
import { COLORS } from '../../../theme'
const { Title, Text } = Typography
const Dashboard: React.FC = () => {
  const stats = useAppSelector(selectTaskStats)
  const recentTasks = useAppSelector(selectRecentTasks)
  const donePercent = stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0
  const inProgressPercent = stats.total > 0 ? Math.round((stats.inProgress / stats.total) * 100) : 0
  const todoPercent = stats.total > 0 ? Math.round((stats.todo / stats.total) * 100) : 0
  const statCards = [
    {
      title: 'Tổng Task',
      value: stats.total,
      icon: <UnorderedListOutlined style={{ fontSize: 28 }} />,
      gradient: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
      color: COLORS.primaryHover,
    },
    {
      title: 'Todo',
      value: stats.todo,
      icon: <ClockCircleOutlined style={{ fontSize: 28 }} />,
      gradient: 'linear-gradient(135deg, #f472b6 0%, #ec4899 100%)',
      color: COLORS.secondary,
    },
    {
      title: 'In Progress',
      value: stats.inProgress,
      icon: <SyncOutlined spin style={{ fontSize: 28 }} />,
      gradient: 'linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)',
      color: '#0284c7',
    },
    {
      title: 'Done',
      value: stats.done,
      icon: <CheckCircleOutlined style={{ fontSize: 28 }} />,
      gradient: 'linear-gradient(135deg, #34d399 0%, #059669 100%)',
      color: '#059669',
    },
  ]
  const recentColumns: ColumnsType<Task> = [
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
      render: (text: string) => (
        <Text strong style={{ color: COLORS.textPrimary }}>{text}</Text>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: Task['status']) => (
        <Tag color={STATUS_COLORS[status]}>{STATUS_LABELS[status]}</Tag>
      ),
    },
    {
      title: 'Ưu tiên',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority: Task['priority']) => (
        <Tag color={PRIORITY_COLORS[priority]}>{PRIORITY_LABELS[priority]}</Tag>
      ),
    },
    {
      title: 'Người giao',
      dataIndex: 'assignee',
      key: 'assignee',
      render: (val?: string) => val ?? '—',
    },
    {
      title: 'Hạn chót',
      dataIndex: 'dueDate',
      key: 'dueDate',
      render: (val?: string) => formatDate(val),
    },
  ]
  return (
    <div style={{ padding: 24 }}>
      <div style={{ marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0, color: COLORS.textPrimary }}>
          Overview
        </Title>
        <Text style={{ color: COLORS.textSecondary }}>Tổng quan tiến độ công việc</Text>
      </div>
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        {statCards.map((card) => (
          <Col xs={24} sm={12} lg={6} key={card.title}>
            <AppCard>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div>
                  <Text style={{ color: COLORS.textSecondary, fontSize: 14, fontWeight: 600 }}>
                    {card.title}
                  </Text>
                  <Statistic
                    value={card.value}
                    valueStyle={{ fontSize: 32, fontWeight: 800, color: COLORS.textPrimary, lineHeight: 1.2, marginTop: 4 }}
                  />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 8 }}>
                    <div style={{ background: `${card.color}15`, padding: '2px 8px', borderRadius: 12, display: 'flex', alignItems: 'center' }}>
                      <ArrowUpOutlined style={{ color: card.color, fontSize: 10 }} />
                      <Text style={{ color: card.color, fontSize: 12, fontWeight: 600, marginLeft: 4 }}>
                        {card.value > 0 ? `${Math.round((card.value / stats.total) * 100)}%` : '0%'}
                      </Text>
                    </div>
                    <Text style={{ color: COLORS.textMuted, fontSize: 12 }}>tổng số</Text>
                  </div>
                </div>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 16,
                    background: card.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: COLORS.bgCard,
                    boxShadow: `0 8px 16px ${card.color}30`,
                  }}
                >
                  {card.icon}
                </div>
              </div>
            </AppCard>
          </Col>
        ))}
      </Row>
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col xs={24} lg={15}>
          <AppCard
            title={
              <span style={{ fontWeight: 700, color: COLORS.textPrimary, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon icon="lucide:trending-up" style={{ color: COLORS.primary, fontSize: 20 }} /> Tiến độ dự án
              </span>
            }
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 32 }}>
              <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: 24 }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <Text style={{ color: COLORS.textPrimary, fontWeight: 600 }}>Hoàn thành</Text>
                    <Text strong style={{ color: '#059669' }}>{stats.done} / {stats.total}</Text>
                  </div>
                  <Progress percent={donePercent} strokeColor={COLORS.success} trailColor={COLORS.authRegTextLight} showInfo={false} strokeWidth={12} />
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <Text style={{ color: COLORS.textPrimary, fontWeight: 600 }}>Đang thực hiện</Text>
                    <Text strong style={{ color: '#0284c7' }}>{stats.inProgress} / {stats.total}</Text>
                  </div>
                  <Progress percent={inProgressPercent} strokeColor={COLORS.info} trailColor="#e0f2fe" showInfo={false} strokeWidth={12} />
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <Text style={{ color: COLORS.textPrimary, fontWeight: 600 }}>Cần làm</Text>
                    <Text strong style={{ color: COLORS.primaryHover }}>{stats.todo} / {stats.total}</Text>
                  </div>
                  <Progress percent={todoPercent} strokeColor={COLORS.secondary} trailColor={COLORS.border} showInfo={false} strokeWidth={12} />
                </div>
              </div>
              <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, background: COLORS.bgLightAlt, borderRadius: 16, border: '1px solid #f1f5f9', margin: '0 auto' }}>
                <Progress
                  type="dashboard"
                  percent={donePercent}
                  size={140}
                  strokeWidth={10}
                  strokeColor={{ '0%': '#34d399', '100%': '#059669' }}
                  format={(pct) => (
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 28, fontWeight: 800, color: '#059669' }}>{pct}%</div>
                      <div style={{ fontSize: 12, color: COLORS.textSecondary, fontWeight: 500 }}>Tiến độ</div>
                    </div>
                  )}
                />
              </div>
            </div>
          </AppCard>
        </Col>
        <Col xs={24} lg={9}>
          <AppCard
            title={
              <span style={{ fontWeight: 700, color: COLORS.textPrimary, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon icon="lucide:pie-chart" style={{ color: COLORS.primary, fontSize: 20 }} /> Phân bổ
              </span>
            }
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'Todo', value: stats.todo, color: COLORS.secondary, bg: COLORS.border, icon: 'lucide:clipboard-list' },
                { label: 'In Progress', value: stats.inProgress, color: COLORS.info, bg: '#e0f2fe', icon: 'lucide:refresh-cw' },
                { label: 'Done', value: stats.done, color: COLORS.success, bg: COLORS.authRegTextLight, icon: 'lucide:check-circle' },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 12, borderRadius: 12, background: item.bg }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Icon icon={item.icon} style={{ fontSize: 20, color: item.color }} />
                    <Text style={{ fontWeight: 600, color: COLORS.textPrimary }}>{item.label}</Text>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Tooltip title={`${item.value} task`}>
                      <div
                        style={{
                          minWidth: 36,
                          height: 36,
                          borderRadius: 10,
                          background: item.color,
                          color: COLORS.bgCard,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 800,
                          fontSize: 16,
                          padding: '0 8px',
                        }}
                      >
                        {item.value}
                      </div>
                    </Tooltip>
                    <Progress
                      type="line"
                      percent={stats.total > 0 ? Math.round((item.value / stats.total) * 100) : 0}
                      strokeColor={item.color}
                      showInfo={false}
                      style={{ width: 80 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </AppCard>
        </Col>
      </Row>
      <AppCard
        title={
          <span style={{ fontWeight: 700, color: COLORS.textPrimary, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon icon="lucide:clock" style={{ color: COLORS.primary, fontSize: 20 }} /> 5 Task được tạo gần nhất
          </span>
        }
      >
        <Table<Task>
          dataSource={recentTasks}
          columns={recentColumns}
          rowKey="id"
          pagination={false}
          size="middle"
          scroll={{ x: 800 }}
        />
      </AppCard>
    </div>
  )
}
export default Dashboard
