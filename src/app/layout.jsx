import './globals.css';

export const metadata = {
  title: 'SUPER CHEM BROS. DSE',
  description: 'HKDSE Chemistry RPG Adventure',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-HK">
      <body>{children}</body>
    </html>
  );
}
