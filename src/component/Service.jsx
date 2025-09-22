// ServicesSection.jsx
import React from "react";
import heroImage from '../assets/digital_img.jpg'; // place the attached image beside this file

function ArrowIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7v8" />
    </svg>
  );
}

function ServiceCard({ title, spanTwo = false }) {
  return (
    <div
      className={`relative rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition
                 hover:shadow-md ${spanTwo ? "md:col-span-2" : ""}`}
    >
      <h3 className="text-lg font-medium text-neutral-900">{title}</h3>

      <button
        type="button"
        aria-label="Open"
        className="absolute bottom-4 right-4 inline-flex h-8 w-8 items-center justify-center
                   rounded-md bg-emerald-400 text-neutral-900 transition
                   hover:-translate-y-0.5 hover:translate-x-0.5"
      >
        <ArrowIcon className="h-4 w-4" />
      </button>
    </div>
  );
}

export default function Services() {
  return (
    <section className="bg-neutral-50 text-neutral-900">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left image */}
          <div className="order-2 lg:order-1 lg:col-span-4">
            <div className="relative">
              <img
                src={heroImage}
                alt=""
                className="aspect-[3/4] w-full rounded-xl object-cover"
              />
              {/* Accent squares */}
              <span className="absolute -left-3 top-6 h-3 w-3 rounded-sm bg-emerald-400" />
              <span className="absolute left-6 -bottom-3 h-5 w-5 rounded-sm bg-emerald-400" />
            </div>
          </div>

          {/* Right content */}
          <div className="order-1 lg:order-2 lg:col-span-8">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-sm bg-emerald-400" />
              <span className="text-sm font-medium tracking-wide text-neutral-600">
                Our services
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Level up your marketing,{" "}
              <span className="font-serif italic">improve marketing ROI</span>
            </h2>

            <p className="mt-4 max-w-2xl text-neutral-600">
              Better marketing leads to better marketing ROI. At Dapper, we help level up the complete marketing engine, from strategy to content, advertising, and measurement.
            </p>

            {/* Cards */}
            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              <ServiceCard title="Content & Creative" />
              <ServiceCard title="Paid Media & Performance" />
              <ServiceCard title="Data & Measurement" spanTwo />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
