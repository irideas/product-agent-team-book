// Site and single-file editions share a figure only for an isolated diagram
// followed by an explicit caption. Ordinary body paragraphs stay independent.
export function captionFigures(md) {
  md.core.ruler.after('inline', 'book-figure-captions', state => {
    const t = state.tokens
    for (let i = t.length - 6; i >= 0; i--) {
      const [start, image, end, caption, line, close] = t.slice(i, i + 6)
      if (start.type !== 'paragraph_open' || start.level !== 0 ||
          image.children?.length !== 1 || image.children[0].type !== 'image' ||
          !image.children[0].attrGet('src')?.endsWith('.svg') ||
          caption.type !== 'paragraph_open' || caption.level !== 0 ||
          !/^\*图(?:\s|[0-9])[^\n]+\*$/.test(line.content)) continue
      start.tag = 'figure'
      start.attrSet('class', 'book-illustration')
      end.hidden = true
      caption.tag = close.tag = 'figcaption'
      t.splice(i + 6, 0, new state.Token('figure_close', 'figure', -1))
    }
  })
}
