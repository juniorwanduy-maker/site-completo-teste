import { Link } from "react-router-dom";
import { posts } from "@/data/posts";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { Img } from "@/components/Img";
import { formatDate } from "@/lib/utils";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function Blog() {
  useDocumentTitle("Diário");
  return (
    <>
      <PageHeader
        label="Diário"
        title="Notas sobre arquitetura, matéria e tempo"
        intro="Ensaios, bastidores de obra e reflexões da equipe do estúdio."
      />
      <section className="container pb-section">
        <ul className="border-t border-ink">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={i * 60} className="border-b border-sand">
              <Link to={`/blog/${post.slug}`} className="group grid gap-6 py-12 md:grid-cols-12 md:gap-10 md:py-16">
                <div className="md:col-span-2">
                  <time dateTime={post.date} className="label block text-ink">{formatDate(post.date)}</time>
                  <p className="label mt-2">{post.category} · {post.readingTime}</p>
                </div>
                <div className="md:col-span-6">
                  <h2 className="font-serif text-3xl font-light leading-tight tracking-tight transition-colors duration-300 group-hover:text-earth md:text-5xl">
                    {post.title}
                  </h2>
                  <p className="mt-5 max-w-lg leading-[1.8] text-ink/75">{post.excerpt}</p>
                  <span className="link-underline mt-6 text-xs uppercase tracking-[0.2em]">Ler ensaio</span>
                </div>
                <div className="hidden md:col-span-3 md:col-start-10 md:block">
                  <Img src={post.cover.src} alt={post.cover.alt} frameClassName="aspect-[4/3]" />
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
