import { styled } from '@stitches/react'
import * as Dialog from '@radix-ui/react-dialog'

export const HomeContainer = styled('div', {
  display: 'grid',
  gridTemplateColumns: '232px minmax(0, 1fr) 324px',
  gap: '$8',
  padding: '$4',
  maxWidth: '1440px',
  margin: '0 auto',

  '@media (max-width: 1200px)': {
    gridTemplateColumns: '232px minmax(0, 1fr)',
  },

  '@media (max-width: 1024px)': {
    gridTemplateColumns: '1fr',
    gap: '$6',
  },
})

export const CommentListContainer = styled('div', {
  marginTop: '2rem',
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  maxWidth: '640px',
  marginInline: 'auto',
  gap: '$8',

  '@media (max-width: 1024px)': {
    marginTop: '$4',
    maxWidth: '100%',
  },

  div: {
    'span:first-child': {
      display: 'flex',
      justifyContent: 'space-between',
      width: '100%',
      marginInline: 'auto',
      '& button': {
        all: 'unset',
        color: '$purple100',
        display: 'flex',
        alignItems: 'center',
        gap: '$2',
      },
    },
  },
  '> h1': {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '$3',
    fontSize: '$2xl',
    color: '$gray100',
    svg: {
      color: '$green100',
    },
  },
  p: {
    fontSize: '$sm',
    color: '$gray100',
    lineHeight: '160%',
  },
})

export const CommentList = styled('span', {
  gap: '$4',
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  paddingBottom: '$10',

  '& > span:first-child': {
    display: 'flex',
    justifyContent: 'space-between',
    width: '100%',
    '& > button:last-child': {
      color: '$purple100',
    },
  },
  button: {
    all: 'unset',
    display: 'flex',
    gap: '$2',
    fontSize: '$sm',
  },
})

export const BookListContainer = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '$4',
  marginTop: '5.5rem',

  '@media (max-width: 1200px)': {
    marginTop: '$4',
  },

  div: {
    img: {
      width: 64,
      height: 94,
      objectFit: 'cover',
      borderRadius: '4px',
    },
  },
  'span:first-child': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    '& p:first-child': {
      fontSize: '$sm',
      color: '$gray100',
      lineHeight: '160%',
    },
    '& button': {
      all: 'unset',
      display: 'flex',
      padding: '$2 $3',
      borderRadius: '4px',
      h1: {
        fontSize: '$sm',
        color: '$purple100',
        display: 'flex',
        alignItems: 'center',
        gap: '$2',
        opacity: 1,
      },
      '&:hover': {
        backgroundColor: 'rgba(117, 114, 228, 0.06)',
        cursor: 'pointer',
      },
    },
  },
})

export const LastReadingContainer = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  width: '100%',
  '> span': {
    width: '100%',
  },
  p: {
    color: '$gray100',
    fontSize: '$sm',
    alignItems: 'center',
  },
  button: {
    marginTop: '$4',
  },
})

export const SeeAllButton = styled('button', {
  all: 'unset !important',
  display: 'flex !important',
  padding: '$2 $3 !important',
  borderRadius: '4px !important',
  '&:hover ': {
    backgroundColor: 'rgba(117, 114, 228, 0.06) !important',
    cursor: 'pointer !important',
  },
  h1: {
    fontSize: '$sm',
    color: '$purple100',
    display: 'flex',
    alignItems: 'center',
    gap: '$2',
    opacity: 1,
  },
})

export const Trigger = styled(Dialog.Trigger, {
  all: 'unset',
  width: '100%',
  display: 'block',
})

export const BookCardTrigger = styled(Dialog.Trigger, {
  all: 'unset',
  width: '100%',
  display: 'block',
})
