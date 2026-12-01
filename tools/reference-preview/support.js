// A small stand-in for the design-canvas runtime the prototypes were written for.
// It renders <x-dc> templates: {{path}} values, <sc-if>, <sc-for>, refs and on* handlers.
(function () {
  class DCLogic {
    constructor(props) {
      this.props = props || {};
      this.state = {};
    }
    setState(patch, done) {
      const next = typeof patch === "function" ? patch(this.state) : patch;
      this.state = Object.assign({}, this.state, next);
      schedule(this, done);
    }
  }
  window.DCLogic = DCLogic;

  let pending = false;
  const callbacks = [];
  function schedule(component, done) {
    if (done) callbacks.push(done);
    if (pending) return;
    pending = true;
    queueMicrotask(() => {
      pending = false;
      const prev = component.__prevState;
      render(component);
      component.__prevState = component.state;
      if (component.componentDidUpdate) component.componentDidUpdate({}, prev || {});
      callbacks.splice(0).forEach((fn) => fn());
    });
  }

  function lookup(scope, path) {
    const parts = path.split(".");
    let value = scope;
    for (const part of parts) {
      if (value == null) return undefined;
      value = value[part];
    }
    return value;
  }

  const EXPR = /\{\{\s*([^}]*?)\s*\}\}/g;
  function single(text) {
    const m = /^\s*\{\{\s*([^}]*?)\s*\}\}\s*$/.exec(text);
    return m ? m[1] : null;
  }
  function interpolate(text, scope) {
    return text.replace(EXPR, (_, path) => {
      const value = lookup(scope, path);
      return value == null || value === false ? "" : String(value);
    });
  }

  function truthy(value) {
    if (value === "false" || value === "0") return false;
    if (Array.isArray(value)) return value.length > 0;
    return Boolean(value);
  }

  // Build a virtual list of nodes from the template for the current scope.
  function build(node, scope, out) {
    if (node.nodeType === Node.TEXT_NODE) {
      out.push({ text: interpolate(node.nodeValue, scope) });
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const tag = node.tagName.toLowerCase();
    if (tag === "sc-if") {
      const path = single(node.getAttribute("value") || "");
      if (path && truthy(lookup(scope, path))) node.childNodes.forEach((c) => build(c, scope, out));
      return;
    }
    if (tag === "sc-for") {
      const path = single(node.getAttribute("list") || "");
      const as = node.getAttribute("as") || "item";
      const list = (path && lookup(scope, path)) || [];
      list.forEach((item, index) => {
        const inner = Object.create(scope);
        inner[as] = item;
        inner.$index = index;
        node.childNodes.forEach((c) => build(c, inner, out));
      });
      return;
    }
    const attrs = {};
    const events = {};
    let ref = null;
    for (const attr of node.attributes) {
      const name = attr.name;
      if (name.startsWith("hint-") || name === "key") continue;
      const path = single(attr.value);
      if (name === "ref") {
        ref = path ? lookup(scope, path) : null;
        continue;
      }
      if (name.startsWith("on") && path) {
        const fn = lookup(scope, path);
        if (typeof fn === "function") events[name.slice(2)] = fn;
        continue;
      }
      attrs[name] = interpolate(attr.value, scope);
    }
    const children = [];
    const source = tag === "template" ? node.content : node;
    source.childNodes.forEach((c) => build(c, scope, children));
    out.push({ tag, ns: node.namespaceURI, attrs, events, ref, children });
  }

  function create(v) {
    if (v.text !== undefined) return document.createTextNode(v.text);
    const el = v.ns && v.ns !== "http://www.w3.org/1999/xhtml"
      ? document.createElementNS(v.ns, v.tag)
      : document.createElement(v.tag);
    patchElement(el, v);
    v.children.forEach((c) => el.appendChild(create(c)));
    return el;
  }

  function patchElement(el, v) {
    const old = el.__attrs || {};
    for (const name of Object.keys(old)) if (!(name in v.attrs)) el.removeAttribute(name);
    for (const [name, value] of Object.entries(v.attrs)) {
      if (old[name] !== value) el.setAttribute(name, value);
      if (name === "value" && "value" in el && el.value !== value && document.activeElement !== el) el.value = value;
    }
    el.__attrs = v.attrs;
    el.__handlers = el.__handlers || {};
    for (const type of new Set([...Object.keys(el.__handlers), ...Object.keys(v.events)])) {
      const fn = v.events[type];
      if (!el.__handlers[type]) {
        el.__handlers[type] = { fn };
        el.addEventListener(type, (event) => {
          const h = el.__handlers[type];
          if (h && h.fn) h.fn(event);
        });
      } else {
        el.__handlers[type].fn = fn;
      }
    }
    if (v.ref && el.__ref !== v.ref) {
      el.__ref = v.ref;
      v.ref(el);
    }
  }

  function patchChildren(parent, list) {
    const existing = Array.from(parent.childNodes);
    list.forEach((v, i) => {
      const cur = existing[i];
      if (!cur) {
        parent.appendChild(create(v));
      } else if (v.text !== undefined) {
        if (cur.nodeType === Node.TEXT_NODE) {
          if (cur.nodeValue !== v.text) cur.nodeValue = v.text;
        } else parent.replaceChild(create(v), cur);
      } else if (cur.nodeType === Node.ELEMENT_NODE && cur.tagName.toLowerCase() === v.tag) {
        patchElement(cur, v);
        patchChildren(cur, v.children);
      } else {
        parent.replaceChild(create(v), cur);
      }
    });
    for (let i = existing.length - 1; i >= list.length; i--) {
      const node = existing[i];
      if (node.__ref) node.__ref(null);
      parent.removeChild(node);
    }
  }

  function render(component) {
    const vals = component.renderVals ? component.renderVals() : {};
    const out = [];
    component.__template.childNodes.forEach((c) => build(c, vals, out));
    patchChildren(component.__host, out);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const host = document.querySelector("x-dc");
    if (!host) return;
    const helmet = host.querySelector("helmet");
    if (helmet) {
      Array.from(helmet.childNodes).forEach((n) => document.head.appendChild(n));
      helmet.remove();
    }
    const template = document.createElement("div");
    while (host.firstChild) template.appendChild(host.firstChild);
    const script = document.querySelector('script[type="text/x-dc"]');
    let props = {};
    try { props = JSON.parse(script.dataset.props || "{}"); } catch (e) {}
    const Component = new Function("DCLogic", script.textContent + "\n;return typeof Component !== 'undefined' ? Component : null;")(DCLogic);
    const component = new Component(props);
    component.__template = template;
    component.__host = host;
    window.__dc = component;
    render(component);
    component.__prevState = component.state;
    if (component.componentDidMount) component.componentDidMount();
  });
})();
