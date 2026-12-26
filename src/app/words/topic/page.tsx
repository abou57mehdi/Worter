'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  CheckCircle2,
  CookingPot,
  HeartPulse,
  Loader2,
  Music,
  Plane,
  Tag,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { GermanWord } from '@/components/German';
import { ActionBar, TopBar } from '@/components/StepLayout';
import { useTopicWords } from '@/components/useTopicWords';
import { useVocab } from '@/components/VocabProvider';
import { parseCoreWords, type CoreWord } from '@/lib/core';
import { CORE_TOPICS } from '@/lib/core-words';
import { cleanTopic, freshSuggestions, MAX_EXCLUDED, MAX_TOPIC_LENGTH } from '@/lib/topic-words';

const CORE_KEYS = parseCoreWords(CORE_TOPICS).map((word) => word.key);
const IDEAS: Record<string, LucideIcon> = {
  football: Trophy,
  cooking: CookingPot,
  music: Music,
  travel: Plane,
  health: HeartPulse,
  work: Briefcase,
};
const PAGE_SIZE = 5;
/** Fewer new words than this means the topic is running out. */
const FEW_LEFT = 5;

export default function TopicWordsPage() {
  return (
    <AppShell hideSessionBar focus>
      <TopicWords />
    </AppShell>
  );
}

