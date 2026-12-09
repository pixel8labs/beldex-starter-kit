import type { ReactNode } from 'react'

export const metadata = { title: 'Beldex testnet starter' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/examples/theme.css" />
      </head>
      <body>{children}</body>
    </html>
  )
}
