import React from 'react'
import { Select } from 'antd'
import { useAppDispatch } from '../../../store/hooks'
import { updateTaskStatus } from '../../../store/tasksSlice'
import { STATUS_LABELS } from '../../../utils/taskUtils'
import type { TaskStatus } from '../../../types/task'
import toast from 'react-hot-toast'
interface StatusSelectProps {
  taskId: string
  currentStatus: TaskStatus
}
const STATUS_OPTIONS: { value: TaskStatus; label: string; color: string }[] = [
  { value: 'todo', label: STATUS_LABELS.todo, color: '#94a3b8' },
  { value: 'in_progress', label: STATUS_LABELS.in_progress, color: '#38bdf8' },
  { value: 'done', label: STATUS_LABELS.done, color: '#10b981' },
]
const StatusSelect: React.FC<StatusSelectProps> = ({ taskId, currentStatus }) => {
  const dispatch = useAppDispatch()
  const handleChange = (value: TaskStatus) => {
    dispatch(updateTaskStatus({ id: taskId, status: value }))
    toast.success('Cập nhật trạng thái thành công!')
  }
  return (
    <Select
      value={currentStatus}
      onChange={handleChange}
      size="small"
      style={{
        minWidth: 120,
        borderRadius: 20,
      }}
      popupMatchSelectWidth={false}
      className={`status-select-${currentStatus}`}
    >
      {STATUS_OPTIONS.map((opt) => (
        <Select.Option key={opt.value} value={opt.value}>
          <span style={{ color: opt.color, fontWeight: 500 }}>{opt.label}</span>
        </Select.Option>
      ))}
    </Select>
  )
}
export default StatusSelect