function TopicWords() {
  const { userId, items } = useVocab();
  const { words: earlier, ready, problem, add } = useTopicWords(userId);

  const [topic, setTopic] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<CoreWord[] | null>(null);
  const [refused, setRefused] = useState<Set<string>>(new Set());
  const [pageIndex, setPageIndex] = useState(0);
  const [addedCount, setAddedCount] = useState<number | null>(null);

  const ideas = useMemo(
    () => [...new Set([...earlier.map((word) => word.topic).reverse(), ...Object.keys(IDEAS)])].slice(0, 6),
    [earlier],
  );

  const ask = async (rawTopic: string) => {
    const wanted = cleanTopic(rawTopic);
    if (!wanted || busy) return;
    setTopic(wanted);
    setBusy(true);
    setError(null);
    try {
      const exclude = earlier
        .filter((word) => word.topic === wanted)
        .map((word) => word.text)
        .slice(-MAX_EXCLUDED);
      const res = await fetch('/api/topic-words', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: wanted, exclude }),
      });
      const data = (await res.json().catch(() => ({}))) as { words?: CoreWord[]; error?: string };
      if (!res.ok || !data.words) throw new Error(data.error ?? 'Could not get words. Try again.');
      const taken = new Set([
        ...CORE_KEYS,
        ...items.map((item) => item.normalized_text),
        ...earlier.map((word) => word.key),
      ]);
      const fresh = freshSuggestions(data.words, taken);
      if (fresh.length === 0) {
        setError('You already have the useful words for this topic. Try a related one.');
        return;
      }
      setSuggestions(fresh);
      setRefused(new Set());
      setPageIndex(0);
      setAddedCount(null);
      window.scrollTo(0, 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not get words. Try again.');
    } finally {
      setBusy(false);
    }
  };

  const save = async () => {
    if (!suggestions || busy) return;
    setBusy(true);
    setError(null);
    try {
      await add(suggestions.map((word) => ({ ...word, refused: refused.has(word.key) })));
      setAddedCount(suggestions.length - refused.size);
      setSuggestions(null);
      window.scrollTo(0, 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save the words. Try again.');
    } finally {
      setBusy(false);
    }
  };

  const errorNote = error && (
    <p role="alert" className="bg-red-500/10 border border-red-500/20 px-3 py-2 text-xs text-red-600 dark:text-red-400">
      {error}
    </p>
  );

  // 1. Saved
  if (addedCount !== null) {
    return (
      <section className="card-3d p-6 text-center space-y-4">
        <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto" aria-hidden="true" />
        <h1 className="text-xl font-black">
          {addedCount === 0
            ? 'No words added'
            : `${addedCount} ${addedCount === 1 ? 'word' : 'words'} added`}
        </h1>
        <p>
          {addedCount === 0
            ? 'These words will not be suggested again.'
            : 'They come first in your daily words, five a day.'}
        </p>
        <div className="flex flex-wrap justify-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              setAddedCount(null);
              setTopic('');
            }}
            className="btn-secondary"
          >
            Another topic
          </button>
          <Link href="/words" className="btn-primary">
            Daily words
          </Link>
        </div>
      </section>
    );
  }

  // 2. Choose
  if (suggestions) {
    const pageCount = Math.ceil(suggestions.length / PAGE_SIZE);
    const visible = suggestions.slice(pageIndex * PAGE_SIZE, (pageIndex + 1) * PAGE_SIZE);
    const isLast = pageIndex === pageCount - 1;
    const chosen = suggestions.length - refused.size;
    const goTo = (index: number) => {
      setPageIndex(index);
      window.scrollTo(0, 0);
    };
    const toggle = (key: string) =>
      setRefused((prev) => {
        const next = new Set(prev);
        if (!next.delete(key)) next.add(key);
        return next;
      });
    return (
      <>
        <TopBar exitHref="/" label={topic} value={pageIndex + 1} max={pageCount} />
        {errorNote}
        <section className="card-3d p-4 space-y-3">
          <h1 className="text-sm font-bold text-[var(--muted)]">
            {suggestions.length < FEW_LEFT
              ? 'Only a few new words left for this topic'
              : 'Untick the words you don’t want'}
          </h1>
          <ul className="space-y-2">
            {visible.map((word) => (
              <li key={word.key}>
                <label className="flex cursor-pointer items-start gap-3 bg-[var(--surface-subtle)] px-3 py-2">
                  <input
                    type="checkbox"
                    checked={!refused.has(word.key)}
                    onChange={() => toggle(word.key)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent)]"
                  />
                  <span className="min-w-0 text-sm">
                    <strong>
                      <GermanWord item={{ ...word, lemma: word.text }} />
                    </strong>{' '}
                    {word.translation}
                    <span lang="de" className="block text-xs text-[var(--muted)]">
                      {word.example}
                    </span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </section>
        <ActionBar>
          {pageIndex > 0 && (
            <button type="button" onClick={() => goTo(pageIndex - 1)} className="btn-secondary">
              Back
            </button>
          )}
          <button
            type="button"
            disabled={busy}
            onClick={() => (isLast ? void save() : goTo(pageIndex + 1))}
            className="btn-primary flex-1"
          >
            {!isLast
              ? 'Next'
              : chosen === 0
                ? 'Add none'
                : `Add ${chosen} ${chosen === 1 ? 'word' : 'words'}`}
          </button>
        </ActionBar>
      </>
    );
  }

  // 3. Pick a topic
  return (
    <section className="card-3d p-5 space-y-4">
      <div className="flex items-baseline justify-between gap-3">
        <h1 className="text-lg font-black">Words on a topic</h1>
        <Link href="/" className="text-xs text-[var(--muted)] underline">
          Exit
        </Link>
      </div>
      {problem ? (
        <p role="alert" className="text-sm">
          {problem === 'missing-table'
            ? 'One setup step is left: run the topic words script in the Supabase SQL Editor.'
            : 'Could not load your topics. Check your connection and open this page again.'}
        </p>
      ) : (
        <>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void ask(topic);
            }}
            className="space-y-3"
          >
            <input
              type="text"
              value={topic}
              maxLength={MAX_TOPIC_LENGTH}
              onChange={(e) => setTopic(e.target.value)}
              aria-label="Topic"
              placeholder="e.g. football"
              className="input-3d w-full px-4 py-3 text-lg"
            />
            <button
              type="submit"
              disabled={busy || !ready || !topic.trim()}
              className="btn-primary w-full"
            >
              {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {busy ? 'Finding words…' : 'Get words'}
            </button>
          </form>
          {errorNote}
          <div className="flex flex-wrap gap-2">
            {ideas.map((idea) => {
              // The learner's own topics share one icon.
              const Icon = Object.hasOwn(IDEAS, idea) ? IDEAS[idea] : Tag;
              return (
                <button
                  key={idea}
                  type="button"
                  disabled={busy || !ready}
                  onClick={() => void ask(idea)}
                  className="inline-flex cursor-pointer items-center gap-2 border-2 border-[var(--border)] px-3 py-2 text-xs font-extrabold hover:border-[var(--border-strong)] disabled:opacity-50"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
                  {idea}
                </button>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
