"use client";

import type { Inline } from "@/lib/lessons/markdown.mjs";
import { parseLessonMarkdown } from "@/lib/lessons/markdown.mjs";
import { useCourseNames } from "@/components/academic/useCourseNames";

// Dibuja el texto de una lección con su formato (negrita, listas, tablas) usando elementos de React.
// Nunca inserta HTML crudo: lo que venga de la base de datos se muestra como texto.

export function InlineText({ parts }: { parts: Inline[] }) {
  return (
    <>
      {parts.map((part, index) =>
        part.t === "strong" ? (
          <strong key={index}>{part.v}</strong>
        ) : part.t === "em" ? (
          <em key={index}>{part.v}</em>
        ) : part.t === "link" ? (
          <a
            key={index}
            href={part.v}
            target="_blank"
            rel="noopener noreferrer"
            className="break-words font-semibold text-decom-blue-text underline underline-offset-2"
          >
            {part.v.replace(/^https:\/\//, "")}
          </a>
        ) : (
          <span key={index}>{part.v}</span>
        ),
      )}
    </>
  );
}

export function LessonBody({ value, bare = false }: { value: string; bare?: boolean }) {
  // T66: el estudiante ve el nombre del curso en lugar del código (FDC-101…).
  const humanize = useCourseNames();
  const blocks = parseLessonMarkdown(humanize(value));
  if (!blocks.length) return null;
  return (
    <div
      className={
        bare
          ? "space-y-3 text-[15px] leading-7 text-foreground"
          : "mt-6 space-y-4 rounded-xl bg-surface-muted p-4 text-sm leading-7 text-foreground sm:p-5"
      }
    >
      {blocks.map((block, index) => {
        if (block.type === "heading")
          return (
            <h3 key={index} className="pt-2 text-base font-bold">
              <InlineText parts={block.inline} />
            </h3>
          );
        if (block.type === "paragraph")
          return (
            <p key={index}>
              <InlineText parts={block.inline} />
            </p>
          );
        if (block.type === "ul" || block.type === "ol") {
          const List = block.type === "ul" ? "ul" : "ol";
          return (
            <List
              key={index}
              className={`space-y-1 pl-6 ${block.type === "ul" ? "list-disc" : "list-decimal"}`}
            >
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <InlineText parts={item} />
                </li>
              ))}
            </List>
          );
        }
        return (
          <div
            key={index}
            className="overflow-x-auto rounded-lg border border-line-soft bg-surface"
          >
            <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
              <thead>
                <tr>
                  {block.header.map((cell, cellIndex) => (
                    <th
                      key={cellIndex}
                      scope="col"
                      className="border-b border-line-soft bg-surface-muted px-3 py-2 font-bold"
                    >
                      <InlineText parts={cell} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="align-top">
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="border-t border-line-soft px-3 py-2">
                        <InlineText parts={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
