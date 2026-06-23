import { Toaster as HotToaster } from 'react-hot-toast'

const Toaster = () => {
  return (
    <HotToaster
      position="top-right"
      gutter={12}
      containerStyle={{
        top: 80,
        right: 20,
      }}
      toastOptions={{
        duration: 4000,
        style: {
          borderRadius: '16px',
          background: '#181818',
          color: '#fff',
          padding: '14px 20px',
          fontSize: '14px',
          fontWeight: 500,
          fontFamily: 'Satoshi, sans-serif',
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          letterSpacing: '0.01em',
        },
        success: {
          iconTheme: { primary: '#FFE55C', secondary: '#181818' },
        },
        error: {
          iconTheme: { primary: '#EF4444', secondary: '#181818' },
        },
      }}
    />
  )
}

export default Toaster