import { useMemo, useState } from 'react';

type BookForFilter = {
  title: string;
  slug: string;
  editionSlug: string;
  status: 'coming-soon' | 'available';
  audience: string;
};

type Props = {
  books: BookForFilter[];
};

export default function BooksFilterIsland({ books }: Props) {
  const [search, setSearch] = useState('');
  const [edition, setEdition] = useState('all');
  const [status, setStatus] = useState('all');
  const [audience, setAudience] = useState('all');

  const editions = useMemo(() => [...new Set(books.map((book) => book.editionSlug))], [books]);
  const audiences = useMemo(() => [...new Set(books.map((book) => book.audience))], [books]);

  const visibleCount = useMemo(() => {
    const nextSearch = search.trim().toLowerCase();

    return books.filter((book) => {
      const searchOk = !nextSearch || book.title.toLowerCase().includes(nextSearch);
      const editionOk = edition === 'all' || book.editionSlug === edition;
      const statusOk = status === 'all' || book.status === status;
      const audienceOk = audience === 'all' || book.audience === audience;

      return searchOk && editionOk && statusOk && audienceOk;
    }).length;
  }, [audience, books, edition, search, status]);

  const applyFilters = (next: {
    search: string;
    edition: string;
    status: string;
    audience: string;
  }) => {
    const nextSearch = next.search.trim().toLowerCase();

    document.querySelectorAll<HTMLElement>('[data-book-card]').forEach((card) => {
      const title = (card.dataset.title ?? '').toLowerCase();
      const cardEdition = card.dataset.edition ?? '';
      const cardStatus = card.dataset.status ?? '';
      const cardAudience = card.dataset.audience ?? '';

      const searchOk = !nextSearch || title.includes(nextSearch);
      const editionOk = next.edition === 'all' || cardEdition === next.edition;
      const statusOk = next.status === 'all' || cardStatus === next.status;
      const audienceOk = next.audience === 'all' || cardAudience === next.audience.toLowerCase();

      card.hidden = !(searchOk && editionOk && statusOk && audienceOk);
    });
  };

  return (
    <section className="paper-card mb-8 rounded-xl p-4">
      <div className="grid gap-3 md:grid-cols-4">
        <label className="text-sm">
          <span className="mb-1 block text-[var(--color-muted)]">Search</span>
          <input
            className="w-full rounded-md border border-[var(--color-line)] bg-transparent px-3 py-2"
            type="search"
            value={search}
            onChange={(event) => {
              const next = event.target.value;
              setSearch(next);
              applyFilters({ search: next, edition, status, audience });
            }}
            placeholder="Find a book"
          />
        </label>

        <label className="text-sm">
          <span className="mb-1 block text-[var(--color-muted)]">Edition</span>
          <select
            className="w-full rounded-md border border-[var(--color-line)] bg-transparent px-3 py-2"
            value={edition}
            onChange={(event) => {
              const next = event.target.value;
              setEdition(next);
              applyFilters({ search, edition: next, status, audience });
            }}
          >
            <option value="all">All editions</option>
            {editions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm">
          <span className="mb-1 block text-[var(--color-muted)]">Status</span>
          <select
            className="w-full rounded-md border border-[var(--color-line)] bg-transparent px-3 py-2"
            value={status}
            onChange={(event) => {
              const next = event.target.value;
              setStatus(next);
              applyFilters({ search, edition, status: next, audience });
            }}
          >
            <option value="all">All status</option>
            <option value="available">Available</option>
            <option value="coming-soon">Coming soon</option>
          </select>
        </label>

        <label className="text-sm">
          <span className="mb-1 block text-[var(--color-muted)]">Audience</span>
          <select
            className="w-full rounded-md border border-[var(--color-line)] bg-transparent px-3 py-2"
            value={audience}
            onChange={(event) => {
              const next = event.target.value;
              setAudience(next);
              applyFilters({ search, edition, status, audience: next });
            }}
          >
            <option value="all">All audiences</option>
            {audiences.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-3 text-sm text-[var(--color-muted)]">Showing {visibleCount} books</p>
    </section>
  );
}
