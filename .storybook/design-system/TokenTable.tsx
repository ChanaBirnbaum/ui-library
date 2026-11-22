import React from 'react'
import { useTheme } from '@mui/material/styles'
import tokensJson from '@ips/design-tokens/json/tokens.json'

type Token = {
  name: string
  path: string[]
  cssVar: string
  js: string
  type: string
  layer: string
  themeDependent: boolean
  values: { light: unknown; dark: unknown }
  description?: string
}
export const allTokens = (tokensJson as { version: string; tokens: Token[] }).tokens
export const tokensVersion = (tokensJson as { version: string }).version

const show = (v: unknown) => (typeof v === 'object' ? JSON.stringify(v) : String(v))

function Preview({ token, value }: { token: Token; value: unknown }) {
  const box: React.CSSProperties = { width: 40, height: 24, borderRadius: 4, border: '1px solid #cbd5e0' }
  if (token.type === 'color') return <div style={{ ...box, background: String(value) }} />
  if (token.type === 'shadow') return <div style={{ ...box, border: 'none', background: '#fff', boxShadow: String(value) }} />
  if (token.type === 'dimension' && /radius/.test(token.name)) return <div style={{ ...box, borderRadius: String(value), background: '#cce0f7' }} />
  if (token.type === 'dimension' && /^(spacing|.*(padding|gap|height|width|size))/.test(token.name))
    return <div style={{ height: 10, width: String(value), maxWidth: 160, background: '#006aff', borderRadius: 2 }} />
  if (token.type === 'typography') {
    const t = value as Record<string, string | number>
    return <span style={{ fontFamily: String(t.fontFamily), fontSize: t.fontSize, fontWeight: t.fontWeight, lineHeight: t.lineHeight, letterSpacing: t.letterSpacing }}>אבג Abc 123</span>
  }
  return null
}

/**
 * Every token whose path starts with `prefix` ("color.", "button." …), with its value in the
 * colour mode selected in the toolbar. Values come from @ips/design-tokens, never from this file.
 */
export function TokenTable({ prefix }: { prefix: string }) {
  const mode = useTheme().palette.mode
  const rows = allTokens.filter((t) => `${t.path.join('.')}.`.startsWith(prefix))
  const cell: React.CSSProperties = { padding: '6px 8px', borderBottom: '1px solid rgba(128,128,128,.25)', textAlign: 'start', verticalAlign: 'middle' }
  return (
    <div style={{ overflowX: 'auto', marginBottom: 24 }}>
      <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 13 }}>
        <thead>
          <tr>
            {['', 'token', 'JS (import from @ips/design-tokens)', 'light', 'dark'].map((h) => (
              <th key={h} style={{ ...cell, fontWeight: 600 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <tr key={t.name} title={t.description}>
              <td style={cell}><Preview token={t} value={t.values[mode]} /></td>
              <td style={cell}><code dir="ltr">{t.path.join('.')}</code></td>
              <td style={cell}><code dir="ltr">{t.js}</code></td>
              <td style={cell}><code dir="ltr" style={{ wordBreak: 'break-all' }}>{show(t.values.light)}</code></td>
              <td style={cell}><code dir="ltr" style={{ wordBreak: 'break-all' }}>{t.themeDependent ? show(t.values.dark) : '—'}</code></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
