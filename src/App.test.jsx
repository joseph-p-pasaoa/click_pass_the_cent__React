import React from 'react';
import { act, cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';

const view = () => {
  const { container } = render(<App />);
  const find = (selector) => container.querySelector(selector);
  return {
    find,
    score: () => find('#score').textContent,
    message: () => find('p.msg').textContent,
    click: (selector, times = 1) => {
      for (let i = 0; i < times; i++) fireEvent.click(find(selector));
    }
  };
};

describe('App', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('starts at zero credits', () => {
    const game = view();
    expect(game.score()).toBe('0');
    expect(game.message()).toBe('All systems go. Click for credits!');
  });

  it('drains one credit each second', () => {
    const game = view();
    game.click('#btnGo', 5);
    // One act() per tick: ticks inside a single act() are batched together.
    for (let second = 0; second < 3; second++) {
      act(() => vi.advanceTimersByTime(1000));
    }
    expect(game.score()).toBe('2');
  });

  it('denies a boost for two seconds without ten credits', () => {
    const game = view();
    game.click('#btnBoost');
    expect(game.message()).toBe('Not enough credits. Boost DENIED.');
    act(() => vi.advanceTimersByTime(2000));
    expect(game.message()).toBe('All systems go. Click for credits!');
  });

  it('spends ten credits to raise the click value', () => {
    const game = view();
    game.click('#btnGo', 12);
    game.click('#btnBoost');
    expect(game.score()).toBe('2');
    expect(game.find('#btnGo').textContent).toBe('+2 credits');
  });

  it('shows the victory screen at 100 credits and resets', () => {
    const game = view();
    game.click('#btnGo', 100);
    expect(game.find('h2').textContent).toBe('Victory!');
    game.click('#btnReset');
    expect(game.score()).toBe('0');
  });

  it('greys out the boost button when credits drain below ten after a reset', () => {
    const game = view();
    game.click('#btnGo', 100);
    game.click('#btnReset');
    game.click('#btnGo', 10);
    expect(game.find('#btnBoost').style.cursor).toBe('pointer');
    act(() => vi.advanceTimersByTime(1000));
    expect(game.score()).toBe('9');
    expect(game.find('#btnBoost').style.cursor).toBe('not-allowed');
  });
});
