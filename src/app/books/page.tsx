"use client";

import { useState } from "react";
import PageShell from "@/components/layout/PageShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Book, BookStatus } from "@/types";
import { generateId, BOOK_GENRES, getTodayString } from "@/lib/constants";

const STATUS_LABELS: Record<BookStatus, { label: string; icon: string }> = {
  "to-read": { label: "To Read", icon: "📚" },
  reading: { label: "Reading", icon: "📖" },
  finished: { label: "Finished", icon: "✅" },
};

function StarRating({
  rating,
  onChange,
}: {
  rating: number;
  onChange?: (r: number) => void;
}) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => onChange?.(star)}
          className={`text-lg transition-all ${
            star <= rating ? "text-amber" : "text-petal"
          } ${onChange ? "hover:scale-110 cursor-pointer" : "cursor-default"}`}
          disabled={!onChange}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export default function BooksPage() {
  const [books, setBooks] = useLocalStorage<Book[]>("daydream:books", []);
  const [showAdd, setShowAdd] = useState(false);
  const [filter, setFilter] = useState<BookStatus | "all">("all");
  const [selectedBook, setSelectedBook] = useState<string | null>(null);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    genre: "Fiction",
    status: "to-read" as BookStatus,
  });

  const filtered =
    filter === "all" ? books : books.filter((b) => b.status === filter);

  const addBook = () => {
    if (!newBook.title.trim()) return;
    setBooks((prev) => [
      ...prev,
      {
        id: generateId(),
        title: newBook.title.trim(),
        author: newBook.author.trim(),
        genre: newBook.genre,
        rating: 0,
        status: newBook.status,
        quotes: [],
        reflection: "",
        dateAdded: getTodayString(),
      },
    ]);
    setNewBook({ title: "", author: "", genre: "Fiction", status: "to-read" });
    setShowAdd(false);
  };

  const updateBook = (id: string, updates: Partial<Book>) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...updates } : b))
    );
  };

  const deleteBook = (id: string) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
    setSelectedBook(null);
  };

  const detail = books.find((b) => b.id === selectedBook);

  return (
    <PageShell>
      <div className="mb-6 animate-fade-in">
        <h1 className="font-heading text-2xl font-semibold text-espresso">
          Book Tracker
        </h1>
        <p className="text-xs text-espresso/50 font-body mt-1">
          Your cozy reading log
        </p>
      </div>

      {detail ? (
        /* Book detail view */
        <div className="animate-fade-in">
          <button
            onClick={() => setSelectedBook(null)}
            className="text-xs text-rose/60 hover:text-rose font-body mb-4 flex items-center gap-1"
          >
            ← Back to books
          </button>

          <Card className="mb-4">
            <h2 className="font-heading text-xl font-semibold text-espresso">
              {detail.title}
            </h2>
            <p className="text-sm text-espresso/60 font-body">{detail.author}</p>
            <div className="flex items-center gap-3 mt-3">
              <span className="text-xs text-espresso/40 font-body bg-petal/30 px-2 py-0.5 rounded-card">
                {detail.genre}
              </span>
              <select
                value={detail.status}
                onChange={(e) =>
                  updateBook(detail.id, {
                    status: e.target.value as BookStatus,
                  })
                }
                className="text-xs font-body bg-cream rounded-card px-2 py-1 text-espresso border-none"
              >
                <option value="to-read">To Read</option>
                <option value="reading">Reading</option>
                <option value="finished">Finished</option>
              </select>
            </div>
            <div className="mt-3">
              <p className="text-xs text-espresso/40 font-body mb-1">Rating</p>
              <StarRating
                rating={detail.rating}
                onChange={(r) => updateBook(detail.id, { rating: r })}
              />
            </div>
          </Card>

          <Card className="mb-4">
            <p className="text-xs text-espresso/40 font-body mb-2">
              Favorite Quotes
            </p>
            {detail.quotes.map((q, i) => (
              <p
                key={i}
                className="font-heading text-sm text-espresso italic mb-2 pl-3 border-l-2 border-rose/30"
              >
                &ldquo;{q}&rdquo;
              </p>
            ))}
            <input
              type="text"
              placeholder="Add a favorite quote..."
              className="w-full bg-transparent border-none text-sm font-body text-espresso placeholder:text-rose/30 focus:outline-none mt-2"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget.value.trim()) {
                  updateBook(detail.id, {
                    quotes: [...detail.quotes, e.currentTarget.value.trim()],
                  });
                  e.currentTarget.value = "";
                }
              }}
            />
          </Card>

          <Card className="mb-4">
            <p className="text-xs text-espresso/40 font-body mb-2">
              Personal Reflection
            </p>
            <textarea
              placeholder="How did this book make you feel? What did you take away?"
              value={detail.reflection}
              onChange={(e) =>
                updateBook(detail.id, { reflection: e.target.value })
              }
              className="w-full bg-cream border-none rounded-card px-4 py-3 font-body text-sm text-espresso placeholder:text-rose/30 placeholder:italic focus:ring-2 focus:ring-rose/30 resize-none min-h-[100px]"
            />
          </Card>

          <button
            onClick={() => deleteBook(detail.id)}
            className="text-xs text-rose/40 hover:text-rose font-body transition-colors"
          >
            Remove book
          </button>
        </div>
      ) : (
        /* Book list view */
        <>
          {/* Filter tabs */}
          <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
            {(["all", "to-read", "reading", "finished"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-3 py-1.5 rounded-card text-xs font-body whitespace-nowrap transition-all ${
                  filter === s
                    ? "bg-rose text-cloud"
                    : "bg-cloud text-espresso/50 hover:bg-petal/30"
                }`}
              >
                {s === "all"
                  ? `All (${books.length})`
                  : `${STATUS_LABELS[s].icon} ${STATUS_LABELS[s].label} (${books.filter((b) => b.status === s).length})`}
              </button>
            ))}
          </div>

          {/* Book list */}
          {filtered.length === 0 && !showAdd ? (
            <Card className="text-center py-8">
              <div className="text-3xl mb-3">📖</div>
              <p className="text-sm text-espresso/50 font-body">
                {books.length === 0
                  ? "Start your reading journey. Add your first book."
                  : "No books in this category yet."}
              </p>
            </Card>
          ) : (
            <div className="space-y-3 mb-4">
              {filtered.map((book) => (
                <button
                  key={book.id}
                  onClick={() => setSelectedBook(book.id)}
                  className="w-full text-left"
                >
                  <Card className="hover:shadow-lifted transition-shadow">
                    <div className="flex items-start gap-3">
                      <div className="text-2xl flex-shrink-0">
                        {STATUS_LABELS[book.status].icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-body font-medium text-espresso truncate">
                          {book.title}
                        </p>
                        <p className="text-xs text-espresso/50 font-body">
                          {book.author}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] text-espresso/30 font-body bg-petal/20 px-1.5 py-0.5 rounded">
                            {book.genre}
                          </span>
                          {book.rating > 0 && (
                            <StarRating rating={book.rating} />
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                </button>
              ))}
            </div>
          )}

          {/* Add book form */}
          {showAdd ? (
            <Card className="mb-4 animate-fade-in">
              <p className="text-xs text-espresso/50 font-body mb-3">
                Add a new book
              </p>
              <div className="space-y-3">
                <Input
                  placeholder="Book title..."
                  value={newBook.title}
                  onChange={(e) =>
                    setNewBook((p) => ({ ...p, title: e.target.value }))
                  }
                  autoFocus
                />
                <Input
                  placeholder="Author..."
                  value={newBook.author}
                  onChange={(e) =>
                    setNewBook((p) => ({ ...p, author: e.target.value }))
                  }
                />
                <div className="flex gap-2">
                  <select
                    value={newBook.genre}
                    onChange={(e) =>
                      setNewBook((p) => ({ ...p, genre: e.target.value }))
                    }
                    className="flex-1 bg-cream rounded-card px-3 py-2 text-sm font-body text-espresso border-none"
                  >
                    {BOOK_GENRES.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                  <select
                    value={newBook.status}
                    onChange={(e) =>
                      setNewBook((p) => ({
                        ...p,
                        status: e.target.value as BookStatus,
                      }))
                    }
                    className="flex-1 bg-cream rounded-card px-3 py-2 text-sm font-body text-espresso border-none"
                  >
                    <option value="to-read">To Read</option>
                    <option value="reading">Reading</option>
                    <option value="finished">Finished</option>
                  </select>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    onClick={() => setShowAdd(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button onClick={addBook} className="flex-1">
                    Add Book
                  </Button>
                </div>
              </div>
            </Card>
          ) : (
            <Button
              variant="secondary"
              fullWidth
              onClick={() => setShowAdd(true)}
            >
              + Add a Book
            </Button>
          )}
        </>
      )}
    </PageShell>
  );
}
