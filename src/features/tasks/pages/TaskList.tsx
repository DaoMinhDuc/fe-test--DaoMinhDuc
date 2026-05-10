import React, { useState } from 'react'
import { Typography, Space } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import TaskTable from '../components/TaskTable'
import TaskFilters from '../components/TaskFilters'
import TaskModal from '../components/TaskModal'
import type { Task } from '../../../types/task'
import { useAppSelector } from '../../../store/hooks'
import { selectFilteredTasks } from '../../../store/tasksSlice'
import { AppButton } from '../../../components/shared/AppButton'
import { COLORS } from '../../../theme'
import { useUrlFilters } from '../../../hooks/useUrlFilters'

const { Title, Text } = Typography

const TaskList: React.FC = () => {
  useUrlFilters()
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const filteredTasks = useAppSelector(selectFilteredTasks)
  const handleAddNew = () => {
    setEditingTask(null)
    setModalOpen(true)
  }
  const handleEdit = (task: Task) => {
    setEditingTask(task)
    setModalOpen(true)
  }
  const handleClose = () => {
    setModalOpen(false)
    setEditingTask(null)
  }
  return (
    <div style={{ padding: 24 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          marginBottom: 24,
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div>
          <Title level={3} style={{ margin: 0, color: COLORS.textPrimary }}>
            Danh sách Task
          </Title>
          <Text style={{ color: COLORS.textSecondary }}>
            Tổng cộng <strong style={{ color: COLORS.primaryHover }}>{filteredTasks.length}</strong> task phù hợp
          </Text>
        </div>
        <Space>
          <AppButton
            id="add-new-task-btn"
            type="primary"
            icon={<PlusOutlined />}
            size="large"
            onClick={handleAddNew}
            gradient
            style={{
              height: 44,
              paddingInline: 20,
            }}
          >
            Thêm mới
          </AppButton>
        </Space>
      </div>
      <div className="mb-4">
        <TaskFilters />
      </div>
      <div
        style={{
          background: COLORS.bgCard,
          borderRadius: 16,
          padding: '20px',
          boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
        }}
      >
        <TaskTable onEdit={handleEdit} />
      </div>
      <TaskModal open={modalOpen} editingTask={editingTask} onClose={handleClose} />
    </div>
  )
}
export default TaskList
