import { useState, useEffect } from 'react'
import { appointmentsService } from '../services/appointmentsService'

export function useAppointments() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    setAppointments(await appointmentsService.getAll())
    setLoading(false)
  }

  useEffect(() => { load() }, [])
  return { appointments, loading, reload: load }
}