"use client";

import { useState } from "react";

const TagList = ({ tags, max = 3 }: { tags: string[]; max?: number }) => {
  const [expanded, setExpanded] = useState(false);

  const hiddenCount = tags.length - max;
  const visibleTags = expanded ? tags : tags.slice(0, max);

  return (
    <ul className="flex flex-wrap gap-1.5">
      {visibleTags.map((tech) => (
        <li
          key={tech}
          className="rounded-full border border-neutral-700 px-2.5 py-0.5 text-xs text-neutral-400"
        >
          {tech}
        </li>
      ))}

      {hiddenCount > 0 && (
        <li>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-label={
              expanded ? "Show fewer technologies" : `Show ${hiddenCount} more technologies`
            }
            className="rounded-full border border-neutral-800 px-2.5 py-0.5 text-xs text-neutral-500 transition-colors hover:border-neutral-600 hover:text-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-300"
          >
            {expanded ? "Show less" : `+${hiddenCount}`}
          </button>
        </li>
      )}
    </ul>
  );
};

export default TagList;
