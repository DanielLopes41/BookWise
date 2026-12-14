import * as Dialog from '@radix-ui/react-dialog'
import { styled } from '@stitches/react'

export const ExplorerMainContainer = styled('main', {
  display: 'grid',
  gridTemplateColumns: '232px minmax(0, 1fr)',
  gap: '$8',
  padding: '$4',
  maxWidth: '1440px',
  margin: '0 auto',

  '@media (max-width: 1024px)': {
    gridTemplateColumns: '1fr',
    gap: '$5',
  },
})

export const ExplorerContainer = styled('div', {
  marginTop: '$4',
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  paddingRight: '$6',

  '@media (max-width: 1024px)': {
    paddingRight: 0,
    marginTop: 0,
  },
})

export const Topbar = styled('div', {
  marginTop: '$6',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '$4',

  p: {
    fontFamily: '$default',
    fontSize: '$2xl',
    display: 'flex',
    alignItems: 'center',
    gap: '$3',
    color: '$gray100',
    svg: {
      color: '$green100',
    },
  },
  div: {
    width: '100%',
    maxWidth: '433px',
    input: {
      width: '100%',
    },
  },
})

export const Trigger = styled(Dialog.Trigger, {
  all: 'unset',
  width: '100%',
  display: 'block',
})

export const CategoryNavigation = styled('nav', {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '$3',
  marginTop: '$8',
})

export const BookList = styled('div', {
  marginTop: '$8',
  display: 'grid',
  gap: '$5',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',

  '@media (max-width: 1180px)': {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  },

  '@media (max-width: 680px)': {
    gridTemplateColumns: '1fr',
  },
})

export const BookCol = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '$5',
})
