# Theme Notes

ה-theme כבר לא נבנה מקובצי Figma JSON ו-`scripts/generate-tokens.ts`. הוא נבנה מהחבילה `@ips/design-tokens`; ראו [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

ההחלטות שהיו מתועדות כאן עברו לטוקנים עצמם, ב-`$description` של כל טוקן:

| החלטה | איפה היא עכשיו |
| --- | --- |
| שקיפויות action: ‏hover 0.08, ‏selected ו-focus 0.12, ‏disabled = text.disabled | `theme.action.*` ב-`tokens/semantic/theme.json` |
| המרת px ל-rem בגדלי גופן, ו-letter-spacing ב-px | נעשות בבנייה של החבילה |
| משפחת הגופן: ‏Rubik, ‏Heebo, ‏Inter, ‏sans-serif | `font-family.base` |
| radius ו-spacing | `radius.*`, ‏`spacing.*`, ואצל הפקדים `button.radius`, ‏`field.radius` וכו' |
| ה-dark mode | `theme.*` עם ערכי `{ "light", "dark" }` |
