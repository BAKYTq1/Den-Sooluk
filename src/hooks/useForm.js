import { useState } from 'react'

function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (onSuccess) => (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      onSuccess(values)
      setIsSubmitted(true)
      setValues(initialValues)
    } else {
      setIsSubmitted(false)
    }
  }

  return { values, errors, isSubmitted, handleChange, handleSubmit }
}

export default useForm
