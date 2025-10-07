import React from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import styled, { createGlobalStyle } from 'styled-components'
import Home from './pages/Home'
import Restaurante from './pages/Restaurante'

const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  html, body, #root { height: 100%; }
  body { margin: 0; font-family: "Inter", system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"; background: #fff; color: #111; }
  a { color: inherit; }
`

const AppHeader = styled.header`
  width: 100%;
  background: #ffeef2;
  border-bottom: 1px solid #f5c7d6;
`

const HeaderInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const Brand = styled(Link)`
  font-size: 24px;
  font-weight: 800;
  text-decoration: none;
  color: #e4105d;
`

const Nav = styled.nav`
  display: flex;
  gap: 16px;
`

const NavLink = styled(Link)`
  text-decoration: none;
  font-weight: 600;
  color: #e4105d;
  padding: 8px 12px;
  border-radius: 6px;
  transition: background 0.2s ease, color 0.2s ease;
  &:hover { background: #ffd6e3; }
`

const PageContainer = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px 48px;
`

function App() {
  return (
    <>
      <GlobalStyle />
      <AppHeader>
        <HeaderInner>
          <Brand to="/">efood</Brand>
          <Nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/restaurante">Restaurante</NavLink>
          </Nav>
        </HeaderInner>
      </AppHeader>
      <PageContainer>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurante" element={<Restaurante />} />
          <Route path="/page/Restaurante" element={<Navigate to="/restaurante" replace />} />
          <Route path="/Restaurante" element={<Navigate to="/restaurante" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PageContainer>
    </>
  )
}

export default App
