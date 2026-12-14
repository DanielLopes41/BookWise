import { styled } from '@stitches/react'

export const AsideContainer = styled('aside', {
  width: 232,
  minHeight: '94vh',
  display: 'flex',
  justifyContent: 'space-between',
  background: `linear-gradient(180deg, $green300 0%, $purple200 20%, $gray800 70%, $gray700 80%)`,
  borderRadius: '12px',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '$10 0',
  flexShrink: 0,

  '@media (max-width: 1024px)': {
    width: '100%',
    minHeight: 'auto',
    height: 'auto',
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: '$4 $5',
    gap: '$4',
  },

  p: {
    color: '$gray200',
    display: 'flex',
    justifyContent: 'space-between',
    gap: '$3',
    padding: '$1',
    alignItems: 'center',
    button: {
      all: 'unset',
      color: '$gray400',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '$3',
      padding: '$2 0',
      '&:hover': {
        cursor: 'pointer',
      },
    },
  },
  span: {
    color: '$gray200',
    display: 'flex',
    justifyContent: 'space-between',
    gap: '$3',
    padding: '$1',
    alignItems: 'center',
    button: {
      all: 'unset',
      lineHeight: '0',
      '&:hover': {
        cursor: 'pointer',
      },
    },
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '4rem',

    '@media (max-width: 1024px)': {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: '$5',
    },

    div: {
      gap: '$4',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      fontSize: '$md',
      lineHeight: '160%',

      '@media (max-width: 1024px)': {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '$4',
      },

      section: {
        display: 'flex',
        flexDirection: 'row',
        alignSelf: 'flex-start',
        gap: '$5',
        '@media (max-width: 1024px)': {
          alignSelf: 'center',
          gap: '$2',
        },
        'span:first-of-type': {
          color: '$gray100',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '$3',
          padding: '$2 0',
        },
        button: {
          all: 'unset',
          color: '$gray400',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '$3',
          padding: '$2 0',
          '&:hover': {
            cursor: 'pointer',
          },
        },
      },
    },
  },
})
