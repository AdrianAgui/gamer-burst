import { use } from 'react'
import { CartFeedbackContext } from './CartFeedbackContext'

export default function useCartFeedback() {
  const feedback = use(CartFeedbackContext)
  if (!feedback) throw new Error('useCartFeedback must be used inside CartFeedbackProvider')
  return feedback
}
