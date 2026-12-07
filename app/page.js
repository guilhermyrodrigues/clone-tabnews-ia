import { Suspense } from "react";
import ConfettiEffect from "./ConfettiEffect";

async function getTotalContents() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      {
        method: "HEAD",
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(5000),
      },
    );

    if (response.ok) {
      const total = response.headers.get("x-pagination-total-rows");
      if (total) {
        return Number(total);
      }
    }
  } catch (error) {
    console.error("Falha ao obter total de conteúdos do TabNews:", error);
  }

  return null;
}

async function TotalContents() {
  const totalContents = await getTotalContents();

  return totalContents !== null
    ? totalContents.toLocaleString("pt-BR")
    : "Indisponível";
}

export default function Home() {
  return (
    <>
      <ConfettiEffect />
      <main className="container">
        <div className="card">
          <div className="badge">🚧 Página Quebrada</div>

          <h1 className="title">
            Estamos neste exato momemnto reconstruindo o TabNews, um lugar na
            internet para quem trabalha com tecnologia e precisa consumir
            conteúdos com valor concreto
          </h1>

          <div className="counter-box">
            <span className="counter-label">
              Total de conteúdos publicados no TabNews:
            </span>
            <div className="counter-value">
              <Suspense fallback={<span aria-busy="true">Carregando...</span>}>
                <TotalContents />
              </Suspense>
            </div>
            <span className="counter-subtext">
              (Dado obtido da API pública do TabNews, atualizado a cada 60
              segundos)
            </span>
          </div>

          <div className="link-wrapper">
            <a
              href="https://www.tabnews.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-link"
            >
              Acessar o TabNews oficial ↗
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
