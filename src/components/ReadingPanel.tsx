import Image from "next/image";
import type { Article, Book } from "@/data/reading";

// Contents of the "Reading" side panel: books read, books to read, articles.
// Covers are static on purpose (no hover or motion effects).
function Covers({ books }: { books: Book[] }) {
  return (
    <ul className="grid grid-cols-5 gap-x-2 gap-y-4 sm:grid-cols-7">
      {books.map((b) => (
        <li key={b.title}>
          <Image
            src={b.cover}
            alt={`Cover of ${b.title} by ${b.author}`}
            width={330}
            height={500}
            sizes="(min-width: 768px) 78px, 18vw"
            className="aspect-[2/3] w-full rounded-[3px] border border-black/10 object-cover"
          />
          <p className="mt-1.5 text-meta leading-tight">{b.title}</p>
          <p className="text-meta leading-tight text-black/50">{b.author}</p>
        </li>
      ))}
    </ul>
  );
}

export default function ReadingPanel({
  books,
  wantToRead,
  articles,
}: {
  books: Book[];
  wantToRead: Book[];
  articles: Article[];
}) {
  return (
    <div className="space-y-8 pb-4">
      {books.length > 0 && (
        <section aria-label="Books I've Read">
          <h2 className="mb-3 text-sub text-black/50">Books I&apos;ve Read</h2>
          <Covers books={books} />
        </section>
      )}

      {wantToRead.length > 0 && (
        <section aria-label="Books I Want to Read">
          <h2 className="mb-3 text-sub text-black/50">Books I Want to Read</h2>
          <Covers books={wantToRead} />
        </section>
      )}

      {articles.length > 0 && (
        <section aria-label="Interesting Articles I've Read">
          <h2 className="mb-1 text-sub text-black/50">
            Interesting Articles I&apos;ve Read
          </h2>
          <ul>
            {articles.map((a) => (
              <li
                key={a.title}
                className="flex items-baseline justify-between gap-3 border-b border-black/10 py-2.5 last:border-b-0"
              >
                {a.href ? (
                  <a
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2f55d4] underline hover:text-[#2443ad]"
                  >
                    {a.title}
                  </a>
                ) : (
                  <span>{a.title}</span>
                )}
                <span className="shrink-0 text-sub text-black/50">
                  {a.author}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
