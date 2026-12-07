import "./globals.css";

export const metadata = {
  title: "Página Quebrada · TabNews",
  description:
    "Estamos neste exato momemnto reconstruindo o TabNews, um lugar na internet para quem trabalha com tecnologia e precisa consumir conteúdos com valor concreto",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
