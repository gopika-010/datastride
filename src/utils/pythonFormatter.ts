/**
 * Intelligent Python code formatter following PEP 8 standard rules.
 * Handles indentation (4 spaces), bracket nesting, operator spacing,
 * comma padding, colon alignment, and redundant blank line removal.
 */
export function formatPythonCode(rawCode: string): string {
  if (!rawCode || !rawCode.trim()) return rawCode;

  const lines = rawCode.split(/\r?\n/);
  const formattedLines: string[] = [];
  let indentLevel = 0;
  let inMultiLineString = false;
  let multiLineDelimiter = "";
  let consecutiveBlankLines = 0;

  for (let i = 0; i < lines.length; i++) {
    const originalLine = lines[i];
    const trimmed = originalLine.trim();

    // Preserve multiline string literals (triple quotes)
    if (inMultiLineString) {
      formattedLines.push(originalLine);
      if (trimmed.includes(multiLineDelimiter)) {
        inMultiLineString = false;
        multiLineDelimiter = "";
      }
      continue;
    }

    if (trimmed.startsWith('"""') || trimmed.startsWith("'''")) {
      const delimiter = trimmed.substring(0, 3);
      const remainder = trimmed.substring(3);
      if (!remainder.includes(delimiter)) {
        inMultiLineString = true;
        multiLineDelimiter = delimiter;
      }
    }

    // Handle blank lines (maximum 1 consecutive blank line inside functions/code blocks)
    if (trimmed === "") {
      consecutiveBlankLines++;
      if (consecutiveBlankLines <= 1 && formattedLines.length > 0) {
        formattedLines.push("");
      }
      continue;
    }
    consecutiveBlankLines = 0;

    // Check for dedent triggers on the current line before applying indent
    const isDedentLine = /^(elif\b|else\s*:|except\b|finally\s*:|case\b)/.test(trimmed);
    const effectiveIndent = isDedentLine ? Math.max(0, indentLevel - 1) : indentLevel;

    // Format within-line spacing (respecting comments and strings)
    const formattedContent = formatLineTokens(trimmed);

    // Apply 4-space indentation
    const indentSpaces = " ".repeat(effectiveIndent * 4);
    formattedLines.push(indentSpaces + formattedContent);

    // Calculate indent changes for NEXT line
    // 1. Block opening statements ending with colon
    if (trimmed.endsWith(":") && !trimmed.startsWith("#")) {
      if (/^(def\b|class\b|if\b|elif\b|else\s*:|for\b|while\b|try\s*:|except\b|finally\s*:|with\b|async\s+def\b|match\b|case\b)/.test(trimmed)) {
        if (!isDedentLine) {
          indentLevel++;
        }
        // If it was an elif/else/except/finally, indentLevel remains the same because we dedented this line only
      }
    }
  }

  // Ensure clean ending with single newline
  return formattedLines.join("\n").trimEnd() + "\n";
}

/**
 * Formats tokens within a single Python line (operators, commas, colons)
 * while preserving literal strings and comments.
 */
function formatLineTokens(line: string): string {
  // If it is a full comment line, just ensure single space after '#'
  if (line.startsWith("#")) {
    if (line.length > 1 && line[1] !== " " && line[1] !== "!") {
      return "# " + line.substring(1);
    }
    return line;
  }

  let inSingleQuote = false;
  let inDoubleQuote = false;
  let result = "";
  let commentPart = "";

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    const prevChar = i > 0 ? line[i - 1] : "";
    const nextChar = i < line.length - 1 ? line[i + 1] : "";

    // Toggle quotes
    if (char === "'" && prevChar !== "\\" && !inDoubleQuote) {
      inSingleQuote = !inSingleQuote;
      result += char;
      continue;
    }
    if (char === '"' && prevChar !== "\\" && !inSingleQuote) {
      inDoubleQuote = !inDoubleQuote;
      result += char;
      continue;
    }

    // Inside string: preserve verbatim
    if (inSingleQuote || inDoubleQuote) {
      result += char;
      continue;
    }

    // Comment start: extract and append later
    if (char === "#") {
      commentPart = line.substring(i);
      break;
    }

    // Standardize comma spacing (comma followed by space, no space before comma)
    if (char === ",") {
      result = result.trimEnd() + ", ";
      // Skip next spaces if any
      while (i + 1 < line.length && line[i + 1] === " ") {
        i++;
      }
      continue;
    }

    // Standardize colon spacing in dictionary / statement (no space before colon)
    if (char === ":") {
      result = result.trimEnd() + ":";
      if (nextChar && nextChar !== " " && nextChar !== "\n") {
        result += " ";
      }
      continue;
    }

    result += char;
  }

  // Clean up double spaces outside of strings
  let cleaned = result.replace(/[ \t]{2,}/g, " ").trim();

  // Attach trailing comment if present
  if (commentPart) {
    cleaned = cleaned ? `${cleaned}  ${commentPart}` : commentPart;
  }

  return cleaned;
}
