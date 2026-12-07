import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { IpsCheckBox } from './IpsCheckBox';
import type { IpsCheckBoxProps } from './IpsCheckBox.types';

const meta: Meta<typeof IpsCheckBox> = {
  title: 'Components/IpsCheckBox',
  component: IpsCheckBox,
};

export default meta;

type Story = StoryObj<IpsCheckBoxProps>;

export const Default: Story = {
  render: (args) => <IpsCheckBox {...args} />,
  args: {
    label: 'Default checkbox',
  },
};

export const Indeterminate: Story = {
  render: (args) => <IpsCheckBox {...args} />,
  args: {
    label: 'Partially selected',
    indeterminate: true,
  },
};


/** Figma "Checkbox_Text" (node 0:12683). */
export const FigmaLabel: Story = {
  render: (args) => <div dir="rtl"><IpsCheckBox {...args} /></div>,
  args: { label: 'תווית' },
};

/** Figma "Text card with Checkbox" (node 0:12686). */
export const Card: Story = {
  render: (args) => (
    <div dir="rtl" style={{ display: 'flex', gap: 24 }}>
      <IpsCheckBox {...args} />
      <IpsCheckBox {...args} defaultChecked />
    </div>
  ),
  args: {
    variant: 'card',
    label: 'תיאור הבחירה',
    description: 'טקסט אשר מפרט בעד שתי שורות על הבחירה',
  },
};
