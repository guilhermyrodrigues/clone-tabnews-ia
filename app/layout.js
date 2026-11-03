import './globals.css';

export const metadata = {
  title: 'Mensagem Especial',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
