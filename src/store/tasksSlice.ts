import { createSlice, createSelector, type PayloadAction } from '@reduxjs/toolkit'
import type { Task, TasksState, TaskStatus, TaskPriority } from '../types/task'
import { generateId } from '../utils/taskUtils'
import type { RootState } from './index'
const mockTasks: Task[] = [
  {
    id: 'task-001',
    title: 'Thiết kế giao diện Dashboard',
    description: 'Tạo wireframe và mockup cho trang Dashboard chính của ứng dụng',
    status: 'done',
    priority: 'high',
    assignee: 'Nguyễn Văn An',
    dueDate: '2026-04-30',
    createdAt: '2026-04-01T08:00:00Z',
    tags: ['design', 'ui', 'dashboard'],
  },
  {
    id: 'task-002',
    title: 'Tích hợp API xác thực người dùng',
    description: 'Kết nối với OAuth2 và xử lý JWT token',
    status: 'done',
    priority: 'high',
    assignee: 'Trần Thị Bình',
    dueDate: '2026-04-25',
    createdAt: '2026-04-03T09:30:00Z',
    tags: ['backend', 'auth', 'api'],
  },
  {
    id: 'task-003',
    title: 'Viết unit test cho module thanh toán',
    description: 'Phủ test coverage tối thiểu 80% cho payment module',
    status: 'in_progress',
    priority: 'high',
    assignee: 'Lê Minh Cường',
    dueDate: '2026-05-15',
    createdAt: '2026-04-10T10:00:00Z',
    tags: ['testing', 'payment'],
  },
  {
    id: 'task-004',
    title: 'Tối ưu hóa hiệu năng database',
    description: 'Thêm index cho các bảng thường xuyên query, xem xét caching',
    status: 'in_progress',
    priority: 'medium',
    assignee: 'Phạm Đức Dũng',
    dueDate: '2026-05-20',
    createdAt: '2026-04-12T11:00:00Z',
    tags: ['database', 'performance', 'optimization'],
  },
  {
    id: 'task-005',
    title: 'Cập nhật tài liệu API',
    description: 'Cập nhật Swagger docs cho tất cả endpoints mới trong sprint',
    status: 'todo',
    priority: 'low',
    assignee: 'Hoàng Thị Emly',
    dueDate: '2026-05-25',
    createdAt: '2026-04-15T08:30:00Z',
    tags: ['docs', 'api'],
  },
  {
    id: 'task-006',
    title: 'Xây dựng tính năng export báo cáo',
    description: 'Cho phép xuất dữ liệu dạng Excel và PDF',
    status: 'todo',
    priority: 'medium',
    assignee: 'Vũ Thanh Phong',
    dueDate: '2026-05-28',
    createdAt: '2026-04-18T09:00:00Z',
    tags: ['feature', 'export', 'report'],
  },
  {
    id: 'task-007',
    title: 'Implement dark mode',
    description: 'Thêm tùy chọn giao diện tối cho toàn bộ ứng dụng',
    status: 'todo',
    priority: 'low',
    assignee: 'Nguyễn Thị Giang',
    dueDate: '2026-06-01',
    createdAt: '2026-04-20T10:30:00Z',
    tags: ['ui', 'feature', 'theme'],
  },
  {
    id: 'task-008',
    title: 'Sửa lỗi responsive trên mobile',
    description: 'Một số layout bị vỡ trên màn hình nhỏ hơn 375px',
    status: 'in_progress',
    priority: 'high',
    assignee: 'Đỗ Mạnh Hùng',
    dueDate: '2026-05-12',
    createdAt: '2026-04-22T14:00:00Z',
    tags: ['bug', 'mobile', 'responsive'],
  },
  {
    id: 'task-009',
    title: 'Setup CI/CD pipeline',
    description: 'Cấu hình GitHub Actions cho deploy tự động lên staging',
    status: 'done',
    priority: 'medium',
    assignee: 'Trần Văn Inh',
    dueDate: '2026-04-28',
    createdAt: '2026-04-24T08:00:00Z',
    tags: ['devops', 'ci-cd'],
  },
  {
    id: 'task-010',
    title: 'Nghiên cứu thư viện data visualization',
    description: 'Đánh giá Chart.js, Recharts và D3.js cho các biểu đồ phức tạp',
    status: 'done',
    priority: 'low',
    assignee: 'Lý Thị Khánh',
    dueDate: '2026-04-26',
    createdAt: '2026-04-26T09:00:00Z',
    tags: ['research', 'charts'],
  },
  {
    id: 'task-011',
    title: 'Implement tìm kiếm full-text',
    description: 'Tích hợp Elasticsearch cho chức năng tìm kiếm nâng cao',
    status: 'todo',
    priority: 'medium',
    assignee: 'Nguyễn Hữu Long',
    dueDate: '2026-06-05',
    createdAt: '2026-04-28T10:00:00Z',
    tags: ['feature', 'search', 'elasticsearch'],
  },
  {
    id: 'task-012',
    title: 'Cấu hình monitoring và alerting',
    description: 'Setup Grafana + Prometheus cho production monitoring',
    status: 'todo',
    priority: 'high',
    assignee: 'Bùi Thị Mai',
    dueDate: '2026-05-30',
    createdAt: '2026-04-29T11:00:00Z',
    tags: ['devops', 'monitoring'],
  },
  {
    id: 'task-013',
    title: 'Refactor authentication module',
    description: 'Tách biệt logic auth thành microservice riêng',
    status: 'in_progress',
    priority: 'high',
    assignee: 'Trần Văn Nam',
    dueDate: '2026-05-18',
    createdAt: '2026-04-30T08:30:00Z',
    tags: ['refactor', 'auth', 'microservice'],
  },
  {
    id: 'task-014',
    title: 'Thiết kế email templates',
    description: 'Tạo template cho notification, verification và welcome email',
    status: 'todo',
    priority: 'low',
    assignee: 'Võ Thị Oanh',
    dueDate: '2026-06-10',
    createdAt: '2026-05-01T09:00:00Z',
    tags: ['design', 'email'],
  },
  {
    id: 'task-015',
    title: 'Performance audit toàn bộ frontend',
    description: 'Chạy Lighthouse audit và fix các vấn đề về Core Web Vitals',
    status: 'todo',
    priority: 'medium',
    assignee: 'Phan Văn Phúc',
    dueDate: '2026-06-08',
    createdAt: '2026-05-02T10:00:00Z',
    tags: ['performance', 'frontend', 'audit'],
  },
  {
    id: 'task-016',
    title: 'Implement WebSocket notifications',
    description: 'Thêm real-time notification cho người dùng khi có update mới',
    status: 'in_progress',
    priority: 'medium',
    assignee: 'Nguyễn Thị Quỳnh',
    dueDate: '2026-05-22',
    createdAt: '2026-05-03T11:00:00Z',
    tags: ['feature', 'websocket', 'notification'],
  },
  {
    id: 'task-017',
    title: 'Code review quy trình và guidelines',
    description: 'Viết tài liệu hướng dẫn code review cho team',
    status: 'done',
    priority: 'low',
    assignee: 'Đặng Văn Sơn',
    dueDate: '2026-05-05',
    createdAt: '2026-05-04T08:00:00Z',
    tags: ['docs', 'process'],
  },
  {
    id: 'task-018',
    title: 'Security audit và penetration testing',
    description: 'Thuê đơn vị third-party để audit bảo mật hệ thống',
    status: 'todo',
    priority: 'high',
    assignee: 'Lê Thị Thanh',
    dueDate: '2026-06-15',
    createdAt: '2026-05-05T09:30:00Z',
    tags: ['security', 'audit'],
  },
  {
    id: 'task-019',
    title: 'Migrate database lên PostgreSQL 16',
    description: 'Nâng cấp từ PostgreSQL 14 và tận dụng các tính năng mới',
    status: 'todo',
    priority: 'medium',
    assignee: 'Trương Văn Uy',
    dueDate: '2026-06-20',
    createdAt: '2026-05-06T10:00:00Z',
    tags: ['database', 'migration'],
  },
  {
    id: 'task-020',
    title: 'Xây dựng admin panel',
    description: 'Tạo giao diện quản trị cho super admin quản lý users và permissions',
    status: 'todo',
    priority: 'high',
    assignee: 'Nguyễn Thị Vân',
    dueDate: '2026-06-25',
    createdAt: '2026-05-07T11:00:00Z',
    tags: ['feature', 'admin', 'ui'],
  },
  {
    id: 'task-021',
    title: 'Optimize image loading với CDN',
    description: 'Tích hợp Cloudflare CDN và implement lazy loading cho images',
    status: 'in_progress',
    priority: 'low',
    assignee: 'Bùi Văn Xuân',
    dueDate: '2026-05-25',
    createdAt: '2026-05-08T08:00:00Z',
    tags: ['performance', 'cdn', 'image'],
  },
  {
    id: 'task-022',
    title: 'Implement multi-language support',
    description: 'Thêm i18n cho tiếng Anh và tiếng Việt với react-i18next',
    status: 'todo',
    priority: 'medium',
    assignee: 'Phạm Thị Yến',
    dueDate: '2026-06-28',
    createdAt: '2026-05-09T09:00:00Z',
    tags: ['feature', 'i18n', 'localization'],
  },
]
const initialState: TasksState = {
  items: mockTasks,
  filters: {
    searchText: '',
    status: [],
    priority: '',
    dateRange: null,
  },
  pagination: {
    currentPage: 1,
    pageSize: 10,
  },
}
const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Omit<Task, 'id' | 'createdAt'>>) => {
      const newTask: Task = {
        ...action.payload,
        id: generateId(),
        createdAt: new Date().toISOString(),
      }
      state.items.unshift(newTask)
      state.pagination.currentPage = 1
    },
    updateTask: (state, action: PayloadAction<Task>) => {
      const index = state.items.findIndex((t) => t.id === action.payload.id)
      if (index !== -1) {
        state.items[index] = action.payload
      }
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((t) => t.id !== action.payload)
    },
    deleteManyTasks: (state, action: PayloadAction<string[]>) => {
      const ids = new Set(action.payload)
      state.items = state.items.filter((t) => !ids.has(t.id))
    },
    updateTaskStatus: (
      state,
      action: PayloadAction<{ id: string; status: TaskStatus }>
    ) => {
      const task = state.items.find((t) => t.id === action.payload.id)
      if (task) {
        task.status = action.payload.status
      }
    },
    setFilter: (
      state,
      action: PayloadAction<
        Partial<{ searchText: string; status: TaskStatus[]; priority: TaskPriority | ''; dateRange: [string, string] | null }>
      >
    ) => {
      state.filters = { ...state.filters, ...action.payload }
      state.pagination.currentPage = 1
    },
    resetFilters: (state) => {
      state.filters = initialState.filters
      state.pagination.currentPage = 1
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.pagination.currentPage = action.payload
    },
    setPageSize: (state, action: PayloadAction<number>) => {
      state.pagination.pageSize = action.payload
      state.pagination.currentPage = 1
    },
  },
})
export const {
  addTask,
  updateTask,
  deleteTask,
  deleteManyTasks,
  updateTaskStatus,
  setFilter,
  resetFilters,
  setPage,
  setPageSize,
} = tasksSlice.actions
const selectTasksState = (state: RootState) => state.tasks
export const selectAllTasks = createSelector(
  selectTasksState,
  (s) => s.items
)
export const selectFilters = createSelector(
  selectTasksState,
  (s) => s.filters
)
export const selectPagination = createSelector(
  selectTasksState,
  (s) => s.pagination
)
export const selectFilteredTasks = createSelector(
  selectAllTasks,
  selectFilters,
  (items, filters) => {
    let result = [...items]
    if (filters.searchText.trim()) {
      const q = filters.searchText.trim().toLowerCase()
      result = result.filter((t) => t.title.toLowerCase().includes(q))
    }
    if (filters.status.length > 0) {
      result = result.filter((t) => filters.status.includes(t.status))
    }
    if (filters.priority) {
      result = result.filter((t) => t.priority === filters.priority)
    }
    if (filters.dateRange) {
      const [from, to] = filters.dateRange
      result = result.filter((t) => {
        if (!t.dueDate) return false
        return t.dueDate >= from && t.dueDate <= to
      })
    }
    return result
  }
)
export const selectPaginatedTasks = createSelector(
  selectFilteredTasks,
  selectPagination,
  (filtered, pagination) => {
    const start = (pagination.currentPage - 1) * pagination.pageSize
    return filtered.slice(start, start + pagination.pageSize)
  }
)
export const selectTaskStats = createSelector(selectAllTasks, (items) => ({
  total: items.length,
  todo: items.filter((t: { status: string }) => t.status === 'todo').length,
  inProgress: items.filter((t: { status: string }) => t.status === 'in_progress').length,
  done: items.filter((t: { status: string }) => t.status === 'done').length,
}))
export const selectRecentTasks = createSelector(selectAllTasks, (items) =>
  [...items]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)
)
export default tasksSlice.reducer
