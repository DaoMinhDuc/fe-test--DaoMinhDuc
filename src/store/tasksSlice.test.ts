import { describe, it, expect } from 'vitest'
import { selectFilteredTasks, selectTaskStats } from './tasksSlice'
import type { RootState } from './index'

describe('tasksSlice selectors', () => {
  const mockState = {
    tasks: {
      items: [
        {
          id: '1',
          title: 'Test Task 1',
          description: '',
          status: 'todo',
          priority: 'high',
          createdAt: '2023-01-01',
          tags: [],
        },
        {
          id: '2',
          title: 'Another Task',
          description: '',
          status: 'in_progress',
          priority: 'low',
          createdAt: '2023-01-02',
          tags: [],
        },
      ],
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
    },
  } as unknown as RootState

  it('should filter tasks by search text', () => {
    const stateWithSearch = {
      tasks: {
        ...mockState.tasks,
        filters: { ...mockState.tasks.filters, searchText: 'Another' },
      },
    } as unknown as RootState
    const filtered = selectFilteredTasks(stateWithSearch)
    expect(filtered).toHaveLength(1)
    expect(filtered[0].id).toBe('2')
  })

  it('should filter tasks by status', () => {
    const stateWithStatus = {
      tasks: {
        ...mockState.tasks,
        filters: { ...mockState.tasks.filters, status: ['todo'] },
      },
    } as unknown as RootState
    const filtered = selectFilteredTasks(stateWithStatus)
    expect(filtered).toHaveLength(1)
    expect(filtered[0].status).toBe('todo')
  })

  it('should calculate task stats correctly', () => {
    const stats = selectTaskStats(mockState)
    expect(stats).toEqual({
      total: 2,
      todo: 1,
      inProgress: 1,
      done: 0,
    })
  })
})
