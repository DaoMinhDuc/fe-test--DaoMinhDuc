import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from './useAppStore'
import { selectFilters, setFilter } from '../store/tasksSlice'
import type { TaskStatus, TaskPriority } from '../types/task'

export const useUrlFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const dispatch = useAppDispatch()
  const filters = useAppSelector(selectFilters)
  const initialized = useRef(false)

  useEffect(() => {
    if (!initialized.current) {
      const urlStatus = searchParams.getAll('status') as TaskStatus[]
      const urlPriority = searchParams.get('priority') as TaskPriority | null
      const urlSearchText = searchParams.get('searchText')
      const urlDateFrom = searchParams.get('dateFrom')
      const urlDateTo = searchParams.get('dateTo')

      const initialPayload: Partial<typeof filters> = {}
      let hasUrlParams = false

      if (urlStatus.length > 0) {
        initialPayload.status = urlStatus
        hasUrlParams = true
      }
      if (urlPriority) {
        initialPayload.priority = urlPriority
        hasUrlParams = true
      }
      if (urlSearchText) {
        initialPayload.searchText = urlSearchText
        hasUrlParams = true
      }
      if (urlDateFrom && urlDateTo) {
        initialPayload.dateRange = [urlDateFrom, urlDateTo]
        hasUrlParams = true
      }

      if (hasUrlParams) {
        dispatch(setFilter(initialPayload))
      }

      initialized.current = true
    }
  }, [searchParams, dispatch])

  useEffect(() => {
    if (!initialized.current) return

    const newParams = new URLSearchParams()

    if (filters.searchText) newParams.set('searchText', filters.searchText)
    if (filters.priority) newParams.set('priority', filters.priority)

    filters.status.forEach(st => newParams.append('status', st))

    if (filters.dateRange) {
      newParams.set('dateFrom', filters.dateRange[0])
      newParams.set('dateTo', filters.dateRange[1])
    }

    setSearchParams(newParams, { replace: true })
  }, [filters, setSearchParams])
}
