import "./globals.css";

export const metadata = {
  title: "Euro Parts",
  description: "Euro Parts",
  icons: { icon: "/euro-icon.jpg", shortcut: "/euro-icon.jpg", apple: "/euro-icon.jpg" },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
