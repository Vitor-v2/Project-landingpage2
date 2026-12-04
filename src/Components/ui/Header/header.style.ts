import { Link } from 'react-router-dom'
import styled from 'styled-components'

export const HeaderContainer = styled.div`
  width: 100%;
  background-color: #212529;
  display: flex;
  justify-content: space-between;
  padding: 20px;
`

export const HeaderTitle = styled(Link)`
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 400;
        font-size: large;
        text-decoration: none;
        color:white;
    }
`

export const HeaderItems = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    }
`
export const HeaderItem = styled.div`
    font-weight: 600;
    font-size: 1rem;
    display: flex;
    align-items: center;
    cursor: pointer;
    text-decoration: none;
    color: white;
    transition: color 0.5s ease, transform 0.8s ease-in-out;
}

&:nth-child(1),
&:nth-child(2),
&:nth-child(3){
    margin-right: 40px;
}

&:hover{
    color: #0d6efd;
    transform: scale(1.1);
}
`
