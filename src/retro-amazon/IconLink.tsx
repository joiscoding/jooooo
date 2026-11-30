import { RetroLink } from './RetroLink';
import { CategoryIcon } from './art/Icons';
import type { Category } from './art/Icons';

/**
 * Category icon that links to the same place as the text link beside it, so it
 * stays out of the tab order and the accessibility tree.
 */
export function IconLink({ category }: { category: Category }) {
  return (
    <RetroLink tabIndex={-1} aria-hidden="true">
      <CategoryIcon category={category} />
    </RetroLink>
  );
}
