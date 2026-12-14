import * as Dialog from '@radix-ui/react-dialog'
import { styled } from '@stitches/react'
import { Nunito } from 'next/font/google'

export const Overlay = styled(Dialog.Overlay, {
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.6)',
  zIndex: 40,
})

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
})

export const Content = styled(Dialog.Content, {
  position: 'fixed',
  top: 0,
  right: 0,
  zIndex: 50,
  fontFamily: nunito.style.fontFamily,
  background: '$gray800',
  padding: '24px',
  width: 'min(660px, 100vw)',
  height: '100vh',
  display: 'flex',
  flexDirection: 'column',

  '@media (max-width: 640px)': {
    padding: '16px',
  },
})

export const ContentContainer = styled('div', {
  width: '100%',
  height: '100%',
  overflowY: 'auto',
  paddingTop: '$8',
  paddingRight: '$2',
  position: 'relative',

  '&::-webkit-scrollbar': {
    width: '6px',
  },
  '&::-webkit-scrollbar-track': {
    backgroundColor: '$gray700',
    borderRadius: '$full',
  },
  '&::-webkit-scrollbar-thumb': {
    backgroundColor: '$gray600',
    borderRadius: '$full',
  },

  '> span': {
    display: 'flex',
    justifyContent: 'space-between',
    width: '100%',
    paddingInline: '$2',
    p: {
      fontSize: '$sm',
      color: '$gray200',
    },
    button: {
      all: 'unset',
      color: '$purple100',
      fontSize: '$md',
      '&:hover': {
        cursor: 'pointer',
      },
    },
  },
})

export const CloseButton = styled(Dialog.Close, {
  position: 'absolute',
  top: '4px',
  right: '4px',
  border: 'none',
  padding: '$2',
  lineHeight: '0',
  background: 'inherit',
  color: '$gray400',
  fontSize: '24px',

  '&:hover': {
    borderRadius: '4px',
    backgroundColor: '$gray500',
    cursor: 'pointer',
  },
})

export const ModalContent = styled('div', {
  display: 'flex',
  alignItems: 'center',
  width: '100%',
  padding: '$6 $2',
})

export const CommentList = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '$4',
  marginTop: '$6',
  paddingBottom: '$6',
})
