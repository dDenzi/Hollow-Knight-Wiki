function Block({ block }) {
  if (block.type === 'subheading') {
    return <h3 className="pt-2 text-lg font-bold">{block.text}</h3>;
  }

  if (block.type === 'list') {
    return (
      <ul className="space-y-2">
        {block.items.map((item, index) => (
          <li key={index} className="flex gap-3">
            <span className="mt-2.5 size-2.5 shrink-0 rounded-full border-2 border-ink bg-(--accent)" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  if (block.type === 'table') {
    return (
      <div className="overflow-x-auto rounded-lg border-2 border-ink">
        <table className="w-full min-w-max text-left text-base">
          {block.header && (
            <thead className="bg-paper-dark font-display text-sm">
              <tr>
                {block.header.map((cell, index) => (
                  <th key={index} className="px-4 py-3 font-bold">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody className="divide-y-2 divide-dotted divide-ink/35">
            {block.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="px-4 py-3">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return <p>{block.text}</p>;
}

export default function ArticleBody({ sections }) {
  return (
    <div className="border-t-2 border-dotted border-ink/35">
      {sections.map((section, index) => (
        <details key={`${section.heading}-${index}`} open={index < 3} className="article-section">
          <summary>
            <span className="marker-dot" aria-hidden="true" />
            <h2 className="text-2xl font-bold">{section.heading || 'Overview'}</h2>
          </summary>
          <div className="max-w-3xl space-y-4 pb-8 pl-8">
            {section.blocks.map((block, blockIndex) => (
              <Block key={blockIndex} block={block} />
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
