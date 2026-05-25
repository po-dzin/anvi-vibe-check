import "./globals.css";

export const metadata = {
  title: "SoulSync | Vibe Check",
  description: "Micro-journaling MVP with AI-style sentiment scoring."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
