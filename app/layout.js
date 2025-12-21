import './globals.css'

export const metadata = {
  title: 'Kunzite Motors - Buy & Sell Used Cars in India',
  description: 'Find quality used cars across India. Browse Hyundai, Tata, Maruti, Honda, Kia, Toyota, and Mahindra cars at best prices. Trusted car marketplace.',
  keywords: 'used cars India, buy cars online, sell cars, second hand cars, Hyundai Creta, Maruti Swift, Tata Nexon, Honda City, car marketplace',
  openGraph: {
    title: 'Kunzite Motors - Buy & Sell Used Cars in India',
    description: 'Find quality used cars across India at best prices',
    type: 'website',
    locale: 'en_IN',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
      </head>
      <body>{children}</body>
    </html>
  )
}