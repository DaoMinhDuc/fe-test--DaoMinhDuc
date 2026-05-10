import { COLORS } from '../../../theme'
import React, { useEffect } from 'react'
import {
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  Radio,
  Button,
  Space,
} from 'antd'
import { Icon } from '@iconify/react'
import dayjs from 'dayjs'
import toast from 'react-hot-toast'
import type { Task } from '../../../types/task'
import { useAppDispatch } from '../../../store/hooks'
import { addTask, updateTask } from '../../../store/tasksSlice'
interface TaskModalProps {
  open: boolean
  editingTask: Task | null
  onClose: () => void
}
const TaskModal: React.FC<TaskModalProps> = ({ open, editingTask, onClose }) => {
  const [form] = Form.useForm()
  const dispatch = useAppDispatch()
  useEffect(() => {
    if (open) {
      if (editingTask) {
        form.setFieldsValue({
          ...editingTask,
          dueDate: editingTask.dueDate ? dayjs(editingTask.dueDate) : undefined,
          tags: editingTask.tags ?? [],
        })
      } else {
        form.resetFields()
        form.setFieldsValue({ status: 'todo', priority: 'medium' })
      }
    }
  }, [open, editingTask, form])
  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      const payload = {
        ...values,
        dueDate: values.dueDate ? values.dueDate.format('YYYY-MM-DD') : undefined,
        tags: values.tags ?? [],
      }
      if (editingTask) {
        dispatch(updateTask({ ...editingTask, ...payload }))
        toast.success('Cập nhật task thành công!')
      } else {
        dispatch(addTask(payload))
        toast.success('Thêm task mới thành công!')
      }
      onClose()
    } catch {
      toast.error('Vui lòng kiểm tra lại thông tin.')
    }
  }
  return (
    <Modal
      title={
        <span style={{ fontSize: 18, fontWeight: 700, color: 'COLORS.textPrimary' }}>
          {editingTask ? '✏️ Chỉnh sửa Task' : '➕ Thêm Task mới'}
        </span>
      }
      open={open}
      onCancel={onClose}
      width={600}
      footer={null}
      destroyOnClose
      styles={{ body: { paddingTop: 16 } }}
    >
      <Form
        form={form}
        layout="vertical"
        requiredMark="optional"
      >
        <Form.Item
          name="title"
          label="Tiêu đề"
          rules={[{ required: true, message: 'Vui lòng nhập tiêu đề task' }]}
        >
          <Input
            id="task-form-title"
            placeholder="Nhập tiêu đề task..."
            size="large"
          />
        </Form.Item>
        <Form.Item name="description" label="Mô tả">
          <Input.TextArea
            id="task-form-description"
            placeholder="Nhập mô tả (tuỳ chọn)..."
            rows={3}
            showCount
            maxLength={500}
          />
        </Form.Item>
        <div className="grid grid-cols-2 gap-4">
          <Form.Item
            name="status"
            label="Trạng thái"
            rules={[{ required: true, message: 'Chọn trạng thái' }]}
          >
            <Select
              id="task-form-status"
              size="large"
              options={[
                { value: 'todo', label: 'Todo' },
                { value: 'in_progress', label: 'In Progress' },
                { value: 'done', label: 'Done' },
              ]}
            />
          </Form.Item>
          <Form.Item
            name="assignee"
            label="Người được giao"
          >
            <Input
              id="task-form-assignee"
              placeholder="Tên người phụ trách..."
              size="large"
            />
          </Form.Item>
        </div>
        <Form.Item
          name="priority"
          label="Độ ưu tiên"
          rules={[{ required: true, message: 'Chọn độ ưu tiên' }]}
        >
          <Radio.Group id="task-form-priority" size="large" style={{ width: '100%' }}>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: 'low', label: <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icon icon="lucide:circle" style={{ color: COLORS.priorityLowIcon, fill: COLORS.priorityLowIcon }} /> Low</span>, bg: COLORS.priorityLowBg, border: COLORS.priorityLowBorder, color: COLORS.priorityLowText },
                { value: 'medium', label: <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icon icon="lucide:circle" style={{ color: COLORS.priorityMediumIcon, fill: COLORS.priorityMediumIcon }} /> Medium</span>, bg: COLORS.priorityMediumBg, border: COLORS.priorityMediumBorder, color: COLORS.priorityMediumText },
                { value: 'high', label: <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icon icon="lucide:circle" style={{ color: COLORS.error, fill: COLORS.error }} /> High</span>, bg: COLORS.priorityHighBg, border: COLORS.priorityHighBorder, color: COLORS.priorityHighText },
              ].map((opt) => (
                <Radio.Button
                  key={opt.value}
                  value={opt.value}
                  style={{ textAlign: 'center', height: 40, lineHeight: '38px', borderRadius: 8 }}
                >
                  {opt.label}
                </Radio.Button>
              ))}
            </div>
          </Radio.Group>
        </Form.Item>
        <Form.Item name="dueDate" label="Hạn chót">
          <DatePicker
            id="task-form-duedate"
            size="large"
            style={{ width: '100%' }}
            format="DD/MM/YYYY"
            placeholder="Chọn ngày hạn chót..."
          />
        </Form.Item>
        <Form.Item name="tags" label="Tags">
          <Select
            id="task-form-tags"
            mode="tags"
            size="large"
            placeholder="Nhập tags và nhấn Enter..."
            tokenSeparators={[',']}
            style={{ width: '100%' }}
          />
        </Form.Item>
        <div className="flex justify-end gap-3 pt-2">
          <Space>
            <Button size="large" onClick={onClose} style={{ borderRadius: 8 }}>
              Huỷ
            </Button>
            <Button
              id="task-form-submit-btn"
              type="primary"
              size="large"
              onClick={handleSubmit}
              style={{
                borderRadius: 8,
                background: COLORS.btnGradientPurple,
                border: 'none',
                boxShadow: COLORS.btnShadowPurple,
              }}
            >
              {editingTask ? 'Cập nhật' : 'Thêm Task'}
            </Button>
          </Space>
        </div>
      </Form>
    </Modal>
  )
}
export default TaskModal
