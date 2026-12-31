import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { marked, type Token, type Tokens } from "marked";

export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// marked escapes the text of some tokens for HTML; React escapes it again.
const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
};
const plain = (s: string) =>
  s.replace(/&(?:amp|lt|gt|quot|#39);/g, (e) => ENTITIES[e]);

function inline(tokens: Token[] = []): ReactNode {
  return tokens.map((token, i) => (
    <Fragment key={i}>{inlineToken(token)}</Fragment>
  ));
}

function inlineToken(token: Token): ReactNode {
  switch (token.type) {
    case "text":
      return "tokens" in token && token.tokens
        ? inline(token.tokens)
        : plain(token.text);
    case "escape":
      return token.text;
    case "strong":
      return <strong>{inline(token.tokens)}</strong>;
    case "codespan":
      return <code>{plain(token.text)}</code>;
    case "link":
      return <Link href={token.href}>{inline(token.tokens)}</Link>;
    default:
      throw new Error(`docs: ${token.type} is not supported: ${token.raw}`);
  }
}

function block(token: Token): ReactNode {
  switch (token.type) {
    case "space":
      return null;
    case "heading": {
      const id = headingId(plain(token.text.replace(/`/g, "")));
      if (token.depth === 1) return <h1>{inline(token.tokens)}</h1>;
      if (token.depth === 2) return <h2 id={id}>{inline(token.tokens)}</h2>;
      if (token.depth === 3) return <h3 id={id}>{inline(token.tokens)}</h3>;
      throw new Error(`docs: heading too deep: ${token.raw}`);
    }
    case "paragraph":
      return <p>{inline(token.tokens)}</p>;
    case "code":
      return (
        <pre data-language={token.lang || undefined}>
          <code>{token.text}</code>
        </pre>
      );
    case "blockquote":
      return (
        <blockquote>
          {(token.tokens ?? []).map((t, i) => (
            <Fragment key={i}>{block(t)}</Fragment>
          ))}
        </blockquote>
      );
    case "list": {
      const list = token as Tokens.List;
      const items = list.items.map((item, i) => (
        <li key={i}>
          {item.tokens.map((t, j) => (
            <Fragment key={j}>
              {t.type === "text" ? inlineToken(t) : block(t)}
            </Fragment>
          ))}
        </li>
      ));
      if (!list.ordered) return <ul>{items}</ul>;
      // A list that code interrupts goes on from its next number.
      return (
        <ol start={list.start === 1 ? undefined : Number(list.start)}>
          {items}
        </ol>
      );
    }
    case "table": {
      const table = token as Tokens.Table;
      return (
        <div>
          <table>
            {table.header.some((cell) => cell.text) && (
              <thead>
                <tr>
                  {table.header.map((cell, i) => (
                    <th key={i}>{inline(cell.tokens)}</th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {table.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>{inline(cell.tokens)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    default:
      throw new Error(`docs: ${token.type} is not supported: ${token.raw}`);
  }
}

/**
 * A docs page from Markdown: headings, paragraphs, lists, tables, code, notes
 * and links. Anything else fails the build rather than rendering wrong.
 */
export function DocsMarkdown({ source }: { source: string }) {
  return (
    <div>
      {marked.lexer(source).map((token, i) => (
        <Fragment key={i}>{block(token)}</Fragment>
      ))}
    </div>
  );
}
