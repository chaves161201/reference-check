import Link from "next/link";

export function Header() {
  return (
    <header className="w-full border-b border-stone-200">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-900">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="text-white"
            >
              <path
                d="M8 1L2 4.5V11.5L8 15L14 11.5V4.5L8 1Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <circle cx="8" cy="6.5" r="2" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M4.5 12C4.5 10.067 6.067 8.5 8 8.5C9.933 8.5 11.5 10.067 11.5 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span className="text-lg font-semibold tracking-tight text-stone-900">
            Reference Check
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm text-stone-500">
          <span className="hidden sm:inline">Beta</span>
        </nav>
      </div>
    </header>
  );
}
