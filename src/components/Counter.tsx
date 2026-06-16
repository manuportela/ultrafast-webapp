/** @jsxImportSource preact */
import { useSignal } from "@preact/signals";

/**
 * A Preact island. This is the ONLY interactive JavaScript on the landing page,
 * and it ships as its own ~5 KB chunk that hydrates lazily (see `client:visible`
 * in index.astro). The rest of the page is static HTML/CSS — zero JS.
 *
 * @preact/signals gives fine-grained reactivity: only the text node bound to
 * `count` re-renders, not the whole component.
 */
export default function Counter({ start = 0 }: { start?: number }) {
  const count = useSignal(start);

  return (
    <div class="inline-flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-5 py-3">
      <button
        type="button"
        aria-label="Decrement"
        class="size-9 rounded-lg bg-white/10 text-lg leading-none transition hover:bg-white/20"
        onClick={() => count.value--}
      >
        −
      </button>
      <span class="min-w-10 text-center text-xl font-semibold tabular-nums">
        {count}
      </span>
      <button
        type="button"
        aria-label="Increment"
        class="size-9 rounded-lg bg-white/10 text-lg leading-none transition hover:bg-white/20"
        onClick={() => count.value++}
      >
        +
      </button>
    </div>
  );
}
