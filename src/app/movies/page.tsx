"use client";

import { useState } from "react";
import PageShell from "@/components/layout/PageShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { MovieShow, WatchStatus } from "@/types";
import { generateId, MOVIE_GENRES, getTodayString } from "@/lib/constants";

const STATUS_LABELS: Record<WatchStatus, { label: string; icon: string }> = {
  watchlist: { label: "Watchlist", icon: "📌" },
  watching: { label: "Watching", icon: "▶️" },
  watched: { label: "Watched", icon: "✅" },
};

export default function MoviesPage() {
  const [items, setItems] = useLocalStorage<MovieShow[]>("daydream:movies", []);
  const [showAdd, setShowAdd] = useState(false);
  const [filter, setFilter] = useState<WatchStatus | "all" | "comfort">("all");
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [newItem, setNewItem] = useState({
    title: "",
    genre: "Romance",
    type: "movie" as "movie" | "show",
    status: "watchlist" as WatchStatus,
  });

  const filtered =
    filter === "all"
      ? items
      : filter === "comfort"
      ? items.filter((i) => i.isComfortFavorite)
      : items.filter((i) => i.status === filter);

  const addItem = () => {
    if (!newItem.title.trim()) return;
    setItems((prev) => [
      ...prev,
      {
        id: generateId(),
        title: newItem.title.trim(),
        genre: newItem.genre,
        rating: 0,
        status: newItem.status,
        isComfortFavorite: false,
        review: "",
        type: newItem.type,
        dateAdded: getTodayString(),
      },
    ]);
    setNewItem({ title: "", genre: "Romance", type: "movie", status: "watchlist" });
    setShowAdd(false);
  };

  const updateItem = (id: string, updates: Partial<MovieShow>) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, ...updates } : i))
    );
  };

  const deleteItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    setSelectedItem(null);
  };

  const detail = items.find((i) => i.id === selectedItem);

  return (
    <PageShell>
      <div className="mb-6 animate-fade-in">
        <h1 className="font-heading text-2xl font-semibold text-espresso">
          Movies & Shows
        </h1>
        <p className="text-xs text-espresso/50 font-body mt-1">
          Track what you watch, love, and rewatch
        </p>
      </div>

      {detail ? (
        <div className="animate-fade-in">
          <button
            onClick={() => setSelectedItem(null)}
            className="text-xs text-rose/60 hover:text-rose font-body mb-4"
          >
            ← Back
          </button>

          <Card className="mb-4">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-heading text-xl font-semibold text-espresso">
                  {detail.title}
                </h2>
                <p className="text-xs text-espresso/50 font-body mt-0.5">
                  {detail.type === "movie" ? "🎬 Movie" : "📺 Show"} · {detail.genre}
                </p>
              </div>
              <button
                onClick={() =>
                  updateItem(detail.id, {
                    isComfortFavorite: !detail.isComfortFavorite,
                  })
                }
                className={`text-2xl transition-all ${
                  detail.isComfortFavorite ? "scale-110" : "opacity-30 hover:opacity-60"
                }`}
              >
                {detail.isComfortFavorite ? "💖" : "🤍"}
              </button>
            </div>

            <div className="flex items-center gap-3 mt-3">
              <select
                value={detail.status}
                onChange={(e) =>
                  updateItem(detail.id, { status: e.target.value as WatchStatus })
                }
                className="text-xs font-body bg-cream rounded-card px-2 py-1 text-espresso border-none"
              >
                <option value="watchlist">Watchlist</option>
                <option value="watching">Watching</option>
                <option value="watched">Watched</option>
              </select>
            </div>

            <div className="mt-3">
              <p className="text-xs text-espresso/40 font-body mb-1">Rating</p>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => updateItem(detail.id, { rating: star })}
                    className={`text-lg transition-all hover:scale-110 ${
                      star <= detail.rating ? "text-amber" : "text-petal"
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
          </Card>

          <Card className="mb-4">
            <p className="text-xs text-espresso/40 font-body mb-2">
              Review / Reflection
            </p>
            <textarea
              placeholder="What did you think? How did it make you feel?"
              value={detail.review}
              onChange={(e) => updateItem(detail.id, { review: e.target.value })}
              className="w-full bg-cream border-none rounded-card px-4 py-3 font-body text-sm text-espresso placeholder:text-rose/30 placeholder:italic focus:ring-2 focus:ring-rose/30 resize-none min-h-[100px]"
            />
          </Card>

          <button
            onClick={() => deleteItem(detail.id)}
            className="text-xs text-rose/40 hover:text-rose font-body transition-colors"
          >
            Remove
          </button>
        </div>
      ) : (
        <>
          {/* Filters */}
          <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
            {(["all", "watchlist", "watching", "watched", "comfort"] as const).map(
              (s) => (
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
                    ? `All (${items.length})`
                    : s === "comfort"
                    ? `💖 Comfort (${items.filter((i) => i.isComfortFavorite).length})`
                    : `${STATUS_LABELS[s].icon} ${STATUS_LABELS[s].label}`}
                </button>
              )
            )}
          </div>

          {filtered.length === 0 && !showAdd ? (
            <Card className="text-center py-8">
              <div className="text-3xl mb-3">🎬</div>
              <p className="text-sm text-espresso/50 font-body">
                {items.length === 0
                  ? "Add your first movie or show."
                  : "Nothing in this category yet."}
              </p>
            </Card>
          ) : (
            <div className="space-y-3 mb-4">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedItem(item.id)}
                  className="w-full text-left"
                >
                  <Card className="hover:shadow-lifted transition-shadow">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">
                        {item.type === "movie" ? "🎬" : "📺"}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-body font-medium text-espresso truncate">
                          {item.title}
                          {item.isComfortFavorite && " 💖"}
                        </p>
                        <p className="text-xs text-espresso/40 font-body">
                          {item.genre} · {STATUS_LABELS[item.status].label}
                        </p>
                      </div>
                      {item.rating > 0 && (
                        <span className="text-xs text-amber font-body">
                          {"★".repeat(item.rating)}
                        </span>
                      )}
                    </div>
                  </Card>
                </button>
              ))}
            </div>
          )}

          {showAdd ? (
            <Card className="mb-4 animate-fade-in">
              <p className="text-xs text-espresso/50 font-body mb-3">
                Add a movie or show
              </p>
              <div className="space-y-3">
                <Input
                  placeholder="Title..."
                  value={newItem.title}
                  onChange={(e) =>
                    setNewItem((p) => ({ ...p, title: e.target.value }))
                  }
                  autoFocus
                />
                <div className="flex gap-2">
                  <select
                    value={newItem.type}
                    onChange={(e) =>
                      setNewItem((p) => ({
                        ...p,
                        type: e.target.value as "movie" | "show",
                      }))
                    }
                    className="flex-1 bg-cream rounded-card px-3 py-2 text-sm font-body text-espresso border-none"
                  >
                    <option value="movie">Movie</option>
                    <option value="show">Show</option>
                  </select>
                  <select
                    value={newItem.genre}
                    onChange={(e) =>
                      setNewItem((p) => ({ ...p, genre: e.target.value }))
                    }
                    className="flex-1 bg-cream rounded-card px-3 py-2 text-sm font-body text-espresso border-none"
                  >
                    {MOVIE_GENRES.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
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
                  <Button onClick={addItem} className="flex-1">
                    Add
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
              + Add Movie or Show
            </Button>
          )}
        </>
      )}
    </PageShell>
  );
}
