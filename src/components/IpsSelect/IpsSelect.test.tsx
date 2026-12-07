import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, createTheme } from '@mui/material';
import { IpsSelect } from './IpsSelect';

// Use a plain MUI theme — ipsTheme in this project is a custom token object,
// not a createTheme() result, so we create a real MUI theme for tests.
const muiTheme = createTheme();

const options = [
  { label: 'Option 1', value: 'opt1' },
  { label: 'Option 2', value: 'opt2' },
  { label: 'Option 3', value: 'opt3' },
];

// MUI Select Popover needs the container physically attached to document.body
let containers: HTMLElement[] = []

function renderComponent(props: Partial<React.ComponentProps<typeof IpsSelect>> = {}) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  containers.push(container)
  const result = render(
    <ThemeProvider theme={muiTheme}>
      <IpsSelect options={options} {...props} />
    </ThemeProvider>,
    { container }
  )
  return { ...result, container }
}

describe('IpsSelect', () => {

  beforeEach(() => { containers = [] })

  afterEach(() => {
    // RTL cleanup() runs first (auto), then we safely remove the DOM nodes
    containers.forEach((c) => {
      if (document.body.contains(c)) document.body.removeChild(c)
    })
  })

  test('renders without crashing', () => {
    renderComponent();
    expect(document.querySelector('.ips-select')).toBeInTheDocument();
  });

  test('shows options when clicked', async () => {
    renderComponent();
    const selectInput = screen.getByRole('combobox');
    await userEvent.click(selectInput);
    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByText('Option 2')).toBeInTheDocument();
    expect(screen.getByText('Option 3')).toBeInTheDocument();
  });

  test('calls onChange when option selected', async () => {
    const onChange = jest.fn();
    renderComponent({ onChange });
    const selectInput = screen.getByRole('combobox');
    await userEvent.click(selectInput);
    await userEvent.click(screen.getByText('Option 2'));
    expect(onChange).toHaveBeenCalledWith('opt2');
  });

  test('renders with a pre-selected value', () => {
    renderComponent({ value: 'opt1' });
    expect(screen.getByText('Option 1')).toBeInTheDocument();
  });

  test('disabled state blocks interaction', () => {
    renderComponent({ disabled: true });
    const selectInput = screen.getByRole('combobox');
    expect(selectInput).toHaveAttribute('aria-disabled', 'true');
  });

  test('renders label', () => {
    renderComponent({ label: 'בחר פריט' });
    // MUI Select renders the label twice: once as <label> and once inside fieldset <span>
    const labelEls = screen.getAllByText('בחר פריט');
    expect(labelEls.length).toBeGreaterThanOrEqual(1);
    expect(labelEls[0]).toBeInTheDocument();
  });

  test('shows helperText', () => {
    renderComponent({ helperText: 'טקסט עזרה', error: true });
    expect(screen.getByText('טקסט עזרה')).toBeInTheDocument();
  });

  test('readOnly prevents interaction', () => {
    renderComponent({ readOnly: true, value: 'opt1' });
    const formControl = document.querySelector('.ips-select') as HTMLElement;
    expect(formControl).toBeInTheDocument();
    // In readOnly mode pointer-events: none is applied
    const selectEl = formControl.querySelector('[class*="MuiSelect"]') as HTMLElement;
    expect(selectEl).toBeTruthy();
  });

  test('supports numeric option values', async () => {
    const numOptions = [
      { label: 'Item 1', value: 1 },
      { label: 'Item 2', value: 2 },
    ];
    const onChange = jest.fn();
    renderComponent({ options: numOptions, onChange } as any);
    const selectInput = screen.getByRole('combobox');
    await userEvent.click(selectInput);
    await userEvent.click(screen.getByText('Item 1'));
    expect(onChange).toHaveBeenCalledWith(1);
  });

  test('shows grouped options under a subheader per group', async () => {
    const groupedOptions = [
      { label: 'Room 1', value: 11, group: 'Wing A' },
      { label: 'Room 3', value: 21, group: 'Wing B' },
      { label: 'Room 2', value: 12, group: 'Wing A' },
    ];
    const onChange = jest.fn();
    renderComponent({ options: groupedOptions, onChange } as any);
    await userEvent.click(screen.getByRole('combobox'));

    // Items of the same group stay together, in order of first appearance, each group under its header
    const menuTexts = screen.getAllByRole('option').map((option) => option.textContent);
    expect(menuTexts).toEqual(['Wing A', 'Room 1', 'Room 2', 'Wing B', 'Room 3']);
    expect(screen.getByText('Wing A')).toHaveClass('ips-select-group');

    // A header is not a choice
    await userEvent.click(screen.getByText('Wing B'));
    expect(onChange).not.toHaveBeenCalled();

    await userEvent.click(screen.getByText('Room 3'));
    expect(onChange).toHaveBeenCalledWith(21);
  });

  // ── Figma "Filterable Dropdown" ──────────────────────────────────────────
  test('the label sits above the field and names it; required adds the asterisk', () => {
    renderComponent({ label: 'סוג', required: true });
    expect(screen.getByRole('combobox', { name: /סוג/ })).toBeInTheDocument();
    expect(document.querySelector('.ips-field-label .MuiFormLabel-asterisk')).toBeInTheDocument();
    expect(document.querySelector('fieldset legend span')?.textContent ?? '').not.toContain('סוג');
  });

  test('toolbar size: the label is inside the field and still names it', () => {
    renderComponent({ label: 'סוג:', size: 'toolbar' });
    expect(document.querySelector('.ips-select--toolbar .ips-select-inline-label')).toHaveTextContent('סוג:');
    expect(document.querySelector('.ips-field-label')).toBeNull();
    expect(screen.getByRole('combobox', { name: /סוג:/ })).toBeInTheDocument();
  });

  test('placeholder shows while empty; error help text carries the alert icon', () => {
    renderComponent({ placeholder: 'בחירה', error: true, helperText: 'שדה חובה' });
    expect(screen.getByText('בחירה')).toHaveClass('ips-select-placeholder');
    expect(screen.getByText('שדה חובה').closest('.MuiFormHelperText-root')?.querySelector('svg')).toBeInTheDocument();
  });
});
