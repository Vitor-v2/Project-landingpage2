import React, { type FunctionComponent, type InputHTMLAttributes } from 'react'
import { Input } from './Forms.style'

interface CustomInputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean
}

const CustomInput: FunctionComponent<CustomInputProps> = React.forwardRef(
  (props) => {
    return <Input {...props} />
  }
)
CustomInput.displayName = 'CustomInput'
export default CustomInput
