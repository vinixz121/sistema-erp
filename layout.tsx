import './globals.css'
export const metadata = { title: 'ERP Starter' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="p-4 border-b">ERP Starter</header>
        <main className="p-4">{children}</main>
      </body>
    </html>
  )
}
