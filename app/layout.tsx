export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <aside className="w-64 bg-black text-white p-6">
            <h1 className="text-2xl font-bold mb-8">VC Intel</h1>
            <nav className="space-y-4">
              <a href="/" className="block hover:text-gray-300">
                Companies
              </a>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-10">{children}</main>
        </div>
      </body>
    </html>
  );
}