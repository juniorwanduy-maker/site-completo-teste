import { Link } from "react-router-dom";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Página não encontrada");
  return (
    <section className="container flex min-h-[80vh] flex-col justify-center pt-32">
      <p className="label">Erro 404</p>
      <h1 className="mt-6 text-display-sm font-light">Este espaço ainda não foi construído.</h1>
      <Link to="/" className="link-underline mt-12 self-start text-sm uppercase tracking-[0.2em]">
        Voltar ao início
      </Link>
    </section>
  );
}
