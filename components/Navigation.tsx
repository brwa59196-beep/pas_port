import Link from "next/link";

const links = [
  ["/", "Лендинг"],
  ["/dashboard", "Executive"],
  ["/client", "Client Portal"],
  ["/documents", "Documents"],
  ["/gate", "Gate & Slot"],
  ["/admin", "Admin"],
  ["/demo-flow", "Demo Flow"],
];

export function Navigation() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-apaven-navy text-sm font-black text-white">
            PAS
          </div>
          <div>
            <p className="text-sm font-black tracking-[0.24em] text-apaven-blue">
              PAS_PORT
            </p>
            <p className="text-xs text-slate-500">APAVEN demo workspace</p>
          </div>
        </Link>
        <nav className="flex gap-2 overflow-x-auto pb-1 lg:pb-0">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-apaven-blue"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
