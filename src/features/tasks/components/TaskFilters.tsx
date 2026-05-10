import React, { useCallback } from 'react'
import {
  Input,
  Select,
  DatePicker,
  Row,
  Col,
} from 'antd'
import { SearchOutlined, ReloadOutlined, FilterOutlined } from '@ant-design/icons'
import { Icon } from '@iconify/react'
import { useAppDispatch, useAppSelector } from '../../../hooks/useAppStore'
import { setFilter, resetFilters, selectFilters } from '../../../store/tasksSlice'
import { useDebounce } from '../../../hooks/useUtils'
import type { TaskStatus, TaskPriority } from '../../../types/task'
import type { Dayjs } from 'dayjs'
import { AppCard } from '../../../components/shared/AppCard'
import { AppButton } from '../../../components/shared/AppButton'
import { COLORS } from '../../../theme'
const { RangePicker } = DatePicker
const TaskFilters: React.FC = () => {
  const dispatch = useAppDispatch()
  const filters = useAppSelector(selectFilters)
  const dispatchSearch = useCallback(
    (value: string) => dispatch(setFilter({ searchText: value })),
    [dispatch]
  )
  const debouncedSearch = useDebounce(dispatchSearch, 300)
  const handleStatusChange = (values: TaskStatus[]) => {
    dispatch(setFilter({ status: values }))
  }
  const handlePriorityChange = (value: TaskPriority | '') => {
    dispatch(setFilter({ priority: value }))
  }
  const handleDateRangeChange = (
    _: [Dayjs | null, Dayjs | null] | null,
    dateStrings: [string, string]
  ) => {
    if (dateStrings[0] && dateStrings[1]) {
      dispatch(setFilter({ dateRange: dateStrings as [string, string] }))
    } else {
      dispatch(setFilter({ dateRange: null }))
    }
  }
  const handleReset = () => {
    dispatch(resetFilters())
  }
  return (
    <AppCard
      styles={{ body: { padding: '16px 20px' } }}
      style={{ borderRadius: 12, border: '1px solid #fce7f3', boxShadow: '0 2px 12px rgba(236,72,153,0.03)' }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#475569' }}>
          <div style={{ background: COLORS.bgPage, padding: '6px', borderRadius: '8px' }}>
            <FilterOutlined style={{ fontSize: 16, color: COLORS.primary }} />
          </div>
          <span style={{ fontWeight: 600, fontSize: 14 }}>Bộ lọc hiển thị:</span>
        </div>
        <div style={{ flex: '1 1 500px' }}>
          <Row gutter={[12, 12]}>
            <Col xs={24} sm={12} lg={6}>
              <Input.Search
                id="task-search-input"
                placeholder="Tìm theo tiêu đề..."
                allowClear
                onChange={(e) => debouncedSearch(e.target.value)}
                onSearch={(value) => dispatch(setFilter({ searchText: value }))}
                defaultValue={filters.searchText}
                style={{ width: '100%' }}
                prefix={<SearchOutlined style={{ color: COLORS.textMuted }} />}
              />
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Select<TaskStatus[]>
                id="task-status-filter"
                mode="multiple"
                placeholder="Trạng thái"
                allowClear
                value={filters.status}
                onChange={handleStatusChange}
                style={{ width: '100%' }}
                maxTagCount="responsive"
                options={[
                  { value: 'todo', label: 'Todo' },
                  { value: 'in_progress', label: 'In Progress' },
                  { value: 'done', label: 'Done' },
                ]}
              />
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Select<TaskPriority | ''>
                id="task-priority-filter"
                placeholder="Độ ưu tiên"
                allowClear
                value={filters.priority || undefined}
                onChange={handlePriorityChange}
                style={{ width: '100%' }}
                options={[
                  { value: 'high', label: <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icon icon="lucide:circle" style={{ color: COLORS.error, fill: COLORS.error }} /> High</span> },
                  { value: 'medium', label: <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icon icon="lucide:circle" style={{ color: COLORS.priorityMediumIcon, fill: COLORS.priorityMediumIcon }} /> Medium</span> },
                  { value: 'low', label: <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icon icon="lucide:circle" style={{ color: COLORS.priorityLowIcon, fill: COLORS.priorityLowIcon }} /> Low</span> },
                ]}
              />
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <RangePicker
                id="task-date-range-picker"
                placeholder={['Từ ngày', 'Đến ngày']}
                onChange={handleDateRangeChange}
                style={{ width: '100%', borderRadius: 8 }}
                format="DD/MM/YYYY"
              />
            </Col>
          </Row>
        </div>
        <AppButton
          id="task-reset-filter-btn"
          icon={<ReloadOutlined />}
          onClick={handleReset}
          style={{ height: 32 }}
        >
          Đặt lại
        </AppButton>
      </div>
    </AppCard>
  )
}
export default TaskFilters
