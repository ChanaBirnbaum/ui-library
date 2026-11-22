import React, { useMemo, useState } from 'react'
import { Box, Typography, Stack, ToggleButton, ToggleButtonGroup, TextField, MenuItem, Tooltip } from '@mui/material'
import { values } from '@ips/design-tokens/values'

/*
 * Design-system catalog for the demo: every @ips/design-tokens value with its names in CSS / JS,
 * in light and dark. Nothing here is hard-coded: it walks the installed package, so a new token
 * shows up as soon as the package is updated.
 */

type Mode = 'light' | 'dark'
type Token = { path: string[]; light: unknown; dark: unknown }

function flatten(light: unknown, dark: unknown, path: string[] = [], out: Token[] = []): Token[] {
  const isLeaf = (v: unknown) => v === null || typeof v !== 'object' || isComposite(v)
  if (isLeaf(light)) {
    out.push({ path, light, dark })
    return out
  }
  for (const k of Object.keys(light as object)) {
    flatten((light as Record<string, unknown>)[k], (dark as Record<string, unknown>)?.[k], [...path, k], out)
  }
  return out
}
/** Typography values are objects ({ fontSize, fontWeight … }) but are one token. */
const isComposite = (v: unknown) => typeof v === 'object' && v !== null && 'fontSize' in v

const ALL = flatten(values.light, values.dark)
const cssVar = (t: Token) => `--ips-${t.path.join('-')}`
const jsName = (t: Token) => t.path.join('-').replace(/-(\w)/g, (_, c: string) => c.toUpperCase())
const isColor = (v: unknown) => typeof v === 'string' && /^#[0-9a-f]{6,8}$/i.test(v)
const byPrefix = (prefix: string) => ALL.filter((t) => t.path.join('.').startsWith(prefix))
const show = (v: unknown) =>
  typeof v === 'object' ? JSON.stringify(v) : typeof v === 'string' && v.endsWith('rem') ? `${v} (${parseFloat(v) * 16}px)` : String(v)

function Copyable({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <Tooltip title={copied ? 'הועתק' : 'לחיצה להעתקה'} placement="top">
      <Box
        component="code"
        dir="ltr"
        onClick={() => {
          void navigator.clipboard?.writeText(text)
          setCopied(true)
          setTimeout(() => setCopied(false), 1200)
        }}
        sx={{ fontSize: 12, cursor: 'copy', color: 'text.secondary', wordBreak: 'break-all', '&:hover': { color: 'primary.main' } }}
      >
        {text}
      </Box>
    </Tooltip>
  )
}

function ModeSwitch({ mode, onChange }: { mode: Mode; onChange: (m: Mode) => void }) {
  return (
    <ToggleButtonGroup size="small" exclusive value={mode} onChange={(_, m) => m && onChange(m)} sx={{ mb: 2 }}>
      <ToggleButton value="light">Light</ToggleButton>
      <ToggleButton value="dark">Dark</ToggleButton>
    </ToggleButtonGroup>
  )
}

function Group({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h4" sx={{ mb: 0.5 }}>{title}</Typography>
      {note && <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>{note}</Typography>}
      {children}
    </Box>
  )
}

// ─── Colors ────────────────────────────────────────────────────────────────

function Swatches({ prefix, mode }: { prefix: string; mode: Mode }) {
  const tokens = byPrefix(prefix).filter((t) => isColor(t.light))
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 1.5 }}>
      {tokens.map((t) => {
        const value = String(t[mode])
        return (
          <Box key={t.path.join('.')} sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflow: 'hidden', bgcolor: 'background.paper' }}>
            <Box sx={{ height: 56, bgcolor: value, borderBottom: 1, borderColor: 'divider' }} />
            <Box sx={{ p: 1, display: 'grid', gap: 0.25 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }} dir="ltr">{t.path.slice(1).join('.')}</Typography>
              <Copyable text={`var(${cssVar(t)})`} />
              <Copyable text={jsName(t)} />
              <Typography variant="caption" dir="ltr" color="text.secondary">
                {value}{t.light !== t.dark ? `  ·  ${mode === 'light' ? 'dark' : 'light'}: ${String(t[mode === 'light' ? 'dark' : 'light'])}` : ''}
              </Typography>
            </Box>
          </Box>
        )
      })}
    </Box>
  )
}

export function ColorsPage() {
  const [mode, setMode] = useState<Mode>('light')
  return (
    <Box>
      <ModeSwitch mode={mode} onChange={setMode} />
      <Group title="סמנטי — color.*" note="הבחירה הראשונה בקוד: טקסט, רקעים, גבולות, משוב.">
        <Swatches prefix="color." mode={mode} />
      </Group>
      <Group title="פלטת MUI — theme.*" note="מה ש-theme.palette מקבל (primary, text, background …).">
        <Swatches prefix="theme." mode={mode} />
      </Group>
      <Group title="פרימיטיבים — palette.*" note="רק כשאין טוקן סמנטי: סטטוסים, אייקוני פעולה.">
        <Swatches prefix="palette." mode={mode} />
      </Group>
      <Group title="גרפים — chart.*">
        <Swatches prefix="chart." mode={mode} />
      </Group>
    </Box>
  )
}

// ─── Typography ──────────────────────────────────────────────────────────────

