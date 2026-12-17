import { useForm } from 'react-hook-form'
import {
  FormContainer,
  Form,
  SubmitButton,
  CheckboxContainer
} from './Forms.style'
import CustomInput from './CustomInput'

const CreateAccountForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm()

  const onSubmit = (data: unknown) => {
    console.log(JSON.stringify(data))
    console.log(errors)
  }

  return (
    <FormContainer>
      <h2>Create New Account</h2>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <CustomInput
          hasError={!!errors?.name}
          type='text'
          placeholder='Name'
          {...register('name', { required: true })}
        />
        <CustomInput
          hasError={!!errors?.lastName}
          type='text'
          placeholder='Last Name'
          {...register('lastName', { required: true })}
        />
        <CustomInput
          hasError={!!errors?.address}
          type='text'
          placeholder='Address'
          {...register('address', { required: true })}
        />
        <CustomInput
          hasError={!!errors?.password}
          type='password'
          placeholder='Password'
          {...register('password', {
            required: true,
            minLength: {
              value: 6,
              message: 'A senha deve conter no mínimo 6 caracteres'
            }
          })}
        />

        <CheckboxContainer>
          <CustomInput
            hasError={!!errors?.policies}
            type='checkbox'
            {...register('policies', {
              required: 'Você deve concordar com as políticas'
            })}
          />
          <label>I agree to the policies</label>
        </CheckboxContainer>
        {errors.policies && <span>You must agree to the policies</span>}

        <SubmitButton type='submit'>Create Account</SubmitButton>
      </Form>
    </FormContainer>
  )
}

export default CreateAccountForm
