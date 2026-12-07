import React from 'react'
import { render, screen, fireEvent, within } from '@testing-library/react'
import { ScreenCropOverlay } from './ScreenCropOverlay'

jest.mock('html2canvas', () => ({
  __esModule: true,
  default: jest.fn(async () => document.createElement('canvas')),
}))

beforeAll(() => {
  // jsdom has no canvas drawing or object URLs
  Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', { value: () => ({ drawImage: jest.fn() }), configurable: true })
  Object.defineProperty(HTMLCanvasElement.prototype, 'toBlob', {
    value(cb: (b: Blob) => void) { cb(new Blob(['x'], { type: 'image/png' })) },
    configurable: true,
  })
  URL.createObjectURL = jest.fn(() => 'blob:preview')
  URL.revokeObjectURL = jest.fn()
})

function selectArea(overlay: HTMLElement) {
  fireEvent.mouseDown(overlay, { clientX: 10, clientY: 10 })
  fireEvent.mouseMove(overlay, { clientX: 110, clientY: 90 })
  fireEvent.mouseUp(overlay)
}

describe('ScreenCropOverlay', () => {
  test('shows the capture in place and adds it only after ✓ "שמור"', async () => {
    const onCrop = jest.fn()
    const { container } = render(<ScreenCropOverlay onCrop={onCrop} onCancel={jest.fn()} />)
    selectArea(container.firstChild as HTMLElement)

    const toolbar = await screen.findByRole('toolbar', { name: 'צילום המסך' })
    const img = screen.getByAltText('האזור שצולם')
    expect(img).toHaveAttribute('src', 'blob:preview')
    expect(img).toHaveStyle({ left: '10px', top: '10px', width: '100px', height: '80px' })
    expect(onCrop).not.toHaveBeenCalled()

    fireEvent.click(within(toolbar).getByRole('button', { name: 'שמור' }))
    expect(onCrop).toHaveBeenCalledTimes(1)
    expect(onCrop.mock.calls[0][0]).toBeInstanceOf(File)
  })

  test('dragging again drops the shown capture and starts a new one', async () => {
    const onCrop = jest.fn()
    const { container } = render(<ScreenCropOverlay onCrop={onCrop} onCancel={jest.fn()} />)
    selectArea(container.firstChild as HTMLElement)
    await screen.findByRole('toolbar')
    fireEvent.mouseDown(container.firstChild as HTMLElement, { clientX: 200, clientY: 200 })
    expect(screen.queryByRole('toolbar')).not.toBeInTheDocument()
    expect(onCrop).not.toHaveBeenCalled()
  })

  test('✕ "בטל" and Esc cancel without adding', async () => {
    const onCrop = jest.fn()
    const onCancel = jest.fn()
    const { container } = render(<ScreenCropOverlay onCrop={onCrop} onCancel={onCancel} />)
    selectArea(container.firstChild as HTMLElement)
    const toolbar = await screen.findByRole('toolbar')
    fireEvent.click(within(toolbar).getByRole('button', { name: 'בטל' }))
    expect(onCancel).toHaveBeenCalledTimes(1)
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(onCancel).toHaveBeenCalledTimes(2)
    expect(onCrop).not.toHaveBeenCalled()
  })
})
