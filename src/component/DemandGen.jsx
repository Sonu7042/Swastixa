// DemandGen.jsx
import React from "react";

function ArrowIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7v8" />
    </svg>
  );
}

function CheckIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" {...props}>
      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M5 10l3 3 7-7" />
    </svg>
  );
}

function Bullet({ children }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 grid h-5 w-5 place-items-center rounded bg-emerald-400 text-neutral-900">
        <CheckIcon className="h-3.5 w-3.5" />
      </span>
      <span className="text-sm text-neutral-800">{children}</span>
    </li>
  );
}


export default function DemandGen() {
  return (
    <section className="bg-neutral-50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 md:grid-cols-12">
          {/* Left: device mock */}
          <div className="md:col-span-5">
            <div className="relative mx-auto w-full max-w-xs">
              <div className="rounded-3xl border border-neutral-200 bg-black/90 p-2 shadow-xl">
                <div className="aspect-[9/19.5] w-full overflow-hidden rounded-2xl bg-neutral-900">
                  {/* Replace with an actual screenshot if available */}
                  <div className="h-full w-full bg-gradient-to-b from-neutral-800 via-neutral-700 to-neutral-900" />
                </div>
              </div>

              {/* Accent squares */}
              <span className="absolute -left-4 top-10 h-6 w-6 rounded-sm bg-emerald-400" />
              <span className="absolute left-10 -bottom-6 h-4 w-4 rounded-sm bg-emerald-400" />
              <span className="absolute -right-3 top-28 h-3 w-3 rounded-sm bg-emerald-400" />
            </div>
          </div>

          {/* Right: content card */}
          <div className="md:col-span-7">
            <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-neutral-200">
              <h2 className="text-3xl font-semibold text-neutral-900 sm:text-4xl">Demand Gen</h2>
               <p className="mt-1 font-serif italic text-neutral-800">
                Become famous in your niche and build demand
              </p>

              <div className="mt-6 space-y-4 text-sm leading-6 text-neutral-700">
                <p>
                  B2B buyers purchase differently, so the brand must be top‑of‑mind for the ideal client when a need arises rather than trying to force demand ahead of time.
                </p>

                <p>
                  The approach focuses on visibility in the right niches, consistent high‑quality content, and distribution strategies that keep the brand present wherever ideal customers are active.
                </p>

              </div>




              <div className="mt-8">
                <p className="text-sm font-semibold text-neutral-900">The result?</p>
                <ul className="mt-3 space-y-3">
                  <Bullet>Growing pipeline</Bullet>
                  <Bullet>Shorter sales cycles</Bullet>
                  <Bullet>Better ICP‑fit inbound leads</Bullet>
                  <Bullet>Compounding brand building</Bullet>
                </ul>
              </div>

              <div className="mt-8 flex items-center">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-md bg-neutral-900 px-4 py-2 text-sm text-white transition hover:bg-neutral-800"
                >
                  Discover more
                  <span className="grid h-6 w-6 place-items-center rounded bg-emerald-400 text-neutral-900">
                    <ArrowIcon className="h-4 w-4"/>
                  </span>
                </button>
              </div>
            </div>
          </div>    
        </div>
      </div>
    </section>
  );
}