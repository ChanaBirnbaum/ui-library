import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import type {} from '../theme/theme.augmentation'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Radio from '@mui/material/Radio'
import FormControlLabel from '@mui/material/FormControlLabel'
import MenuList from '@mui/material/MenuList'
import MenuItem from '@mui/material/MenuItem'
import Paper from '@mui/material/Paper'
import SvgIcon from '@mui/material/SvgIcon'
import { IpsButton } from '../components/IpsButton/IpsButton'
import { IpsTextField } from '../components/IpsTextField/IpsTextField'
import { IpsSelect } from '../components/IpsSelect/IpsSelect'
import { IpsCheckBox } from '../components/IpsCheckBox/IpsCheckBox'
import { IpsSwitch } from '../components/IpsSwitch/IpsSwitch'
import { IpsTabs } from '../components/IpsTabs/IpsTabs'
import { IpsStepper } from '../components/IpsStepper/IpsStepper'
import { IpsTable } from '../components/IpsTable/IpsTable'
import { TokenTable, tokensVersion } from '../../.storybook/design-system/TokenTable'

/**
 * The design system inside Storybook.
 * Controls: every Ips control in the states drawn in Figma, styled only by @ips/design-tokens.
 * Foundations / Component tokens: the token values behind them (switch Light/Dark in the toolbar).
 * To change how a control looks, change its tokens (`pnpm tokens set button.radius …` in design-tokens).
 */
const meta: Meta = {
  title: 'Design System',
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <Box component="section" sx={{ mb: 4 }}>
    <Typography variant="h4" sx={{ mb: 2 }}>{title}</Typography>
    {children}
  </Box>
)
const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2, flexWrap: 'wrap', rowGap: 2 }}>
    <Typography variant="body2" sx={{ width: 120, color: 'text.secondary' }}>{label}</Typography>
    {children}
  </Stack>
)
const Plus = () => (
  <SvgIcon><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" /></SvgIcon>
)

export const Controls: Story = {
  name: 'Controls',
  render: () => {
    const [tab, setTab] = useState<string | number>('a')
    const [on, setOn] = useState(true)
    return (
      <Box>
        <Typography variant="caption" sx={{ display: 'block', mb: 2 }}>@ips/design-tokens {tokensVersion}</Typography>

        <Section title="Button">
          {(['small', 'medium', 'large'] as const).map((size) => (
            <Row key={size} label={size}>
              <IpsButton buttonType="primary" size={size}>ראשי</IpsButton>
              <IpsButton buttonType="secondary" size={size}>משני</IpsButton>
              <IpsButton buttonType="link" size={size}>טקסט</IpsButton>
              <IpsButton variant="contained" color="error" size={size}>מחיקה</IpsButton>
              <IpsButton variant="outlined" color="error" size={size}>מחיקה</IpsButton>
              <IpsButton buttonType="primary" size={size} aria-label="הוספה" startIcon={<Plus />} />
              <IpsButton buttonType="add" size={size}>הוספה</IpsButton>
            </Row>
          ))}
          <Row label="disabled">
            <IpsButton buttonType="primary" disabled>ראשי</IpsButton>
            <IpsButton buttonType="secondary" disabled>משני</IpsButton>
            <IpsButton buttonType="link" disabled>טקסט</IpsButton>
            <IpsButton buttonType="primary" loading>שומר</IpsButton>
          </Row>
        </Section>

        <Section title="Field">
          <Row label="states">
            <IpsTextField label="שם" placeholder="הקלד שם" />
            <IpsTextField label="תעודת זהות" defaultValue="305632689" />
            <IpsTextField label="שגיאה" defaultValue="12" error helperText="מספר לא תקין" />
            <IpsTextField label="מושבת" defaultValue="כהן ישראל" disabled />
          </Row>
          <Row label="select">
            <IpsSelect label="סטטוס" value="a" options={[{ label: 'פתוח', value: 'a' }, { label: 'סגור', value: 'b' }]} />
          </Row>
          <Row label="menu">
            <Paper sx={(theme) => ({ width: 288, boxShadow: theme.custom.tokens.menu.shadow, borderRadius: theme.custom.tokens.menu.radius })}>
              <MenuList>
                <MenuItem>אפשרות ראשונה</MenuItem>
                <MenuItem selected>אפשרות נבחרת</MenuItem>
                <MenuItem disabled>אפשרות מושבתת</MenuItem>
              </MenuList>
            </Paper>
          </Row>
        </Section>

        <Section title="Checkbox · Radio · Toggle">
          <Row label="checkbox">
            <IpsCheckBox label="לא מסומן" />
            <IpsCheckBox label="מסומן" defaultChecked />
            <IpsCheckBox label="חלקי" indeterminate />
            <IpsCheckBox label="מושבת" disabled />
          </Row>
          <Row label="radio">
            <FormControlLabel control={<Radio />} label="לא נבחר" />
            <FormControlLabel control={<Radio defaultChecked />} label="נבחר" />
            <FormControlLabel control={<Radio disabled />} label="מושבת" />
          </Row>
          <Row label="toggle">
            <IpsSwitch label={on ? 'פעיל' : 'כבוי'} checked={on} onChange={(_, v) => setOn(v)} />
            <IpsSwitch label="כבוי" />
            <IpsSwitch label="מושבת" disabled defaultChecked />
          </Row>
        </Section>

        <Section title="Tabs">
          <IpsTabs value={tab} onTabChange={(v) => setTab(v)} tabs={[{ value: 'a', label: 'פרטים אישיים' }, { value: 'b', label: 'מסמכים' }, { value: 'c', label: 'היסטוריה' }]} />
        </Section>

        <Section title="Step Indicator">
          <IpsStepper activeStep={1} steps={[{ label: 'פתיחת תיק' }, { label: 'השלמת פרטים' }, { label: 'אישור' }, { label: 'סיום' }]} />
        </Section>

        <Section title="Table">
          <IpsTable
            columns={[{ key: 'name', label: 'שם' }, { key: 'id', label: 'תעודת זהות' }, { key: 'status', label: 'סטטוס' }]}
            rows={[
              { name: 'כהן ישראל', id: '305632689', status: 'פעיל' },
              { name: 'לוי דוד', id: '208459731', status: 'ממתין' },
              { name: 'מזרחי שרה', id: '039284756', status: 'סגור' },
            ]}
          />
        </Section>
      </Box>
    )
  },
}

