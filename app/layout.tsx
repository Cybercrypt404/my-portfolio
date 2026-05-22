import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>

        <div className="cyber-grid" />
        <div className="scanlines" />

        {children}
      </body>
    </html>
  );
}