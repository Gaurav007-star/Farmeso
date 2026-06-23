import toast from 'react-hot-toast'

const defaultStyle = {
  borderRadius: '16px',
  background: '#181818',
  color: '#fff',
  padding: '14px 20px',
  fontSize: '14px',
  fontWeight: 500,
  fontFamily: 'Satoshi, sans-serif',
  boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
}

export const showToast = {
  success: (message: string) =>
    toast.success(message, {
      style: defaultStyle,
      iconTheme: { primary: '#FFE55C', secondary: '#181818' },
      duration: 4000,
    }),
  error: (message: string) =>
    toast.error(message, {
      style: defaultStyle,
      iconTheme: { primary: '#EF4444', secondary: '#181818' },
      duration: 5000,
    }),
  loading: (message: string) =>
    toast.loading(message, {
      style: { ...defaultStyle, padding: '14px 20px' },
      duration: Infinity,
    }),
  info: (message: string) =>
    toast(message, {
      style: defaultStyle,
      icon: 'ℹ️',
      duration: 4000,
    }),
  dismiss: (id?: string) => toast.dismiss(id),
}