export const Colors: Story = {
  name: 'Foundations / Colors',
  render: () => (
    <Box>
      <Section title="Semantic (color.*) — use these first"><TokenTable prefix="color." /></Section>
      <Section title="MUI palette (theme.*)"><TokenTable prefix="theme." /></Section>
      <Section title="Primitives (palette.*)"><TokenTable prefix="palette." /></Section>
      <Section title="Charts (chart.*)"><TokenTable prefix="chart." /></Section>
    </Box>
  ),
}

export const TypographyStory: Story = {
  name: 'Foundations / Typography',
  render: () => (
    <Box>
      <Section title="MUI variants">
        {(['display', 'h1', 'h2', 'h3', 'h4', 'subtitle1', 'subtitle2', 'body1', 'body2', 'label', 'button', 'caption', 'overline'] as const).map((v) => (
          <Stack key={v} direction="row" spacing={2} alignItems="baseline" sx={{ mb: 1 }}>
            <Typography variant="caption" sx={{ width: 90, color: 'text.secondary' }} dir="ltr">{v}</Typography>
            <Typography variant={v}>מערכת עיצוב IPS</Typography>
          </Stack>
        ))}
      </Section>
      <Section title="typography.*"><TokenTable prefix="typography." /></Section>
      <Section title="text-style.* (Figma text styles)"><TokenTable prefix="text-style." /></Section>
      <Section title="Scales"><TokenTable prefix="font-size." /><TokenTable prefix="font-weight." /><TokenTable prefix="line-height." /><TokenTable prefix="letter-spacing." /></Section>
    </Box>
  ),
}

export const SpacingRadius: Story = {
  name: 'Foundations / Spacing, radius, elevation',
  render: () => (
    <Box>
      <Section title="spacing.*"><TokenTable prefix="spacing." /></Section>
      <Section title="radius.*"><TokenTable prefix="radius." /></Section>
      <Section title="elevation.*"><TokenTable prefix="elevation." /></Section>
    </Box>
  ),
}

const COMPONENTS = ['button', 'icon-button', 'field', 'menu', 'checkbox', 'radio', 'switch', 'tabs', 'stepper', 'table', 'badge', 'upload', 'readonly'] as const
export const ComponentTokens: StoryObj<{ component: (typeof COMPONENTS)[number] }> = {
  name: 'Component tokens',
  args: { component: 'button' },
  argTypes: { component: { control: 'select', options: COMPONENTS } },
  render: ({ component }: { component?: (typeof COMPONENTS)[number] }) => (
    <Box>
      {COMPONENTS.filter((c) => !component || c === component).map((c) => (
        <Section key={c} title={`${c}.*`}><TokenTable prefix={`${c}.`} /></Section>
      ))}
    </Box>
  ),
}