export function TypographyPage() {
  const styles = [...byPrefix('typography.'), ...byPrefix('text-style.')]
  return (
    <Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        הגופן: <code dir="ltr">{String(values.light['font-family'].base)}</code>
      </Typography>
      {styles.map((t) => {
        const v = t.light as { fontSize: string; fontWeight: number; lineHeight: number; letterSpacing: string; fontFamily: string }
        return (
          <Box key={t.path.join('.')} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 260px' }, gap: 2, py: 1.5, borderBottom: 1, borderColor: 'divider', alignItems: 'center' }}>
            <Box sx={{ fontFamily: v.fontFamily, fontSize: v.fontSize, fontWeight: v.fontWeight, lineHeight: v.lineHeight, letterSpacing: v.letterSpacing }}>
              מערכת עיצוב IPS — Design System 123
            </Box>
            <Box sx={{ display: 'grid', gap: 0.25 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }} dir="ltr">{t.path.join('.')}</Typography>
              <Copyable text={`font: var(${cssVar(t)})`} />
              <Typography variant="caption" color="text.secondary" dir="ltr">
                {v.fontSize} · {v.fontWeight} · lh {v.lineHeight} · ls {v.letterSpacing}
              </Typography>
            </Box>
          </Box>
        )
      })}
    </Box>
  )
}

// ─── Spacing, radius, elevation ──────────────────────────────────────────────

const px = (v: unknown) => (String(v).endsWith('rem') ? parseFloat(String(v)) * 16 : parseFloat(String(v)))

function Row({ t, children }: { t: Token; children: React.ReactNode }) {
  return (
    <Stack direction="row" spacing={2} alignItems="center" sx={{ py: 1, borderBottom: 1, borderColor: 'divider' }}>
      <Box sx={{ width: 140, flexShrink: 0 }}>{children}</Box>
      <Typography variant="body2" sx={{ fontWeight: 600, width: 130 }} dir="ltr">{t.path.join('.')}</Typography>
      <Typography variant="body2" sx={{ width: 130 }} dir="ltr">{show(t.light)}</Typography>
      <Stack sx={{ minWidth: 0 }}>
        <Copyable text={`var(${cssVar(t)})`} />
        <Copyable text={jsName(t)} />
      </Stack>
    </Stack>
  )
}

export function SpacingPage() {
  return (
    <Box>
      <Group title="רווחים — spacing.*" note="ב-Tailwind: p-1 = spacing-1 (4px), p-4 = spacing-4 (16px). ב-MUI: theme.spacing(1) = spacing-base (8px).">
        {byPrefix('spacing.').map((t) => (
          <Row key={t.path.join('.')} t={t}>
            <Box sx={{ height: 12, width: px(t.light), bgcolor: 'primary.main', borderRadius: 0.5 }} />
          </Row>
        ))}
      </Group>
      <Group title="פינות — radius.*">
        {byPrefix('radius.').map((t) => (
          <Row key={t.path.join('.')} t={t}>
            <Box sx={{ width: 56, height: 36, bgcolor: 'secondary.light', border: 1, borderColor: 'primary.main', borderRadius: `${px(t.light)}px` }} />
          </Row>
        ))}
      </Group>
      <Group title="צללים — elevation.*">
        {byPrefix('elevation.').map((t) => (
          <Row key={t.path.join('.')} t={t}>
            <Box sx={{ width: 80, height: 40, bgcolor: 'background.paper', borderRadius: 2, boxShadow: String(t.light) }} />
          </Row>
        ))}
      </Group>
      <Group title="גדלי גופן — font-size.*">
        {byPrefix('font-size.').map((t) => (
          <Row key={t.path.join('.')} t={t}>
            <Box sx={{ fontSize: String(t.light), lineHeight: 1 }}>אבג Aa</Box>
          </Row>
        ))}
      </Group>
    </Box>
  )
}

// ─── Component tokens ────────────────────────────────────────────────────────

const COMPONENTS = ['button', 'icon-button', 'field', 'menu', 'checkbox', 'radio', 'switch', 'tabs', 'stepper', 'table', 'badge', 'upload', 'readonly'] as const

export function ComponentTokensPage() {
  const [component, setComponent] = useState<(typeof COMPONENTS)[number]>('button')
  const [mode, setMode] = useState<Mode>('light')
  const tokens = useMemo(() => byPrefix(`${component}.`), [component])
  return (
    <Box>
      <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
        <TextField select size="small" label="פקד" value={component} onChange={(e) => setComponent(e.target.value as typeof component)} sx={{ width: 200 }}>
          {COMPONENTS.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
        </TextField>
        <ModeSwitch mode={mode} onChange={setMode} />
      </Stack>
      <Typography variant="body2" color="text.secondary">
        המראה של הפקד ב-ui-library נבנה מהערכים האלה (src/theme/components). כדי לשנות ערך, מריצים בחבילת design-tokens:
      </Typography>
      <Box component="code" dir="ltr" sx={{ display: 'block', my: 1, mb: 2, fontSize: 13 }}>{`pnpm tokens set ${component}.<name> <value>`}</Box>
      {tokens.map((t) => {
        const v = t[mode]
        return (
          <Stack key={t.path.join('.')} direction="row" spacing={2} alignItems="center" sx={{ py: 0.75, borderBottom: 1, borderColor: 'divider' }}>
            <Box sx={{ width: 36, flexShrink: 0 }}>
              {isColor(v) && <Box sx={{ width: 28, height: 20, bgcolor: String(v), border: 1, borderColor: 'divider', borderRadius: 0.5 }} />}
            </Box>
            <Typography variant="body2" sx={{ fontWeight: 600, width: 240 }} dir="ltr">{t.path.join('.')}</Typography>
            <Typography variant="body2" sx={{ width: 150 }} dir="ltr">{show(v)}</Typography>
            <Copyable text={jsName(t)} />
          </Stack>
        )
      })}
    </Box>
  )
}
