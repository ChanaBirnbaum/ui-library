# ui-library ו-design system

המראה של כל הפקדים בספרייה מגיע מהחבילה `@ips/design-tokens`:
- צבעים
- גדלים
- ריפודים
- פינות
- טיפוגרפיה
- המצבים: hover, ‏pressed, ‏focus, ‏disabled ו-error

ב-ui-library אין יותר ערכים קשיחים של עיצוב. כדי לשנות איך פקד נראה, משנים טוקן ולא קוד.

## איך זה בנוי

```
@ips/design-tokens            ←  tokens/component/button.json, field.json, checkbox.json …
        │  values[mode]
        ▼
src/theme/tokens.ts           tokensFor(mode) · useIpsTokens() · tokensOf(theme) · px()
src/theme/createIpsTheme.ts   palette ← theme.* · typography ← typography.* · spacing/shape ← spacing.*/radius.*
src/theme/components/
  buttons.ts                  MuiButton, MuiIconButton           ← button.*, icon-button.*
  fields.ts                   MuiOutlinedInput, MuiTextField, MuiAutocomplete, MuiMenu(Item), MuiFormLabel, MuiFormHelperText
                                                                 ← field.*, menu.*
  selection.ts + icons.tsx    MuiCheckbox, MuiRadio, MuiSwitch   ← checkbox.*, radio.*, switch.*
  navigation.ts               MuiTabs, MuiTab, MuiStepLabel, MuiStepConnector  ← tabs.*, stepper.*
  data.ts                     MuiTableCell, MuiTableRow, MuiCard, MuiChip      ← table.*, radius.*
```

### ה-API לא השתנה
- `createIpsTheme('light' | 'dark')`, ‏`ipsTheme` ו-`IpsThemeProvider` עובדים כמו קודם.
- `theme.custom.spacing`, ‏`theme.custom.radius` ו-`theme.custom.charts` קיימים כמו קודם.

**מה חדש:**
- **`theme.custom.tokens`:** כל הטוקנים של ה-mode, כולל טוקני הפקדים.
- **`useIpsTokens()`:** לשימוש בתוך רכיבים.
- **`tokensOf(theme)`:** לשימוש בתוך `sx={(theme) => …}`. עובד גם עם theme שלא נוצר ב-`createIpsTheme`.

```tsx
import { useIpsTokens } from '../../theme/tokens'

const t = useIpsTokens()
<Box sx={{ borderRadius: t.radius.card, color: t.color.text['icon-primary'] }} />
// או
<Box sx={(theme) => ({ boxShadow: tokensOf(theme).menu.shadow })} />
```

## לשנות איך פקד נראה

1. ב-Storybook פותחים את **Design System → Component tokens** ובוחרים את הפקד. רואים את כל הטוקנים שלו ואת הערכים.
2. בחבילת design-tokens מריצים, למשל:
   ```bash
   pnpm tokens set button.radius "{radius.lg}"
   pnpm tokens set field.height 40px
   ```
   הוראות מלאות: `CONTRIBUTING.md` בחבילה.
3. **בדיקה חיה:** מריצים את `pnpm tokens:watch` בחבילת design-tokens, ואת `IPS_TOKENS_DIR=…/packages/design-tokens npm run storybook` כאן. כל שינוי מופיע מיד בעמוד **Design System → Controls**.
4. מפרסמים גרסה חדשה של `@ips/design-tokens`, ומעדכנים אותה כאן ב-`package.json`.

**ערך שאין לו טוקן:** קודם מוסיפים טוקן (`pnpm tokens add …`), ואז ב-`src/theme/components/*.ts` מפנים אליו. לא כותבים את הערך ישירות.

## Storybook

**ה-theme:**
- כל ה-stories מקבלים את ה-theme של IPS מ-`.storybook/preview.tsx`, לפי ה-Light/Dark והכיוון שבסרגל הכלים.
- בעבר 18 קובצי stories עטפו את עצמם ב-theme אחר: ‏17 ב-`createTheme()` רגיל של MUI, ואחד ב-theme הבהיר בלבד. לכן הם הראו MUI ולא את ה-design system. עכשיו הם מעבירים את ה-theme החיצוני: `const theme = (outer: Theme) => outer`.

**העמודים החדשים:** תחת **Design System**:

| עמוד | מה יש בו |
| --- | --- |
| Controls | כל פקד במצבים שמצוירים ב-Figma |
| Foundations / Colors · Typography · Spacing | הטוקנים, עם ערכים בלייט ובדארק |
| Component tokens | הטוקנים של פקד אחד (בחירה ב-Controls של ה-story) |

## מה השתנה ויזואלית (לעומת ה-theme הקודם)

הערכים נלקחו מהפקדים ב-Figma. הם מחליפים ערכים שהיו בקוד, ולכן חלק מהפקדים נראים אחרת:

| פקד | לפני | אחרי (Figma) |
| --- | --- | --- |
| שדה טקסט, Select, Autocomplete, Date pickers | גובה 40, radius 6 | גובה 48, radius 8. מסגרת כחולה ב-hover וב-focus, וטבעת focus פנימית |
| כפתור | small 6/16, medium 10/20, מסגרת 1.5px | small 32px, medium 48px, large 56px. ריפוד צדדי 24. מסגרת 1px. hover ו-pressed בגווני כחול. כפתור אייקון ריבועי |
| Checkbox / Radio | אפור, אייקון MUI | כחול ‎#006aff‎, אייקונים לפי Figma |
| Toggle | 44×20 | 48×24, ‏thumb 20 |
| Tabs | אותיות גדולות, MUI | בלי uppercase, נבחר ב-semibold, פס 3px |
| Step Indicator | עיגול 24 | עיגול 32, מספר 16px, תווית semibold לשלב הנוכחי |
| רשימה נפתחת | צל אפור | צל כחלחל לפי Figma, שורה 48px |
| Dark | — | אותו dark כמו קודם, וגם הפקדים מתחלפים |

גובה השורות בטבלאות (IpsTable / IpsDataTable) לא השתנה. הטוקנים `table.row-height` ו-`table.cell-padding-*` מוכנים לשלב הבא.

## לפני פרסום

ב-`package.json` התלות היא כרגע `"@ips/design-tokens": "file:vendor/ips-design-tokens-1.0.0.tgz"`, כדי לעבוד מקומית לפני שהחבילה פורסמה.
סדר הפרסום:
1. מפרסמים את `@ips/design-tokens` ל-Azure Artifacts.
2. כאן מעדכנים את התלות ל-`"@ips/design-tokens": "^1.0.0"`, מריצים `npm install` ומוחקים את `vendor/`.
3. רק אז מפרסמים את `ui-library`.

`npm run verify` נכשל כל עוד יש תלות מסוג `file:`, כדי שלא תצא בטעות גרסה שאי אפשר להתקין.

`@ips/design-tokens` מוגדרת כ-external ב-`vite.config.ts`. לכן היא לא נארזת לתוך `dist/`, והאפליקציות מקבלות אותה כתלות רגילה.
