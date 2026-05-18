export function validateContactForm(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Name is required.'
  }

  if (!values.phone.trim()) {
    errors.phone = 'Phone is required.'
  } else if (values.phone.replace(/\D/g, '').length < 9) {
    errors.phone = 'Phone number must be at least 9 digits.'
  }

  return errors
}
