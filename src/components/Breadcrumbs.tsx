import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items, light = false }: { items: BreadcrumbItem[]; light?: boolean }) {
  const muted = light ? 'text-slate-300' : 'text-[#4A5D7A]';
  const current = light ? 'text-white' : 'text-[#0B1F3A]';
  const hover = light ? 'hover:text-[#38BDF8]' : 'hover:text-[#0284C7]';
  const sep = light ? 'text-slate-500' : 'text-slate-300';

  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-x-2 gap-y-1 max-w-full min-w-0 text-xs ${muted}`}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-2 min-w-0 max-w-full">
            {idx > 0 && (
              <span aria-hidden="true" className={`${sep} shrink-0`}>
                /
              </span>
            )}
            {item.to && !isLast ? (
              <Link to={item.to} className={`transition-colors break-words ${hover}`}>
                {item.label}
              </Link>
            ) : (
              <span className={`font-medium break-words ${current}`}>{item.label}</span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
