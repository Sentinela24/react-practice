// Tests for both versions of your Character Points solution.
// The rules come from your own implementation (the task itself was defined by a video),
// including "with no free points left, + takes a point from the other stat".
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'
import Original from './original.jsx'
import Improved from './improved.jsx'

describe.each([
  ['original', Original],
  ['improved', Improved],
])('CharacterPoints (%s)', (_name, App) => {
  const setup = () => {
    render(<App />)
    const [strengthMinus, speedMinus] = screen.getAllByRole('button', { name: '-' })
    const [strengthPlus, speedPlus] = screen.getAllByRole('button', { name: '+' })
    const [strength, speed] = screen.getAllByRole('spinbutton')
    const points = () => document.querySelector('span').textContent
    return {
      user: userEvent.setup(),
      strengthMinus,
      speedMinus,
      strengthPlus,
      speedPlus,
      strength,
      speed,
      points,
    }
  }

  test('starts with all points available and both stats at 0', () => {
    const { strength, speed, points } = setup()
    expect(points()).toBe('5')
    expect(strength).toHaveValue(0)
    expect(speed).toHaveValue(0)
  })

  test('+ moves a free point into the stat', async () => {
    const { user, strengthPlus, strength, points } = setup()
    await user.click(strengthPlus)
    await user.click(strengthPlus)
    expect(strength).toHaveValue(2)
    expect(points()).toBe('3')
  })

  test('- gives the point back and never goes below 0', async () => {
    const { user, strengthPlus, strengthMinus, strength, points } = setup()
    await user.click(strengthPlus)
    await user.click(strengthMinus)
    await user.click(strengthMinus)
    expect(strength).toHaveValue(0)
    expect(points()).toBe('5')
  })

  test('with no free points, + takes a point from the other stat', async () => {
    const { user, strengthPlus, speedPlus, strength, speed, points } = setup()
    for (let i = 0; i < 5; i++) await user.click(speedPlus)
    await user.click(strengthPlus)
    expect(strength).toHaveValue(1)
    expect(speed).toHaveValue(4)
    expect(points()).toBe('0')
  })

  test('stats plus free points always add up to totalPoints', async () => {
    const { user, strengthPlus, speedPlus, speedMinus, strength, speed, points } = setup()
    const clicks = [
      strengthPlus,
      speedPlus,
      strengthPlus,
      speedPlus,
      strengthPlus,
      strengthPlus,
      speedPlus,
      speedMinus,
    ]
    for (const button of clicks) await user.click(button)
    expect(Number(strength.value) + Number(speed.value) + Number(points())).toBe(5)
  })
})
