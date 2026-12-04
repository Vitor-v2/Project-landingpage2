import { Link } from 'react-router-dom'
import styled from 'styled-components'

export const FooterContainer = styled.div`
    padding: 20px;
    z-index: 1000;
    width: 100%;
    height: 100%;
    background-color: #212529;
    display: flex;
    gap: 1.5rem;
    justify-content: space-evenly;
    color: white;
    font-size: medium;
}
`
export const FooterLink = styled(Link)`
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 400;
    font-size: large;
    text-decoration: none;
    color: white;
}
`

export const FooterItems = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    }
`
