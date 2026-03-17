import './globals.css'

export const metadata = {
  title: 'Home Kitchen - Fresh Daily Meals',
  description: 'Delicious home-cooked meals prepared fresh daily. Order today\'s special menu!',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
