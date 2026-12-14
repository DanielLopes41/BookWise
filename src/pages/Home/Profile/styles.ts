import { styled } from '@stitches/react'

export const Container = styled('div', {
  display: 'grid',
  gridTemplateColumns: '232px minmax(0, 1fr) 308px',
  gap: '$8',
  padding: '$4',
  maxWidth: '1440px',
  margin: '0 auto',

  '@media (max-width: 1180px)': {
    gridTemplateColumns: '232px minmax(0, 1fr)',
  },

  '@media (max-width: 1024px)': {
    gridTemplateColumns: '1fr',
    gap: '$6',
  },
})

export const MainContainer = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  marginTop: '$6',
  width: '100%',

  '@media (max-width: 1024px)': {
    marginTop: 0,
  },

  '> div': {
    width: '100%',
    input: {
      width: '100%',
      maxWidth: '624px',
      marginTop: '$6',
    },
  },
  '> p:first-child': {
    display: 'flex',
    fontSize: '$xl',
    gap: '$3',
    alignItems: 'center',
    color: '$gray100',
    svg: {
      color: '$green100',
    },
  },
})

export const ProfileContainer = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
})

export const ReadsContainer = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '$6',
  marginTop: '$6',
})

export const ReadContainer = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '$4',
  '> p:first-child': {
    fontSize: '$sm',
    color: '$gray300',
  },
})

export const InfosContainer = styled('div', {
  width: '100%',
  maxWidth: 308,
  marginTop: '4rem',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-start',
  gap: '$8',
  borderLeft: 'solid $gray700 1px',
  paddingLeft: '$6',

  '@media (max-width: 1180px)': {
    maxWidth: '100%',
    marginTop: '$4',
    borderLeft: 'none',
    borderTop: 'solid $gray700 1px',
    paddingLeft: 0,
    paddingTop: '$6',
  },

  '> div:first-child': {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '$4',

    '> span:first-child': {
      display: 'flex',
      flexDirection: 'column',
      gap: '$4',
      justifyContent: 'center',
      alignItems: 'center',
    },

    h1: {
      fontFamily: '$default',
      color: '$gray100',
      fontSize: '$xl',
      textAlign: 'center',
    },

    p: {
      fontFamily: '$default',
      color: '$gray400',
      fontSize: '$sm',
    },
  },

  '> span:last-child': {
    display: 'flex',
    flexDirection: 'column',
    gap: '$5',
    div: {
      margin: '$2 auto',
      display: 'flex',
      gap: '$5',
      alignItems: 'center',
    },
    section: {
      width: '150px',
      display: 'flex',
      flexDirection: 'column',
    },
    svg: {
      color: '$green100',
      flexShrink: 0,
    },
    h1: {
      fontSize: '$md',
      color: '$gray200',
    },
    p: {
      fontSize: '$sm',
      color: '$gray300',
    },
  },
})

export const Bar = styled('div', {
  padding: '2px $4',
  background: '$gradient-horizontal',
  borderRadius: '999px',
  marginTop: '$4',
})
