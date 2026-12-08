import { Fragment } from 'react'

/**
 * Renders text and highlights any [placeholder] still waiting for the client,
 * so unfinished details are obvious in previews and impossible to ship by accident.
 */
export default function Fill({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]+\])/g)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('[') && p.endsWith(']') ? (
          <span key={i} className="todo" title="Placeholder: confirm with the client">
            {p}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  )
}
