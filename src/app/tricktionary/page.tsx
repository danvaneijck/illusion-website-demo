"use client";

import { useState, useMemo } from "react";
import { tricks } from "@/data/tricks";
import TrickCard from "@/components/TrickCard";
import TrickFilter from "@/components/TrickFilter";

const categories = ["Kicks", "Flips", "Twists", "Combos"];
const difficulties = ["Beginner", "Intermediate", "Advanced", "Expert"];

export default function TricktionaryPage() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return tricks.filter((trick) => {
      const matchesCategory = !selectedCategory || trick.category === selectedCategory;
      const matchesDifficulty = !selectedDifficulty || trick.difficulty === selectedDifficulty;
      const matchesSearch =
        !searchQuery ||
        trick.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        trick.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesDifficulty && matchesSearch;
    });
  }, [selectedCategory, selectedDifficulty, searchQuery]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-20">
      {/* Page Header */}
      <h1 className="text-4xl font-bold uppercase tracking-wide text-foreground sm:text-5xl">
        <span className="text-accent">Tricktionary</span>
      </h1>
      <div className="mt-2 h-1 w-16 bg-accent" />
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        Your reference guide to tricking moves. Browse by category and
        difficulty, or search for a specific trick.
      </p>

      {/* Filters */}
      <div className="mt-10">
        <TrickFilter
          categories={categories}
          difficulties={difficulties}
          selectedCategory={selectedCategory}
          selectedDifficulty={selectedDifficulty}
          searchQuery={searchQuery}
          onCategoryChange={setSelectedCategory}
          onDifficultyChange={setSelectedDifficulty}
          onSearchChange={setSearchQuery}
        />
      </div>

      {/* Results */}
      <div className="mt-8">
        <p className="mb-4 text-sm text-muted">
          Showing {filtered.length} of {tricks.length} tricks
        </p>
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface p-8 text-center">
            <p className="text-muted">No tricks match your filters. Try adjusting your search.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((trick) => (
              <TrickCard key={trick.name} trick={trick} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
