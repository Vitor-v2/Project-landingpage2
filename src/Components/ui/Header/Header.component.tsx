import './header.style.ts'
import { IoCartOutline } from 'react-icons/io5'
import {
  HeaderContainer,
  HeaderItem,
  HeaderItems,
  HeaderTitle
} from './header.style.ts'

const Header = () => {
  return (
    <HeaderContainer>
      <HeaderTitle to='/'>
        <svg
          width='40'
          height='40'
          viewBox='0 0 24 24'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            d='M12 2L2 7L12 12L22 7L12 2Z'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
          <path
            d='M2 17L12 22L22 17'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
          <path
            d='M2 12L12 17L22 12'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg>
        <HeaderItems>CLUB CLOTHING</HeaderItems>
      </HeaderTitle>
      <HeaderItems>
        <HeaderItem>Explorar</HeaderItem>
        <HeaderTitle to='/login'>
          <HeaderItem>Login</HeaderItem>
        </HeaderTitle>
        <HeaderTitle to='/create-account'>
          <HeaderItem>Criar conta</HeaderItem>
        </HeaderTitle>
        <HeaderTitle to='/cart'>
          <HeaderItem>
            <IoCartOutline size='2rem' />
            Carrinho
          </HeaderItem>
        </HeaderTitle>
      </HeaderItems>
    </HeaderContainer>
  )
}

export default Header
