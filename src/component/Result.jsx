// ResultsSection.jsx
import React from "react";


function ArrowIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7v8" />
    </svg>
  );
}


function ChevronIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}


function Stat({ value, label }) {
  return (
    <div className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-neutral-200">
      <div className="text-lg font-semibold text-neutral-900">{value}</div>
      <div className="mt-1 text-sm text-neutral-600">{label}</div>
    </div>
  );
}


function ResultCard({ logoText, stats }) {
  return (
    <div className="flex h-full flex-col justify-between rounded-xl bg-neutral-100 ring-1 ring-neutral-200">
      <div className="p-8">
        <div className="h-10 w-32 rounded-md bg-neutral-200/70 text-neutral-700 grid place-items-center text-lg font-semibold tracking-wide">
          {logoText}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 p-4">
        {stats.map((s, i) => (
          <Stat key={i} value={s.value} label={s.label} />
        ))}
      </div>
    </div>
  );
}


export default function ResultsSection() {
  return (
    <section className="bg-neutral-50 text-neutral-900">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-sm bg-emerald-400" />
              <span className="text-sm font-medium text-neutral-600">Results</span>
            </div>

            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
              100+ B2B Companies trusted us to improve{" "}
              <span className="font-serif italic">their marketing</span>
            </h2>
          </div>

          <div className="md:col-span-5">
            <p className="max-w-md text-neutral-600">
              More than 100 B2B companies worldwide trust us to improve their marketing engine and ROI.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-md bg-neutral-900 px-4 py-2 text-sm text-white transition hover:bg-neutral-800"
              >
                Explore all results
                <span className="grid h-6 w-6 place-items-center rounded bg-emerald-400 text-neutral-900">
                  <ArrowIcon className="h-4 w-4" />
                </span>
              </button>

              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous"
                  className="grid h-8 w-8 place-items-center rounded-md bg-neutral-900 text-white transition hover:bg-neutral-800"
                >
                  <ChevronIcon className="h-4 w-4 rotate-180" />
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  className="grid h-8 w-8 place-items-center rounded-md bg-neutral-900 text-white transition hover:bg-neutral-800"
                >
                  <ChevronIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <ResultCard
            logoText="cfp"
            stats={[
              { value: "200%", label: "More inbound sales calls" },
              { value: "53%", label: "More qualified pipeline" },
            ]}
          />
          <ResultCard
            logoText="bluebird"
            stats={[
              { value: "60+", label: "Inbound Leads" },
              { value: "66%", label: "Win rate" },
            ]}
          />
          <ResultCard
            logoText="FOCUS‑ON"
            stats={[
              { value: "12%", label: "More Leads" },
              { value: "400%", label: "High‑intent Downloads" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}






