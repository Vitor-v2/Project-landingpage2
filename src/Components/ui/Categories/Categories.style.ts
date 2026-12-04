import styled from 'styled-components'

export const CategoriesContent = styled.div`
    padding: 20px;
    display: grid;
    grid-template-areas: 
    "item1 item2 item2"
    "item3 item3 item3"
    "item4 item4 item5";
    gap: 10px;
    height: 50%;

#item1{
    grid-area: item1;
}

#item2{
    grid-area: item2;
}
#item3{
    grid-area: item3;
}
#item4{
    grid-area: item4;
}
#item5{
    grid-area: item5;
}

}
`
export const CategoriesItem = styled.div`
    display: flex;
    height: 10rem;
    align-items: center;
    justify-content: center;
    border-radius: 30px;
}
`
export const ItemGrid = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
}

> img{
    width: 100%;
    height: 20rem;
    object-fit: cover;
    border-radius: 30px;
}

h3{
    position: absolute;
    font-size: 1.5rem;
    background-color: rgba(255, 255, 255, 0.808);
    padding-inline: 10px;
    border-radius: 0.25rem;
    opacity: 0;
}

 &:hover > img{
    transition: all 0.3s ease-in-out;
    border-radius: 30px;
    filter: blur(4px);
}
 &:hover > h3{
    transform: scale(1.2);
    transition: all 0.4s ease-in;
    filter: brightness(1.5);
    z-index: 10;
    opacity: 1;
}
`
