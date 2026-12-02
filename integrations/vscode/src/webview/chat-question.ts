interface QuotePosition {
  text: string;
  end: number;
}

function lastQuote(current: string): QuotePosition | undefined {
  const lines = current.split('\n');
  let line = lines.length - 1;
  while (line >= 0 && lines[line]?.startsWith('>') !== true) {
    line -= 1;
  }
  if (line < 0) {
    return undefined;
  }

  let start = line;
  while (start > 0 && lines[start - 1]?.startsWith('>') === true) {
    start -= 1;
  }

  return {
    text: lines.slice(start, line + 1).join('\n'),
    end: lines.slice(0, line + 1).join('\n').length,
  };
}

export function questionAnswer(current: string, prompt: string, label: string): string {
  const quote = prompt
    .split('\n')
    .map((line) => `> ${line}`)
    .join('\n');
  const answer = `${quote}\n\n${label}`;
  if (current.trim() === '') {
    return answer;
  }

  const previous = lastQuote(current);
  if (previous !== undefined && previous.text === quote) {
    const answered = current.slice(previous.end).trim();
    if (answered === '') {
      return `${current.slice(0, previous.end)}\n\n${label}`;
    }
    if (answered.split(';').some((item) => item.trim() === label.trim())) {
      return current;
    }
    return `${current.trimEnd()}; ${label}`;
  }

  return `${current}${current.endsWith('\n') ? '' : '\n'}${answer}`;
}
