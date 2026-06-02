import { Compass, Home, UserRound } from "lucide-react";

const navItems = [
  { label: "Trang chủ", icon: Home },
  { label: "Khám phá", icon: Compass },
  { label: "Hồ sơ", icon: UserRound },
];

export function AppNavigation() {
  return (
    <nav
      aria-label="Điều hướng chính"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#11141a]/92 px-3 pb-[max(0.75rem,var(--safe-bottom))] pt-2 backdrop-blur md:inset-y-0 md:left-0 md:right-auto md:w-20 md:border-r md:border-t-0 md:px-2 md:py-6 lg:w-60 lg:px-4"
    >
      <div className="mx-auto flex max-w-md items-center justify-around gap-2 md:h-full md:flex-col md:items-stretch md:justify-start md:gap-3">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              type="button"
              className="group flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-lg px-3 py-2 text-xs font-medium text-white/72 transition hover:bg-white/8 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80 md:flex-none md:flex-row md:justify-center md:px-2 md:py-3 lg:justify-start lg:px-4 lg:text-sm"
            >
              <Icon
                aria-hidden="true"
                className="size-5 shrink-0 transition group-hover:scale-105"
                strokeWidth={2.2}
              />
              <span className="truncate md:sr-only lg:not-sr-only">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
