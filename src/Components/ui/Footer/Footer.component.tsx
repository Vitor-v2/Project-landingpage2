import { FooterContainer, FooterLink } from './footer.style'

const Footer = () => {
  return (
    <FooterContainer>
      <FooterLink to='/'>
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
        <h4 className='header-items'>
          CLUB <br />
          CLOTHING
        </h4>
      </FooterLink>
      <div className='item-container'>
        <h3>Sobre-nós</h3>
        <p>Cnpj: 12.345.678/0001-90</p>
        <p>Empresa: CLUB CLOTHING.LTDA</p>
        <p>Contato: (11) 1234-5678</p>
        <FooterLink
          to='https://maps.app.goo.gl/1kp9d32vmneoFCYM8'
          target='_blank'
        >
          Localização
        </FooterLink>
      </div>
      <div className='item-container'>
        <h3>Suporte</h3>
        <p>FAQ</p>
        <p>Telefones</p>
      </div>
    </FooterContainer>
  )
}

export default Footer
