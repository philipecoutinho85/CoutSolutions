import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import ts from 'typescript';
import * as funnel from '../../src/tools/funnel.ts';

// Exercise the real component handlers without a browser or extra dependencies.
// This hook harness does not claim to validate rendering, native events or layout.
const require = createRequire(import.meta.url);
const source = readFileSync(new URL('../../src/tools/FunnelPage.tsx', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 },
}).outputText;

export function funnelUi() {
  const slots = [];
  const events = [];
  const focused = [];
  let cursor = 0;
  let tree;
  const cplDetails = { open: false };
  const hooks = {
    useState(initial) {
      const index = cursor++;
      if (!(index in slots)) slots[index] = typeof initial === 'function' ? initial() : initial;
      return [slots[index], next => { slots[index] = typeof next === 'function' ? next(slots[index]) : next; }];
    },
    useRef(initial) {
      const index = cursor++;
      if (!(index in slots)) slots[index] = { current: initial };
      return slots[index];
    },
    useEffect() { cursor++; },
  };
  const context = {
    exports: {},
    require(id) {
      if (id === 'react') return hooks;
      if (id === 'react/jsx-runtime') return require(id);
      if (id === './funnel') return funnel;
      if (id === './tracking') return { trackTool: name => { events.push(name); return true; }, attribution() {} };
      if (id === './catalog') return { funnelFaqs: [] };
      if (id === './ToolShell') return { ToolShell: () => null, Breadcrumb: () => null };
      if (id === './FunnelHelp') return { default: () => null, fieldHelp: {} };
      if (id === './LeadForm') return { default: () => null };
      throw new Error(`Unexpected import: ${id}`);
    },
    document: { getElementById: id => ({ focus() {
      if (id === 'funnel-cpl') assert.equal(cplDetails.open, true, 'CPL must be visible before focus');
      focused.push(id);
    } }) },
    window: { setTimeout() {} },
  };
  vm.runInNewContext(compiled, context, { filename: 'FunnelPage.component-test.js' });

  const nodes = (node = tree) => {
    if (!node || typeof node !== 'object') return [];
    if (Array.isArray(node)) return node.flatMap(item => nodes(item ?? null));
    return [node, ...nodes(node.props?.children ?? null)];
  };
  const find = predicate => {
    const element = nodes().find(predicate);
    assert.ok(element, 'Expected element in component output');
    return element;
  };
  const render = () => {
    cursor = 0;
    tree = context.exports.default();
    const details = find(node => node.type === 'details' && nodes(node).some(child => child.props?.id === 'funnel-cpl'));
    if (details.props.ref) details.props.ref.current = cplDetails;
  };
  render();
  return {
    events, focused, cplDetails, nodes, find,
    act(callback) { callback(); render(); },
    button(label) { return find(node => node.type === 'button' && node.props.children === label); },
    input(key) { return find(node => node.type === 'input' && node.props.name === key); },
    submit() { this.act(() => find(node => node.type === 'form').props.onSubmit({ preventDefault() {} })); },
  };
}
