export const theme = {
  colors: {
    background: '#F8F4FF',
    primary: '#A8DADC',
    secondary: '#FFD1BA',
    textPrimary: '#2B2D42',
    textSecondary: '#6D6875',
    success: '#B5E48C',
    error: '#FF8B94',
    white: '#FFFFFF',
    shadow: '#000000',
  },
  spacing: {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    s: 8,
    m: 16,
    l: 24,
    button: 30,
  },
  typography: {
    h1: {
      fontSize: 28,
      fontWeight: 'bold' as const,
    },
    h2: {
      fontSize: 20,
      fontWeight: '600' as const,
    },
    body: {
      fontSize: 16,
      fontWeight: 'normal' as const,
    },
    caption: {
      fontSize: 12,
      fontWeight: 'normal' as const,
    },
  },
};
