# משימות פתוחות: יישור הספרייה לפיגמה

רשימת דברים שעלו בזמן יישור הקומפוננטות לקובץ Figma "Design System" ולא טופלו, כי הם דורשים החלטה, שינוי מחוץ ל-ui-library, או שינוי שהוא יותר מעיצובי.
עודכן לאחרונה: 2026-12-07.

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

### צ'קבוקס
| Token | היום | בפיגמה | הערה |
|---|---|---|---|
| רקע hover של כרטיס צ'קבוקס | אין. בשימוש `palette.secondary-25` ‏(`#f7fafc`) | `#f6f9fc` ‏("Light Blue_2_Secondery") | כדאי להוסיף את הצבע לפלטה, או לאשר את הקרוב |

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

### טבלה (IpsDataTable)
מקום השימוש: `headerBg()` ב-[TableHeader.tsx](src/components/IpsDataTable/components/TableHeader.tsx), [TableBody.tsx](src/components/IpsDataTable/components/TableBody.tsx), [ExpandedRow.tsx](src/components/IpsDataTable/components/ExpandedRow.tsx).

| צבע בפיגמה | בשימוש היום (הכי קרוב) | הערה |
|---|---|---|
| `#E0EBFF` ‏("Light Blue_3_Secondery"): רקע כותרת הטבלה ושורת הכותרת של טבלה פנימית | `palette.secondary.75` ‏(`#e0edfb`) | ה-token ‏`table.color.header-bg` ‏(`#f7fafc`) לא תואם לפיגמה. כדאי לעדכן אותו ל-`#E0EBFF` |
| `#F6F9FC` ‏("Light Blue_2_Secondery"): שורה פתוחה, הרקע סביב טבלה פנימית, שורת כותרות העמודות בטבלה פנימית | `palette.secondary.25` / `table.color.header-bg` ‏(`#f7fafc`) | כדאי להוסיף token, למשל `table.color.row-open-bg` |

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
- **Filterable Dropdown** ‏(node `0:12274`): בשמות הגדלים כתוב `Size=Deafult`, ואחד המצבים נקרא `Variant6` (שגיאה). מסגרת השגיאה `#A72223`.
- **Files Upload** ‏(node `0:12639`):
  - שורת הקובץ: אדום `#A72223` על רקע `#FFEFEF`. בקוד: `field.color.border-error` ‏(`#c8102e`) על `palette.feedback.red-subtle` ‏(`#fce8ea`).
  - הווי הירוק: בקוד `palette.feedback.green-base`.
  - האייקונים (ענן, פח, עין, spinner, וי, אזהרה) מיוצאים כתמונות רסטר. בקוד הם צוירו מחדש כ-SVG.
  - הדוגמה בשורת ההסבר באנגלית ("PDF, JPEG or PNG Less than 5MB"), ובקוד היא בעברית. ב-`Deafult` יש שגיאת כתיב בשם הווריאנט.
  - בעמוד יש מסגרת ריקה ("image 159").
- **Date Picker Input** ‏(node `0:12341`):
  - מסגרת השגיאה `#AC2F30`, טקסט השגיאה `#A72223`, ובשדה Input `#A72223`. ראו גם "צבע שגיאה" בסעיף 1. בקוד כרגע `field.color.border-error` ‏(`#c8102e`), כמו בשאר השדות.
  - האייקונים בדף (לוח שנה ואזהרה) מיוצאים כתמונות רסטר ולא כווקטור. בקוד הם צוירו מחדש כ-SVG. כדאי לחבר אותם לאייקונים וקטוריים בספרייה.
