// Renders the evaluator's scorecard text (agent/prompts/evaluator_prompt.md
// format: "N. <name>: <score>/5 -- <justification>" lines, then
// "TOTAL: X/Y") as a designed component, shared by session.html (right after
// the call) and history.html (My interviews -> Feedback).
//
// The text comes from an LLM, so the parser is forgiving: markdown emphasis
// and headings are stripped, dashes can be --, — or –, and anything that
// isn't a dimension or the total is kept as plain paragraphs. Everything is
// inserted with textContent, never innerHTML, since transcript-derived text
// flows into it.

function stripMarkdown(s) {
  return s
    .replace(/^\s{0,3}#{1,6}\s+/, "")
    .replace(/^\s*[-*+]\s+/, "")
    .replace(/\*\*|__/g, "")
    .replace(/(^|\s)[*_](\S[^*_]*\S|\S)[*_](?=\s|[.,;:!?)]|$)/g, "$1$2")
    .replace(/`/g, "")
    .trim();
}

const SC_DIM_RE = /^(\d+)\.\s*(.+?)\s*:\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+)\s*(?:(?:--|—|–|-|:)\s*(.*))?$/;
const SC_TOTAL_RE = /^TOTAL\s*:?\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+)/i;

function parseScorecard(text) {
  const result = { dims: [], total: null, notes: [] };
  let current = null; // the dimension or note paragraph being continued
  String(text || "").split(/\r?\n/).forEach((raw) => {
    const line = stripMarkdown(raw);
    if (!line || /^-{3,}$|^\*{3,}$/.test(line)) { current = null; return; }
    const total = SC_TOTAL_RE.exec(line);
    if (total) { result.total = { got: Number(total[1]), max: Number(total[2]) }; current = null; return; }
    const dim = SC_DIM_RE.exec(line);
    // Markdown headings ("## Scorecard") are titles the modal already has.
    if (!dim && /^\s{0,3}#{1,6}\s/.test(raw)) { current = null; return; }
    if (dim) {
      current = { name: dim[2], got: Number(dim[3]), max: Number(dim[4]), text: dim[5] || "" };
      result.dims.push(current);
      return;
    }
    if (current) { current.text = current.text ? `${current.text} ${line}` : line; return; }
    current = { text: line };
    result.notes.push(current);
  });
  return result;
}

function scEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text != null) el.textContent = text;
  return el;
}

function fmtScore(n) {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

// Returns a DOM node. Falls back to plain paragraphs if nothing parsed.
// `pending: true` is for a scorecard still streaming in (session.html): the
// total card shows a placeholder until the TOTAL line arrives (the
// evaluator writes it last), and a "Scoring..." line sits at the bottom.
function renderScorecard(text, { pending = false } = {}) {
  const sc = parseScorecard(text);
  const root = scEl("div", "sc");

  if (!sc.total && pending) {
    const head = scEl("div", "sc-total");
    head.appendChild(scEl("span", "sc-label", "Total score"));
    head.appendChild(scEl("div", "sc-total-num sc-total-pending", "—"));
    const bar = scEl("div", "sc-bar sc-bar-lg");
    const fill = scEl("i");
    fill.style.width = "0";
    bar.appendChild(fill);
    head.appendChild(bar);
    root.appendChild(head);
  }

  if (sc.total) {
    const head = scEl("div", "sc-total");
    head.appendChild(scEl("span", "sc-label", "Total score"));
    const num = scEl("div", "sc-total-num");
    num.appendChild(document.createTextNode(fmtScore(sc.total.got)));
    num.appendChild(scEl("span", "sc-total-max", `/${sc.total.max}`));
    head.appendChild(num);
    const bar = scEl("div", "sc-bar sc-bar-lg");
    const fill = scEl("i");
    fill.style.width = `${Math.max(0, Math.min(100, (sc.total.got / sc.total.max) * 100))}%`;
    bar.appendChild(fill);
    head.appendChild(bar);
    root.appendChild(head);
  }

  if (sc.dims.length) {
    const list = scEl("ol", "sc-dims");
    sc.dims.forEach((d) => {
      const li = scEl("li", "sc-dim");
      const top = scEl("div", "sc-dim-head");
      top.appendChild(scEl("span", "sc-dim-name", d.name));
      top.appendChild(scEl("span", "sc-dim-score", `${fmtScore(d.got)}/${d.max}`));
      li.appendChild(top);
      const bar = scEl("div", "sc-bar");
      const fill = scEl("i");
      fill.style.width = `${Math.max(0, Math.min(100, (d.got / d.max) * 100))}%`;
      bar.appendChild(fill);
      li.appendChild(bar);
      if (d.text) li.appendChild(scEl("p", "sc-dim-text", d.text));
      list.appendChild(li);
    });
    root.appendChild(list);
  }

  if (sc.notes.length) {
    const notes = scEl("div", "sc-notes");
    sc.notes.forEach((n) => notes.appendChild(scEl("p", null, n.text)));
    root.appendChild(notes);
  }

  if (pending) {
    const more = scEl("p", "sc-pending");
    more.appendChild(scEl("span", "live-dot"));
    more.appendChild(document.createTextNode("Scoring..."));
    root.appendChild(more);
  }

  return root;
}
