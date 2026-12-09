import test from 'node:test';
import assert from 'node:assert/strict';
import { lintSource } from '../src/index.js';

test('lintSource flags missing alt, outline-none without focus-visible, and clickable div', () => {
  const jsx = `
    export function Card() {
      return (
        <div onClick={() => {}}>
          <img src="/hero.png" />
          <button className="outline-none transition-all bg-[#111827]">Go</button>
        </div>
      );
    }
  `;
  const issues = lintSource(jsx, 'Card.tsx');
  const rules = issues.map((i) => i.rule);
  assert.ok(rules.includes('img-alt'));
  assert.ok(rules.includes('no-clickable-div'));
  assert.ok(rules.includes('focus-visible'));
  assert.ok(rules.includes('no-transition-all'));
  assert.ok(rules.includes('prefer-theme-tokens'));
});

test('lintSource passes clean accessible React component', () => {
  const jsx = `
    export function CleanButton() {
      return (
        <button className="outline-none focus-visible:ring-2 transition-colors bg-background">
          <img src="/icon.svg" alt="Icon" />
          Save
        </button>
      );
    }
  `;
  assert.deepEqual(lintSource(jsx, 'CleanButton.tsx'), []);
});
