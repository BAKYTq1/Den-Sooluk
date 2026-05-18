import { useState, useEffect } from 'react'
import { reviewsService } from '../services/reviewsService'

export function useReviews(all = false) {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    setReviews(all
      ? await reviewsService.getAll()
      : await reviewsService.getApproved()
    )
    setLoading(false)
  }

  useEffect(() => { load() }, [all])
  return { reviews, loading, reload: load }
}