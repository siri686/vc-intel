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
          <aside className="w-64 bg-gradient-to-b from-black to-gray-900 text-white p-6">
            <h1 className="text-2xl font-bold mb-10 tracking-wide">
              VC Intel
            </h1>

            <nav className="space-y-4 text-sm">
              <a href="/" className="block hover:text-gray-300">
                Companies
              </a>
              <a href="#" className="block text-gray-500 cursor-not-allowed">
                Lists (Coming Soon)
              </a>
              <a href="#" className="block text-gray-500 cursor-not-allowed">
                Saved Searches (Coming Soon)
              </a>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Top Header */}
            <div className="bg-white border-b border-gray-200 px-10 py-4 flex justify-between items-center">
              <input
                placeholder="Search companies..."
                className="w-96 px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black"
              />
              <div className="text-sm text-gray-500">
                VC Intelligence Tool
              </div>
            </div>

            <div className="p-10">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}