- **Radio Button** ‏(node `0:12697`): בשמות הווריאנטים כתוב `State=Deafult` במקום `Default`.
- **Toggle / Checkbox:** אין וריאנטים למצב disabled, ולכן הם נשארו לפי ה-tokens (שקיפות 0.5 במתג, `#cbd5e0` בצ'קבוקס).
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
| IpsCheckBox ‏(card) | אין מצב מסומן לכרטיס | רק הצ'קבוקס שבתוכו מתמלא | האם הכרטיס המסומן צריך רקע או מסגרת שונים? |
| IpsCheckBox ‏(card) | אין מצב Disabled | שקיפות 0.5, כמו במתג | צריך עיצוב מהמעצב |
| IpsCheckBox ‏(card) | אין מצב פוקוס מקלדת | מסגרת כחולה 2px מחוץ לכרטיס | לאשר עם המעצב |
| IpsCheckBox ‏(card) | רוחב קבוע 288px | ממלא את רוחב המיכל (רספונסיבי) | לאשר שזו ההתנהגות הרצויה |
| IpsRadioGroup ‏(cards) | אין מצב hover, Disabled או פוקוס מקלדת | hover: רקע תכלת כמו בנבחר. disabled: שקיפות 0.5. פוקוס: טבעת סביב הרדיו | לאשר עם המעצב. hover ונבחר נראים כרגע אותו דבר |
| IpsRadioGroup ‏(cards) | הכרטיס הנבחר מקבל רקע `#F6F9FC`. בכרטיס הצ'קבוקס, אותו צבע הוא דווקא של hover | הוטמע כמו בפיגמה | לאחד את ההתנהגות בין שני הכרטיסים? |
| IpsRadioGroup ‏(cards) | שני כרטיסים ברוחב 288px זה לצד זה | grid רספונסיבי, לפחות 240px לכרטיס | לאשר. קודם הכרטיסים היו אחד מתחת לשני, ברוחב מלא, עם טקסט מיושר לצד |
| IpsRadioGroup | אין עיצוב לרשימה עם תיאורים (לא כרטיסים), לרווח בין אפשרויות בשורה, ולמצב disabled | נשאר כמו קודם. 24px בין אפשרויות | צריך עיצוב |
| IpsRadioGroupMobile / IpsRadioListMobile | — | לא עודכנו לפי הדף הזה | לבדוק אם הדף חל גם על המובייל |
| IpsDatePicker | Active (פוקוס עם עכבר, מסגרת 1px) לעומת Focused (פוקוס עם מקלדת, מסגרת 2px) | תמיד 2px, כמו בשאר השדות | ראו השורה של "שדות" למעלה |
| IpsTimePicker | אין עיצוב לשדה שעה | אותו שדה כמו בתאריך, עם אייקון שעון שצויר בסגנון של אייקון לוח השנה | לאשר את האייקון, או להוסיף אותו לפיגמה |
| IpsDateTimePicker / IpsTimePicker | — | התווית עברה מתוך השדה (בסגנון MUI) אל מעל השדה, כמו ב-IpsDatePicker | שינוי שנראה אצל מי שכבר משתמש בהם |
| IpsDatePicker | — | עיצוב לוח השנה הנפתח לא נמצא בדף הזה ונשאר של MUI | צריך עיצוב, או קישור לדף שבו הוא נמצא |
| IpsFileUpload | אין מצב גרירה (drag over) | נראה כמו hover: מסגרת 1.5px וכיתוב מודגש | לאשר |
| IpsFileUpload | אין עיצוב לכפתורי מצלמה / צילום מסך / סריקה | כפתורי Link (טקסט ואייקון 24px, בלי מסגרת), בצבע הטקסט, כחולים ב-hover. אייקוני outline שצוירו בסגנון של שאר האייקונים בדף | לאשר, או להוסיף לפיגמה |
| IpsFileUpload | אין עיצוב לשורת "שמור קבצים" / "נקה הכל" | כפתורי MUI כמו קודם | צריך עיצוב |
| IpsFileUpload | בשורת הקובץ אין סוג קובץ, גודל והודעת שגיאה | נשארו (החלטה: 2026-12-07) | אם רוצים אותם, להוסיף לפיגמה |
| IpsFileUpload | הרווח בין שורות הקבצים 18px | 16px (spacing-4) | לאשר, או לעדכן בפיגמה ל-16 |
| IpsFileUpload | אין מצב disabled ואין מצב פוקוס מקלדת לאזור ההעלאה | disabled: שקיפות 0.5. פוקוס: מסגרת כחולה סביב הכיתוב | לאשר |
| IpsSelect | "Filterable Dropdown": מקלידים כדי לסנן (סמן הקלדה במצב Active) | IpsSelect נשאר בלי הקלדה. הסינון ב-IpsAutocomplete, שעוצב לפי אותו דף (החלטה: 2026-12-07) | — |
| IpsAutocomplete | אין עיצוב לכפתור הניקוי (X), לצ'יפים בבחירה מרובה ולמצב טעינה | נשארו של MUI, בגודל שמתאים לחץ | צריך עיצוב |
| IpsAutocomplete | — | `size` של MUI (צפוף) הוחלף בגדלים מהפיגמה. `size="small"` הוא עכשיו 140px | שינוי למי שהעביר size="small" |
| IpsSelect | Active (פוקוס עם עכבר, מסגרת 1px) לעומת Focused (מסגרת 2px) | תמיד 2px, כמו בשאר השדות | ראו השורה של "שדות" |
| IpsSelect | הרשימה שנפתחת לא מופיעה בדף הזה | עיצוב הרשימה לפי ה-tokens (`menu.*`) | צריך עיצוב, או קישור לדף שבו היא נמצאת |
| IpsSelect | אין מצב שגיאה ל-Toolbar, ואין עיצוב לבחירה מרובה | שגיאה כמו בשאר הגדלים. בחירה מרובה: ערכים מופרדים בפסיק, כמו קודם | לאשר |
| IpsSelect | — | ברירת המחדל הייתה רוחב מלא ותווית בתוך המסגרת. עכשיו 288px ותווית מעל השדה, כמו בפיגמה | שינוי שנראה אצל מי שכבר משתמש. מי שרוצה רוחב מלא מעביר `fullWidth` |
| IpsSwitch | התווית מימין למתג | ברירת המחדל `labelPlacement='end'` (משמאל ב-RTL) | לשנות את ברירת המחדל ל-`'start'`? זה יזיז את התווית אצל כל מי שכבר משתמש |
| IpsTabs | אין מצבי disabled, שגיאה, badge, פוקוס מקלדת וטאבים אנכיים | disabled בצבע text.disabled, שגיאה בצבע אדום, badge של 18px בכחול כהה, וטבעת הפוקוס של MUI | צריך עיצוב |
| IpsTabs | אין קו תחתון לבר כולו, ואין חיצי גלילה | אין קו. חיצי הגלילה של MUI ב-`scrollable` | לאשר |
| IpsTabs | אין התנהגות למסך צר | ברירת המחדל עכשיו `variant="scrollable"`: הבר נגלל במכל צר. עם `centered`, ברירת המחדל `standard` (החלטה: 2026-12-08) | שינוי שנראה אצל מי שכבר משתמש. מי שרוצה את ההתנהגות הקודמת מעביר `variant="standard"` |
| IpsTabs | — | האינדיקטור היה `primary.main` (כחול כהה). עכשיו `#006AFF` מהטוקן, כמו בפיגמה | שינוי שנראה אצל מי שכבר משתמש |

---

## 4. באגים שהיו קיימים לפני השינויים, בקוד ובבדיקות

- `src/components/IpsAccordion/IpsAccordion.tsx`: חסר `import React` (שגיאת TS2686), ולכן הבדיקות לא רצות.
- `src/components/IpsCarousel`: הבדיקה "prefers-reduced-motion disables auto-play" נכשלת.
- `src/components/IpsRichTextEditor`: הבדיקה "calls setContent when controlled value differs from editor HTML" נכשלת.
- `src/demo/App.tsx:62`: הערת `eslint-disable` מיותרת (אזהרה).- Jest מריץ גם את הבדיקות שבתיקייה `dist/`, כלומר עותקים ישנים, ולכן חלק מהבדיקות רצות פעמיים. כדאי להוסיף `dist` ל-`testPathIgnorePatterns`.

---

## 5. סביבה

- ה-CLI ‏`claude` מותקן בגרסה 2.1.50 וצריך עדכון (`claude update`). בגרסה הזו לא ניתן להוסיף את ה-marketplace הרשמי ולהתקין את הפלאגין `figma@claude-plugins-official`.
