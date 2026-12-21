// Keep column meanings next to each cell when a row wraps into a vertical list.
export function labelTables(md) {
  md.core.ruler.after('inline', 'book-table-labels', ({tokens}) => {
    let headings = [], column = 0
    for (const [i, token] of tokens.entries()) {
      if (token.type === 'table_open') headings = []
      if (token.type === 'tr_open') column = 0
      if (token.type === 'th_open') {
        headings.push(tokens[i + 1].content)
        token.attrSet('scope', 'col')
      }
      if (token.type === 'td_open') token.attrSet('data-label', headings[column++])
    }
  })
}
