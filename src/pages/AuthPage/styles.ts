import { styled } from '@stitches/react'

export const AuthPageContainer = styled('div', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100vh',
  padding: '$4',
})

export const MainContainer = styled('main', {
  display: 'grid',
  gridTemplateColumns: '1.4fr 1fr',
  gap: '$8',
  width: '100%',
  maxWidth: '1280px',
  alignItems: 'center',
  margin: '0 auto',
  minHeight: '90vh',

  '> img': {
    width: '100%',
    maxWidth: '598px',
    height: 'auto',
    maxHeight: '92vh',
    objectFit: 'cover',
    borderRadius: '12px',
  },

  '@media (max-width: 960px)': {
    gridTemplateColumns: '1fr',
    justifyItems: 'center',
    minHeight: 'auto',
    '> img': {
      display: 'none',
    },
  },
})

export const TextContainer = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  h1: {
    fontFamily: '$default',
    fontSize: '$2xl',
    color: '$gray100',
    lineHeight: '$short',
  },
  p: {
    fontFamily: '$default',
    fontSize: '$md',
    color: '$gray200',
    lineHeight: '$base',
  },
})

export const AuthContainer = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: '$8',
  width: '100%',
  maxWidth: '372px',
})

export const AuthButtonContainer = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: '$4',
  width: '100%',
})

export const AuthButton = styled('button', {
  all: 'unset',
  boxSizing: 'border-box',
  width: '100%',
  backgroundColor: '$gray600',
  borderRadius: '8px',
  padding: '$5 $5',
  display: 'flex',
  gap: '$5',
  alignItems: 'center',
  fontSize: '$lg',
  lineHeight: '$base',
  color: '$gray200',
  transition: 'background-color 0.2s ease',
  img: {
    height: '32px',
    width: '32px',
    flexShrink: 0,
  },
  '&:hover': {
    cursor: 'pointer',
    backgroundColor: '$gray500',
  },
})

export const AuthError = styled('p', {
  color: '#f75a68',
  marginBottom: '$4',
  fontSize: '$sm',
})
