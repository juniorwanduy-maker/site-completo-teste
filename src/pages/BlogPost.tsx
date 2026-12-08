import { Link, useParams } from "react-router-dom";
import { getPost, posts } from "@/data/posts";
import { Reveal } from "@/components/Reveal";
import { Img } from "@/components/Img";
import { formatDate } from "@/lib/utils";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import NotFound from "./NotFound";

export default function BlogPost() {
  const { slug = "" } = useParams();
  const post = getPost(slug);
  useDocumentTitle(post?.title);
  if (!post) return <NotFound />;

  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article>
      <header className="container pb-16 pt-40 md:pt-52">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Link to="/blog" className="label transition-colors hover:text-earth">← Diário</Link>
          <p className="label mt-10">
            {post.category} · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime} de leitura
          </p>
          <h1 className="mt-6 text-display-sm font-light">{post.title}</h1>
          <p className="mx-auto mt-8 max-w-xl font-serif text-xl font-light italic text-ink/75 md:text-2xl">{post.excerpt}</p>
          <p className="label mt-8">Por {post.author}</p>
        </Reveal>
      </header>

      <Reveal className="container">
        <Img src={post.cover.src} alt={post.cover.alt} loading="eager" editorial={false} frameClassName="aspect-[16/9] md:aspect-[2/1]" />
      </Reveal>

      <Reveal className="container py-section">
        <div className="prose-editorial mx-auto max-w-[42rem]">
          {post.body.map((block, i) => {
            switch (block.type) {
              case "h2":
                return <h2 key={i}>{block.text}</h2>;
              case "quote":
                return <blockquote key={i}>{block.text}</blockquote>;
              case "image":
                return (
                  <figure key={i} className="my-14 md:-mx-24">
                    <Img src={block.image.src} alt={block.image.alt} editorial={false} frameClassName="aspect-[3/2]" />
                    {block.caption && <figcaption className="label mt-4">{block.caption}</figcaption>}
                  </figure>
                );
              default:
                return <p key={i}>{block.text}</p>;
            }
          })}
        </div>
      </Reveal>

      <section className="border-t border-sand py-20 md:py-28" aria-labelledby="leia-tambem">
        <div className="container">
          <h2 id="leia-tambem" className="label mb-12">Leia também</h2>
          <div className="grid gap-12 md:grid-cols-2 md:gap-10">
            {others.map((o) => (
              <Link key={o.slug} to={`/blog/${o.slug}`} className="group border-t border-ink pt-6">
                <p className="label">{o.category} · {formatDate(o.date)}</p>
                <p className="mt-4 font-serif text-3xl font-light leading-tight tracking-tight transition-colors duration-300 group-hover:text-earth md:text-4xl">
                  {o.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
