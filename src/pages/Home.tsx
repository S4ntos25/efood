import React, { useState } from 'react'
import styled, { createGlobalStyle } from 'styled-components'
import { Link } from 'react-router-dom'

const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "Inter", system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"; background: #fff; color: #111; }
`

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 16px;
`

const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
`

const Brand = styled.h1`
  font-size: 24px;
  font-weight: 700;
`

const Hero = styled.section`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 12px;
  margin-bottom: 24px;
`

const HeroMain = styled.img`
  width: 100%;
  height: 280px;
  object-fit: cover;
  border-radius: 12px;
`

const HeroSide = styled.div`
  display: grid;
  grid-template-rows: 1fr 1fr;
  gap: 12px;
`

const HeroThumb = styled.img`
  width: 100%;
  height: 134px;
  object-fit: cover;
  border-radius: 12px;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
`

const Card = styled.div`
  border: 1px solid #eee;
  border-radius: 8px;
  overflow: hidden;
  background: #fafafa;
`

const CardImage = styled.img`
  width: 100%;
  height: 160px;
  object-fit: cover;
  background: #ddd;
`

const CardBody = styled.div`
  padding: 16px;
`

const Title = styled.h3`
  font-size: 18px;
  font-weight: 700;
  margin: 0 0 8px;
`

const Description = styled.p`
  font-size: 14px;
  margin: 0 0 12px;
  color: #555;
`

const Actions = styled.div`
  display: flex;
  gap: 8px;
`

const PrimaryButton = styled.button`
  padding: 10px 14px;
  background: #e4105d;
  color: #fff;
  border-radius: 4px;
  border: none;
  font-weight: 600;
  cursor: pointer;
`


const products = [
  { id: 1, title: 'Hambúrguer Clássico', desc: 'Pão, carne, queijo e molho especial.', img: `${process.env.PUBLIC_URL}/IMG/pexels-chevanon-1108117.jpg` },
  { id: 2, title: 'Pizza Margherita', desc: 'Molho de tomate, mussarela e manjericão.', img: `${process.env.PUBLIC_URL}/IMG/pexels-pixabay-461382.jpg` },
  { id: 3, title: 'Hot Dog', desc: 'Salsicha, pão e acompanhamentos.', img: `${process.env.PUBLIC_URL}/IMG/pexels-david-disponett-1118410-2161636.jpg` },
  { id: 4, title: 'Sanduíche Natural', desc: 'Frango desfiado com salada.', img: `${process.env.PUBLIC_URL}/IMG/pexels-buselliyy-34174084.jpg` },
  { id: 5, title: 'Batata Frita', desc: 'Crocante e dourada.', img: `${process.env.PUBLIC_URL}/IMG/pexels-danika-adderley-711733-1618738.jpg` },
  { id: 6, title: 'Donut', desc: 'Cobertura doce e macia.', img: `${process.env.PUBLIC_URL}/IMG/pexels-valeriya-1639557.jpg` },
  { id: 7, title: 'Hambúrguer Suculento', desc: 'Carne alta, queijo derretido e picles.', img: `${process.env.PUBLIC_URL}/IMG/pexels-rajesh-tp-749235-1603901.jpg` },
  { id: 8, title: 'Hambúrguer com Bacon', desc: 'Bacon crocante e molho barbecue.', img: `${process.env.PUBLIC_URL}/IMG/pexels-rajesh-tp-749235-1633525.jpg` }
]

const Home: React.FC = () => {
  const [added, setAdded] = useState<number | null>(null)

  const handleAddToCart = (productId: number) => {
    const item = products.find(p => p.id === productId)
    if (!item) return
    const raw = localStorage.getItem('cart')
    const cart = raw ? JSON.parse(raw) : []
    cart.push({ id: item.id, title: item.title, img: item.img, qty: 1 })
    localStorage.setItem('cart', JSON.stringify(cart))
    setAdded(productId)
    setTimeout(() => setAdded(null), 1500)
  }

  return (
    <>
      <GlobalStyle />
      <Container>
        <Header>
          <Brand>efood</Brand>
          <nav>
            <Link to="/restaurante">Ir para o carrinho</Link>
          </nav>
        </Header>

        <Hero>
          <HeroMain src={`${process.env.PUBLIC_URL}/IMG/pexels-chevanon-1108117.jpg`} alt="Pratos diversos" />
          <HeroSide>
            <HeroThumb src={`${process.env.PUBLIC_URL}/IMG/pexels-danika-adderley-711733-1618738.jpg`} alt="Snack" />
            <HeroThumb src={`${process.env.PUBLIC_URL}/IMG/pexels-valeriya-1639557.jpg`} alt="Sobremesa" />
          </HeroSide>
        </Hero>

        <Grid>
          {products.map((p) => (
            <Card key={p.id}>
              <CardImage src={p.img} alt={p.title} onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x400?text=Lanche' }} />
              <CardBody>
                <Title>{p.title}</Title>
                <Description>{p.desc}</Description>
                <Actions>
                    <PrimaryButton onClick={() => handleAddToCart(p.id)}>
                      {added === p.id ? 'Adicionado!' : 'Adicionar ao carrinho'}
                    </PrimaryButton>
                  </Actions>
              </CardBody>
            </Card>
          ))}
        </Grid>
      </Container>
    </>
  )
}

export default Home