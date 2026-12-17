import { loginWithGoogle } from '../config/auth/authLogin'
import CustomInput from './CustomInput'
import ErrorMessageForm from './ErrorMessage'
import { FormContainer, TitleH2, Form, SubmitButton } from './Forms.style'
import { useForm } from 'react-hook-form'

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm()

  const onSubmit = (data: unknown) => {
    alert(data)
  }
  console.log(errors)

  return (
    <FormContainer>
      <TitleH2>Login</TitleH2>
      <Form id='login-form'>
        <CustomInput
          hasError={!!errors?.email}
          type='email'
          placeholder='Email'
          {...register('email', { required: 'Email is required' })}
        />
        <ErrorMessageForm>{errors?.email?.message}</ErrorMessageForm>
        <CustomInput
          hasError={!!errors?.password}
          type='password'
          placeholder='Password'
          {...register('password', { required: 'Password is required' })}
        />
        <ErrorMessageForm>{errors?.password?.message}</ErrorMessageForm>
        <SubmitButton
          type='submit'
          form='loginForm'
          onClick={() => handleSubmit(onSubmit)()}
        >
          Login
        </SubmitButton>
        <SubmitButton type='button' onClick={loginWithGoogle}>
          Login with Google
        </SubmitButton>
      </Form>
    </FormContainer>
  )
}

export default LoginForm
