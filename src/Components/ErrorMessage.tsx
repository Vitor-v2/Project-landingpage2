import type { ReactHTMLElement } from 'react'
import { ErrorMessage } from './Forms.style'

const ErrorMessageForm = ({ children }: ReactHTMLElement) => {
  return <ErrorMessage>{children}</ErrorMessage>
}

export default ErrorMessageForm
