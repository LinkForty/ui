import { useState } from 'react';
import { Link } from '../types';
import { Copy, ExternalLink, Target, BarChart3, QrCode, Files, Pencil, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { projectPillClasses } from '../constants/projectColors';
import { DEFAULT_SHORTLINK_ORIGIN } from '../constants/shortlink';
import { shortUrlForms } from '../utils/shortUrl';
import { LinkRowMenu, type LinkRowMenuItem } from './LinkRowMenu';

/** A link's results for a period, as the host app computed them. */
export interface LinkResultFigures {
  /** Installs that came from the link's clicks. */
  newInstalls: number;
  conversions: number;
  /** Revenue already formatted by the host, e.g. "$1,204.50" or "$300 + €40"; "—" for none. */
  revenueLabel: string;
}

interface LinkTableProps {
  /**
   * The short-link host this deployment serves on, e.g. `go.linkforty.com`.
   *
   * Optional, and only used when neither the link nor the workspace supplies a
   * domain. The host application knows which domain its backend actually serves;
   * this package does not, and must not read the app's environment to find out.
   * Omitted, it falls back to the platform default in `constants/shortlink.ts`.
   */
  defaultDomain?: string;
  links: Link[];
  /**
   * Called when a row is clicked — typically opens a detail / inspector modal.
   * When omitted, rows are not clickable.
   */
  onInspect?: (link: Link) => void;
  /**
   * Each row ends with a ⋯ menu: Copy URL, Open link, QR code, Duplicate, View
   * analytics, Edit, then Delete in red. Copy URL and Open link are always there;
   * every other item shows only when its callback is given.
   */
  onViewAnalytics?: (link: Link) => void;
  onShowQrCode?: (link: Link) => void;
  onDuplicate?: (link: Link) => void;
  /** Return false to leave Edit out for that link, e.g. an archived one. */
  canEdit?: (link: Link) => boolean;
  onEdit?: (link: Link) => void;
  onDelete?: (link: Link) => void;
  customDomain?: string;
  /**
   * Hostnames that belong to the workspace. On these, a templated link is shown
   * and copied as the shorter `/{code}`. Omitted, the template form is always used.
   */
  ownHosts?: string[];
  selectedIds?: Set<string>;
  onSelectionChange?: (ids: Set<string>) => void;
  /**
   * Per-link results for a recent period, keyed by link id. When given, the
   * table shows Installs, Conversions and Revenue columns after Clicks; a link
   * without an entry shows dashes. Omit to hide the columns.
   */
  results?: Record<string, LinkResultFigures>;
  /** Length of that period in days, shown in the column headers. Defaults to 30. */
  resultsDays?: number;
  /**
   * The period the Clicks column covers, shown under its header in the same
   * small type (e.g. "90 days"). Each link's `click_count` is whatever the host
   * counted, which need not match `resultsDays`; saying so keeps a reader from
   * comparing the columns across different periods. Omit to show no note.
   */
  clicksPeriod?: string;
}

export function LinkTable({
  links,
  onInspect,
  onViewAnalytics,
  onShowQrCode,
  onDuplicate,
  canEdit,
  onEdit,
  onDelete,
  customDomain,
  ownHosts,
  selectedIds,
  onSelectionChange,
  defaultDomain,
  results,
  resultsDays = 30,
  clicksPeriod,
}: LinkTableProps) {
  const [copiedLink, setCopiedLink] = useState<string | null>(null);
  const selectable = !!selectedIds && !!onSelectionChange;

  const handleCopyLink = async (link: Link) => {
    const shortUrl = getShortUrl(link);
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopiedLink(link.short_code);
      setTimeout(() => setCopiedLink(null), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const getShortUrl = (link: Link) => {
    // Per-link assigned domain wins, then the org default, then the platform default.
    const host = customDomain || defaultDomain;
    return shortUrlForms(link, host ? `https://${host}` : DEFAULT_SHORTLINK_ORIGIN, ownHosts).primary;
  };

  const menuItems = (link: Link): LinkRowMenuItem[] => {
    const items: LinkRowMenuItem[] = [
      { label: 'Copy URL', icon: Copy, onSelect: () => handleCopyLink(link) },
      { label: 'Open link', icon: ExternalLink, onSelect: () => window.open(getShortUrl(link), '_blank', 'noopener,noreferrer') },
    ];
    if (onShowQrCode) items.push({ label: 'QR code', icon: QrCode, onSelect: () => onShowQrCode(link) });
    if (onDuplicate) items.push({ label: 'Duplicate', icon: Files, onSelect: () => onDuplicate(link) });
    if (onViewAnalytics) items.push({ label: 'View analytics', icon: BarChart3, onSelect: () => onViewAnalytics(link) });
    if (onEdit && (canEdit?.(link) ?? true)) items.push({ label: 'Edit', icon: Pencil, onSelect: () => onEdit(link) });
    if (onDelete) items.push({ label: 'Delete', icon: Trash2, onSelect: () => onDelete(link), danger: true });
    return items;
  };

  const allSelected = selectable && links.length > 0 && links.every(l => selectedIds!.has(l.id));
  const someSelected = selectable && links.some(l => selectedIds!.has(l.id)) && !allSelected;

  const handleSelectAll = () => {
    if (!selectable) return;
    if (allSelected) {
      // Deselect all on current page
      const next = new Set(selectedIds!);
      links.forEach(l => next.delete(l.id));
      onSelectionChange!(next);
    } else {
      // Select all on current page
      const next = new Set(selectedIds!);
      links.forEach(l => next.add(l.id));
      onSelectionChange!(next);
    }
  };

  const handleToggleRow = (linkId: string) => {
    if (!selectable) return;
    const next = new Set(selectedIds!);
    if (next.has(linkId)) {
      next.delete(linkId);
    } else {
      next.add(linkId);
    }
    onSelectionChange!(next);
  };

  return (
    <div className="surface-table shadow rounded-lg">
      {/* `relative` lets this box clip the absolutely positioned screen-reader heading of the last column. */}
      <div className="relative overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="surface-table-header">
            <tr>
              {selectable && (
                <th className="px-4 py-3 w-12 align-middle text-center">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    ref={(el) => { if (el) el.indeterminate = someSelected; }}
                    onChange={handleSelectAll}
                    className="h-4 w-4 rounded border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 accent-brand focus:ring-brand cursor-pointer"
                  />
                </th>
              )}
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider w-2/5">
                Link
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider w-32">
                Project
              </th>
              {clicksPeriod ? (
                <th
                  title={`Clicks, ${clicksPeriod}`}
                  className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 w-16 whitespace-nowrap"
                >
                  <span className="block uppercase tracking-wider">Clicks</span>
                  <span className="block text-[10px] font-normal normal-case text-gray-400 dark:text-gray-500">{clicksPeriod}</span>
                </th>
              ) : (
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider w-16">
                  Clicks
                </th>
              )}
              {results &&
                [
                  ['Installs', 'Installs'],
                  ['Conv.', 'Conversions'],
                  ['Revenue', 'Revenue'],
                ].map(([label, full]) => (
                  <th
                    key={label}
                    title={`${full}, last ${resultsDays} days`}
                    className="px-2.5 py-2 text-right text-xs font-medium text-gray-500 dark:text-gray-400 whitespace-nowrap"
                  >
                    <span className="block uppercase tracking-wider">{label}</span>
                    <span className="block text-[10px] font-normal normal-case text-gray-400 dark:text-gray-500">{resultsDays} days</span>
                  </th>
                ))}
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider w-24">
                Created
              </th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider w-24">
                Status
              </th>
              <th className="w-12 px-2 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="surface-table divide-y divide-gray-200 dark:divide-gray-700">
            {links.map((link) => {
              const isSelected = selectable && selectedIds!.has(link.id);
              return (
                <tr
                  key={link.id}
                  onClick={onInspect ? () => onInspect(link) : undefined}
                  className={`${onInspect ? 'row-hover cursor-pointer' : ''} ${isSelected ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}
                >
                  {selectable && (
                    <td className="px-4 py-3 w-12 align-middle text-center" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleToggleRow(link.id)}
                        className="h-4 w-4 rounded border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 accent-brand focus:ring-brand cursor-pointer"
                      />
                    </td>
                  )}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {link.title || 'Untitled'}
                        </div>
                        <div className="text-xs url-link font-mono truncate">
                          {getShortUrl(link)}
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyLink(link);
                        }}
                        className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 flex-shrink-0"
                        title="Copy link"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                      {copiedLink === link.short_code && (
                        <span className="text-xs text-green-600 flex-shrink-0">Copied!</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {link.project_name ? (
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${projectPillClasses(link.project_color)}`}>
                        {link.project_name}
                      </span>
                    ) : (
                      <span className="text-xs text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {link.click_count || 0}
                  </td>
                  {results && <ResultCells figures={results[link.id]} />}
                  <td className="px-4 py-3 whitespace-nowrap text-xs text-gray-500 dark:text-gray-400">
                    {format(new Date(link.created_at), 'MMM d, yyyy')}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex flex-col items-center gap-1">
                      <span className={`inline-flex justify-center min-w-[68px] px-2 py-0.5 text-xs font-semibold rounded-full ${
                        link.is_active
                          ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                          : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                      }`}>
                        {link.is_active ? 'Active' : 'Inactive'}
                      </span>
                      {link.targeting_rules && (
                        ((link.targeting_rules.countries && link.targeting_rules.countries.length > 0) ||
                         (link.targeting_rules.devices && link.targeting_rules.devices.length > 0) ||
                         (link.targeting_rules.languages && link.targeting_rules.languages.length > 0)) && (
                          <span className="inline-flex items-center justify-center min-w-[68px] px-2 py-0.5 text-xs font-medium rounded-full bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200">
                            <Target className="h-3 w-3 mr-1" />
                            Targeted
                          </span>
                        )
                      )}
                    </div>
                  </td>
                  <td className="w-12 px-2 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                    <LinkRowMenu items={menuItems(link)} label={`Actions for ${link.title || link.short_code}`} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {links.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500 dark:text-gray-400">
            <p className="text-lg font-medium">No links yet</p>
            <p className="mt-1">Create your first link to get started</p>
          </div>
        </div>
      )}
    </div>
  );
}

/** The three results cells for one link; dashes when the host has no figures for it. */
function ResultCells({ figures }: { figures: LinkResultFigures | undefined }) {
  const cell = 'px-2.5 py-3 whitespace-nowrap text-sm text-right tabular-nums';
  if (!figures) {
    return (
      <>
        {[0, 1, 2].map((i) => (
          <td key={i} className={`${cell} text-gray-400`}>
            —
          </td>
        ))}
      </>
    );
  }
  return (
    <>
      <td className={`${cell} text-gray-900 dark:text-white`}>{figures.newInstalls.toLocaleString()}</td>
      <td className={`${cell} text-gray-900 dark:text-white`}>{figures.conversions.toLocaleString()}</td>
      <td className={`${cell} text-gray-900 dark:text-white`}>{figures.revenueLabel}</td>
    </>
  );
}
