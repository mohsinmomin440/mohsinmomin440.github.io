"use client";

export default function SectionSkeleton({ variant = "home" }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading section content"
      className="flex-1 border-b border-[#E5EAF0] bg-[#F8FAFC] py-12 sm:py-16"
    >
      <span className="sr-only">Loading content...</span>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {variant === "home" && (
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="skeleton-shimmer h-8 w-56 rounded-full border border-[#E5EAF0]" />
              <div className="skeleton-shimmer h-5 w-48 rounded-lg" />
              <div className="space-y-3">
                <div className="skeleton-shimmer h-12 w-full max-w-xl rounded-2xl" />
                <div className="skeleton-shimmer h-12 w-4/5 max-w-lg rounded-2xl" />
              </div>
              <div className="space-y-2 pt-2">
                <div className="skeleton-shimmer h-4 w-full max-w-lg rounded-lg" />
                <div className="skeleton-shimmer h-4 w-5/6 max-w-md rounded-lg" />
              </div>
              <div className="flex flex-wrap gap-3 pt-3">
                <div className="skeleton-shimmer h-12 w-44 rounded-xl" />
                <div className="skeleton-shimmer h-12 w-36 rounded-xl" />
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="mx-auto aspect-[4/5] w-full max-w-[430px] rounded-[1.75rem] border border-[#E5EAF0] bg-white p-3">
                <div className="skeleton-shimmer h-full w-full rounded-[1.35rem]" />
              </div>
            </div>
          </div>
        )}

        {variant === "skills" && (
          <div className="space-y-9">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div className="space-y-3">
                <div className="skeleton-shimmer h-3.5 w-32 rounded-md" />
                <div className="skeleton-shimmer h-9 w-72 rounded-xl" />
                <div className="skeleton-shimmer h-4 w-80 max-w-full rounded-lg" />
              </div>
              <div className="skeleton-shimmer h-12 w-full max-w-md rounded-2xl border border-[#E5EAF0]" />
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="rounded-3xl border border-[#E5EAF0] bg-white p-6 lg:col-span-8">
                <div className="skeleton-shimmer h-6 w-36 rounded-lg" />
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="skeleton-shimmer h-16 rounded-2xl border border-[#E5EAF0]"
                    />
                  ))}
                </div>
              </div>
              <div className="rounded-3xl border border-[#E5EAF0] bg-white p-6 lg:col-span-4">
                <div className="skeleton-shimmer h-6 w-32 rounded-lg" />
                <div className="mt-5 space-y-3">
                  {Array.from({ length: 3 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="skeleton-shimmer h-16 rounded-2xl border border-[#E5EAF0]"
                    />
                  ))}
                </div>
              </div>
              <div className="rounded-3xl border border-[#E5EAF0] bg-white p-6 lg:col-span-3">
                <div className="skeleton-shimmer h-6 w-28 rounded-lg" />
                <div className="mt-5 space-y-3">
                  <div className="skeleton-shimmer h-16 rounded-2xl border border-[#E5EAF0]" />
                  <div className="skeleton-shimmer h-16 rounded-2xl border border-[#E5EAF0]" />
                </div>
              </div>
              <div className="rounded-3xl border border-[#D9E4F0] bg-white p-6 lg:col-span-4">
                <div className="skeleton-shimmer h-6 w-40 rounded-lg" />
                <div className="mt-5 space-y-3">
                  <div className="skeleton-shimmer h-16 rounded-2xl border border-[#E5EAF0]" />
                  <div className="skeleton-shimmer h-16 rounded-2xl border border-[#E5EAF0]" />
                </div>
              </div>
              <div className="rounded-3xl border border-[#E5EAF0] bg-white p-6 lg:col-span-5">
                <div className="skeleton-shimmer h-6 w-40 rounded-lg" />
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {Array.from({ length: 4 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="skeleton-shimmer h-16 rounded-2xl border border-[#E5EAF0]"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === "projects" && (
          <div className="space-y-9">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div className="space-y-3">
                <div className="skeleton-shimmer h-3.5 w-36 rounded-md" />
                <div className="skeleton-shimmer h-9 w-64 rounded-xl" />
              </div>
              <div className="skeleton-shimmer h-12 w-full max-w-md rounded-2xl border border-[#E5EAF0]" />
            </div>

            <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E5EAF0] bg-white lg:grid-cols-12">
              <div className="skeleton-shimmer aspect-[16/10] lg:col-span-7 lg:min-h-[340px]" />
              <div className="space-y-4 p-7 lg:col-span-5">
                <div className="skeleton-shimmer h-4 w-36 rounded-md" />
                <div className="skeleton-shimmer h-8 w-56 rounded-xl" />
                <div className="skeleton-shimmer h-16 w-full rounded-xl" />
                <div className="flex gap-2">
                  <div className="skeleton-shimmer h-7 w-20 rounded-lg" />
                  <div className="skeleton-shimmer h-7 w-20 rounded-lg" />
                  <div className="skeleton-shimmer h-7 w-24 rounded-lg" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div
                  key={idx}
                  className="overflow-hidden rounded-3xl border border-[#E5EAF0] bg-white"
                >
                  <div className="skeleton-shimmer aspect-[16/10] w-full" />
                  <div className="space-y-3 p-6">
                    <div className="skeleton-shimmer h-6 w-44 rounded-lg" />
                    <div className="skeleton-shimmer h-12 w-full rounded-xl" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(variant === "about" ||
          variant === "services" ||
          variant === "journey" ||
          variant === "contact") && (
          <div className="space-y-9">
            <div className="space-y-3">
              <div className="skeleton-shimmer h-3.5 w-36 rounded-md" />
              <div className="skeleton-shimmer h-9 w-72 rounded-xl" />
              <div className="skeleton-shimmer h-4 w-96 max-w-full rounded-lg" />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl border border-[#E5EAF0] bg-white p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="skeleton-shimmer h-12 w-12 shrink-0 rounded-2xl" />
                    <div className="flex-1 space-y-2.5">
                      <div className="skeleton-shimmer h-5 w-44 rounded-lg" />
                      <div className="skeleton-shimmer h-4 w-full rounded-md" />
                      <div className="skeleton-shimmer h-4 w-4/5 rounded-md" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
