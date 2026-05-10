import React, { useState } from 'react'
import {
  Table,
  Tag,
  Button,
  Space,
  Popconfirm,
  Typography,
  Tooltip,
  Avatar,
  Empty,
} from 'antd'
import {
  EditOutlined,
  DeleteOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons'
import type { ColumnsType, TableRowSelection } from 'antd/es/table/interface'
import type { Task } from '../../../types/task'
import { useAppSelector, useAppDispatch } from '../../../store/hooks'
import {
  selectPaginatedTasks,
  selectFilteredTasks,
  selectPagination,
  deleteTask,
  deleteManyTasks,
  setPage,
  setPageSize,
} from '../../../store/tasksSlice'
import {
  PRIORITY_COLORS,
  PRIORITY_LABELS,
  formatDate,
  isOverdue,
} from '../../../utils/taskUtils'
import StatusSelect from './StatusSelect'
import toast from 'react-hot-toast'
import { COLORS } from '../../../theme'
const { Text } = Typography
interface TaskTableProps {
  onEdit: (task: Task) => void
}
const PRIORITY_SORT_ORDER: Record<Task['priority'], number> = {
  high: 3,
  medium: 2,
  low: 1,
}
const TaskTable: React.FC<TaskTableProps> = ({ onEdit }) => {
  const dispatch = useAppDispatch()
  const paginatedTasks = useAppSelector(selectPaginatedTasks)
  const filteredTasks = useAppSelector(selectFilteredTasks)
  const pagination = useAppSelector(selectPagination)
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  const handleDelete = (id: string) => {
    dispatch(deleteTask(id))
    setSelectedRowKeys((prev) => prev.filter((k) => k !== id))
    toast.success('Xóa task thành công!')
  }
  const handleBulkDelete = () => {
    dispatch(deleteManyTasks(selectedRowKeys as string[]))
    setSelectedRowKeys([])
    toast.success('Xóa các task đã chọn thành công!')
  }
  const rowSelection: TableRowSelection<Task> = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
    selections: [
      Table.SELECTION_ALL,
      Table.SELECTION_INVERT,
      Table.SELECTION_NONE,
    ],
  }
  const columns: ColumnsType<Task> = [
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
      sorter: (a, b) => a.title.localeCompare(b.title),
      render: (text: string, record: Task) => (
        <div>
          <Text strong style={{ color: COLORS.textPrimary, display: 'block' }}>
            {text}
          </Text>
          {record.tags && record.tags.length > 0 && (
            <div className="mt-1 flex flex-wrap gap-1">
              {record.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: 10,
                    background: COLORS.bgLight,
                    color: COLORS.textSecondary,
                    padding: '1px 6px',
                    borderRadius: 4,
                    border: '1px solid #e2e8f0',
                  }}
                >
                  #{tag}
                </span>
              ))}
              {record.tags.length > 3 && (
                <span style={{ fontSize: 10, color: COLORS.textMuted }}>+{record.tags.length - 3}</span>
              )}
            </div>
          )}
        </div>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 150,
      render: (_: string, record: Task) => (
        <StatusSelect taskId={record.id} currentStatus={record.status} />
      ),
    },
    {
      title: 'Ưu tiên',
      dataIndex: 'priority',
      key: 'priority',
      width: 110,
      sorter: (a, b) => PRIORITY_SORT_ORDER[a.priority] - PRIORITY_SORT_ORDER[b.priority],
      render: (priority: Task['priority']) => (
        <Tag color={PRIORITY_COLORS[priority]}>{PRIORITY_LABELS[priority]}</Tag>
      ),
    },
    {
      title: 'Người giao',
      dataIndex: 'assignee',
      key: 'assignee',
      width: 160,
      render: (val?: string) => {
        if (!val) return <Text type="secondary">—</Text>
        const initial = val.charAt(0).toUpperCase()
        return (
          <div className="flex items-center gap-2">
            <Avatar
              size={28}
              style={{
                background: `hsl(${val.charCodeAt(0) * 15 % 360}, 60%, 55%)`,
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              {initial}
            </Avatar>
            <Text style={{ fontSize: 13, color: COLORS.textDark }}>{val}</Text>
          </div>
        )
      },
    },
    {
      title: 'Hạn chót',
      dataIndex: 'dueDate',
      key: 'dueDate',
      width: 120,
      sorter: (a, b) => {
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        return a.dueDate.localeCompare(b.dueDate)
      },
      render: (val?: string, record?: Task) => {
        if (!val) return <Text type="secondary">—</Text>
        const overdue = isOverdue(val) && record?.status !== 'done'
        return (
          <Tooltip title={overdue ? 'Đã quá hạn' : ''}>
            <Text
              style={{
                color: overdue ? COLORS.error : COLORS.textDark,
                fontWeight: overdue ? 600 : 400,
                fontSize: 13,
              }}
            >
              {overdue && <ExclamationCircleOutlined style={{ marginRight: 4, color: COLORS.error }} />}
              {formatDate(val)}
            </Text>
          </Tooltip>
        )
      },
    },
    {
      title: 'Hành động',
      key: 'actions',
      width: 100,
      fixed: 'right',
      render: (_: unknown, record: Task) => (
        <Space size={4}>
          <Tooltip title="Chỉnh sửa">
            <Button
              id={`edit-task-${record.id}`}
              type="text"
              icon={<EditOutlined />}
              size="small"
              onClick={() => onEdit(record)}
              style={{
                color: COLORS.linkBlue,
                background: '#ede9fe',
                borderRadius: 6,
              }}
            />
          </Tooltip>
          <Popconfirm
            title="Xoá task này?"
            description="Hành động này không thể hoàn tác."
            okText="Xoá"
            cancelText="Huỷ"
            okButtonProps={{ danger: true }}
            onConfirm={() => handleDelete(record.id)}
          >
            <Tooltip title="Xoá">
              <Button
                id={`delete-task-${record.id}`}
                type="text"
                icon={<DeleteOutlined />}
                size="small"
                danger
                style={{
                  background: COLORS.priorityHighBg,
                  borderRadius: 6,
                }}
              />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ]
  return (
    <div>
      {selectedRowKeys.length > 0 && (
        <div
          className="flex items-center justify-between px-4 py-3 mb-3 rounded-xl"
          style={{ background: '#ede9fe', border: '1px solid #c4b5fd' }}
        >
          <Text style={{ color: '#5b21b6', fontWeight: 600 }}>
            Đã chọn {selectedRowKeys.length} task
          </Text>
          <Popconfirm
            title={`Xoá ${selectedRowKeys.length} task đã chọn?`}
            description="Hành động này không thể hoàn tác."
            okText="Xoá tất cả"
            cancelText="Huỷ"
            okButtonProps={{ danger: true }}
            onConfirm={handleBulkDelete}
          >
            <Button
              id="bulk-delete-btn"
              danger
              icon={<DeleteOutlined />}
              size="small"
              style={{ borderRadius: 8 }}
            >
              Xoá hàng loạt
            </Button>
          </Popconfirm>
        </div>
      )}
      <Table<Task>
        dataSource={paginatedTasks}
        columns={columns}
        rowKey="id"
        rowSelection={rowSelection}
        className="task-table"
        scroll={{ x: 900 }}
        locale={{ emptyText: <Empty description="Không có task nào" /> }}
        pagination={{
          current: pagination.currentPage,
          pageSize: pagination.pageSize,
          total: filteredTasks.length,
          showSizeChanger: true,
          showTotal: (total, range) => (
            <Text style={{ color: COLORS.textSecondary }}>
              {range[0]}-{range[1]} / <strong>{total}</strong> task
            </Text>
          ),
          pageSizeOptions: ['5', '10', '20', '50'],
          onChange: (page, pageSize) => {
            dispatch(setPage(page))
            if (pageSize !== pagination.pageSize) {
              dispatch(setPageSize(pageSize))
            }
          },
        }}
      />
    </div>
  )
}
export default TaskTable
