import type { Theme } from '@mui/material/styles'
import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ThemeProvider } from '@mui/material/styles';
import { IpsChipSelect } from './IpsChipSelect';
import type { IpsChipSelectProps, IpsChipSelectOption } from './IpsChipSelect.types';

// The IPS theme from .storybook/preview.tsx (design tokens + toolbar Light/Dark and direction)
const theme = (outer: Theme) => outer

const meta: Meta<typeof IpsChipSelect> = {
  title: 'Form/IpsChipSelect',
  component: IpsChipSelect,
  decorators: [
    (Story) => (
      <ThemeProvider theme={theme}>
        <div style={{ width: '400px', padding: '20px' }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
  argTypes: {
    options: {
      control: 'object',
      description: 'Array of selectable options',
    },
    value: {
      control: 'object',
      description: 'Currently selected values',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the select',
    },
    label: {
      control: 'text',
      description: 'Field label',
    },
  },
};

export default meta;
type Story = StoryObj<typeof IpsChipSelect>;

const OPTIONS: IpsChipSelectOption[] = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Cherry', value: 'cherry' },
  { label: 'Date', value: 'date' },
  { label: 'Elderberry', value: 'elderberry' },
  { label: 'Fig', value: 'fig' },
  { label: 'Grape', value: 'grape' },
];

const NUMERIC_OPTIONS: IpsChipSelectOption[] = [
  { label: 'Item 1', value: 1 },
  { label: 'Item 2', value: 2 },
  { label: 'Item 3', value: 3 },
  { label: 'Item 4', value: 4 },
];

export const Default: Story = {
  args: {
    label: 'Select items',
    options: OPTIONS,
    value: [],
    placeholder: 'Choose items...',
  },
};

export const WithSelectedValues: Story = {
  args: {
    label: 'Selected fruits',
    options: OPTIONS,
    value: ['apple', 'cherry', 'grape'],
    placeholder: 'Choose items...',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled select',
    options: OPTIONS,
    value: ['banana', 'date'],
    disabled: true,
    placeholder: 'Choose items...',
  },
};

export const DisabledWithEmpty: Story = {
  args: {
    label: 'Disabled empty select',
    options: OPTIONS,
    value: [],
    disabled: true,
    placeholder: 'No items selected',
  },
};

export const MaxItems: Story = {
  args: {
    label: 'Multiple selections',
    options: OPTIONS,
    value: ['apple', 'banana', 'cherry', 'date', 'elderberry'],
    placeholder: 'Choose items...',
  },
};

export const NumericValues: Story = {
  args: {
    label: 'Select numeric items',
    options: NUMERIC_OPTIONS,
    value: [1, 3],
    placeholder: 'Choose items...',
  },
};

export const ManyOptions: Story = {
  args: {
    label: 'Select from many',
    options: [
      ...OPTIONS,
      { label: 'Honeydew', value: 'honeydew' },
      { label: 'Kiwi', value: 'kiwi' },
      { label: 'Lemon', value: 'lemon' },
      { label: 'Mango', value: 'mango' },
    ],
    value: ['apple', 'kiwi', 'mango'],
    placeholder: 'Choose items...',
  },
};

export const CustomPlaceholder: Story = {
  args: {
    label: 'Select tags',
    options: OPTIONS,
    value: [],
    placeholder: 'Pick one or more...',
  },
};

// --- Select All feature demo ---------------------------------------------

export const WithoutSelectAll: Story = {
  name: 'Without Select All',
  args: {
    label: 'Select fruits (no Select All)',
    options: OPTIONS,
    value: ['apple', 'cherry'],
    enableSelectAll: false,
    placeholder: 'Choose items...',
  },
};

export const WithSelectAll: Story = {
  name: 'With Select All',
  args: {
    label: 'Select fruits (Select All enabled)',
    options: OPTIONS,
    value: ['apple', 'cherry'],
    enableSelectAll: true,
    selectAllLabel: 'בחר הכל',
    allSelectedChipLabel: 'הכל נבחר',
    placeholder: 'Choose items...',
  },
};

export const CollapsedChips: Story = {
  name: 'Chip overflow (more than 3 selected)',
  args: {
    label: 'תוצאות נבחרות',
    options: OPTIONS,
    value: ['apple', 'banana', 'cherry', 'date', 'elderberry', 'fig'],
    placeholder: 'בחר תוצאות...',
  },
};

export const CollapsedChipsCustomLimit: Story = {
  name: 'Chip overflow (custom maxVisibleChips)',
  args: {
    ...CollapsedChips.args,
    label: 'תוצאות נבחרות - צ׳יפ אחד גלוי',
    maxVisibleChips: 1,
  },
};

export const CollapsedChipsDisabled: Story = {
  name: 'Chip overflow (all chips visible)',
  args: {
    ...CollapsedChips.args,
    label: 'תוצאות נבחרות - ללא כיווץ',
    maxVisibleChips: 0,
  },
};

const LONG_OPTIONS: IpsChipSelectOption[] = Array.from(
  { length: 80 },
  (_, index) => ({ label: `תוצאה מספר ${index + 1}`, value: index + 1 })
);

export const LongOptionList: Story = {
  name: 'Long option list (scrolling menu)',
  args: {
    label: 'רשימה ארוכה',
    options: LONG_OPTIONS,
    value: [2, 5],
    enableSelectAll: true,
    placeholder: 'בחר תוצאות...',
  },
};

export const LongOptionListCustomHeight: Story = {
  name: 'Long option list (custom maxMenuHeight)',
  args: {
    ...LongOptionList.args,
    label: 'רשימה ארוכה - גובה מותאם',
    maxMenuHeight: 200,
  },
};

export const LongOptionListAtPageBottom: Story = {
  name: 'Long option list (field at page bottom)',
  args: {
    ...LongOptionList.args,
    label: 'רשימה ארוכה בתחתית העמוד',
  },
  decorators: [
    (Story) => (
      <div
        style={{
          height: 'calc(100vh - 40px)',
          display: 'flex',
          alignItems: 'flex-end',
        }}
      >
        <div style={{ width: '100%' }}>
          <Story />
        </div>
      </div>
    ),
  ],
};

export const WithSelectAllFullySelected: Story = {
  name: 'With Select All (all selected)',
  args: {
    label: 'Select fruits (all selected)',
    options: OPTIONS,
    value: OPTIONS.map((option) => option.value),
    enableSelectAll: true,
    selectAllLabel: 'בחר הכל',
    allSelectedChipLabel: 'הכל נבחר',
    placeholder: 'Choose items...',
  },
};
