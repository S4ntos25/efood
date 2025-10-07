import React, { useEffect, useState } from 'react'
import styled from 'styled-components'

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 32px 16px;
`

const Title = styled.h2`
  font-size: 22px;
  font-weight: 700;
  margin: 0 0 16px;
`

const Box = styled.div`
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 16px;
  background: #fafafa;
`

const CartList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`

const CartItem = styled.li`
  display: grid;
  grid-template-columns: 64px 1fr auto;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid #eee;
`

const ItemImage = styled.img`
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: 8px;
`

const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
`

const ItemTitle = styled.strong`
  font-size: 16px;
`

const ItemQty = styled.div`
  font-size: 12px;
  color: #666;
`

const Actions = styled.div`
  display: flex;
  gap: 8px;
`

const Button = styled.button`
  padding: 8px 12px;
  background: #e4105d;
  color: #fff;
  border-radius: 4px;
  border: none;
  font-weight: 600;
  cursor: pointer;
`

const Subtotal = styled.div`
  text-align: right;
  margin-top: 12px;
  font-weight: 700;
`

const Form = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 16px;
`

const Field = styled.div`
  display: flex;
  flex-direction: column;
`

const Label = styled.label`
  font-size: 14px;
  margin-bottom: 6px;
`

const Input = styled.input`
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
`

const Restaurante: React.FC = () => {
  const [cart, setCart] = useState<Array<{ id: number; title: string; img: string; qty: number }>>([])
  const [street, setStreet] = useState('')
  const [number, setNumber] = useState('')

  useEffect(() => {
    const raw = localStorage.getItem('cart')
    const parsed = raw ? JSON.parse(raw) : []
    setCart(parsed)
  }, [])

  const updateQty = (id: number, delta: number) => {
    const updated = cart.map(item => item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item)
    setCart(updated)
    localStorage.setItem('cart', JSON.stringify(updated))
  }

  const removeItem = (id: number) => {
    const updated = cart.filter(item => item.id !== id)
    setCart(updated)
    localStorage.setItem('cart', JSON.stringify(updated))
  }

  const subtotal = cart.length

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault()
    if (!street || !number) {
      alert('Informe endereço e número da casa')
      return
    }
    alert(`Pedido confirmado! Endereço: ${street}, Nº: ${number}. Itens: ${cart.length}`)
    localStorage.removeItem('cart')
    setCart([])
    setStreet('')
    setNumber('')
  }

  return (
    <Container>
      <Title>Carrinho</Title>
      <Box>
        {cart.length === 0 ? (
          <p>Seu carrinho está vazio. Adicione itens na Home.</p>
        ) : (
          <>
            <CartList>
              {cart.map(item => (
                <CartItem key={item.id}>
                  <ItemImage src={item.img} alt={item.title} onError={(e) => { e.currentTarget.src = 'https://placehold.co/64x64?text=Lanche' }} />
                  <ItemInfo>
                    <ItemTitle>{item.title}</ItemTitle>
                    <ItemQty>Quantidade: {item.qty}</ItemQty>
                  </ItemInfo>
                  <Actions>
                    <Button type="button" onClick={() => updateQty(item.id, -1)}>-</Button>
                    <Button type="button" onClick={() => updateQty(item.id, +1)}>+</Button>
                    <Button type="button" onClick={() => removeItem(item.id)}>Remover</Button>
                  </Actions>
                </CartItem>
              ))}
            </CartList>
            <Subtotal>Itens: {subtotal}</Subtotal>
          </>
        )}
      </Box>

      <Title>Endereço de entrega</Title>
      <Box>
        <Form onSubmit={handleCheckout}>
          <Field>
            <Label htmlFor="street">Endereço</Label>
            <Input id="street" value={street} onChange={(e) => setStreet(e.target.value)} placeholder="Rua Exemplo" />
          </Field>
          <Field>
            <Label htmlFor="number">Número</Label>
            <Input id="number" value={number} onChange={(e) => setNumber(e.target.value)} placeholder="123" />
          </Field>
          <div style={{ gridColumn: '1 / -1', textAlign: 'right' }}>
            <Button type="submit">Confirmar Pedido</Button>
          </div>
        </Form>
      </Box>
    </Container>
  )
}

export default Restaurante