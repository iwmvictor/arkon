import { pages } from '@/content/site'
import { url } from '@/lib/seo'
import { email } from '@/content/navigation'

export const dynamic = 'force-static'

export function GET() {
  const lines = [
    '# Arkon (Arkonmade)',
    '',
    '> ' + pages['/'][1],
    '',
    'Contact: ' + email,
    '',
    '## Studio and services',
  ]
  for (const group of ['', '/work/', '/insights/']) {
    if (group)
      lines.push(
        '',
        group === '/work/' ? '## Fictional concept studies' : '## Field notes',
      )
    for (const [path, [name, description]] of Object.entries(pages)) {
      if (group ? !path.startsWith(group) : /^\/(work|insights)\//.test(path))
        continue
      lines.push('- [' + name + '](' + url(path) + '): ' + description)
    }
  }
  return new Response(lines.join('\n') + '\n', {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Robots-Tag': 'noindex',
    },
  })
}
