# משימות פתוחות: יישור הספרייה לפיגמה

רשימת דברים שעלו בזמן יישור הקומפוננטות לקובץ Figma "Design System" ולא טופלו, כי הם דורשים החלטה, שינוי מחוץ ל-ui-library, או שינוי שהוא יותר מעיצובי.
עודכן לאחרונה: 2026-12-06.

---

## 1. עדכונים לחבילת ה-tokens ‏(`@ips/design-tokens`)

כרגע הספרייה דורסת ערכים אלה בתמה. אחרי שהחבילה תתעדכן, אפשר למחוק את הדריסות.

### שדות (Input / TextArea)
מקום הדריסה: `figmaInputLight()` ב-[src/theme/components/fields.ts](src/theme/components/fields.ts).

| Token | היום | בפיגמה | הערה |
|---|---|---|---|
| `field.color.border` | `#cbd5e0` | `#8e929f` ‏(`palette.neutral.gray-1`) | |
| `field.color.border-hover` | `#006aff` | `#00033d` ‏(`theme.text.primary`) | |
| `field.color.bg-disabled` | `#f7fafc` | `#f5f5f5` ‏(`palette.neutral.gray-3`) | |
| צבע label של שדה | `theme.text.secondary` ‏(`#4a5568`) | `#8e929f` | אין token ייעודי. כדאי להוסיף `field.color.label` |
| צבע placeholder | ברירת המחדל של MUI | `#8e929f` | כדאי להוסיף `field.color.placeholder` |
| צבע אייקון בשדה | `action.active` | `#00033d`. ב-disabled: ‏`#8e929f` | כדאי להוסיף `field.color.icon` ו-`icon-disabled` |
| `field.focus-ring-width`, ‏`field.color.focus-ring` | ‏4px ‏/ ‏`#e6f4ff` | אין טבעת. מסגרת 2px | כבר לא בשימוש. אפשר להסיר, או להוסיף `field.focus-border-width: 2px` |
| `field.line-height` | 1.5 | 1.25 | הגובה נשמר על 48px |

- **צבע שגיאה:** בפיגמה `#A72223`, ב-tokens ‏`#c8102e`. כרגע הקוד משתמש ב-`#c8102e`. צריך לברר עם המעצב איזה מהם נכון. אם `#A72223` נכון, צריך להוסיף אותו לפלטה ולעדכן את `field.color.border-error`.

### כפתורים
מקום הדריסה: `figmaButtonSizes()` ב-[src/theme/components/buttons.ts](src/theme/components/buttons.ts).

| Token | היום | בפיגמה |
|---|---|---|
| `button.medium.height` | 48px | 40px |
| `button.large.height` | 56px | 48px |
| `button.*.padding-x` | 24px | ‏S/M: ‏20px, ‏L: ‏24px. בצד הטקסט כשיש אייקון: S/M ‏16px, ‏L ‏20px |
| `button.*.font-weight` | 400 / 500 / 500 | ‏Primary: ‏500 / 600 / 600. ‏Secondary ו-Link: ‏400 |
| `button.font-size` | 16px | 14 / **15** / 16. גודל 15px לא קיים בסקאלה, ולכן כרגע עוגל ל-16 |
| `button.icon-size` | 16px | ‏S/M: ‏20px, ‏L: ‏24px. ‏Icon-only: ‏20px. ‏Link: ‏24px |
| `button.gap` | 8px | ‏Primary ‏4px, ‏Secondary ‏8px, ‏Link ‏6px |
| `button.small` radius | 8px | 6px |

---

## 2. תיקונים בקובץ הפיגמה

- **Input** ‏(node `0:12193`): הווריאנט `0:12194` נקרא `Active, Icon=No, Text filling=No`, אבל בפועל הוא מצב Default. צריך לשנות את השם ל-`Default, …`, אחרת Code Connect יתבלבל.
- **Input:** חוסר עקביות קטן:
  - פינות: ב-Focused עם אייקון 6px, בשאר הווריאנטים 8px.
  - מסגרת Disabled: בווריאנט עם אייקון `#8E929F`, בשאר הווריאנטים `#C5CBDD`.
- **TextArea** ‏(node `0:12375`): המונה בגרסת Long הוא 16px, ובגרסת Small הוא 14px.
- **Button** ‏(node `0:12727`):
  - ‏Icon+Text Small במשקל 500, ו-Secondary Small במשקל 400.
  - ‏Primary Medium עם אייקון: ריווח 16/16, ובשאר הגדלים הצד של האייקון רחב ב-4px.
  - אין וריאנטים למצבי hover, ‏pressed ו-disabled, ולכן הם נשארו לפי ה-tokens.
- **Dark mode:** אין בפיגמה עיצוב כהה לשדות ולכפתורים, ולכן במצב dark נשארו ערכי ה-tokens.

---

## 3. החלטות פתוחות: פיצ'רים או התנהגות (לא רק עיצוב)

| קומפוננטה | מה בפיגמה | מצב בקוד | מה צריך להחליט |
|---|---|---|---|
| IpsTextArea | מונה `00/00` בכל המצבים, חוץ מ-Disabled | מוצג רק כשיש `maxLength` | האם להציג אותו תמיד? מה מציגים כשאין מגבלה? |
| IpsTextArea | שדה בגובה כ-152px (כ-6 שורות) | ברירת המחדל `rows=4` (כ-96px) | האם לשנות את ברירת המחדל ל-6? |
| IpsTextArea | כפתור "כפתור טקסט" עם `+` מתחת לשדה, במצב Default | לא קיים | מה הכפתור עושה? להוסיף prop של action? |
| IpsButton | Icon+Badge: עיגול כחול 16px עם מספר בפינה | לא קיים | להוסיף prop של `badge`? אולי ב-IpsIconButton? |
| IpsSwitch | התווית מתחלפת לפי המצב ("לא" כשכבוי, "כן" כשדולק) | התווית קבועה (`label`) | אם זו כוונה ולא רק טקסט לדוגמה: להוסיף props כמו `onLabel` ו-`offLabel`? |
| שדות | Active (פוקוס עם עכבר, מסגרת 1px) לעומת Focused (פוקוס עם מקלדת, מסגרת 2px) | תמיד 2px | אפשר להבחין ביניהם רק עם JS (זיהוי מקור הפוקוס). כדאי? |

---

## 4. באגים שהיו קיימים לפני השינויים, בקוד ובבדיקות

- `src/components/IpsDatePicker/IpsDatePicker.test.tsx`: הקובץ לא מתקמפל. ב-`it` של "shows MUI picker texts in Hebrew by default" חסר `})`.
- `src/components/IpsAccordion/IpsAccordion.tsx`: חסר `import React` (שגיאת TS2686), ולכן הבדיקות לא רצות.
- `src/components/IpsCarousel`: הבדיקה "prefers-reduced-motion disables auto-play" נכשלת.
- `src/components/IpsRichTextEditor`: הבדיקה "calls setContent when controlled value differs from editor HTML" נכשלת.
- `src/demo/App.tsx:62`: הערת `eslint-disable` מיותרת (אזהרה).
- Jest מריץ גם את הבדיקות שבתיקייה `dist/`, כלומר עותקים ישנים, ולכן חלק מהבדיקות רצות פעמיים. כדאי להוסיף `dist` ל-`testPathIgnorePatterns`.

---

## 5. סביבה

- ה-CLI ‏`claude` מותקן בגרסה 2.1.50 וצריך עדכון (`claude update`). בגרסה הזו לא ניתן להוסיף את ה-marketplace הרשמי ולהתקין את הפלאגין `figma@claude-plugins-official`.
