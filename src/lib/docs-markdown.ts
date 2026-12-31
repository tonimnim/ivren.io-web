/** Inline text: links, code, strong. */
function inline(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) {
    return (node.textContent ?? "").replace(/\s+/g, " ");
  }
  if (!(node instanceof Element)) return "";
  const inner = Array.from(node.childNodes, inline).join("");
  switch (node.tagName) {
    case "CODE":
      return `\`${inner}\``;
    case "STRONG":
      return `**${inner}**`;
    case "A":
      return `[${inner}](${(node as HTMLAnchorElement).href})`;
    case "BR":
      return "\n";
    default:
      return inner;
  }
}

function table(node: Element): string {
  const rows = Array.from(
    node.querySelectorAll("tr"),
    (tr) =>
      `| ${Array.from(tr.children, (c) => inline(c).trim().replace(/\|/g, "\\|")).join(" | ")} |`,
  );
  const columns = node.querySelector("tr")?.children.length ?? 0;
  const rule = `|${" --- |".repeat(columns)}`;
  // Markdown needs a header row; a table without one gets an empty one.
  return node.querySelector("thead")
    ? [rows[0], rule, ...rows.slice(1)].join("\n")
    : [`|${"  |".repeat(columns)}`, rule, ...rows].join("\n");
}

function block(node: Element): string[] {
  const text = () => inline(node).trim();
  switch (node.tagName) {
    case "H1":
      return [`# ${text()}`];
    case "H2":
      return [`## ${text()}`];
    case "H3":
      return [`### ${text()}`];
    case "P":
    case "FIGCAPTION":
      return [text()];
    case "UL":
    case "OL": {
      const start = Number(node.getAttribute("start") ?? 1);
      return [
        Array.from(node.children, (li, i) => {
          const mark = node.tagName === "OL" ? `${start + i}.` : "-";
          return `${mark} ${inline(li).trim()}`;
        }).join("\n"),
      ];
    }
    case "BLOCKQUOTE":
      return [`> ${text()}`];
    case "TABLE":
      return [table(node)];
    case "PRE": {
      const language = node.getAttribute("data-language") ?? "";
      const code = (node.textContent ?? "").replace(/\n$/, "");
      return [`\`\`\`${language}\n${code}\n\`\`\``];
    }
    case "SVG":
    case "svg":
      return [];
    default:
      return Array.from(node.children).flatMap(block);
  }
}

/** A docs page as Markdown, from what is on screen. */
export function toMarkdown(page: Element): string {
  return `${block(page).filter(Boolean).join("\n\n")}\n`;
}
