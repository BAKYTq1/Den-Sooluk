import { useState, useEffect } from 'react'
import { doctorsService } from '../services/doctorsService'

export function useDoctors() {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = async () => {
    try {
      setLoading(true)
      setDoctors(await doctorsService.getAll())
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])
  return { doctors, loading, error, reload: load }
}