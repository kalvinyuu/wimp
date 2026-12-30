import ae, { createContext as Oe, useRef as vt, useLayoutEffect as Fu, useEffect as De, useContext as wt, useId as Au, useCallback as H, useMemo as kr, Fragment as Ya, createElement as Mu, useInsertionEffect as Ga, forwardRef as ku, Component as Eu, useState as kt } from "react";
import Nu from "react-dom";
import { i as kv } from "./index-DVtDz6V5.js";
var ir = { exports: {} }, jn = {};
var co;
function Ou() {
  if (co) return jn;
  co = 1;
  var t = /* @__PURE__ */ Symbol.for("react.transitional.element"), e = /* @__PURE__ */ Symbol.for("react.fragment");
  function n(r, s, o) {
    var i = null;
    if (o !== void 0 && (i = "" + o), s.key !== void 0 && (i = "" + s.key), "key" in s) {
      o = {};
      for (var a in s)
        a !== "key" && (o[a] = s[a]);
    } else o = s;
    return s = o.ref, {
      $$typeof: t,
      type: r,
      key: i,
      ref: s !== void 0 ? s : null,
      props: o
    };
  }
  return jn.Fragment = e, jn.jsx = n, jn.jsxs = n, jn;
}
var Pn = {};
var lo;
function Du() {
  return lo || (lo = 1, process.env.NODE_ENV !== "production" && (function() {
    function t(g) {
      if (g == null) return null;
      if (typeof g == "function")
        return g.$$typeof === Pt ? null : g.displayName || g.name || null;
      if (typeof g == "string") return g;
      switch (g) {
        case w:
          return "Fragment";
        case T:
          return "Profiler";
        case j:
          return "StrictMode";
        case P:
          return "Suspense";
        case D:
          return "SuspenseList";
        case G:
          return "Activity";
      }
      if (typeof g == "object")
        switch (typeof g.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), g.$$typeof) {
          case x:
            return "Portal";
          case R:
            return g.displayName || "Context";
          case y:
            return (g._context.displayName || "Context") + ".Consumer";
          case v:
            var I = g.render;
            return g = g.displayName, g || (g = I.displayName || I.name || "", g = g !== "" ? "ForwardRef(" + g + ")" : "ForwardRef"), g;
          case E:
            return I = g.displayName || null, I !== null ? I : t(g.type) || "Memo";
          case L:
            I = g._payload, g = g._init;
            try {
              return t(g(I));
            } catch {
            }
        }
      return null;
    }
    function e(g) {
      return "" + g;
    }
    function n(g) {
      try {
        e(g);
        var I = !1;
      } catch {
        I = !0;
      }
      if (I) {
        I = console;
        var k = I.error, V = typeof Symbol == "function" && Symbol.toStringTag && g[Symbol.toStringTag] || g.constructor.name || "Object";
        return k.call(
          I,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          V
        ), e(g);
      }
    }
    function r(g) {
      if (g === w) return "<>";
      if (typeof g == "object" && g !== null && g.$$typeof === L)
        return "<...>";
      try {
        var I = t(g);
        return I ? "<" + I + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function s() {
      var g = ct.A;
      return g === null ? null : g.getOwner();
    }
    function o() {
      return Error("react-stack-top-frame");
    }
    function i(g) {
      if (Ft.call(g, "key")) {
        var I = Object.getOwnPropertyDescriptor(g, "key").get;
        if (I && I.isReactWarning) return !1;
      }
      return g.key !== void 0;
    }
    function a(g, I) {
      function k() {
        Lt || (Lt = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          I
        ));
      }
      k.isReactWarning = !0, Object.defineProperty(g, "key", {
        get: k,
        configurable: !0
      });
    }
    function l() {
      var g = t(this.type);
      return Ie[g] || (Ie[g] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), g = this.props.ref, g !== void 0 ? g : null;
    }
    function d(g, I, k, V, At, bt) {
      var K = k.ref;
      return g = {
        $$typeof: p,
        type: g,
        key: I,
        props: k,
        _owner: V
      }, (K !== void 0 ? K : null) !== null ? Object.defineProperty(g, "ref", {
        enumerable: !1,
        get: l
      }) : Object.defineProperty(g, "ref", { enumerable: !1, value: null }), g._store = {}, Object.defineProperty(g._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(g, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(g, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: At
      }), Object.defineProperty(g, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: bt
      }), Object.freeze && (Object.freeze(g.props), Object.freeze(g)), g;
    }
    function u(g, I, k, V, At, bt) {
      var K = I.children;
      if (K !== void 0)
        if (V)
          if (oe(K)) {
            for (V = 0; V < K.length; V++)
              f(K[V]);
            Object.freeze && Object.freeze(K);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else f(K);
      if (Ft.call(I, "key")) {
        K = t(g);
        var Mt = Object.keys(I).filter(function(Ru) {
          return Ru !== "key";
        });
        V = 0 < Mt.length ? "{key: someKey, " + Mt.join(": ..., ") + ": ...}" : "{key: someKey}", N[K + V] || (Mt = 0 < Mt.length ? "{" + Mt.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          V,
          K,
          Mt,
          K
        ), N[K + V] = !0);
      }
      if (K = null, k !== void 0 && (n(k), K = "" + k), i(I) && (n(I.key), K = "" + I.key), "key" in I) {
        k = {};
        for (var Ye in I)
          Ye !== "key" && (k[Ye] = I[Ye]);
      } else k = I;
      return K && a(
        k,
        typeof g == "function" ? g.displayName || g.name || "Unknown" : g
      ), d(
        g,
        K,
        k,
        s(),
        At,
        bt
      );
    }
    function f(g) {
      h(g) ? g._store && (g._store.validated = 1) : typeof g == "object" && g !== null && g.$$typeof === L && (g._payload.status === "fulfilled" ? h(g._payload.value) && g._payload.value._store && (g._payload.value._store.validated = 1) : g._store && (g._store.validated = 1));
    }
    function h(g) {
      return typeof g == "object" && g !== null && g.$$typeof === p;
    }
    var m = ae, p = /* @__PURE__ */ Symbol.for("react.transitional.element"), x = /* @__PURE__ */ Symbol.for("react.portal"), w = /* @__PURE__ */ Symbol.for("react.fragment"), j = /* @__PURE__ */ Symbol.for("react.strict_mode"), T = /* @__PURE__ */ Symbol.for("react.profiler"), y = /* @__PURE__ */ Symbol.for("react.consumer"), R = /* @__PURE__ */ Symbol.for("react.context"), v = /* @__PURE__ */ Symbol.for("react.forward_ref"), P = /* @__PURE__ */ Symbol.for("react.suspense"), D = /* @__PURE__ */ Symbol.for("react.suspense_list"), E = /* @__PURE__ */ Symbol.for("react.memo"), L = /* @__PURE__ */ Symbol.for("react.lazy"), G = /* @__PURE__ */ Symbol.for("react.activity"), Pt = /* @__PURE__ */ Symbol.for("react.client.reference"), ct = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ft = Object.prototype.hasOwnProperty, oe = Array.isArray, Vt = console.createTask ? console.createTask : function() {
      return null;
    };
    m = {
      react_stack_bottom_frame: function(g) {
        return g();
      }
    };
    var Lt, Ie = {}, C = m.react_stack_bottom_frame.bind(
      m,
      o
    )(), S = Vt(r(o)), N = {};
    Pn.Fragment = w, Pn.jsx = function(g, I, k) {
      var V = 1e4 > ct.recentlyCreatedOwnerStacks++;
      return u(
        g,
        I,
        k,
        !1,
        V ? Error("react-stack-top-frame") : C,
        V ? Vt(r(g)) : S
      );
    }, Pn.jsxs = function(g, I, k) {
      var V = 1e4 > ct.recentlyCreatedOwnerStacks++;
      return u(
        g,
        I,
        k,
        !0,
        V ? Error("react-stack-top-frame") : C,
        V ? Vt(r(g)) : S
      );
    };
  })()), Pn;
}
var uo;
function Vu() {
  return uo || (uo = 1, process.env.NODE_ENV === "production" ? ir.exports = Ou() : ir.exports = Du()), ir.exports;
}
var c = Vu();
const Xa = Oe({});
function Lu(t) {
  const e = vt(null);
  return e.current === null && (e.current = t()), e.current;
}
const $u = typeof window < "u", Bu = $u ? Fu : De, Js = /* @__PURE__ */ Oe(null);
function Qs(t, e) {
  t.indexOf(e) === -1 && t.push(e);
}
function wr(t, e) {
  const n = t.indexOf(e);
  n > -1 && t.splice(n, 1);
}
const se = (t, e, n) => n > e ? e : n < t ? t : n;
function Ts(t, e) {
  return e ? `${t}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${e}` : t;
}
let ln = () => {
}, le = () => {
};
typeof process < "u" && process.env?.NODE_ENV !== "production" && (ln = (t, e, n) => {
  !t && typeof console < "u" && console.warn(Ts(e, n));
}, le = (t, e, n) => {
  if (!t)
    throw new Error(Ts(e, n));
});
const ue = {}, qa = (t) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t);
function Za(t) {
  return typeof t == "object" && t !== null;
}
const Ja = (t) => /^0[^.\s]+$/u.test(t);
// @__NO_SIDE_EFFECTS__
function Qa(t) {
  let e;
  return () => (e === void 0 && (e = t()), e);
}
const Wt = /* @__NO_SIDE_EFFECTS__ */ (t) => t, Uu = (t, e) => (n) => e(t(n)), _n = (...t) => t.reduce(Uu), kn = /* @__NO_SIDE_EFFECTS__ */ (t, e, n) => {
  const r = e - t;
  return r === 0 ? 1 : (n - t) / r;
};
class ti {
  constructor() {
    this.subscriptions = [];
  }
  add(e) {
    return Qs(this.subscriptions, e), () => wr(this.subscriptions, e);
  }
  notify(e, n, r) {
    const s = this.subscriptions.length;
    if (s)
      if (s === 1)
        this.subscriptions[0](e, n, r);
      else
        for (let o = 0; o < s; o++) {
          const i = this.subscriptions[o];
          i && i(e, n, r);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const _t = /* @__NO_SIDE_EFFECTS__ */ (t) => t * 1e3, Bt = /* @__NO_SIDE_EFFECTS__ */ (t) => t / 1e3;
function tc(t, e) {
  return e ? t * (1e3 / e) : 0;
}
const fo = /* @__PURE__ */ new Set();
function ei(t, e, n) {
  t || fo.has(e) || (console.warn(Ts(e, n)), fo.add(e));
}
const ec = (t, e, n) => (((1 - 3 * n + 3 * e) * t + (3 * n - 6 * e)) * t + 3 * e) * t, Wu = 1e-7, _u = 12;
function Ku(t, e, n, r, s) {
  let o, i, a = 0;
  do
    i = e + (n - e) / 2, o = ec(i, r, s) - t, o > 0 ? n = i : e = i;
  while (Math.abs(o) > Wu && ++a < _u);
  return i;
}
function Kn(t, e, n, r) {
  if (t === e && n === r)
    return Wt;
  const s = (o) => Ku(o, 0, 1, t, n);
  return (o) => o === 0 || o === 1 ? o : ec(s(o), e, r);
}
const nc = (t) => (e) => e <= 0.5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2, rc = (t) => (e) => 1 - t(1 - e), sc = /* @__PURE__ */ Kn(0.33, 1.53, 0.69, 0.99), ni = /* @__PURE__ */ rc(sc), ic = /* @__PURE__ */ nc(ni), oc = (t) => (t *= 2) < 1 ? 0.5 * ni(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1))), ri = (t) => 1 - Math.sin(Math.acos(t)), ac = rc(ri), cc = nc(ri), zu = /* @__PURE__ */ Kn(0.42, 0, 1, 1), Hu = /* @__PURE__ */ Kn(0, 0, 0.58, 1), lc = /* @__PURE__ */ Kn(0.42, 0, 0.58, 1), Yu = (t) => Array.isArray(t) && typeof t[0] != "number", uc = (t) => Array.isArray(t) && typeof t[0] == "number", ho = {
  linear: Wt,
  easeIn: zu,
  easeInOut: lc,
  easeOut: Hu,
  circIn: ri,
  circInOut: cc,
  circOut: ac,
  backIn: ni,
  backInOut: ic,
  backOut: sc,
  anticipate: oc
}, Gu = (t) => typeof t == "string", mo = (t) => {
  if (uc(t)) {
    le(t.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [e, n, r, s] = t;
    return Kn(e, n, r, s);
  } else if (Gu(t))
    return le(ho[t] !== void 0, `Invalid easing type '${t}'`, "invalid-easing-type"), ho[t];
  return t;
}, or = [
  "setup",
  // Compute
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "preUpdate",
  // Compute
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
];
function Xu(t, e) {
  let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), s = !1, o = !1;
  const i = /* @__PURE__ */ new WeakSet();
  let a = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function l(u) {
    i.has(u) && (d.schedule(u), t()), u(a);
  }
  const d = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (u, f = !1, h = !1) => {
      const p = h && s ? n : r;
      return f && i.add(u), p.has(u) || p.add(u), u;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (u) => {
      r.delete(u), i.delete(u);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (u) => {
      if (a = u, s) {
        o = !0;
        return;
      }
      s = !0, [n, r] = [r, n], n.forEach(l), n.clear(), s = !1, o && (o = !1, d.process(u));
    }
  };
  return d;
}
const qu = 40;
function dc(t, e) {
  let n = !1, r = !0;
  const s = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, o = () => n = !0, i = or.reduce((y, R) => (y[R] = Xu(o), y), {}), { setup: a, read: l, resolveKeyframes: d, preUpdate: u, update: f, preRender: h, render: m, postRender: p } = i, x = () => {
    const y = ue.useManualTiming ? s.timestamp : performance.now();
    n = !1, ue.useManualTiming || (s.delta = r ? 1e3 / 60 : Math.max(Math.min(y - s.timestamp, qu), 1)), s.timestamp = y, s.isProcessing = !0, a.process(s), l.process(s), d.process(s), u.process(s), f.process(s), h.process(s), m.process(s), p.process(s), s.isProcessing = !1, n && e && (r = !1, t(x));
  }, w = () => {
    n = !0, r = !0, s.isProcessing || t(x);
  };
  return { schedule: or.reduce((y, R) => {
    const v = i[R];
    return y[R] = (P, D = !1, E = !1) => (n || w(), v.schedule(P, D, E)), y;
  }, {}), cancel: (y) => {
    for (let R = 0; R < or.length; R++)
      i[or[R]].cancel(y);
  }, state: s, steps: i };
}
const { schedule: Y, cancel: xe, state: ft, steps: rs } = /* @__PURE__ */ dc(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Wt, !0);
let dr;
function Zu() {
  dr = void 0;
}
const Tt = {
  now: () => (dr === void 0 && Tt.set(ft.isProcessing || ue.useManualTiming ? ft.timestamp : performance.now()), dr),
  set: (t) => {
    dr = t, queueMicrotask(Zu);
  }
}, fc = (t) => (e) => typeof e == "string" && e.startsWith(t), hc = /* @__PURE__ */ fc("--"), Ju = /* @__PURE__ */ fc("var(--"), si = (t) => Ju(t) ? Qu.test(t.split("/*")[0].trim()) : !1, Qu = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function po(t) {
  return typeof t != "string" ? !1 : t.split("/*")[0].includes("var(--");
}
const un = {
  test: (t) => typeof t == "number",
  parse: parseFloat,
  transform: (t) => t
}, En = {
  ...un,
  transform: (t) => se(0, 1, t)
}, ar = {
  ...un,
  default: 1
}, Fn = (t) => Math.round(t * 1e5) / 1e5, ii = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function td(t) {
  return t == null;
}
const ed = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, oi = (t, e) => (n) => !!(typeof n == "string" && ed.test(n) && n.startsWith(t) || e && !td(n) && Object.prototype.hasOwnProperty.call(n, e)), mc = (t, e, n) => (r) => {
  if (typeof r != "string")
    return r;
  const [s, o, i, a] = r.match(ii);
  return {
    [t]: parseFloat(s),
    [e]: parseFloat(o),
    [n]: parseFloat(i),
    alpha: a !== void 0 ? parseFloat(a) : 1
  };
}, nd = (t) => se(0, 255, t), ss = {
  ...un,
  transform: (t) => Math.round(nd(t))
}, Ae = {
  test: /* @__PURE__ */ oi("rgb", "red"),
  parse: /* @__PURE__ */ mc("red", "green", "blue"),
  transform: ({ red: t, green: e, blue: n, alpha: r = 1 }) => "rgba(" + ss.transform(t) + ", " + ss.transform(e) + ", " + ss.transform(n) + ", " + Fn(En.transform(r)) + ")"
};
function rd(t) {
  let e = "", n = "", r = "", s = "";
  return t.length > 5 ? (e = t.substring(1, 3), n = t.substring(3, 5), r = t.substring(5, 7), s = t.substring(7, 9)) : (e = t.substring(1, 2), n = t.substring(2, 3), r = t.substring(3, 4), s = t.substring(4, 5), e += e, n += n, r += r, s += s), {
    red: parseInt(e, 16),
    green: parseInt(n, 16),
    blue: parseInt(r, 16),
    alpha: s ? parseInt(s, 16) / 255 : 1
  };
}
const js = {
  test: /* @__PURE__ */ oi("#"),
  parse: rd,
  transform: Ae.transform
}, zn = /* @__NO_SIDE_EFFECTS__ */ (t) => ({
  test: (e) => typeof e == "string" && e.endsWith(t) && e.split(" ").length === 1,
  parse: parseFloat,
  transform: (e) => `${e}${t}`
}), me = /* @__PURE__ */ zn("deg"), re = /* @__PURE__ */ zn("%"), M = /* @__PURE__ */ zn("px"), sd = /* @__PURE__ */ zn("vh"), id = /* @__PURE__ */ zn("vw"), go = {
  ...re,
  parse: (t) => re.parse(t) / 100,
  transform: (t) => re.transform(t * 100)
}, Xe = {
  test: /* @__PURE__ */ oi("hsl", "hue"),
  parse: /* @__PURE__ */ mc("hue", "saturation", "lightness"),
  transform: ({ hue: t, saturation: e, lightness: n, alpha: r = 1 }) => "hsla(" + Math.round(t) + ", " + re.transform(Fn(e)) + ", " + re.transform(Fn(n)) + ", " + Fn(En.transform(r)) + ")"
}, Q = {
  test: (t) => Ae.test(t) || js.test(t) || Xe.test(t),
  parse: (t) => Ae.test(t) ? Ae.parse(t) : Xe.test(t) ? Xe.parse(t) : js.parse(t),
  transform: (t) => typeof t == "string" ? t : t.hasOwnProperty("red") ? Ae.transform(t) : Xe.transform(t),
  getAnimatableNone: (t) => {
    const e = Q.parse(t);
    return e.alpha = 0, Q.transform(e);
  }
}, od = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function ad(t) {
  return isNaN(t) && typeof t == "string" && (t.match(ii)?.length || 0) + (t.match(od)?.length || 0) > 0;
}
const pc = "number", gc = "color", cd = "var", ld = "var(", xo = "${}", ud = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Nn(t) {
  const e = t.toString(), n = [], r = {
    color: [],
    number: [],
    var: []
  }, s = [];
  let o = 0;
  const a = e.replace(ud, (l) => (Q.test(l) ? (r.color.push(o), s.push(gc), n.push(Q.parse(l))) : l.startsWith(ld) ? (r.var.push(o), s.push(cd), n.push(l)) : (r.number.push(o), s.push(pc), n.push(parseFloat(l))), ++o, xo)).split(xo);
  return { values: n, split: a, indexes: r, types: s };
}
function xc(t) {
  return Nn(t).values;
}
function yc(t) {
  const { split: e, types: n } = Nn(t), r = e.length;
  return (s) => {
    let o = "";
    for (let i = 0; i < r; i++)
      if (o += e[i], s[i] !== void 0) {
        const a = n[i];
        a === pc ? o += Fn(s[i]) : a === gc ? o += Q.transform(s[i]) : o += s[i];
      }
    return o;
  };
}
const dd = (t) => typeof t == "number" ? 0 : Q.test(t) ? Q.getAnimatableNone(t) : t;
function fd(t) {
  const e = xc(t);
  return yc(t)(e.map(dd));
}
const qt = {
  test: ad,
  parse: xc,
  createTransformer: yc,
  getAnimatableNone: fd
};
function is(t, e, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? t + (e - t) * 6 * n : n < 1 / 2 ? e : n < 2 / 3 ? t + (e - t) * (2 / 3 - n) * 6 : t;
}
function hd({ hue: t, saturation: e, lightness: n, alpha: r }) {
  t /= 360, e /= 100, n /= 100;
  let s = 0, o = 0, i = 0;
  if (!e)
    s = o = i = n;
  else {
    const a = n < 0.5 ? n * (1 + e) : n + e - n * e, l = 2 * n - a;
    s = is(l, a, t + 1 / 3), o = is(l, a, t), i = is(l, a, t - 1 / 3);
  }
  return {
    red: Math.round(s * 255),
    green: Math.round(o * 255),
    blue: Math.round(i * 255),
    alpha: r
  };
}
function vr(t, e) {
  return (n) => n > 0 ? e : t;
}
const q = (t, e, n) => t + (e - t) * n, os = (t, e, n) => {
  const r = t * t, s = n * (e * e - r) + r;
  return s < 0 ? 0 : Math.sqrt(s);
}, md = [js, Ae, Xe], pd = (t) => md.find((e) => e.test(t));
function yo(t) {
  const e = pd(t);
  if (ln(!!e, `'${t}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !e)
    return !1;
  let n = e.parse(t);
  return e === Xe && (n = hd(n)), n;
}
const bo = (t, e) => {
  const n = yo(t), r = yo(e);
  if (!n || !r)
    return vr(t, e);
  const s = { ...n };
  return (o) => (s.red = os(n.red, r.red, o), s.green = os(n.green, r.green, o), s.blue = os(n.blue, r.blue, o), s.alpha = q(n.alpha, r.alpha, o), Ae.transform(s));
}, Ps = /* @__PURE__ */ new Set(["none", "hidden"]);
function gd(t, e) {
  return Ps.has(t) ? (n) => n <= 0 ? t : e : (n) => n >= 1 ? e : t;
}
function xd(t, e) {
  return (n) => q(t, e, n);
}
function ai(t) {
  return typeof t == "number" ? xd : typeof t == "string" ? si(t) ? vr : Q.test(t) ? bo : wd : Array.isArray(t) ? bc : typeof t == "object" ? Q.test(t) ? bo : yd : vr;
}
function bc(t, e) {
  const n = [...t], r = n.length, s = t.map((o, i) => ai(o)(o, e[i]));
  return (o) => {
    for (let i = 0; i < r; i++)
      n[i] = s[i](o);
    return n;
  };
}
function yd(t, e) {
  const n = { ...t, ...e }, r = {};
  for (const s in n)
    t[s] !== void 0 && e[s] !== void 0 && (r[s] = ai(t[s])(t[s], e[s]));
  return (s) => {
    for (const o in r)
      n[o] = r[o](s);
    return n;
  };
}
function bd(t, e) {
  const n = [], r = { color: 0, var: 0, number: 0 };
  for (let s = 0; s < e.values.length; s++) {
    const o = e.types[s], i = t.indexes[o][r[o]], a = t.values[i] ?? 0;
    n[s] = a, r[o]++;
  }
  return n;
}
const wd = (t, e) => {
  const n = qt.createTransformer(e), r = Nn(t), s = Nn(e);
  return r.indexes.var.length === s.indexes.var.length && r.indexes.color.length === s.indexes.color.length && r.indexes.number.length >= s.indexes.number.length ? Ps.has(t) && !s.values.length || Ps.has(e) && !r.values.length ? gd(t, e) : _n(bc(bd(r, s), s.values), n) : (ln(!0, `Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), vr(t, e));
};
function wc(t, e, n) {
  return typeof t == "number" && typeof e == "number" && typeof n == "number" ? q(t, e, n) : ai(t)(t, e);
}
const vd = (t) => {
  const e = ({ timestamp: n }) => t(n);
  return {
    start: (n = !0) => Y.update(e, n),
    stop: () => xe(e),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => ft.isProcessing ? ft.timestamp : Tt.now()
  };
}, vc = (t, e, n = 10) => {
  let r = "";
  const s = Math.max(Math.round(e / n), 2);
  for (let o = 0; o < s; o++)
    r += Math.round(t(o / (s - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${r.substring(0, r.length - 2)})`;
}, Tr = 2e4;
function ci(t) {
  let e = 0;
  const n = 50;
  let r = t.next(e);
  for (; !r.done && e < Tr; )
    e += n, r = t.next(e);
  return e >= Tr ? 1 / 0 : e;
}
function Td(t, e = 100, n) {
  const r = n({ ...t, keyframes: [0, e] }), s = Math.min(ci(r), Tr);
  return {
    type: "keyframes",
    ease: (o) => r.next(s * o).value / e,
    duration: /* @__PURE__ */ Bt(s)
  };
}
const jd = 5;
function Tc(t, e, n) {
  const r = Math.max(e - jd, 0);
  return tc(n - t(r), e - r);
}
const X = {
  // Default spring physics
  stiffness: 100,
  damping: 10,
  mass: 1,
  velocity: 0,
  // Default duration/bounce-based options
  duration: 800,
  // in ms
  bounce: 0.3,
  visualDuration: 0.3,
  // in seconds
  // Rest thresholds
  restSpeed: {
    granular: 0.01,
    default: 2
  },
  restDelta: {
    granular: 5e-3,
    default: 0.5
  },
  // Limits
  minDuration: 0.01,
  // in seconds
  maxDuration: 10,
  // in seconds
  minDamping: 0.05,
  maxDamping: 1
}, as = 1e-3;
function Pd({ duration: t = X.duration, bounce: e = X.bounce, velocity: n = X.velocity, mass: r = X.mass }) {
  let s, o;
  ln(t <= /* @__PURE__ */ _t(X.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let i = 1 - e;
  i = se(X.minDamping, X.maxDamping, i), t = se(X.minDuration, X.maxDuration, /* @__PURE__ */ Bt(t)), i < 1 ? (s = (d) => {
    const u = d * i, f = u * t, h = u - n, m = Cs(d, i), p = Math.exp(-f);
    return as - h / m * p;
  }, o = (d) => {
    const f = d * i * t, h = f * n + n, m = Math.pow(i, 2) * Math.pow(d, 2) * t, p = Math.exp(-f), x = Cs(Math.pow(d, 2), i);
    return (-s(d) + as > 0 ? -1 : 1) * ((h - m) * p) / x;
  }) : (s = (d) => {
    const u = Math.exp(-d * t), f = (d - n) * t + 1;
    return -as + u * f;
  }, o = (d) => {
    const u = Math.exp(-d * t), f = (n - d) * (t * t);
    return u * f;
  });
  const a = 5 / t, l = Sd(s, o, a);
  if (t = /* @__PURE__ */ _t(t), isNaN(l))
    return {
      stiffness: X.stiffness,
      damping: X.damping,
      duration: t
    };
  {
    const d = Math.pow(l, 2) * r;
    return {
      stiffness: d,
      damping: i * 2 * Math.sqrt(r * d),
      duration: t
    };
  }
}
const Cd = 12;
function Sd(t, e, n) {
  let r = n;
  for (let s = 1; s < Cd; s++)
    r = r - t(r) / e(r);
  return r;
}
function Cs(t, e) {
  return t * Math.sqrt(1 - e * e);
}
const Id = ["duration", "bounce"], Rd = ["stiffness", "damping", "mass"];
function wo(t, e) {
  return e.some((n) => t[n] !== void 0);
}
function Fd(t) {
  let e = {
    velocity: X.velocity,
    stiffness: X.stiffness,
    damping: X.damping,
    mass: X.mass,
    isResolvedFromDuration: !1,
    ...t
  };
  if (!wo(t, Rd) && wo(t, Id))
    if (e.velocity = 0, t.visualDuration) {
      const n = t.visualDuration, r = 2 * Math.PI / (n * 1.2), s = r * r, o = 2 * se(0.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(s);
      e = {
        ...e,
        mass: X.mass,
        stiffness: s,
        damping: o
      };
    } else {
      const n = Pd({ ...t, velocity: 0 });
      e = {
        ...e,
        ...n,
        mass: X.mass
      }, e.isResolvedFromDuration = !0;
    }
  return e;
}
function jr(t = X.visualDuration, e = X.bounce) {
  const n = typeof t != "object" ? {
    visualDuration: t,
    keyframes: [0, 1],
    bounce: e
  } : t;
  let { restSpeed: r, restDelta: s } = n;
  const o = n.keyframes[0], i = n.keyframes[n.keyframes.length - 1], a = { done: !1, value: o }, { stiffness: l, damping: d, mass: u, duration: f, velocity: h, isResolvedFromDuration: m } = Fd({
    ...n,
    velocity: -/* @__PURE__ */ Bt(n.velocity || 0)
  }), p = h || 0, x = d / (2 * Math.sqrt(l * u)), w = i - o, j = /* @__PURE__ */ Bt(Math.sqrt(l / u)), T = Math.abs(w) < 5;
  r || (r = T ? X.restSpeed.granular : X.restSpeed.default), s || (s = T ? X.restDelta.granular : X.restDelta.default);
  let y;
  if (x < 1) {
    const v = Cs(j, x);
    y = (P) => {
      const D = Math.exp(-x * j * P);
      return i - D * ((p + x * j * w) / v * Math.sin(v * P) + w * Math.cos(v * P));
    };
  } else if (x === 1)
    y = (v) => i - Math.exp(-j * v) * (w + (p + j * w) * v);
  else {
    const v = j * Math.sqrt(x * x - 1);
    y = (P) => {
      const D = Math.exp(-x * j * P), E = Math.min(v * P, 300);
      return i - D * ((p + x * j * w) * Math.sinh(E) + v * w * Math.cosh(E)) / v;
    };
  }
  const R = {
    calculatedDuration: m && f || null,
    next: (v) => {
      const P = y(v);
      if (m)
        a.done = v >= f;
      else {
        let D = v === 0 ? p : 0;
        x < 1 && (D = v === 0 ? /* @__PURE__ */ _t(p) : Tc(y, v, P));
        const E = Math.abs(D) <= r, L = Math.abs(i - P) <= s;
        a.done = E && L;
      }
      return a.value = a.done ? i : P, a;
    },
    toString: () => {
      const v = Math.min(ci(R), Tr), P = vc((D) => R.next(v * D).value, v, 30);
      return v + "ms " + P;
    },
    toTransition: () => {
    }
  };
  return R;
}
jr.applyToOptions = (t) => {
  const e = Td(t, 100, jr);
  return t.ease = e.ease, t.duration = /* @__PURE__ */ _t(e.duration), t.type = "keyframes", t;
};
function Ss({ keyframes: t, velocity: e = 0, power: n = 0.8, timeConstant: r = 325, bounceDamping: s = 10, bounceStiffness: o = 500, modifyTarget: i, min: a, max: l, restDelta: d = 0.5, restSpeed: u }) {
  const f = t[0], h = {
    done: !1,
    value: f
  }, m = (E) => a !== void 0 && E < a || l !== void 0 && E > l, p = (E) => a === void 0 ? l : l === void 0 || Math.abs(a - E) < Math.abs(l - E) ? a : l;
  let x = n * e;
  const w = f + x, j = i === void 0 ? w : i(w);
  j !== w && (x = j - f);
  const T = (E) => -x * Math.exp(-E / r), y = (E) => j + T(E), R = (E) => {
    const L = T(E), G = y(E);
    h.done = Math.abs(L) <= d, h.value = h.done ? j : G;
  };
  let v, P;
  const D = (E) => {
    m(h.value) && (v = E, P = jr({
      keyframes: [h.value, p(h.value)],
      velocity: Tc(y, E, h.value),
      // TODO: This should be passing * 1000
      damping: s,
      stiffness: o,
      restDelta: d,
      restSpeed: u
    }));
  };
  return D(0), {
    calculatedDuration: null,
    next: (E) => {
      let L = !1;
      return !P && v === void 0 && (L = !0, R(E), D(E)), v !== void 0 && E >= v ? P.next(E - v) : (!L && R(E), h);
    }
  };
}
function Ad(t, e, n) {
  const r = [], s = n || ue.mix || wc, o = t.length - 1;
  for (let i = 0; i < o; i++) {
    let a = s(t[i], t[i + 1]);
    if (e) {
      const l = Array.isArray(e) ? e[i] || Wt : e;
      a = _n(l, a);
    }
    r.push(a);
  }
  return r;
}
function Md(t, e, { clamp: n = !0, ease: r, mixer: s } = {}) {
  const o = t.length;
  if (le(o === e.length, "Both input and output ranges must be the same length", "range-length"), o === 1)
    return () => e[0];
  if (o === 2 && e[0] === e[1])
    return () => e[1];
  const i = t[0] === t[1];
  t[0] > t[o - 1] && (t = [...t].reverse(), e = [...e].reverse());
  const a = Ad(e, r, s), l = a.length, d = (u) => {
    if (i && u < t[0])
      return e[0];
    let f = 0;
    if (l > 1)
      for (; f < t.length - 2 && !(u < t[f + 1]); f++)
        ;
    const h = /* @__PURE__ */ kn(t[f], t[f + 1], u);
    return a[f](h);
  };
  return n ? (u) => d(se(t[0], t[o - 1], u)) : d;
}
function kd(t, e) {
  const n = t[t.length - 1];
  for (let r = 1; r <= e; r++) {
    const s = /* @__PURE__ */ kn(0, e, r);
    t.push(q(n, 1, s));
  }
}
function Ed(t) {
  const e = [0];
  return kd(e, t.length - 1), e;
}
function Nd(t, e) {
  return t.map((n) => n * e);
}
function Od(t, e) {
  return t.map(() => e || lc).splice(0, t.length - 1);
}
function qe({ duration: t = 300, keyframes: e, times: n, ease: r = "easeInOut" }) {
  const s = Yu(r) ? r.map(mo) : mo(r), o = {
    done: !1,
    value: e[0]
  }, i = Nd(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    n && n.length === e.length ? n : Ed(e),
    t
  ), a = Md(i, e, {
    ease: Array.isArray(s) ? s : Od(e, s)
  });
  return {
    calculatedDuration: t,
    next: (l) => (o.value = a(l), o.done = l >= t, o)
  };
}
const Dd = (t) => t !== null;
function li(t, { repeat: e, repeatType: n = "loop" }, r, s = 1) {
  const o = t.filter(Dd), a = s < 0 || e && n !== "loop" && e % 2 === 1 ? 0 : o.length - 1;
  return !a || r === void 0 ? o[a] : r;
}
const Vd = {
  decay: Ss,
  inertia: Ss,
  tween: qe,
  keyframes: qe,
  spring: jr
};
function jc(t) {
  typeof t.type == "string" && (t.type = Vd[t.type]);
}
class ui {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((e) => {
      this.resolve = e;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(e, n) {
    return this.finished.then(e, n);
  }
}
const Ld = (t) => t / 100;
class di extends ui {
  constructor(e) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.stop = () => {
      const { motionValue: n } = this.options;
      n && n.updatedAt !== Tt.now() && this.tick(Tt.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
    }, this.options = e, this.initAnimation(), this.play(), e.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: e } = this;
    jc(e);
    const { type: n = qe, repeat: r = 0, repeatDelay: s = 0, repeatType: o, velocity: i = 0 } = e;
    let { keyframes: a } = e;
    const l = n || qe;
    process.env.NODE_ENV !== "production" && l !== qe && le(a.length <= 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${a}`, "spring-two-frames"), l !== qe && typeof a[0] != "number" && (this.mixKeyframes = _n(Ld, wc(a[0], a[1])), a = [0, 100]);
    const d = l({ ...e, keyframes: a });
    o === "mirror" && (this.mirroredGenerator = l({
      ...e,
      keyframes: [...a].reverse(),
      velocity: -i
    })), d.calculatedDuration === null && (d.calculatedDuration = ci(d));
    const { calculatedDuration: u } = d;
    this.calculatedDuration = u, this.resolvedDuration = u + s, this.totalDuration = this.resolvedDuration * (r + 1) - s, this.generator = d;
  }
  updateTime(e) {
    const n = Math.round(e - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = n;
  }
  tick(e, n = !1) {
    const { generator: r, totalDuration: s, mixKeyframes: o, mirroredGenerator: i, resolvedDuration: a, calculatedDuration: l } = this;
    if (this.startTime === null)
      return r.next(0);
    const { delay: d = 0, keyframes: u, repeat: f, repeatType: h, repeatDelay: m, type: p, onUpdate: x, finalKeyframe: w } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - s / this.speed, this.startTime)), n ? this.currentTime = e : this.updateTime(e);
    const j = this.currentTime - d * (this.playbackSpeed >= 0 ? 1 : -1), T = this.playbackSpeed >= 0 ? j < 0 : j > s;
    this.currentTime = Math.max(j, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = s);
    let y = this.currentTime, R = r;
    if (f) {
      const E = Math.min(this.currentTime, s) / a;
      let L = Math.floor(E), G = E % 1;
      !G && E >= 1 && (G = 1), G === 1 && L--, L = Math.min(L, f + 1), L % 2 && (h === "reverse" ? (G = 1 - G, m && (G -= m / a)) : h === "mirror" && (R = i)), y = se(0, 1, G) * a;
    }
    const v = T ? { done: !1, value: u[0] } : R.next(y);
    o && (v.value = o(v.value));
    let { done: P } = v;
    !T && l !== null && (P = this.playbackSpeed >= 0 ? this.currentTime >= s : this.currentTime <= 0);
    const D = this.holdTime === null && (this.state === "finished" || this.state === "running" && P);
    return D && p !== Ss && (v.value = li(u, this.options, w, this.speed)), x && x(v.value), D && this.finish(), v;
  }
  /**
   * Allows the returned animation to be awaited or promise-chained. Currently
   * resolves when the animation finishes at all but in a future update could/should
   * reject if its cancels.
   */
  then(e, n) {
    return this.finished.then(e, n);
  }
  get duration() {
    return /* @__PURE__ */ Bt(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: e = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Bt(e);
  }
  get time() {
    return /* @__PURE__ */ Bt(this.currentTime);
  }
  set time(e) {
    e = /* @__PURE__ */ _t(e), this.currentTime = e, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed), this.driver?.start(!1);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(e) {
    this.updateTime(Tt.now());
    const n = this.playbackSpeed !== e;
    this.playbackSpeed = e, n && (this.time = /* @__PURE__ */ Bt(this.currentTime));
  }
  play() {
    if (this.isStopped)
      return;
    const { driver: e = vd, startTime: n } = this.options;
    this.driver || (this.driver = e((s) => this.tick(s))), this.options.onPlay?.();
    const r = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = r) : this.holdTime !== null ? this.startTime = r - this.holdTime : this.startTime || (this.startTime = n ?? r), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(Tt.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.();
  }
  cancel() {
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.();
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(e) {
    return this.startTime = 0, this.tick(e, !0);
  }
  attachTimeline(e) {
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), e.observe(this);
  }
}
function $d(t) {
  for (let e = 1; e < t.length; e++)
    t[e] ?? (t[e] = t[e - 1]);
}
const Me = (t) => t * 180 / Math.PI, Is = (t) => {
  const e = Me(Math.atan2(t[1], t[0]));
  return Rs(e);
}, Bd = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (t) => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
  rotate: Is,
  rotateZ: Is,
  skewX: (t) => Me(Math.atan(t[1])),
  skewY: (t) => Me(Math.atan(t[2])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[2])) / 2
}, Rs = (t) => (t = t % 360, t < 0 && (t += 360), t), vo = Is, To = (t) => Math.sqrt(t[0] * t[0] + t[1] * t[1]), jo = (t) => Math.sqrt(t[4] * t[4] + t[5] * t[5]), Ud = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: To,
  scaleY: jo,
  scale: (t) => (To(t) + jo(t)) / 2,
  rotateX: (t) => Rs(Me(Math.atan2(t[6], t[5]))),
  rotateY: (t) => Rs(Me(Math.atan2(-t[2], t[0]))),
  rotateZ: vo,
  rotate: vo,
  skewX: (t) => Me(Math.atan(t[4])),
  skewY: (t) => Me(Math.atan(t[1])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[4])) / 2
};
function Fs(t) {
  return t.includes("scale") ? 1 : 0;
}
function As(t, e) {
  if (!t || t === "none")
    return Fs(e);
  const n = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let r, s;
  if (n)
    r = Ud, s = n;
  else {
    const a = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    r = Bd, s = a;
  }
  if (!s)
    return Fs(e);
  const o = r[e], i = s[1].split(",").map(_d);
  return typeof o == "function" ? o(i) : i[o];
}
const Wd = (t, e) => {
  const { transform: n = "none" } = getComputedStyle(t);
  return As(n, e);
};
function _d(t) {
  return parseFloat(t.trim());
}
const dn = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], fn = new Set(dn), Po = (t) => t === un || t === M, Kd = /* @__PURE__ */ new Set(["x", "y", "z"]), zd = dn.filter((t) => !Kd.has(t));
function Hd(t) {
  const e = [];
  return zd.forEach((n) => {
    const r = t.getValue(n);
    r !== void 0 && (e.push([n, r.get()]), r.set(n.startsWith("scale") ? 1 : 0));
  }), e;
}
const pe = {
  // Dimensions
  width: ({ x: t }, { paddingLeft: e = "0", paddingRight: n = "0" }) => t.max - t.min - parseFloat(e) - parseFloat(n),
  height: ({ y: t }, { paddingTop: e = "0", paddingBottom: n = "0" }) => t.max - t.min - parseFloat(e) - parseFloat(n),
  top: (t, { top: e }) => parseFloat(e),
  left: (t, { left: e }) => parseFloat(e),
  bottom: ({ y: t }, { top: e }) => parseFloat(e) + (t.max - t.min),
  right: ({ x: t }, { left: e }) => parseFloat(e) + (t.max - t.min),
  // Transform
  x: (t, { transform: e }) => As(e, "x"),
  y: (t, { transform: e }) => As(e, "y")
};
pe.translateX = pe.x;
pe.translateY = pe.y;
const ke = /* @__PURE__ */ new Set();
let Ms = !1, ks = !1, Es = !1;
function Pc() {
  if (ks) {
    const t = Array.from(ke).filter((r) => r.needsMeasurement), e = new Set(t.map((r) => r.element)), n = /* @__PURE__ */ new Map();
    e.forEach((r) => {
      const s = Hd(r);
      s.length && (n.set(r, s), r.render());
    }), t.forEach((r) => r.measureInitialState()), e.forEach((r) => {
      r.render();
      const s = n.get(r);
      s && s.forEach(([o, i]) => {
        r.getValue(o)?.set(i);
      });
    }), t.forEach((r) => r.measureEndState()), t.forEach((r) => {
      r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY);
    });
  }
  ks = !1, Ms = !1, ke.forEach((t) => t.complete(Es)), ke.clear();
}
function Cc() {
  ke.forEach((t) => {
    t.readKeyframes(), t.needsMeasurement && (ks = !0);
  });
}
function Yd() {
  Es = !0, Cc(), Pc(), Es = !1;
}
class fi {
  constructor(e, n, r, s, o, i = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = n, this.name = r, this.motionValue = s, this.element = o, this.isAsync = i;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (ke.add(this), Ms || (Ms = !0, Y.read(Cc), Y.resolveKeyframes(Pc))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: e, name: n, element: r, motionValue: s } = this;
    if (e[0] === null) {
      const o = s?.get(), i = e[e.length - 1];
      if (o !== void 0)
        e[0] = o;
      else if (r && n) {
        const a = r.readValue(n, i);
        a != null && (e[0] = a);
      }
      e[0] === void 0 && (e[0] = i), s && o === void 0 && s.set(e[0]);
    }
    $d(e);
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete(e = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), ke.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (ke.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const Gd = (t) => t.startsWith("--");
function Xd(t, e, n) {
  Gd(e) ? t.style.setProperty(e, n) : t.style[e] = n;
}
const qd = {};
function Sc(t, e) {
  const n = /* @__PURE__ */ Qa(t);
  return () => qd[e] ?? n();
}
const Zd = /* @__PURE__ */ Sc(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Ic = /* @__PURE__ */ Sc(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), Rn = ([t, e, n, r]) => `cubic-bezier(${t}, ${e}, ${n}, ${r})`, Co = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ Rn([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ Rn([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ Rn([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ Rn([0.33, 1.53, 0.69, 0.99])
};
function Rc(t, e) {
  if (t)
    return typeof t == "function" ? Ic() ? vc(t, e) : "ease-out" : uc(t) ? Rn(t) : Array.isArray(t) ? t.map((n) => Rc(n, e) || Co.easeOut) : Co[t];
}
function Jd(t, e, n, { delay: r = 0, duration: s = 300, repeat: o = 0, repeatType: i = "loop", ease: a = "easeOut", times: l } = {}, d = void 0) {
  const u = {
    [e]: n
  };
  l && (u.offset = l);
  const f = Rc(a, s);
  Array.isArray(f) && (u.easing = f);
  const h = {
    delay: r,
    duration: s,
    easing: Array.isArray(f) ? "linear" : f,
    fill: "both",
    iterations: o + 1,
    direction: i === "reverse" ? "alternate" : "normal"
  };
  return d && (h.pseudoElement = d), t.animate(u, h);
}
function Fc(t) {
  return typeof t == "function" && "applyToOptions" in t;
}
function Qd({ type: t, ...e }) {
  return Fc(t) && Ic() ? t.applyToOptions(e) : (e.duration ?? (e.duration = 300), e.ease ?? (e.ease = "easeOut"), e);
}
class Ac extends ui {
  constructor(e) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !e)
      return;
    const { element: n, name: r, keyframes: s, pseudoElement: o, allowFlatten: i = !1, finalKeyframe: a, onComplete: l } = e;
    this.isPseudoElement = !!o, this.allowFlatten = i, this.options = e, le(typeof e.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const d = Qd(e);
    this.animation = Jd(n, r, s, d, o), d.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !o) {
        const u = li(s, this.options, a, this.speed);
        this.updateMotionValue && this.updateMotionValue(u), Xd(n, r, u), this.animation.cancel();
      }
      l?.(), this.notifyFinished();
    };
  }
  play() {
    this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.finish?.();
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {
    }
  }
  stop() {
    if (this.isStopped)
      return;
    this.isStopped = !0;
    const { state: e } = this;
    e === "idle" || e === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * In this method, we commit styles back to the DOM before cancelling
   * the animation.
   *
   * This is designed to be overridden by NativeAnimationExtended, which
   * will create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to also correctly calculate velocity for any subsequent animation
   * while deferring the commit until the next animation frame.
   */
  commitStyles() {
    const e = this.options?.element;
    !this.isPseudoElement && e?.isConnected && this.animation.commitStyles?.();
  }
  get duration() {
    const e = this.animation.effect?.getComputedTiming?.().duration || 0;
    return /* @__PURE__ */ Bt(Number(e));
  }
  get iterationDuration() {
    const { delay: e = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Bt(e);
  }
  get time() {
    return /* @__PURE__ */ Bt(Number(this.animation.currentTime) || 0);
  }
  set time(e) {
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ _t(e);
  }
  /**
   * The playback speed of the animation.
   * 1 = normal speed, 2 = double speed, 0.5 = half speed.
   */
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(e) {
    e < 0 && (this.finishedTime = null), this.animation.playbackRate = e;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(e) {
    this.manualStartTime = this.animation.startTime = e;
  }
  /**
   * Attaches a timeline to the animation, for instance the `ScrollTimeline`.
   */
  attachTimeline({ timeline: e, rangeStart: n, rangeEnd: r, observe: s }) {
    return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = null, e && Zd() ? (this.animation.timeline = e, n && (this.animation.rangeStart = n), r && (this.animation.rangeEnd = r), Wt) : s(this);
  }
}
const Mc = {
  anticipate: oc,
  backInOut: ic,
  circInOut: cc
};
function tf(t) {
  return t in Mc;
}
function ef(t) {
  typeof t.ease == "string" && tf(t.ease) && (t.ease = Mc[t.ease]);
}
const cs = 10;
class nf extends Ac {
  constructor(e) {
    ef(e), jc(e), super(e), e.startTime !== void 0 && (this.startTime = e.startTime), this.options = e;
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * Rather than read committed styles back out of the DOM, we can
   * create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to calculate velocity for any subsequent animation.
   */
  updateMotionValue(e) {
    const { motionValue: n, onUpdate: r, onComplete: s, element: o, ...i } = this.options;
    if (!n)
      return;
    if (e !== void 0) {
      n.set(e);
      return;
    }
    const a = new di({
      ...i,
      autoplay: !1
    }), l = Math.max(cs, Tt.now() - this.startTime), d = se(0, cs, l - cs);
    n.setWithVelocity(a.sample(Math.max(0, l - d)).value, a.sample(l).value, d), a.stop();
  }
}
const So = (t, e) => e === "zIndex" ? !1 : !!(typeof t == "number" || Array.isArray(t) || typeof t == "string" && // It's animatable if we have a string
(qt.test(t) || t === "0") && // And it contains numbers and/or colors
!t.startsWith("url("));
function rf(t) {
  const e = t[0];
  if (t.length === 1)
    return !0;
  for (let n = 0; n < t.length; n++)
    if (t[n] !== e)
      return !0;
}
function sf(t, e, n, r) {
  const s = t[0];
  if (s === null)
    return !1;
  if (e === "display" || e === "visibility")
    return !0;
  const o = t[t.length - 1], i = So(s, e), a = So(o, e);
  return ln(i === a, `You are trying to animate ${e} from "${s}" to "${o}". "${i ? o : s}" is not an animatable value.`, "value-not-animatable"), !i || !a ? !1 : rf(t) || (n === "spring" || Fc(n)) && r;
}
function Ns(t) {
  t.duration = 0, t.type = "keyframes";
}
const of = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
  // TODO: Could be re-enabled now we have support for linear() easing
  // "background-color"
]), af = /* @__PURE__ */ Qa(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function cf(t) {
  const { motionValue: e, name: n, repeatDelay: r, repeatType: s, damping: o, type: i } = t;
  if (!(e?.owner?.current instanceof HTMLElement))
    return !1;
  const { onUpdate: l, transformTemplate: d } = e.owner.getProps();
  return af() && n && of.has(n) && (n !== "transform" || !d) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !l && !r && s !== "mirror" && o !== 0 && i !== "inertia";
}
const lf = 40;
class uf extends ui {
  constructor({ autoplay: e = !0, delay: n = 0, type: r = "keyframes", repeat: s = 0, repeatDelay: o = 0, repeatType: i = "loop", keyframes: a, name: l, motionValue: d, element: u, ...f }) {
    super(), this.stop = () => {
      this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
    }, this.createdAt = Tt.now();
    const h = {
      autoplay: e,
      delay: n,
      type: r,
      repeat: s,
      repeatDelay: o,
      repeatType: i,
      name: l,
      motionValue: d,
      element: u,
      ...f
    }, m = u?.KeyframeResolver || fi;
    this.keyframeResolver = new m(a, (p, x, w) => this.onKeyframesResolved(p, x, h, !w), l, d, u), this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(e, n, r, s) {
    this.keyframeResolver = void 0;
    const { name: o, type: i, velocity: a, delay: l, isHandoff: d, onUpdate: u } = r;
    this.resolvedAt = Tt.now(), sf(e, o, i, a) || ((ue.instantAnimations || !l) && u?.(li(e, r, n)), e[0] = e[e.length - 1], Ns(r), r.repeat = 0);
    const h = {
      startTime: s ? this.resolvedAt ? this.resolvedAt - this.createdAt > lf ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: n,
      ...r,
      keyframes: e
    }, m = !d && cf(h), p = h.motionValue?.owner?.current, x = m ? new nf({
      ...h,
      element: p
    }) : new di(h);
    x.finished.then(() => {
      this.notifyFinished();
    }).catch(Wt), this.pendingTimeline && (this.stopTimeline = x.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = x;
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(e, n) {
    return this.finished.finally(e).then(() => {
    });
  }
  get animation() {
    return this._animation || (this.keyframeResolver?.resume(), Yd()), this._animation;
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(e) {
    this.animation.time = e;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(e) {
    this.animation.speed = e;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(e) {
    return this._animation ? this.stopTimeline = this.animation.attachTimeline(e) : this.pendingTimeline = e, () => this.stop();
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    this._animation && this.animation.cancel(), this.keyframeResolver?.cancel();
  }
}
function kc(t, e, n, r = 0, s = 1) {
  const o = Array.from(t).sort((d, u) => d.sortNodePosition(u)).indexOf(e), i = t.size, a = (i - 1) * r;
  return typeof n == "function" ? n(o, i) : s === 1 ? o * r : a - o * r;
}
const df = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function ff(t) {
  const e = df.exec(t);
  if (!e)
    return [,];
  const [, n, r, s] = e;
  return [`--${n ?? r}`, s];
}
const hf = 4;
function Ec(t, e, n = 1) {
  le(n <= hf, `Max CSS variable fallback depth detected in property "${t}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [r, s] = ff(t);
  if (!r)
    return;
  const o = window.getComputedStyle(e).getPropertyValue(r);
  if (o) {
    const i = o.trim();
    return qa(i) ? parseFloat(i) : i;
  }
  return si(s) ? Ec(s, e, n + 1) : s;
}
const mf = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, pf = (t) => ({
  type: "spring",
  stiffness: 550,
  damping: t === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), gf = {
  type: "keyframes",
  duration: 0.8
}, xf = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, yf = (t, { keyframes: e }) => e.length > 2 ? gf : fn.has(t) ? t.startsWith("scale") ? pf(e[1]) : mf : xf, bf = (t) => t !== null;
function wf(t, { repeat: e, repeatType: n = "loop" }, r) {
  const s = t.filter(bf), o = e && n !== "loop" && e % 2 === 1 ? 0 : s.length - 1;
  return s[o];
}
function Nc(t, e) {
  if (t?.inherit && e) {
    const { inherit: n, ...r } = t;
    return { ...e, ...r };
  }
  return t;
}
function hi(t, e) {
  const n = t?.[e] ?? t?.default ?? t;
  return n !== t ? Nc(n, t) : n;
}
function vf({ when: t, delay: e, delayChildren: n, staggerChildren: r, staggerDirection: s, repeat: o, repeatType: i, repeatDelay: a, from: l, elapsed: d, ...u }) {
  return !!Object.keys(u).length;
}
const mi = (t, e, n, r = {}, s, o) => (i) => {
  const a = hi(r, t) || {}, l = a.delay || r.delay || 0;
  let { elapsed: d = 0 } = r;
  d = d - /* @__PURE__ */ _t(l);
  const u = {
    keyframes: Array.isArray(n) ? n : [null, n],
    ease: "easeOut",
    velocity: e.getVelocity(),
    ...a,
    delay: -d,
    onUpdate: (h) => {
      e.set(h), a.onUpdate && a.onUpdate(h);
    },
    onComplete: () => {
      i(), a.onComplete && a.onComplete();
    },
    name: t,
    motionValue: e,
    element: o ? void 0 : s
  };
  vf(a) || Object.assign(u, yf(t, u)), u.duration && (u.duration = /* @__PURE__ */ _t(u.duration)), u.repeatDelay && (u.repeatDelay = /* @__PURE__ */ _t(u.repeatDelay)), u.from !== void 0 && (u.keyframes[0] = u.from);
  let f = !1;
  if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (Ns(u), u.delay === 0 && (f = !0)), (ue.instantAnimations || ue.skipAnimations || s?.shouldSkipAnimations) && (f = !0, Ns(u), u.delay = 0), u.allowFlatten = !a.type && !a.ease, f && !o && e.get() !== void 0) {
    const h = wf(u.keyframes, a);
    if (h !== void 0) {
      Y.update(() => {
        u.onUpdate(h), u.onComplete();
      });
      return;
    }
  }
  return a.isSync ? new di(u) : new uf(u);
};
function Io(t) {
  const e = [{}, {}];
  return t?.values.forEach((n, r) => {
    e[0][r] = n.get(), e[1][r] = n.getVelocity();
  }), e;
}
function pi(t, e, n, r) {
  if (typeof e == "function") {
    const [s, o] = Io(r);
    e = e(n !== void 0 ? n : t.custom, s, o);
  }
  if (typeof e == "string" && (e = t.variants && t.variants[e]), typeof e == "function") {
    const [s, o] = Io(r);
    e = e(n !== void 0 ? n : t.custom, s, o);
  }
  return e;
}
function en(t, e, n) {
  const r = t.getProps();
  return pi(r, e, n !== void 0 ? n : r.custom, t);
}
const Oc = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...dn
]), Ro = 30, Tf = (t) => !isNaN(parseFloat(t));
class jf {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(e, n = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (r) => {
      const s = Tt.now();
      if (this.updatedAt !== s && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(r), this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents))
        for (const o of this.dependents)
          o.dirty();
    }, this.hasAnimated = !1, this.setCurrent(e), this.owner = n.owner;
  }
  setCurrent(e) {
    this.current = e, this.updatedAt = Tt.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = Tf(this.current));
  }
  setPrevFrameValue(e = this.current) {
    this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(e) {
    return process.env.NODE_ENV !== "production" && ei(!1, 'value.onChange(callback) is deprecated. Switch to value.on("change", callback).'), this.on("change", e);
  }
  on(e, n) {
    this.events[e] || (this.events[e] = new ti());
    const r = this.events[e].add(n);
    return e === "change" ? () => {
      r(), Y.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : r;
  }
  clearListeners() {
    for (const e in this.events)
      this.events[e].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(e, n) {
    this.passiveEffect = e, this.stopPassiveEffect = n;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(e) {
    this.passiveEffect ? this.passiveEffect(e, this.updateAndNotify) : this.updateAndNotify(e);
  }
  setWithVelocity(e, n, r) {
    this.set(n), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - r;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(e, n = !0) {
    this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, n && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    this.events.change?.notify(this.current);
  }
  addDependent(e) {
    this.dependents || (this.dependents = /* @__PURE__ */ new Set()), this.dependents.add(e);
  }
  removeDependent(e) {
    this.dependents && this.dependents.delete(e);
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const e = Tt.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > Ro)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, Ro);
    return tc(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   */
  start(e) {
    return this.stop(), new Promise((n) => {
      this.hasAnimated = !0, this.animation = e(n), this.events.animationStart && this.events.animationStart.notify();
    }).then(() => {
      this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
    });
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function nn(t, e) {
  return new jf(t, e);
}
const Os = (t) => Array.isArray(t);
function Pf(t, e, n) {
  t.hasValue(e) ? t.getValue(e).set(n) : t.addValue(e, nn(n));
}
function Cf(t) {
  return Os(t) ? t[t.length - 1] || 0 : t;
}
function Sf(t, e) {
  const n = en(t, e);
  let { transitionEnd: r = {}, transition: s = {}, ...o } = n || {};
  o = { ...o, ...r };
  for (const i in o) {
    const a = Cf(o[i]);
    Pf(t, i, a);
  }
}
const xt = (t) => !!(t && t.getVelocity);
function If(t) {
  return !!(xt(t) && t.add);
}
function Ds(t, e) {
  const n = t.getValue("willChange");
  if (If(n))
    return n.add(e);
  if (!n && ue.WillChange) {
    const r = new ue.WillChange("auto");
    t.addValue("willChange", r), r.add(e);
  }
}
function gi(t) {
  return t.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
const Rf = "framerAppearId", Dc = "data-" + gi(Rf);
function Vc(t) {
  return t.props[Dc];
}
function Ff({ protectedKeys: t, needsAnimating: e }, n) {
  const r = t.hasOwnProperty(n) && e[n] !== !0;
  return e[n] = !1, r;
}
function Lc(t, e, { delay: n = 0, transitionOverride: r, type: s } = {}) {
  let { transition: o, transitionEnd: i, ...a } = e;
  const l = t.getDefaultTransition();
  o = o ? Nc(o, l) : l;
  const d = o?.reduceMotion;
  r && (o = r);
  const u = [], f = s && t.animationState && t.animationState.getState()[s];
  for (const h in a) {
    const m = t.getValue(h, t.latestValues[h] ?? null), p = a[h];
    if (p === void 0 || f && Ff(f, h))
      continue;
    const x = {
      delay: n,
      ...hi(o || {}, h)
    }, w = m.get();
    if (w !== void 0 && !m.isAnimating && !Array.isArray(p) && p === w && !x.velocity)
      continue;
    let j = !1;
    if (window.MotionHandoffAnimation) {
      const R = Vc(t);
      if (R) {
        const v = window.MotionHandoffAnimation(R, h, Y);
        v !== null && (x.startTime = v, j = !0);
      }
    }
    Ds(t, h);
    const T = d ?? t.shouldReduceMotion;
    m.start(mi(h, m, p, T && Oc.has(h) ? { type: !1 } : x, t, j));
    const y = m.animation;
    y && u.push(y);
  }
  if (i) {
    const h = () => Y.update(() => {
      i && Sf(t, i);
    });
    u.length ? Promise.all(u).then(h) : h();
  }
  return u;
}
function Vs(t, e, n = {}) {
  const r = en(t, e, n.type === "exit" ? t.presenceContext?.custom : void 0);
  let { transition: s = t.getDefaultTransition() || {} } = r || {};
  n.transitionOverride && (s = n.transitionOverride);
  const o = r ? () => Promise.all(Lc(t, r, n)) : () => Promise.resolve(), i = t.variantChildren && t.variantChildren.size ? (l = 0) => {
    const { delayChildren: d = 0, staggerChildren: u, staggerDirection: f } = s;
    return Af(t, e, l, d, u, f, n);
  } : () => Promise.resolve(), { when: a } = s;
  if (a) {
    const [l, d] = a === "beforeChildren" ? [o, i] : [i, o];
    return l().then(() => d());
  } else
    return Promise.all([o(), i(n.delay)]);
}
function Af(t, e, n = 0, r = 0, s = 0, o = 1, i) {
  const a = [];
  for (const l of t.variantChildren)
    l.notify("AnimationStart", e), a.push(Vs(l, e, {
      ...i,
      delay: n + (typeof r == "function" ? 0 : r) + kc(t.variantChildren, l, r, s, o)
    }).then(() => l.notify("AnimationComplete", e)));
  return Promise.all(a);
}
function Mf(t, e, n = {}) {
  t.notify("AnimationStart", e);
  let r;
  if (Array.isArray(e)) {
    const s = e.map((o) => Vs(t, o, n));
    r = Promise.all(s);
  } else if (typeof e == "string")
    r = Vs(t, e, n);
  else {
    const s = typeof e == "function" ? en(t, e, n.custom) : e;
    r = Promise.all(Lc(t, s, n));
  }
  return r.then(() => {
    t.notify("AnimationComplete", e);
  });
}
const kf = {
  test: (t) => t === "auto",
  parse: (t) => t
}, $c = (t) => (e) => e.test(t), Bc = [un, M, re, me, id, sd, kf], Fo = (t) => Bc.find($c(t));
function Ef(t) {
  return typeof t == "number" ? t === 0 : t !== null ? t === "none" || t === "0" || Ja(t) : !0;
}
const Nf = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function Of(t) {
  const [e, n] = t.slice(0, -1).split("(");
  if (e === "drop-shadow")
    return t;
  const [r] = n.match(ii) || [];
  if (!r)
    return t;
  const s = n.replace(r, "");
  let o = Nf.has(e) ? 1 : 0;
  return r !== n && (o *= 100), e + "(" + o + s + ")";
}
const Df = /\b([a-z-]*)\(.*?\)/gu, Ls = {
  ...qt,
  getAnimatableNone: (t) => {
    const e = t.match(Df);
    return e ? e.map(Of).join(" ") : t;
  }
}, $s = {
  ...qt,
  getAnimatableNone: (t) => {
    const e = qt.parse(t);
    return qt.createTransformer(t)(e.map((r) => typeof r == "number" ? 0 : typeof r == "object" ? { ...r, alpha: 1 } : r));
  }
}, Ao = {
  ...un,
  transform: Math.round
}, Vf = {
  rotate: me,
  rotateX: me,
  rotateY: me,
  rotateZ: me,
  scale: ar,
  scaleX: ar,
  scaleY: ar,
  scaleZ: ar,
  skew: me,
  skewX: me,
  skewY: me,
  distance: M,
  translateX: M,
  translateY: M,
  translateZ: M,
  x: M,
  y: M,
  z: M,
  perspective: M,
  transformPerspective: M,
  opacity: En,
  originX: go,
  originY: go,
  originZ: M
}, xi = {
  // Border props
  borderWidth: M,
  borderTopWidth: M,
  borderRightWidth: M,
  borderBottomWidth: M,
  borderLeftWidth: M,
  borderRadius: M,
  borderTopLeftRadius: M,
  borderTopRightRadius: M,
  borderBottomRightRadius: M,
  borderBottomLeftRadius: M,
  // Positioning props
  width: M,
  maxWidth: M,
  height: M,
  maxHeight: M,
  top: M,
  right: M,
  bottom: M,
  left: M,
  inset: M,
  insetBlock: M,
  insetBlockStart: M,
  insetBlockEnd: M,
  insetInline: M,
  insetInlineStart: M,
  insetInlineEnd: M,
  // Spacing props
  padding: M,
  paddingTop: M,
  paddingRight: M,
  paddingBottom: M,
  paddingLeft: M,
  paddingBlock: M,
  paddingBlockStart: M,
  paddingBlockEnd: M,
  paddingInline: M,
  paddingInlineStart: M,
  paddingInlineEnd: M,
  margin: M,
  marginTop: M,
  marginRight: M,
  marginBottom: M,
  marginLeft: M,
  marginBlock: M,
  marginBlockStart: M,
  marginBlockEnd: M,
  marginInline: M,
  marginInlineStart: M,
  marginInlineEnd: M,
  // Typography
  fontSize: M,
  // Misc
  backgroundPositionX: M,
  backgroundPositionY: M,
  ...Vf,
  zIndex: Ao,
  // SVG
  fillOpacity: En,
  strokeOpacity: En,
  numOctaves: Ao
}, Lf = {
  ...xi,
  // Color props
  color: Q,
  backgroundColor: Q,
  outlineColor: Q,
  fill: Q,
  stroke: Q,
  // Border props
  borderColor: Q,
  borderTopColor: Q,
  borderRightColor: Q,
  borderBottomColor: Q,
  borderLeftColor: Q,
  filter: Ls,
  WebkitFilter: Ls,
  mask: $s,
  WebkitMask: $s
}, Uc = (t) => Lf[t], $f = /* @__PURE__ */ new Set([Ls, $s]);
function Wc(t, e) {
  let n = Uc(t);
  return $f.has(n) || (n = qt), n.getAnimatableNone ? n.getAnimatableNone(e) : void 0;
}
const Bf = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function Uf(t, e, n) {
  let r = 0, s;
  for (; r < t.length && !s; ) {
    const o = t[r];
    typeof o == "string" && !Bf.has(o) && Nn(o).values.length && (s = t[r]), r++;
  }
  if (s && n)
    for (const o of e)
      t[o] = Wc(n, s);
}
class Wf extends fi {
  constructor(e, n, r, s, o) {
    super(e, n, r, s, o, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: e, element: n, name: r } = this;
    if (!n || !n.current)
      return;
    super.readKeyframes();
    for (let u = 0; u < e.length; u++) {
      let f = e[u];
      if (typeof f == "string" && (f = f.trim(), si(f))) {
        const h = Ec(f, n.current);
        h !== void 0 && (e[u] = h), u === e.length - 1 && (this.finalKeyframe = f);
      }
    }
    if (this.resolveNoneKeyframes(), !Oc.has(r) || e.length !== 2)
      return;
    const [s, o] = e, i = Fo(s), a = Fo(o), l = po(s), d = po(o);
    if (l !== d && pe[r]) {
      this.needsMeasurement = !0;
      return;
    }
    if (i !== a)
      if (Po(i) && Po(a))
        for (let u = 0; u < e.length; u++) {
          const f = e[u];
          typeof f == "string" && (e[u] = parseFloat(f));
        }
      else pe[r] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: e, name: n } = this, r = [];
    for (let s = 0; s < e.length; s++)
      (e[s] === null || Ef(e[s])) && r.push(s);
    r.length && Uf(e, r, n);
  }
  measureInitialState() {
    const { element: e, unresolvedKeyframes: n, name: r } = this;
    if (!e || !e.current)
      return;
    r === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = pe[r](e.measureViewportBox(), window.getComputedStyle(e.current)), n[0] = this.measuredOrigin;
    const s = n[n.length - 1];
    s !== void 0 && e.getValue(r, s).jump(s, !1);
  }
  measureEndState() {
    const { element: e, name: n, unresolvedKeyframes: r } = this;
    if (!e || !e.current)
      return;
    const s = e.getValue(n);
    s && s.jump(this.measuredOrigin, !1);
    const o = r.length - 1, i = r[o];
    r[o] = pe[n](e.measureViewportBox(), window.getComputedStyle(e.current)), i !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = i), this.removedTransforms?.length && this.removedTransforms.forEach(([a, l]) => {
      e.getValue(a).set(l);
    }), this.resolveNoneKeyframes();
  }
}
const _f = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
  // TODO: Can be accelerated but currently disabled until https://issues.chromium.org/issues/41491098 is resolved
  // or until we implement support for linear() easing.
  // "background-color"
]);
function _c(t, e, n) {
  if (t == null)
    return [];
  if (t instanceof EventTarget)
    return [t];
  if (typeof t == "string") {
    let r = document;
    const s = n?.[t] ?? r.querySelectorAll(t);
    return s ? Array.from(s) : [];
  }
  return Array.from(t).filter((r) => r != null);
}
const Kc = (t, e) => e && typeof t == "number" ? e.transform(t) : t;
function Kf(t) {
  return Za(t) && "offsetHeight" in t;
}
const { schedule: yi } = /* @__PURE__ */ dc(queueMicrotask, !1), Xt = {
  x: !1,
  y: !1
};
function zc() {
  return Xt.x || Xt.y;
}
function zf(t) {
  return t === "x" || t === "y" ? Xt[t] ? null : (Xt[t] = !0, () => {
    Xt[t] = !1;
  }) : Xt.x || Xt.y ? null : (Xt.x = Xt.y = !0, () => {
    Xt.x = Xt.y = !1;
  });
}
function Hc(t, e) {
  const n = _c(t), r = new AbortController(), s = {
    passive: !0,
    ...e,
    signal: r.signal
  };
  return [n, s, () => r.abort()];
}
function Hf(t) {
  return !(t.pointerType === "touch" || zc());
}
function Yf(t, e, n = {}) {
  const [r, s, o] = Hc(t, n);
  return r.forEach((i) => {
    let a = !1, l = !1, d;
    const u = () => {
      i.removeEventListener("pointerleave", p);
    }, f = (w) => {
      d && (d(w), d = void 0), u();
    }, h = (w) => {
      a = !1, window.removeEventListener("pointerup", h), window.removeEventListener("pointercancel", h), l && (l = !1, f(w));
    }, m = () => {
      a = !0, window.addEventListener("pointerup", h, s), window.addEventListener("pointercancel", h, s);
    }, p = (w) => {
      if (w.pointerType !== "touch") {
        if (a) {
          l = !0;
          return;
        }
        f(w);
      }
    }, x = (w) => {
      if (!Hf(w))
        return;
      l = !1;
      const j = e(i, w);
      typeof j == "function" && (d = j, i.addEventListener("pointerleave", p, s));
    };
    i.addEventListener("pointerenter", x, s), i.addEventListener("pointerdown", m, s);
  }), o;
}
const Yc = (t, e) => e ? t === e ? !0 : Yc(t, e.parentElement) : !1, bi = (t) => t.pointerType === "mouse" ? typeof t.button != "number" || t.button <= 0 : t.isPrimary !== !1, Gf = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function Xf(t) {
  return Gf.has(t.tagName) || t.isContentEditable === !0;
}
const qf = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function Zf(t) {
  return qf.has(t.tagName) || t.isContentEditable === !0;
}
const fr = /* @__PURE__ */ new WeakSet();
function Mo(t) {
  return (e) => {
    e.key === "Enter" && t(e);
  };
}
function ls(t, e) {
  t.dispatchEvent(new PointerEvent("pointer" + e, { isPrimary: !0, bubbles: !0 }));
}
const Jf = (t, e) => {
  const n = t.currentTarget;
  if (!n)
    return;
  const r = Mo(() => {
    if (fr.has(n))
      return;
    ls(n, "down");
    const s = Mo(() => {
      ls(n, "up");
    }), o = () => ls(n, "cancel");
    n.addEventListener("keyup", s, e), n.addEventListener("blur", o, e);
  });
  n.addEventListener("keydown", r, e), n.addEventListener("blur", () => n.removeEventListener("keydown", r), e);
};
function ko(t) {
  return bi(t) && !zc();
}
const Eo = /* @__PURE__ */ new WeakSet();
function Qf(t, e, n = {}) {
  const [r, s, o] = Hc(t, n), i = (a) => {
    const l = a.currentTarget;
    if (!ko(a) || Eo.has(a))
      return;
    fr.add(l), n.stopPropagation && Eo.add(a);
    const d = e(l, a), u = (m, p) => {
      window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", h), fr.has(l) && fr.delete(l), ko(m) && typeof d == "function" && d(m, { success: p });
    }, f = (m) => {
      u(m, l === window || l === document || n.useGlobalTarget || Yc(l, m.target));
    }, h = (m) => {
      u(m, !1);
    };
    window.addEventListener("pointerup", f, s), window.addEventListener("pointercancel", h, s);
  };
  return r.forEach((a) => {
    (n.useGlobalTarget ? window : a).addEventListener("pointerdown", i, s), Kf(a) && (a.addEventListener("focus", (d) => Jf(d, s)), !Xf(a) && !a.hasAttribute("tabindex") && (a.tabIndex = 0));
  }), o;
}
function wi(t) {
  return Za(t) && "ownerSVGElement" in t;
}
const hr = /* @__PURE__ */ new WeakMap();
let mr;
const Gc = (t, e, n) => (r, s) => s && s[0] ? s[0][t + "Size"] : wi(r) && "getBBox" in r ? r.getBBox()[e] : r[n], th = /* @__PURE__ */ Gc("inline", "width", "offsetWidth"), eh = /* @__PURE__ */ Gc("block", "height", "offsetHeight");
function nh({ target: t, borderBoxSize: e }) {
  hr.get(t)?.forEach((n) => {
    n(t, {
      get width() {
        return th(t, e);
      },
      get height() {
        return eh(t, e);
      }
    });
  });
}
function rh(t) {
  t.forEach(nh);
}
function sh() {
  typeof ResizeObserver > "u" || (mr = new ResizeObserver(rh));
}
function ih(t, e) {
  mr || sh();
  const n = _c(t);
  return n.forEach((r) => {
    let s = hr.get(r);
    s || (s = /* @__PURE__ */ new Set(), hr.set(r, s)), s.add(e), mr?.observe(r);
  }), () => {
    n.forEach((r) => {
      const s = hr.get(r);
      s?.delete(e), s?.size || mr?.unobserve(r);
    });
  };
}
const pr = /* @__PURE__ */ new Set();
let Ze;
function oh() {
  Ze = () => {
    const t = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    pr.forEach((e) => e(t));
  }, window.addEventListener("resize", Ze);
}
function ah(t) {
  return pr.add(t), Ze || oh(), () => {
    pr.delete(t), !pr.size && typeof Ze == "function" && (window.removeEventListener("resize", Ze), Ze = void 0);
  };
}
function No(t, e) {
  return typeof t == "function" ? ah(t) : ih(t, e);
}
function ch(t) {
  return wi(t) && t.tagName === "svg";
}
const lh = [...Bc, Q, qt], uh = (t) => lh.find($c(t)), Oo = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Je = () => ({
  x: Oo(),
  y: Oo()
}), Do = () => ({ min: 0, max: 0 }), ot = () => ({
  x: Do(),
  y: Do()
}), dh = /* @__PURE__ */ new WeakMap();
function Er(t) {
  return t !== null && typeof t == "object" && typeof t.start == "function";
}
function On(t) {
  return typeof t == "string" || Array.isArray(t);
}
const vi = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], Ti = ["initial", ...vi];
function Nr(t) {
  return Er(t.animate) || Ti.some((e) => On(t[e]));
}
function Xc(t) {
  return !!(Nr(t) || t.variants);
}
function fh(t, e, n) {
  for (const r in e) {
    const s = e[r], o = n[r];
    if (xt(s))
      t.addValue(r, s);
    else if (xt(o))
      t.addValue(r, nn(s, { owner: t }));
    else if (o !== s)
      if (t.hasValue(r)) {
        const i = t.getValue(r);
        i.liveStyle === !0 ? i.jump(s) : i.hasAnimated || i.set(s);
      } else {
        const i = t.getStaticValue(r);
        t.addValue(r, nn(i !== void 0 ? i : s, { owner: t }));
      }
  }
  for (const r in n)
    e[r] === void 0 && t.removeValue(r);
  return e;
}
const Bs = { current: null }, qc = { current: !1 }, hh = typeof window < "u";
function mh() {
  if (qc.current = !0, !!hh)
    if (window.matchMedia) {
      const t = window.matchMedia("(prefers-reduced-motion)"), e = () => Bs.current = t.matches;
      t.addEventListener("change", e), e();
    } else
      Bs.current = !1;
}
const Vo = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let Pr = {};
function Zc(t) {
  Pr = t;
}
function ph() {
  return Pr;
}
class gh {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(e, n, r) {
    return {};
  }
  constructor({ parent: e, props: n, presenceContext: r, reducedMotionConfig: s, skipAnimations: o, blockInitialAnimation: i, visualState: a }, l = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = fi, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const m = Tt.now();
      this.renderScheduledAt < m && (this.renderScheduledAt = m, Y.render(this.render, !1, !0));
    };
    const { latestValues: d, renderState: u } = a;
    this.latestValues = d, this.baseTarget = { ...d }, this.initialValues = n.initial ? { ...d } : {}, this.renderState = u, this.parent = e, this.props = n, this.presenceContext = r, this.depth = e ? e.depth + 1 : 0, this.reducedMotionConfig = s, this.skipAnimationsConfig = o, this.options = l, this.blockInitialAnimation = !!i, this.isControllingVariants = Nr(n), this.isVariantNode = Xc(n), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(e && e.current);
    const { willChange: f, ...h } = this.scrapeMotionValuesFromProps(n, {}, this);
    for (const m in h) {
      const p = h[m];
      d[m] !== void 0 && xt(p) && p.set(d[m]);
    }
  }
  mount(e) {
    if (this.hasBeenMounted)
      for (const n in this.initialValues)
        this.values.get(n)?.jump(this.initialValues[n]), this.latestValues[n] = this.initialValues[n];
    this.current = e, dh.set(e, this), this.projection && !this.projection.instance && this.projection.mount(e), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((n, r) => this.bindToMotionValue(r, n)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (qc.current || mh(), this.shouldReduceMotion = Bs.current), process.env.NODE_ENV !== "production" && ei(this.shouldReduceMotion !== !0, "You have Reduced Motion enabled on your device. Animations may not appear as expected.", "reduced-motion-disabled"), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    this.projection && this.projection.unmount(), xe(this.notifyUpdate), xe(this.render), this.valueSubscriptions.forEach((e) => e()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
    for (const e in this.events)
      this.events[e].clear();
    for (const e in this.features) {
      const n = this.features[e];
      n && (n.unmount(), n.isMounted = !1);
    }
    this.current = null;
  }
  addChild(e) {
    this.children.add(e), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(e);
  }
  removeChild(e) {
    this.children.delete(e), this.enteringChildren && this.enteringChildren.delete(e);
  }
  bindToMotionValue(e, n) {
    if (this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)(), n.accelerate && _f.has(e) && this.current instanceof HTMLElement) {
      const { factory: i, keyframes: a, times: l, ease: d, duration: u } = n.accelerate, f = new Ac({
        element: this.current,
        name: e,
        keyframes: a,
        times: l,
        ease: d,
        duration: /* @__PURE__ */ _t(u)
      }), h = i(f);
      this.valueSubscriptions.set(e, () => {
        h(), f.cancel();
      });
      return;
    }
    const r = fn.has(e);
    r && this.onBindTransform && this.onBindTransform();
    const s = n.on("change", (i) => {
      this.latestValues[e] = i, this.props.onUpdate && Y.preRender(this.notifyUpdate), r && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
    });
    let o;
    typeof window < "u" && window.MotionCheckAppearSync && (o = window.MotionCheckAppearSync(this, e, n)), this.valueSubscriptions.set(e, () => {
      s(), o && o(), n.owner && n.stop();
    });
  }
  sortNodePosition(e) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== e.type ? 0 : this.sortInstanceNodePosition(this.current, e.current);
  }
  updateFeatures() {
    let e = "animation";
    for (e in Pr) {
      const n = Pr[e];
      if (!n)
        continue;
      const { isEnabled: r, Feature: s } = n;
      if (!this.features[e] && s && r(this.props) && (this.features[e] = new s(this)), this.features[e]) {
        const o = this.features[e];
        o.isMounted ? o.update() : (o.mount(), o.isMounted = !0);
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  /**
   * Measure the current viewport box with or without transforms.
   * Only measures axis-aligned boxes, rotate and skew must be manually
   * removed with a re-render to work.
   */
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : ot();
  }
  getStaticValue(e) {
    return this.latestValues[e];
  }
  setStaticValue(e, n) {
    this.latestValues[e] = n;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(e, n) {
    (e.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = e, this.prevPresenceContext = this.presenceContext, this.presenceContext = n;
    for (let r = 0; r < Vo.length; r++) {
      const s = Vo[r];
      this.propEventSubscriptions[s] && (this.propEventSubscriptions[s](), delete this.propEventSubscriptions[s]);
      const o = "on" + s, i = e[o];
      i && (this.propEventSubscriptions[s] = this.on(s, i));
    }
    this.prevMotionValues = fh(this, this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(e) {
    return this.props.variants ? this.props.variants[e] : void 0;
  }
  /**
   * Returns the defined default transition on this component.
   */
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
  }
  /**
   * Add a child visual element to our set of children.
   */
  addVariantChild(e) {
    const n = this.getClosestVariantNode();
    if (n)
      return n.variantChildren && n.variantChildren.add(e), () => n.variantChildren.delete(e);
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(e, n) {
    const r = this.values.get(e);
    n !== r && (r && this.removeValue(e), this.bindToMotionValue(e, n), this.values.set(e, n), this.latestValues[e] = n.get());
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(e) {
    this.values.delete(e);
    const n = this.valueSubscriptions.get(e);
    n && (n(), this.valueSubscriptions.delete(e)), delete this.latestValues[e], this.removeValueFromRenderState(e, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(e) {
    return this.values.has(e);
  }
  getValue(e, n) {
    if (this.props.values && this.props.values[e])
      return this.props.values[e];
    let r = this.values.get(e);
    return r === void 0 && n !== void 0 && (r = nn(n === null ? void 0 : n, { owner: this }), this.addValue(e, r)), r;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(e, n) {
    let r = this.latestValues[e] !== void 0 || !this.current ? this.latestValues[e] : this.getBaseTargetFromProps(this.props, e) ?? this.readValueFromInstance(this.current, e, this.options);
    return r != null && (typeof r == "string" && (qa(r) || Ja(r)) ? r = parseFloat(r) : !uh(r) && qt.test(n) && (r = Wc(e, n)), this.setBaseTarget(e, xt(r) ? r.get() : r)), xt(r) ? r.get() : r;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(e, n) {
    this.baseTarget[e] = n;
  }
  /**
   * Find the base target for a value thats been removed from all animation
   * props.
   */
  getBaseTarget(e) {
    const { initial: n } = this.props;
    let r;
    if (typeof n == "string" || typeof n == "object") {
      const o = pi(this.props, n, this.presenceContext?.custom);
      o && (r = o[e]);
    }
    if (n && r !== void 0)
      return r;
    const s = this.getBaseTargetFromProps(this.props, e);
    return s !== void 0 && !xt(s) ? s : this.initialValues[e] !== void 0 && r === void 0 ? void 0 : this.baseTarget[e];
  }
  on(e, n) {
    return this.events[e] || (this.events[e] = new ti()), this.events[e].add(n);
  }
  notify(e, ...n) {
    this.events[e] && this.events[e].notify(...n);
  }
  scheduleRenderMicrotask() {
    yi.render(this.render);
  }
}
class Jc extends gh {
  constructor() {
    super(...arguments), this.KeyframeResolver = Wf;
  }
  sortInstanceNodePosition(e, n) {
    return e.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(e, n) {
    const r = e.style;
    return r ? r[n] : void 0;
  }
  removeValueFromRenderState(e, { vars: n, style: r }) {
    delete n[e], delete r[e];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: e } = this.props;
    xt(e) && (this.childSubscription = e.on("change", (n) => {
      this.current && (this.current.textContent = `${n}`);
    }));
  }
}
class ye {
  constructor(e) {
    this.isMounted = !1, this.node = e;
  }
  update() {
  }
}
function Qc({ top: t, left: e, right: n, bottom: r }) {
  return {
    x: { min: e, max: n },
    y: { min: t, max: r }
  };
}
function xh({ x: t, y: e }) {
  return { top: e.min, right: t.max, bottom: e.max, left: t.min };
}
function yh(t, e) {
  if (!e)
    return t;
  const n = e({ x: t.left, y: t.top }), r = e({ x: t.right, y: t.bottom });
  return {
    top: n.y,
    left: n.x,
    bottom: r.y,
    right: r.x
  };
}
function us(t) {
  return t === void 0 || t === 1;
}
function Us({ scale: t, scaleX: e, scaleY: n }) {
  return !us(t) || !us(e) || !us(n);
}
function Fe(t) {
  return Us(t) || tl(t) || t.z || t.rotate || t.rotateX || t.rotateY || t.skewX || t.skewY;
}
function tl(t) {
  return Lo(t.x) || Lo(t.y);
}
function Lo(t) {
  return t && t !== "0%";
}
function Cr(t, e, n) {
  const r = t - n, s = e * r;
  return n + s;
}
function $o(t, e, n, r, s) {
  return s !== void 0 && (t = Cr(t, s, r)), Cr(t, n, r) + e;
}
function Ws(t, e = 0, n = 1, r, s) {
  t.min = $o(t.min, e, n, r, s), t.max = $o(t.max, e, n, r, s);
}
function el(t, { x: e, y: n }) {
  Ws(t.x, e.translate, e.scale, e.originPoint), Ws(t.y, n.translate, n.scale, n.originPoint);
}
const Bo = 0.999999999999, Uo = 1.0000000000001;
function bh(t, e, n, r = !1) {
  const s = n.length;
  if (!s)
    return;
  e.x = e.y = 1;
  let o, i;
  for (let a = 0; a < s; a++) {
    o = n[a], i = o.projectionDelta;
    const { visualElement: l } = o.options;
    l && l.props.style && l.props.style.display === "contents" || (r && o.options.layoutScroll && o.scroll && o !== o.root && tn(t, {
      x: -o.scroll.offset.x,
      y: -o.scroll.offset.y
    }), i && (e.x *= i.x.scale, e.y *= i.y.scale, el(t, i)), r && Fe(o.latestValues) && tn(t, o.latestValues));
  }
  e.x < Uo && e.x > Bo && (e.x = 1), e.y < Uo && e.y > Bo && (e.y = 1);
}
function Qe(t, e) {
  t.min = t.min + e, t.max = t.max + e;
}
function Wo(t, e, n, r, s = 0.5) {
  const o = q(t.min, t.max, s);
  Ws(t, e, n, o, r);
}
function _o(t, e) {
  return typeof t == "string" ? parseFloat(t) / 100 * (e.max - e.min) : t;
}
function tn(t, e) {
  Wo(t.x, _o(e.x, t.x), e.scaleX, e.scale, e.originX), Wo(t.y, _o(e.y, t.y), e.scaleY, e.scale, e.originY);
}
function nl(t, e) {
  return Qc(yh(t.getBoundingClientRect(), e));
}
function wh(t, e, n) {
  const r = nl(t, n), { scroll: s } = e;
  return s && (Qe(r.x, s.offset.x), Qe(r.y, s.offset.y)), r;
}
const vh = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, Th = dn.length;
function jh(t, e, n) {
  let r = "", s = !0;
  for (let o = 0; o < Th; o++) {
    const i = dn[o], a = t[i];
    if (a === void 0)
      continue;
    let l = !0;
    if (typeof a == "number")
      l = a === (i.startsWith("scale") ? 1 : 0);
    else {
      const d = parseFloat(a);
      l = i.startsWith("scale") ? d === 1 : d === 0;
    }
    if (!l || n) {
      const d = Kc(a, xi[i]);
      if (!l) {
        s = !1;
        const u = vh[i] || i;
        r += `${u}(${d}) `;
      }
      n && (e[i] = d);
    }
  }
  return r = r.trim(), n ? r = n(e, s ? "" : r) : s && (r = "none"), r;
}
function ji(t, e, n) {
  const { style: r, vars: s, transformOrigin: o } = t;
  let i = !1, a = !1;
  for (const l in e) {
    const d = e[l];
    if (fn.has(l)) {
      i = !0;
      continue;
    } else if (hc(l)) {
      s[l] = d;
      continue;
    } else {
      const u = Kc(d, xi[l]);
      l.startsWith("origin") ? (a = !0, o[l] = u) : r[l] = u;
    }
  }
  if (e.transform || (i || n ? r.transform = jh(e, t.transform, n) : r.transform && (r.transform = "none")), a) {
    const { originX: l = "50%", originY: d = "50%", originZ: u = 0 } = o;
    r.transformOrigin = `${l} ${d} ${u}`;
  }
}
function rl(t, { style: e, vars: n }, r, s) {
  const o = t.style;
  let i;
  for (i in e)
    o[i] = e[i];
  s?.applyProjectionStyles(o, r);
  for (i in n)
    o.setProperty(i, n[i]);
}
function Ko(t, e) {
  return e.max === e.min ? 0 : t / (e.max - e.min) * 100;
}
const Cn = {
  correct: (t, e) => {
    if (!e.target)
      return t;
    if (typeof t == "string")
      if (M.test(t))
        t = parseFloat(t);
      else
        return t;
    const n = Ko(t, e.target.x), r = Ko(t, e.target.y);
    return `${n}% ${r}%`;
  }
}, Ph = {
  correct: (t, { treeScale: e, projectionDelta: n }) => {
    const r = t, s = qt.parse(t);
    if (s.length > 5)
      return r;
    const o = qt.createTransformer(t), i = typeof s[0] != "number" ? 1 : 0, a = n.x.scale * e.x, l = n.y.scale * e.y;
    s[0 + i] /= a, s[1 + i] /= l;
    const d = q(a, l, 0.5);
    return typeof s[2 + i] == "number" && (s[2 + i] /= d), typeof s[3 + i] == "number" && (s[3 + i] /= d), o(s);
  }
}, _s = {
  borderRadius: {
    ...Cn,
    applyTo: [
      "borderTopLeftRadius",
      "borderTopRightRadius",
      "borderBottomLeftRadius",
      "borderBottomRightRadius"
    ]
  },
  borderTopLeftRadius: Cn,
  borderTopRightRadius: Cn,
  borderBottomLeftRadius: Cn,
  borderBottomRightRadius: Cn,
  boxShadow: Ph
};
function sl(t, { layout: e, layoutId: n }) {
  return fn.has(t) || t.startsWith("origin") || (e || n !== void 0) && (!!_s[t] || t === "opacity");
}
function Pi(t, e, n) {
  const r = t.style, s = e?.style, o = {};
  if (!r)
    return o;
  for (const i in r)
    (xt(r[i]) || s && xt(s[i]) || sl(i, t) || n?.getValue(i)?.liveStyle !== void 0) && (o[i] = r[i]);
  return o;
}
function Ch(t) {
  return window.getComputedStyle(t);
}
class Sh extends Jc {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = rl;
  }
  readValueFromInstance(e, n) {
    if (fn.has(n))
      return this.projection?.isProjecting ? Fs(n) : Wd(e, n);
    {
      const r = Ch(e), s = (hc(n) ? r.getPropertyValue(n) : r[n]) || 0;
      return typeof s == "string" ? s.trim() : s;
    }
  }
  measureInstanceViewportBox(e, { transformPagePoint: n }) {
    return nl(e, n);
  }
  build(e, n, r) {
    ji(e, n, r.transformTemplate);
  }
  scrapeMotionValuesFromProps(e, n, r) {
    return Pi(e, n, r);
  }
}
const Ih = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, Rh = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function Fh(t, e, n = 1, r = 0, s = !0) {
  t.pathLength = 1;
  const o = s ? Ih : Rh;
  t[o.offset] = `${-r}`, t[o.array] = `${e} ${n}`;
}
const Ah = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function il(t, {
  attrX: e,
  attrY: n,
  attrScale: r,
  pathLength: s,
  pathSpacing: o = 1,
  pathOffset: i = 0,
  // This is object creation, which we try to avoid per-frame.
  ...a
}, l, d, u) {
  if (ji(t, a, d), l) {
    t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
    return;
  }
  t.attrs = t.style, t.style = {};
  const { attrs: f, style: h } = t;
  f.transform && (h.transform = f.transform, delete f.transform), (h.transform || f.transformOrigin) && (h.transformOrigin = f.transformOrigin ?? "50% 50%", delete f.transformOrigin), h.transform && (h.transformBox = u?.transformBox ?? "fill-box", delete f.transformBox);
  for (const m of Ah)
    f[m] !== void 0 && (h[m] = f[m], delete f[m]);
  e !== void 0 && (f.x = e), n !== void 0 && (f.y = n), r !== void 0 && (f.scale = r), s !== void 0 && Fh(f, s, o, i, !1);
}
const ol = /* @__PURE__ */ new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust"
]), al = (t) => typeof t == "string" && t.toLowerCase() === "svg";
function Mh(t, e, n, r) {
  rl(t, e, void 0, r);
  for (const s in e.attrs)
    t.setAttribute(ol.has(s) ? s : gi(s), e.attrs[s]);
}
function cl(t, e, n) {
  const r = Pi(t, e, n);
  for (const s in t)
    if (xt(t[s]) || xt(e[s])) {
      const o = dn.indexOf(s) !== -1 ? "attr" + s.charAt(0).toUpperCase() + s.substring(1) : s;
      r[o] = t[s];
    }
  return r;
}
class kh extends Jc {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = ot;
  }
  getBaseTargetFromProps(e, n) {
    return e[n];
  }
  readValueFromInstance(e, n) {
    if (fn.has(n)) {
      const r = Uc(n);
      return r && r.default || 0;
    }
    return n = ol.has(n) ? n : gi(n), e.getAttribute(n);
  }
  scrapeMotionValuesFromProps(e, n, r) {
    return cl(e, n, r);
  }
  build(e, n, r) {
    il(e, n, this.isSVGTag, r.transformTemplate, r.style);
  }
  renderInstance(e, n, r, s) {
    Mh(e, n, r, s);
  }
  mount(e) {
    this.isSVGTag = al(e.tagName), super.mount(e);
  }
}
const Eh = Ti.length;
function ll(t) {
  if (!t)
    return;
  if (!t.isControllingVariants) {
    const n = t.parent ? ll(t.parent) || {} : {};
    return t.props.initial !== void 0 && (n.initial = t.props.initial), n;
  }
  const e = {};
  for (let n = 0; n < Eh; n++) {
    const r = Ti[n], s = t.props[r];
    (On(s) || s === !1) && (e[r] = s);
  }
  return e;
}
function ul(t, e) {
  if (!Array.isArray(e))
    return !1;
  const n = e.length;
  if (n !== t.length)
    return !1;
  for (let r = 0; r < n; r++)
    if (e[r] !== t[r])
      return !1;
  return !0;
}
const Nh = [...vi].reverse(), Oh = vi.length;
function Dh(t) {
  return (e) => Promise.all(e.map(({ animation: n, options: r }) => Mf(t, n, r)));
}
function Vh(t) {
  let e = Dh(t), n = zo(), r = !0, s = !1;
  const o = (d) => (u, f) => {
    const h = en(t, f, d === "exit" ? t.presenceContext?.custom : void 0);
    if (h) {
      const { transition: m, transitionEnd: p, ...x } = h;
      u = { ...u, ...x, ...p };
    }
    return u;
  };
  function i(d) {
    e = d(t);
  }
  function a(d) {
    const { props: u } = t, f = ll(t.parent) || {}, h = [], m = /* @__PURE__ */ new Set();
    let p = {}, x = 1 / 0;
    for (let j = 0; j < Oh; j++) {
      const T = Nh[j], y = n[T], R = u[T] !== void 0 ? u[T] : f[T], v = On(R), P = T === d ? y.isActive : null;
      P === !1 && (x = j);
      let D = R === f[T] && R !== u[T] && v;
      if (D && (r || s) && t.manuallyAnimateOnMount && (D = !1), y.protectedKeys = { ...p }, // If it isn't active and hasn't *just* been set as inactive
      !y.isActive && P === null || // If we didn't and don't have any defined prop for this animation type
      !R && !y.prevProp || // Or if the prop doesn't define an animation
      Er(R) || typeof R == "boolean")
        continue;
      if (T === "exit" && y.isActive && P !== !0) {
        y.prevResolvedValues && (p = {
          ...p,
          ...y.prevResolvedValues
        });
        continue;
      }
      const E = Lh(y.prevProp, R);
      let L = E || // If we're making this variant active, we want to always make it active
      T === d && y.isActive && !D && v || // If we removed a higher-priority variant (i is in reverse order)
      j > x && v, G = !1;
      const Pt = Array.isArray(R) ? R : [R];
      let ct = Pt.reduce(o(T), {});
      P === !1 && (ct = {});
      const { prevResolvedValues: Ft = {} } = y, oe = {
        ...Ft,
        ...ct
      }, Vt = (C) => {
        L = !0, m.has(C) && (G = !0, m.delete(C)), y.needsAnimating[C] = !0;
        const S = t.getValue(C);
        S && (S.liveStyle = !1);
      };
      for (const C in oe) {
        const S = ct[C], N = Ft[C];
        if (p.hasOwnProperty(C))
          continue;
        let g = !1;
        Os(S) && Os(N) ? g = !ul(S, N) : g = S !== N, g ? S != null ? Vt(C) : m.add(C) : S !== void 0 && m.has(C) ? Vt(C) : y.protectedKeys[C] = !0;
      }
      y.prevProp = R, y.prevResolvedValues = ct, y.isActive && (p = { ...p, ...ct }), (r || s) && t.blockInitialAnimation && (L = !1);
      const Lt = D && E;
      L && (!Lt || G) && h.push(...Pt.map((C) => {
        const S = { type: T };
        if (typeof C == "string" && (r || s) && !Lt && t.manuallyAnimateOnMount && t.parent) {
          const { parent: N } = t, g = en(N, C);
          if (N.enteringChildren && g) {
            const { delayChildren: I } = g.transition || {};
            S.delay = kc(N.enteringChildren, t, I);
          }
        }
        return {
          animation: C,
          options: S
        };
      }));
    }
    if (m.size) {
      const j = {};
      if (typeof u.initial != "boolean") {
        const T = en(t, Array.isArray(u.initial) ? u.initial[0] : u.initial);
        T && T.transition && (j.transition = T.transition);
      }
      m.forEach((T) => {
        const y = t.getBaseTarget(T), R = t.getValue(T);
        R && (R.liveStyle = !0), j[T] = y ?? null;
      }), h.push({ animation: j });
    }
    let w = !!h.length;
    return r && (u.initial === !1 || u.initial === u.animate) && !t.manuallyAnimateOnMount && (w = !1), r = !1, s = !1, w ? e(h) : Promise.resolve();
  }
  function l(d, u) {
    if (n[d].isActive === u)
      return Promise.resolve();
    t.variantChildren?.forEach((h) => h.animationState?.setActive(d, u)), n[d].isActive = u;
    const f = a(d);
    for (const h in n)
      n[h].protectedKeys = {};
    return f;
  }
  return {
    animateChanges: a,
    setActive: l,
    setAnimateFunction: i,
    getState: () => n,
    reset: () => {
      n = zo(), s = !0;
    }
  };
}
function Lh(t, e) {
  return typeof e == "string" ? e !== t : Array.isArray(e) ? !ul(e, t) : !1;
}
function Re(t = !1) {
  return {
    isActive: t,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function zo() {
  return {
    animate: Re(!0),
    whileInView: Re(),
    whileHover: Re(),
    whileTap: Re(),
    whileDrag: Re(),
    whileFocus: Re(),
    exit: Re()
  };
}
function Ho(t, e) {
  t.min = e.min, t.max = e.max;
}
function Gt(t, e) {
  Ho(t.x, e.x), Ho(t.y, e.y);
}
function Yo(t, e) {
  t.translate = e.translate, t.scale = e.scale, t.originPoint = e.originPoint, t.origin = e.origin;
}
const dl = 1e-4, $h = 1 - dl, Bh = 1 + dl, fl = 0.01, Uh = 0 - fl, Wh = 0 + fl;
function jt(t) {
  return t.max - t.min;
}
function _h(t, e, n) {
  return Math.abs(t - e) <= n;
}
function Go(t, e, n, r = 0.5) {
  t.origin = r, t.originPoint = q(e.min, e.max, t.origin), t.scale = jt(n) / jt(e), t.translate = q(n.min, n.max, t.origin) - t.originPoint, (t.scale >= $h && t.scale <= Bh || isNaN(t.scale)) && (t.scale = 1), (t.translate >= Uh && t.translate <= Wh || isNaN(t.translate)) && (t.translate = 0);
}
function An(t, e, n, r) {
  Go(t.x, e.x, n.x, r ? r.originX : void 0), Go(t.y, e.y, n.y, r ? r.originY : void 0);
}
function Xo(t, e, n) {
  t.min = n.min + e.min, t.max = t.min + jt(e);
}
function Kh(t, e, n) {
  Xo(t.x, e.x, n.x), Xo(t.y, e.y, n.y);
}
function qo(t, e, n) {
  t.min = e.min - n.min, t.max = t.min + jt(e);
}
function Sr(t, e, n) {
  qo(t.x, e.x, n.x), qo(t.y, e.y, n.y);
}
function Zo(t, e, n, r, s) {
  return t -= e, t = Cr(t, 1 / n, r), s !== void 0 && (t = Cr(t, 1 / s, r)), t;
}
function zh(t, e = 0, n = 1, r = 0.5, s, o = t, i = t) {
  if (re.test(e) && (e = parseFloat(e), e = q(i.min, i.max, e / 100) - i.min), typeof e != "number")
    return;
  let a = q(o.min, o.max, r);
  t === o && (a -= e), t.min = Zo(t.min, e, n, a, s), t.max = Zo(t.max, e, n, a, s);
}
function Jo(t, e, [n, r, s], o, i) {
  zh(t, e[n], e[r], e[s], e.scale, o, i);
}
const Hh = ["x", "scaleX", "originX"], Yh = ["y", "scaleY", "originY"];
function Qo(t, e, n, r) {
  Jo(t.x, e, Hh, n ? n.x : void 0, r ? r.x : void 0), Jo(t.y, e, Yh, n ? n.y : void 0, r ? r.y : void 0);
}
function ta(t) {
  return t.translate === 0 && t.scale === 1;
}
function hl(t) {
  return ta(t.x) && ta(t.y);
}
function ea(t, e) {
  return t.min === e.min && t.max === e.max;
}
function Gh(t, e) {
  return ea(t.x, e.x) && ea(t.y, e.y);
}
function na(t, e) {
  return Math.round(t.min) === Math.round(e.min) && Math.round(t.max) === Math.round(e.max);
}
function ml(t, e) {
  return na(t.x, e.x) && na(t.y, e.y);
}
function ra(t) {
  return jt(t.x) / jt(t.y);
}
function sa(t, e) {
  return t.translate === e.translate && t.scale === e.scale && t.originPoint === e.originPoint;
}
function ne(t) {
  return [t("x"), t("y")];
}
function Xh(t, e, n) {
  let r = "";
  const s = t.x.translate / e.x, o = t.y.translate / e.y, i = n?.z || 0;
  if ((s || o || i) && (r = `translate3d(${s}px, ${o}px, ${i}px) `), (e.x !== 1 || e.y !== 1) && (r += `scale(${1 / e.x}, ${1 / e.y}) `), n) {
    const { transformPerspective: d, rotate: u, rotateX: f, rotateY: h, skewX: m, skewY: p } = n;
    d && (r = `perspective(${d}px) ${r}`), u && (r += `rotate(${u}deg) `), f && (r += `rotateX(${f}deg) `), h && (r += `rotateY(${h}deg) `), m && (r += `skewX(${m}deg) `), p && (r += `skewY(${p}deg) `);
  }
  const a = t.x.scale * e.x, l = t.y.scale * e.y;
  return (a !== 1 || l !== 1) && (r += `scale(${a}, ${l})`), r || "none";
}
const pl = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"], qh = pl.length, ia = (t) => typeof t == "string" ? parseFloat(t) : t, oa = (t) => typeof t == "number" || M.test(t);
function Zh(t, e, n, r, s, o) {
  s ? (t.opacity = q(0, n.opacity ?? 1, Jh(r)), t.opacityExit = q(e.opacity ?? 1, 0, Qh(r))) : o && (t.opacity = q(e.opacity ?? 1, n.opacity ?? 1, r));
  for (let i = 0; i < qh; i++) {
    const a = `border${pl[i]}Radius`;
    let l = aa(e, a), d = aa(n, a);
    if (l === void 0 && d === void 0)
      continue;
    l || (l = 0), d || (d = 0), l === 0 || d === 0 || oa(l) === oa(d) ? (t[a] = Math.max(q(ia(l), ia(d), r), 0), (re.test(d) || re.test(l)) && (t[a] += "%")) : t[a] = d;
  }
  (e.rotate || n.rotate) && (t.rotate = q(e.rotate || 0, n.rotate || 0, r));
}
function aa(t, e) {
  return t[e] !== void 0 ? t[e] : t.borderRadius;
}
const Jh = /* @__PURE__ */ gl(0, 0.5, ac), Qh = /* @__PURE__ */ gl(0.5, 0.95, Wt);
function gl(t, e, n) {
  return (r) => r < t ? 0 : r > e ? 1 : n(/* @__PURE__ */ kn(t, e, r));
}
function tm(t, e, n) {
  const r = xt(t) ? t : nn(t);
  return r.start(mi("", r, e, n)), r.animation;
}
function Dn(t, e, n, r = { passive: !0 }) {
  return t.addEventListener(e, n, r), () => t.removeEventListener(e, n);
}
const em = (t, e) => t.depth - e.depth;
class nm {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(e) {
    Qs(this.children, e), this.isDirty = !0;
  }
  remove(e) {
    wr(this.children, e), this.isDirty = !0;
  }
  forEach(e) {
    this.isDirty && this.children.sort(em), this.isDirty = !1, this.children.forEach(e);
  }
}
function rm(t, e) {
  const n = Tt.now(), r = ({ timestamp: s }) => {
    const o = s - n;
    o >= e && (xe(r), t(o - e));
  };
  return Y.setup(r, !0), () => xe(r);
}
function gr(t) {
  return xt(t) ? t.get() : t;
}
class sm {
  constructor() {
    this.members = [];
  }
  add(e) {
    Qs(this.members, e);
    for (let n = this.members.length - 1; n >= 0; n--) {
      const r = this.members[n];
      if (r === e || r === this.lead || r === this.prevLead)
        continue;
      const s = r.instance;
      (!s || s.isConnected === !1) && !r.snapshot && (wr(this.members, r), r.unmount());
    }
    e.scheduleRender();
  }
  remove(e) {
    if (wr(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead) {
      const n = this.members[this.members.length - 1];
      n && this.promote(n);
    }
  }
  relegate(e) {
    for (let n = this.members.indexOf(e) - 1; n >= 0; n--) {
      const r = this.members[n];
      if (r.isPresent !== !1 && r.instance?.isConnected !== !1)
        return this.promote(r), !0;
    }
    return !1;
  }
  promote(e, n) {
    const r = this.lead;
    if (e !== r && (this.prevLead = r, this.lead = e, e.show(), r)) {
      r.updateSnapshot(), e.scheduleRender();
      const { layoutDependency: s } = r.options, { layoutDependency: o } = e.options;
      (s === void 0 || s !== o) && (e.resumeFrom = r, n && (r.preserveOpacity = !0), r.snapshot && (e.snapshot = r.snapshot, e.snapshot.latestValues = r.animationValues || r.latestValues), e.root?.isUpdating && (e.isLayoutDirty = !0)), e.options.crossfade === !1 && r.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((e) => {
      e.options.onExitComplete?.(), e.resumingFrom?.options.onExitComplete?.();
    });
  }
  scheduleRender() {
    this.members.forEach((e) => e.instance && e.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    this.lead?.snapshot && (this.lead.snapshot = void 0);
  }
}
const xr = {
  /**
   * Global flag as to whether the tree has animated since the last time
   * we resized the window
   */
  hasAnimatedSinceResize: !0,
  /**
   * We set this to true once, on the first update. Any nodes added to the tree beyond that
   * update will be given a `data-projection-id` attribute.
   */
  hasEverUpdated: !1
}, ds = ["", "X", "Y", "Z"], im = 1e3;
let om = 0;
function fs(t, e, n, r) {
  const { latestValues: s } = e;
  s[t] && (n[t] = s[t], e.setStaticValue(t, 0), r && (r[t] = 0));
}
function xl(t) {
  if (t.hasCheckedOptimisedAppear = !0, t.root === t)
    return;
  const { visualElement: e } = t.options;
  if (!e)
    return;
  const n = Vc(e);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: s, layoutId: o } = t.options;
    window.MotionCancelOptimisedAnimation(n, "transform", Y, !(s || o));
  }
  const { parent: r } = t;
  r && !r.hasCheckedOptimisedAppear && xl(r);
}
function yl({ attachResizeListener: t, defaultParent: e, measureScroll: n, checkIsScrollRoot: r, resetTransform: s }) {
  return class {
    constructor(i = {}, a = e?.()) {
      this.id = om++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(lm), this.nodes.forEach(hm), this.nodes.forEach(mm), this.nodes.forEach(um);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = i, this.root = a ? a.root || a : this, this.path = a ? [...a.path, a] : [], this.parent = a, this.depth = a ? a.depth + 1 : 0;
      for (let l = 0; l < this.path.length; l++)
        this.path[l].shouldResetTransform = !0;
      this.root === this && (this.nodes = new nm());
    }
    addEventListener(i, a) {
      return this.eventHandlers.has(i) || this.eventHandlers.set(i, new ti()), this.eventHandlers.get(i).add(a);
    }
    notifyListeners(i, ...a) {
      const l = this.eventHandlers.get(i);
      l && l.notify(...a);
    }
    hasListeners(i) {
      return this.eventHandlers.has(i);
    }
    /**
     * Lifecycles
     */
    mount(i) {
      if (this.instance)
        return;
      this.isSVG = wi(i) && !ch(i), this.instance = i;
      const { layoutId: a, layout: l, visualElement: d } = this.options;
      if (d && !d.current && d.mount(i), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (l || a) && (this.isLayoutDirty = !0), t) {
        let u, f = 0;
        const h = () => this.root.updateBlockedByResize = !1;
        Y.read(() => {
          f = window.innerWidth;
        }), t(i, () => {
          const m = window.innerWidth;
          m !== f && (f = m, this.root.updateBlockedByResize = !0, u && u(), u = rm(h, 250), xr.hasAnimatedSinceResize && (xr.hasAnimatedSinceResize = !1, this.nodes.forEach(ua)));
        });
      }
      a && this.root.registerSharedNode(a, this), this.options.animate !== !1 && d && (a || l) && this.addEventListener("didUpdate", ({ delta: u, hasLayoutChanged: f, hasRelativeLayoutChanged: h, layout: m }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const p = this.options.transition || d.getDefaultTransition() || bm, { onLayoutAnimationStart: x, onLayoutAnimationComplete: w } = d.getProps(), j = !this.targetLayout || !ml(this.targetLayout, m), T = !f && h;
        if (this.options.layoutRoot || this.resumeFrom || T || f && (j || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const y = {
            ...hi(p, "layout"),
            onPlay: x,
            onComplete: w
          };
          (d.shouldReduceMotion || this.options.layoutRoot) && (y.delay = 0, y.type = !1), this.startAnimation(y), this.setAnimationOrigin(u, T);
        } else
          f || ua(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = m;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const i = this.getStack();
      i && i.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), xe(this.updateProjection);
    }
    // only on the root
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1;
    }
    // Note: currently only running on root node
    startUpdate() {
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(pm), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: i } = this.options;
      return i && i.getProps().transformTemplate;
    }
    willUpdate(i = !0) {
      if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && xl(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let u = 0; u < this.path.length; u++) {
        const f = this.path[u];
        f.shouldResetTransform = !0, f.updateScroll("snapshot"), f.options.layoutRoot && f.willUpdate(!1);
      }
      const { layoutId: a, layout: l } = this.options;
      if (a === void 0 && !l)
        return;
      const d = this.getTransformTemplate();
      this.prevTransformTemplateValue = d ? d(this.latestValues, "") : void 0, this.updateSnapshot(), i && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(ca);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(la);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(fm), this.nodes.forEach(am), this.nodes.forEach(cm)) : this.nodes.forEach(la), this.clearAllSnapshots();
      const a = Tt.now();
      ft.delta = se(0, 1e3 / 60, a - ft.timestamp), ft.timestamp = a, ft.isProcessing = !0, rs.update.process(ft), rs.preRender.process(ft), rs.render.process(ft), ft.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, yi.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(dm), this.sharedNodes.forEach(gm);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, Y.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      Y.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !jt(this.snapshot.measuredBox.x) && !jt(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let l = 0; l < this.path.length; l++)
          this.path[l].updateScroll();
      const i = this.layout;
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected = ot(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: a } = this.options;
      a && a.notify("LayoutMeasure", this.layout.layoutBox, i ? i.layoutBox : void 0);
    }
    updateScroll(i = "measure") {
      let a = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === i && (a = !1), a && this.instance) {
        const l = r(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: i,
          isRoot: l,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : l
        };
      }
    }
    resetTransform() {
      if (!s)
        return;
      const i = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, a = this.projectionDelta && !hl(this.projectionDelta), l = this.getTransformTemplate(), d = l ? l(this.latestValues, "") : void 0, u = d !== this.prevTransformTemplateValue;
      i && this.instance && (a || Fe(this.latestValues) || u) && (s(this.instance, d), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(i = !0) {
      const a = this.measurePageBox();
      let l = this.removeElementScroll(a);
      return i && (l = this.removeTransform(l)), wm(l), {
        animationId: this.root.animationId,
        measuredBox: a,
        layoutBox: l,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      const { visualElement: i } = this.options;
      if (!i)
        return ot();
      const a = i.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(vm))) {
        const { scroll: d } = this.root;
        d && (Qe(a.x, d.offset.x), Qe(a.y, d.offset.y));
      }
      return a;
    }
    removeElementScroll(i) {
      const a = ot();
      if (Gt(a, i), this.scroll?.wasRoot)
        return a;
      for (let l = 0; l < this.path.length; l++) {
        const d = this.path[l], { scroll: u, options: f } = d;
        d !== this.root && u && f.layoutScroll && (u.wasRoot && Gt(a, i), Qe(a.x, u.offset.x), Qe(a.y, u.offset.y));
      }
      return a;
    }
    applyTransform(i, a = !1) {
      const l = ot();
      Gt(l, i);
      for (let d = 0; d < this.path.length; d++) {
        const u = this.path[d];
        !a && u.options.layoutScroll && u.scroll && u !== u.root && tn(l, {
          x: -u.scroll.offset.x,
          y: -u.scroll.offset.y
        }), Fe(u.latestValues) && tn(l, u.latestValues);
      }
      return Fe(this.latestValues) && tn(l, this.latestValues), l;
    }
    removeTransform(i) {
      const a = ot();
      Gt(a, i);
      for (let l = 0; l < this.path.length; l++) {
        const d = this.path[l];
        if (!d.instance || !Fe(d.latestValues))
          continue;
        Us(d.latestValues) && d.updateSnapshot();
        const u = ot(), f = d.measurePageBox();
        Gt(u, f), Qo(a, d.latestValues, d.snapshot ? d.snapshot.layoutBox : void 0, u);
      }
      return Fe(this.latestValues) && Qo(a, this.latestValues), a;
    }
    setTargetDelta(i) {
      this.targetDelta = i, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(i) {
      this.options = {
        ...this.options,
        ...i,
        crossfade: i.crossfade !== void 0 ? i.crossfade : !0
      };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== ft.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(i = !1) {
      const a = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = a.isSharedProjectionDirty);
      const l = !!this.resumingFrom || this !== a;
      if (!(i || l && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: u, layoutId: f } = this.options;
      if (!this.layout || !(u || f))
        return;
      this.resolvedRelativeTargetAt = ft.timestamp;
      const h = this.getClosestProjectingParent();
      h && this.linkedParentVersion !== h.layoutVersion && !h.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (h && h.layout ? this.createRelativeTarget(h, this.layout.layoutBox, h.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = ot(), this.targetWithTransforms = ot()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Kh(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Gt(this.target, this.layout.layoutBox), el(this.target, this.targetDelta)) : Gt(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, h && !!h.resumingFrom == !!this.resumingFrom && !h.options.layoutScroll && h.target && this.animationProgress !== 1 ? this.createRelativeTarget(h, this.target, h.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Us(this.parent.latestValues) || tl(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(i, a, l) {
      this.relativeParent = i, this.linkedParentVersion = i.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = ot(), this.relativeTargetOrigin = ot(), Sr(this.relativeTargetOrigin, a, l), Gt(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const i = this.getLead(), a = !!this.resumingFrom || this !== i;
      let l = !0;
      if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (l = !1), a && (this.isSharedProjectionDirty || this.isTransformDirty) && (l = !1), this.resolvedRelativeTargetAt === ft.timestamp && (l = !1), l)
        return;
      const { layout: d, layoutId: u } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(d || u))
        return;
      Gt(this.layoutCorrected, this.layout.layoutBox);
      const f = this.treeScale.x, h = this.treeScale.y;
      bh(this.layoutCorrected, this.treeScale, this.path, a), i.layout && !i.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (i.target = i.layout.layoutBox, i.targetWithTransforms = ot());
      const { target: m } = i;
      if (!m) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Yo(this.prevProjectionDelta.x, this.projectionDelta.x), Yo(this.prevProjectionDelta.y, this.projectionDelta.y)), An(this.projectionDelta, this.layoutCorrected, m, this.latestValues), (this.treeScale.x !== f || this.treeScale.y !== h || !sa(this.projectionDelta.x, this.prevProjectionDelta.x) || !sa(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", m));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(i = !0) {
      if (this.options.visualElement?.scheduleRender(), i) {
        const a = this.getStack();
        a && a.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = Je(), this.projectionDelta = Je(), this.projectionDeltaWithTransform = Je();
    }
    setAnimationOrigin(i, a = !1) {
      const l = this.snapshot, d = l ? l.latestValues : {}, u = { ...this.latestValues }, f = Je();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !a;
      const h = ot(), m = l ? l.source : void 0, p = this.layout ? this.layout.source : void 0, x = m !== p, w = this.getStack(), j = !w || w.members.length <= 1, T = !!(x && !j && this.options.crossfade === !0 && !this.path.some(ym));
      this.animationProgress = 0;
      let y;
      this.mixTargetDelta = (R) => {
        const v = R / 1e3;
        da(f.x, i.x, v), da(f.y, i.y, v), this.setTargetDelta(f), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Sr(h, this.layout.layoutBox, this.relativeParent.layout.layoutBox), xm(this.relativeTarget, this.relativeTargetOrigin, h, v), y && Gh(this.relativeTarget, y) && (this.isProjectionDirty = !1), y || (y = ot()), Gt(y, this.relativeTarget)), x && (this.animationValues = u, Zh(u, d, this.latestValues, v, T, j)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = v;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(i) {
      this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation && (xe(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = Y.update(() => {
        xr.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = nn(0)), this.motionValue.jump(0, !1), this.currentAnimation = tm(this.motionValue, [0, 1e3], {
          ...i,
          velocity: 0,
          isSync: !0,
          onUpdate: (a) => {
            this.mixTargetDelta(a), i.onUpdate && i.onUpdate(a);
          },
          onStop: () => {
          },
          onComplete: () => {
            i.onComplete && i.onComplete(), this.completeAnimation();
          }
        }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const i = this.getStack();
      i && i.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(im), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const i = this.getLead();
      let { targetWithTransforms: a, target: l, layout: d, latestValues: u } = i;
      if (!(!a || !l || !d)) {
        if (this !== i && this.layout && d && bl(this.options.animationType, this.layout.layoutBox, d.layoutBox)) {
          l = this.target || ot();
          const f = jt(this.layout.layoutBox.x);
          l.x.min = i.target.x.min, l.x.max = l.x.min + f;
          const h = jt(this.layout.layoutBox.y);
          l.y.min = i.target.y.min, l.y.max = l.y.min + h;
        }
        Gt(a, l), tn(a, u), An(this.projectionDeltaWithTransform, this.layoutCorrected, a, u);
      }
    }
    registerSharedNode(i, a) {
      this.sharedNodes.has(i) || this.sharedNodes.set(i, new sm()), this.sharedNodes.get(i).add(a);
      const d = a.options.initialPromotionConfig;
      a.promote({
        transition: d ? d.transition : void 0,
        preserveFollowOpacity: d && d.shouldPreserveFollowOpacity ? d.shouldPreserveFollowOpacity(a) : void 0
      });
    }
    isLead() {
      const i = this.getStack();
      return i ? i.lead === this : !0;
    }
    getLead() {
      const { layoutId: i } = this.options;
      return i ? this.getStack()?.lead || this : this;
    }
    getPrevLead() {
      const { layoutId: i } = this.options;
      return i ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      const { layoutId: i } = this.options;
      if (i)
        return this.root.sharedNodes.get(i);
    }
    promote({ needsReset: i, transition: a, preserveFollowOpacity: l } = {}) {
      const d = this.getStack();
      d && d.promote(this, l), i && (this.projectionDelta = void 0, this.needsReset = !0), a && this.setOptions({ transition: a });
    }
    relegate() {
      const i = this.getStack();
      return i ? i.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: i } = this.options;
      if (!i)
        return;
      let a = !1;
      const { latestValues: l } = i;
      if ((l.z || l.rotate || l.rotateX || l.rotateY || l.rotateZ || l.skewX || l.skewY) && (a = !0), !a)
        return;
      const d = {};
      l.z && fs("z", i, d, this.animationValues);
      for (let u = 0; u < ds.length; u++)
        fs(`rotate${ds[u]}`, i, d, this.animationValues), fs(`skew${ds[u]}`, i, d, this.animationValues);
      i.render();
      for (const u in d)
        i.setStaticValue(u, d[u]), this.animationValues && (this.animationValues[u] = d[u]);
      i.scheduleRender();
    }
    applyProjectionStyles(i, a) {
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible) {
        i.visibility = "hidden";
        return;
      }
      const l = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, i.visibility = "", i.opacity = "", i.pointerEvents = gr(a?.pointerEvents) || "", i.transform = l ? l(this.latestValues, "") : "none";
        return;
      }
      const d = this.getLead();
      if (!this.projectionDelta || !this.layout || !d.target) {
        this.options.layoutId && (i.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, i.pointerEvents = gr(a?.pointerEvents) || ""), this.hasProjected && !Fe(this.latestValues) && (i.transform = l ? l({}, "") : "none", this.hasProjected = !1);
        return;
      }
      i.visibility = "";
      const u = d.animationValues || d.latestValues;
      this.applyTransformsToTarget();
      let f = Xh(this.projectionDeltaWithTransform, this.treeScale, u);
      l && (f = l(u, f)), i.transform = f;
      const { x: h, y: m } = this.projectionDelta;
      i.transformOrigin = `${h.origin * 100}% ${m.origin * 100}% 0`, d.animationValues ? i.opacity = d === this ? u.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : u.opacityExit : i.opacity = d === this ? u.opacity !== void 0 ? u.opacity : "" : u.opacityExit !== void 0 ? u.opacityExit : 0;
      for (const p in _s) {
        if (u[p] === void 0)
          continue;
        const { correct: x, applyTo: w, isCSSVariable: j } = _s[p], T = f === "none" ? u[p] : x(u[p], d);
        if (w) {
          const y = w.length;
          for (let R = 0; R < y; R++)
            i[w[R]] = T;
        } else
          j ? this.options.visualElement.renderState.vars[p] = T : i[p] = T;
      }
      this.options.layoutId && (i.pointerEvents = d === this ? gr(a?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((i) => i.currentAnimation?.stop()), this.root.nodes.forEach(ca), this.root.sharedNodes.clear();
    }
  };
}
function am(t) {
  t.updateLayout();
}
function cm(t) {
  const e = t.resumeFrom?.snapshot || t.snapshot;
  if (t.isLead() && t.layout && e && t.hasListeners("didUpdate")) {
    const { layoutBox: n, measuredBox: r } = t.layout, { animationType: s } = t.options, o = e.source !== t.layout.source;
    s === "size" ? ne((u) => {
      const f = o ? e.measuredBox[u] : e.layoutBox[u], h = jt(f);
      f.min = n[u].min, f.max = f.min + h;
    }) : bl(s, e.layoutBox, n) && ne((u) => {
      const f = o ? e.measuredBox[u] : e.layoutBox[u], h = jt(n[u]);
      f.max = f.min + h, t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0, t.relativeTarget[u].max = t.relativeTarget[u].min + h);
    });
    const i = Je();
    An(i, n, e.layoutBox);
    const a = Je();
    o ? An(a, t.applyTransform(r, !0), e.measuredBox) : An(a, n, e.layoutBox);
    const l = !hl(i);
    let d = !1;
    if (!t.resumeFrom) {
      const u = t.getClosestProjectingParent();
      if (u && !u.resumeFrom) {
        const { snapshot: f, layout: h } = u;
        if (f && h) {
          const m = ot();
          Sr(m, e.layoutBox, f.layoutBox);
          const p = ot();
          Sr(p, n, h.layoutBox), ml(m, p) || (d = !0), u.options.layoutRoot && (t.relativeTarget = p, t.relativeTargetOrigin = m, t.relativeParent = u);
        }
      }
    }
    t.notifyListeners("didUpdate", {
      layout: n,
      snapshot: e,
      delta: a,
      layoutDelta: i,
      hasLayoutChanged: l,
      hasRelativeLayoutChanged: d
    });
  } else if (t.isLead()) {
    const { onExitComplete: n } = t.options;
    n && n();
  }
  t.options.transition = void 0;
}
function lm(t) {
  t.parent && (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty), t.isSharedProjectionDirty || (t.isSharedProjectionDirty = !!(t.isProjectionDirty || t.parent.isProjectionDirty || t.parent.isSharedProjectionDirty)), t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty));
}
function um(t) {
  t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1;
}
function dm(t) {
  t.clearSnapshot();
}
function ca(t) {
  t.clearMeasurements();
}
function la(t) {
  t.isLayoutDirty = !1;
}
function fm(t) {
  const { visualElement: e } = t.options;
  e && e.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"), t.resetTransform();
}
function ua(t) {
  t.finishAnimation(), t.targetDelta = t.relativeTarget = t.target = void 0, t.isProjectionDirty = !0;
}
function hm(t) {
  t.resolveTargetDelta();
}
function mm(t) {
  t.calcProjection();
}
function pm(t) {
  t.resetSkewAndRotation();
}
function gm(t) {
  t.removeLeadSnapshot();
}
function da(t, e, n) {
  t.translate = q(e.translate, 0, n), t.scale = q(e.scale, 1, n), t.origin = e.origin, t.originPoint = e.originPoint;
}
function fa(t, e, n, r) {
  t.min = q(e.min, n.min, r), t.max = q(e.max, n.max, r);
}
function xm(t, e, n, r) {
  fa(t.x, e.x, n.x, r), fa(t.y, e.y, n.y, r);
}
function ym(t) {
  return t.animationValues && t.animationValues.opacityExit !== void 0;
}
const bm = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, ha = (t) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t), ma = ha("applewebkit/") && !ha("chrome/") ? Math.round : Wt;
function pa(t) {
  t.min = ma(t.min), t.max = ma(t.max);
}
function wm(t) {
  pa(t.x), pa(t.y);
}
function bl(t, e, n) {
  return t === "position" || t === "preserve-aspect" && !_h(ra(e), ra(n), 0.2);
}
function vm(t) {
  return t !== t.root && t.scroll?.wasRoot;
}
const Tm = yl({
  attachResizeListener: (t, e) => Dn(t, "resize", e),
  measureScroll: () => ({
    x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
    y: document.documentElement.scrollTop || document.body?.scrollTop || 0
  }),
  checkIsScrollRoot: () => !0
}), hs = {
  current: void 0
}, wl = yl({
  measureScroll: (t) => ({
    x: t.scrollLeft,
    y: t.scrollTop
  }),
  defaultParent: () => {
    if (!hs.current) {
      const t = new Tm({});
      t.mount(window), t.setOptions({ layoutScroll: !0 }), hs.current = t;
    }
    return hs.current;
  },
  resetTransform: (t, e) => {
    t.style.transform = e !== void 0 ? e : "none";
  },
  checkIsScrollRoot: (t) => window.getComputedStyle(t).position === "fixed"
}), vl = Oe({
  transformPagePoint: (t) => t,
  isStatic: !1,
  reducedMotion: "never"
});
function jm(t = !0) {
  const e = wt(Js);
  if (e === null)
    return [!0, null];
  const { isPresent: n, onExitComplete: r, register: s } = e, o = Au();
  De(() => {
    if (t)
      return s(o);
  }, [t]);
  const i = H(() => t && r && r(o), [o, r, t]);
  return !n && r ? [!1, i] : [!0];
}
const Tl = Oe({ strict: !1 }), ga = {
  animation: [
    "animate",
    "variants",
    "whileHover",
    "whileTap",
    "exit",
    "whileInView",
    "whileFocus",
    "whileDrag"
  ],
  exit: ["exit"],
  drag: ["drag", "dragControls"],
  focus: ["whileFocus"],
  hover: ["whileHover", "onHoverStart", "onHoverEnd"],
  tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
  pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
  inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
  layout: ["layout", "layoutId"]
};
let xa = !1;
function Pm() {
  if (xa)
    return;
  const t = {};
  for (const e in ga)
    t[e] = {
      isEnabled: (n) => ga[e].some((r) => !!n[r])
    };
  Zc(t), xa = !0;
}
function jl() {
  return Pm(), ph();
}
function Cm(t) {
  const e = jl();
  for (const n in t)
    e[n] = {
      ...e[n],
      ...t[n]
    };
  Zc(e);
}
const Sm = /* @__PURE__ */ new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "propagate",
  "ignoreStrict",
  "viewport"
]);
function Ir(t) {
  return t.startsWith("while") || t.startsWith("drag") && t !== "draggable" || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || Sm.has(t);
}
let Pl = (t) => !Ir(t);
function Im(t) {
  typeof t == "function" && (Pl = (e) => e.startsWith("on") ? !Ir(e) : t(e));
}
try {
  Im(require("@emotion/is-prop-valid").default);
} catch {
}
function Rm(t, e, n) {
  const r = {};
  for (const s in t)
    s === "values" && typeof t.values == "object" || (Pl(s) || n === !0 && Ir(s) || !e && !Ir(s) || // If trying to use native HTML drag events, forward drag listeners
    t.draggable && s.startsWith("onDrag")) && (r[s] = t[s]);
  return r;
}
const Or = /* @__PURE__ */ Oe({});
function Fm(t, e) {
  if (Nr(t)) {
    const { initial: n, animate: r } = t;
    return {
      initial: n === !1 || On(n) ? n : void 0,
      animate: On(r) ? r : void 0
    };
  }
  return t.inherit !== !1 ? e : {};
}
function Am(t) {
  const { initial: e, animate: n } = Fm(t, wt(Or));
  return kr(() => ({ initial: e, animate: n }), [ya(e), ya(n)]);
}
function ya(t) {
  return Array.isArray(t) ? t.join(" ") : t;
}
const Ci = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function Cl(t, e, n) {
  for (const r in e)
    !xt(e[r]) && !sl(r, n) && (t[r] = e[r]);
}
function Mm({ transformTemplate: t }, e) {
  return kr(() => {
    const n = Ci();
    return ji(n, e, t), Object.assign({}, n.vars, n.style);
  }, [e]);
}
function km(t, e) {
  const n = t.style || {}, r = {};
  return Cl(r, n, t), Object.assign(r, Mm(t, e)), r;
}
function Em(t, e) {
  const n = {}, r = km(t, e);
  return t.drag && t.dragListener !== !1 && (n.draggable = !1, r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none", r.touchAction = t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`), t.tabIndex === void 0 && (t.onTap || t.onTapStart || t.whileTap) && (n.tabIndex = 0), n.style = r, n;
}
const Sl = () => ({
  ...Ci(),
  attrs: {}
});
function Nm(t, e, n, r) {
  const s = kr(() => {
    const o = Sl();
    return il(o, e, al(r), t.transformTemplate, t.style), {
      ...o.attrs,
      style: { ...o.style }
    };
  }, [e]);
  if (t.style) {
    const o = {};
    Cl(o, t.style, t), s.style = { ...o, ...s.style };
  }
  return s;
}
const Om = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view"
];
function Si(t) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof t != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    t.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(Om.indexOf(t) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(t))
    )
  );
}
function Dm(t, e, n, { latestValues: r }, s, o = !1, i) {
  const l = (i ?? Si(t) ? Nm : Em)(e, r, s, t), d = Rm(e, typeof t == "string", o), u = t !== Ya ? { ...d, ...l, ref: n } : {}, { children: f } = e, h = kr(() => xt(f) ? f.get() : f, [f]);
  return Mu(t, {
    ...u,
    children: h
  });
}
function Vm({ scrapeMotionValuesFromProps: t, createRenderState: e }, n, r, s) {
  return {
    latestValues: Lm(n, r, s, t),
    renderState: e()
  };
}
function Lm(t, e, n, r) {
  const s = {}, o = r(t, {});
  for (const h in o)
    s[h] = gr(o[h]);
  let { initial: i, animate: a } = t;
  const l = Nr(t), d = Xc(t);
  e && d && !l && t.inherit !== !1 && (i === void 0 && (i = e.initial), a === void 0 && (a = e.animate));
  let u = n ? n.initial === !1 : !1;
  u = u || i === !1;
  const f = u ? a : i;
  if (f && typeof f != "boolean" && !Er(f)) {
    const h = Array.isArray(f) ? f : [f];
    for (let m = 0; m < h.length; m++) {
      const p = pi(t, h[m]);
      if (p) {
        const { transitionEnd: x, transition: w, ...j } = p;
        for (const T in j) {
          let y = j[T];
          if (Array.isArray(y)) {
            const R = u ? y.length - 1 : 0;
            y = y[R];
          }
          y !== null && (s[T] = y);
        }
        for (const T in x)
          s[T] = x[T];
      }
    }
  }
  return s;
}
const Il = (t) => (e, n) => {
  const r = wt(Or), s = wt(Js), o = () => Vm(t, e, r, s);
  return n ? o() : Lu(o);
}, $m = /* @__PURE__ */ Il({
  scrapeMotionValuesFromProps: Pi,
  createRenderState: Ci
}), Bm = /* @__PURE__ */ Il({
  scrapeMotionValuesFromProps: cl,
  createRenderState: Sl
}), Um = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
function Wm(t, e, n) {
  const r = vt(n);
  Ga(() => {
    r.current = n;
  });
  const s = vt(null);
  return H((o) => {
    o && t.onMount?.(o);
    const i = r.current;
    if (typeof i == "function")
      if (o) {
        const a = i(o);
        typeof a == "function" && (s.current = a);
      } else s.current ? (s.current(), s.current = null) : i(o);
    else i && (i.current = o);
    e && (o ? e.mount(o) : e.unmount());
  }, [e]);
}
const Rl = Oe({});
function Ge(t) {
  return t && typeof t == "object" && Object.prototype.hasOwnProperty.call(t, "current");
}
function _m(t, e, n, r, s, o) {
  const { visualElement: i } = wt(Or), a = wt(Tl), l = wt(Js), d = wt(vl), u = d.reducedMotion, f = d.skipAnimations, h = vt(null), m = vt(!1);
  r = r || a.renderer, !h.current && r && (h.current = r(t, {
    visualState: e,
    parent: i,
    props: n,
    presenceContext: l,
    blockInitialAnimation: l ? l.initial === !1 : !1,
    reducedMotionConfig: u,
    skipAnimations: f,
    isSVG: o
  }), m.current && h.current && (h.current.manuallyAnimateOnMount = !0));
  const p = h.current, x = wt(Rl);
  p && !p.projection && s && (p.type === "html" || p.type === "svg") && Km(h.current, n, s, x);
  const w = vt(!1);
  Ga(() => {
    p && w.current && p.update(n, l);
  });
  const j = n[Dc], T = vt(!!j && typeof window < "u" && !window.MotionHandoffIsComplete?.(j) && window.MotionHasOptimisedAnimation?.(j));
  return Bu(() => {
    m.current = !0, p && (w.current = !0, window.MotionIsMounted = !0, p.updateFeatures(), p.scheduleRenderMicrotask(), T.current && p.animationState && p.animationState.animateChanges());
  }), De(() => {
    p && (!T.current && p.animationState && p.animationState.animateChanges(), T.current && (queueMicrotask(() => {
      window.MotionHandoffMarkAsComplete?.(j);
    }), T.current = !1), p.enteringChildren = void 0);
  }), p;
}
function Km(t, e, n, r) {
  const { layoutId: s, layout: o, drag: i, dragConstraints: a, layoutScroll: l, layoutRoot: d, layoutCrossfade: u } = e;
  t.projection = new n(t.latestValues, e["data-framer-portal-id"] ? void 0 : Fl(t.parent)), t.projection.setOptions({
    layoutId: s,
    layout: o,
    alwaysMeasureLayout: !!i || a && Ge(a),
    visualElement: t,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof o == "string" ? o : "both",
    initialPromotionConfig: r,
    crossfade: u,
    layoutScroll: l,
    layoutRoot: d
  });
}
function Fl(t) {
  if (t)
    return t.options.allowProjection !== !1 ? t.projection : Fl(t.parent);
}
function ms(t, { forwardMotionProps: e = !1, type: n } = {}, r, s) {
  r && Cm(r);
  const o = n ? n === "svg" : Si(t), i = o ? Bm : $m;
  function a(d, u) {
    let f;
    const h = {
      ...wt(vl),
      ...d,
      layoutId: zm(d)
    }, { isStatic: m } = h, p = Am(d), x = i(d, m);
    if (!m && typeof window < "u") {
      Hm(h, r);
      const w = Ym(h);
      f = w.MeasureLayout, p.visualElement = _m(t, x, h, s, w.ProjectionNode, o);
    }
    return c.jsxs(Or.Provider, { value: p, children: [f && p.visualElement ? c.jsx(f, { visualElement: p.visualElement, ...h }) : null, Dm(t, d, Wm(x, p.visualElement, u), x, m, e, o)] });
  }
  a.displayName = `motion.${typeof t == "string" ? t : `create(${t.displayName ?? t.name ?? ""})`}`;
  const l = ku(a);
  return l[Um] = t, l;
}
function zm({ layoutId: t }) {
  const e = wt(Xa).id;
  return e && t !== void 0 ? e + "-" + t : t;
}
function Hm(t, e) {
  const n = wt(Tl).strict;
  if (process.env.NODE_ENV !== "production" && e && n) {
    const r = "You have rendered a `motion` component within a `LazyMotion` component. This will break tree shaking. Import and render a `m` component instead.";
    t.ignoreStrict ? ln(!1, r, "lazy-strict-mode") : le(!1, r, "lazy-strict-mode");
  }
}
function Ym(t) {
  const e = jl(), { drag: n, layout: r } = e;
  if (!n && !r)
    return {};
  const s = { ...n, ...r };
  return {
    MeasureLayout: n?.isEnabled(t) || r?.isEnabled(t) ? s.MeasureLayout : void 0,
    ProjectionNode: s.ProjectionNode
  };
}
function Gm(t, e) {
  if (typeof Proxy > "u")
    return ms;
  const n = /* @__PURE__ */ new Map(), r = (o, i) => ms(o, i, t, e), s = (o, i) => (process.env.NODE_ENV !== "production" && ei(!1, "motion() is deprecated. Use motion.create() instead."), r(o, i));
  return new Proxy(s, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (o, i) => i === "create" ? r : (n.has(i) || n.set(i, ms(i, void 0, t, e)), n.get(i))
  });
}
const Xm = (t, e) => e.isSVG ?? Si(t) ? new kh(e) : new Sh(e, {
  allowProjection: t !== Ya
});
class qm extends ye {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(e) {
    super(e), e.animationState || (e.animationState = Vh(e));
  }
  updateAnimationControlsSubscription() {
    const { animate: e } = this.node.getProps();
    Er(e) && (this.unmountControls = e.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: e } = this.node.getProps(), { animate: n } = this.node.prevProps || {};
    e !== n && this.updateAnimationControlsSubscription();
  }
  unmount() {
    this.node.animationState.reset(), this.unmountControls?.();
  }
}
let Zm = 0;
class Jm extends ye {
  constructor() {
    super(...arguments), this.id = Zm++;
  }
  update() {
    if (!this.node.presenceContext)
      return;
    const { isPresent: e, onExitComplete: n } = this.node.presenceContext, { isPresent: r } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || e === r)
      return;
    const s = this.node.animationState.setActive("exit", !e);
    n && !e && s.then(() => {
      n(this.id);
    });
  }
  mount() {
    const { register: e, onExitComplete: n } = this.node.presenceContext || {};
    n && n(this.id), e && (this.unmount = e(this.id));
  }
  unmount() {
  }
}
const Qm = {
  animation: {
    Feature: qm
  },
  exit: {
    Feature: Jm
  }
};
function Hn(t) {
  return {
    point: {
      x: t.pageX,
      y: t.pageY
    }
  };
}
const tp = (t) => (e) => bi(e) && t(e, Hn(e));
function Mn(t, e, n, r) {
  return Dn(t, e, tp(n), r);
}
const Al = ({ current: t }) => t ? t.ownerDocument.defaultView : null, ba = (t, e) => Math.abs(t - e);
function ep(t, e) {
  const n = ba(t.x, e.x), r = ba(t.y, e.y);
  return Math.sqrt(n ** 2 + r ** 2);
}
const wa = /* @__PURE__ */ new Set(["auto", "scroll"]);
class Ml {
  constructor(e, n, { transformPagePoint: r, contextWindow: s = window, dragSnapToOrigin: o = !1, distanceThreshold: i = 3, element: a } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (m) => {
      this.handleScroll(m.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const m = gs(this.lastMoveEventInfo, this.history), p = this.startEvent !== null, x = ep(m.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!p && !x)
        return;
      const { point: w } = m, { timestamp: j } = ft;
      this.history.push({ ...w, timestamp: j });
      const { onStart: T, onMove: y } = this.handlers;
      p || (T && T(this.lastMoveEvent, m), this.startEvent = this.lastMoveEvent), y && y(this.lastMoveEvent, m);
    }, this.handlePointerMove = (m, p) => {
      this.lastMoveEvent = m, this.lastMoveEventInfo = ps(p, this.transformPagePoint), Y.update(this.updatePoint, !0);
    }, this.handlePointerUp = (m, p) => {
      this.end();
      const { onEnd: x, onSessionEnd: w, resumeAnimation: j } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && j && j(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const T = gs(m.type === "pointercancel" ? this.lastMoveEventInfo : ps(p, this.transformPagePoint), this.history);
      this.startEvent && x && x(m, T), w && w(m, T);
    }, !bi(e))
      return;
    this.dragSnapToOrigin = o, this.handlers = n, this.transformPagePoint = r, this.distanceThreshold = i, this.contextWindow = s || window;
    const l = Hn(e), d = ps(l, this.transformPagePoint), { point: u } = d, { timestamp: f } = ft;
    this.history = [{ ...u, timestamp: f }];
    const { onSessionStart: h } = n;
    h && h(e, gs(d, this.history)), this.removeListeners = _n(Mn(this.contextWindow, "pointermove", this.handlePointerMove), Mn(this.contextWindow, "pointerup", this.handlePointerUp), Mn(this.contextWindow, "pointercancel", this.handlePointerUp)), a && this.startScrollTracking(a);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(e) {
    let n = e.parentElement;
    for (; n; ) {
      const r = getComputedStyle(n);
      (wa.has(r.overflowX) || wa.has(r.overflowY)) && this.scrollPositions.set(n, {
        x: n.scrollLeft,
        y: n.scrollTop
      }), n = n.parentElement;
    }
    this.scrollPositions.set(window, {
      x: window.scrollX,
      y: window.scrollY
    }), window.addEventListener("scroll", this.onElementScroll, {
      capture: !0
    }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
      window.removeEventListener("scroll", this.onElementScroll, {
        capture: !0
      }), window.removeEventListener("scroll", this.onWindowScroll);
    };
  }
  /**
   * Handle scroll compensation during drag.
   *
   * For element scroll: adjusts history origin since pageX/pageY doesn't change.
   * For window scroll: adjusts lastMoveEventInfo since pageX/pageY would change.
   */
  handleScroll(e) {
    const n = this.scrollPositions.get(e);
    if (!n)
      return;
    const r = e === window, s = r ? { x: window.scrollX, y: window.scrollY } : {
      x: e.scrollLeft,
      y: e.scrollTop
    }, o = { x: s.x - n.x, y: s.y - n.y };
    o.x === 0 && o.y === 0 || (r ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += o.x, this.lastMoveEventInfo.point.y += o.y) : this.history.length > 0 && (this.history[0].x -= o.x, this.history[0].y -= o.y), this.scrollPositions.set(e, s), Y.update(this.updatePoint, !0));
  }
  updateHandlers(e) {
    this.handlers = e;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), xe(this.updatePoint);
  }
}
function ps(t, e) {
  return e ? { point: e(t.point) } : t;
}
function va(t, e) {
  return { x: t.x - e.x, y: t.y - e.y };
}
function gs({ point: t }, e) {
  return {
    point: t,
    delta: va(t, kl(e)),
    offset: va(t, np(e)),
    velocity: rp(e, 0.1)
  };
}
function np(t) {
  return t[0];
}
function kl(t) {
  return t[t.length - 1];
}
function rp(t, e) {
  if (t.length < 2)
    return { x: 0, y: 0 };
  let n = t.length - 1, r = null;
  const s = kl(t);
  for (; n >= 0 && (r = t[n], !(s.timestamp - r.timestamp > /* @__PURE__ */ _t(e))); )
    n--;
  if (!r)
    return { x: 0, y: 0 };
  r === t[0] && t.length > 2 && s.timestamp - r.timestamp > /* @__PURE__ */ _t(e) * 2 && (r = t[1]);
  const o = /* @__PURE__ */ Bt(s.timestamp - r.timestamp);
  if (o === 0)
    return { x: 0, y: 0 };
  const i = {
    x: (s.x - r.x) / o,
    y: (s.y - r.y) / o
  };
  return i.x === 1 / 0 && (i.x = 0), i.y === 1 / 0 && (i.y = 0), i;
}
function sp(t, { min: e, max: n }, r) {
  return e !== void 0 && t < e ? t = r ? q(e, t, r.min) : Math.max(t, e) : n !== void 0 && t > n && (t = r ? q(n, t, r.max) : Math.min(t, n)), t;
}
function Ta(t, e, n) {
  return {
    min: e !== void 0 ? t.min + e : void 0,
    max: n !== void 0 ? t.max + n - (t.max - t.min) : void 0
  };
}
function ip(t, { top: e, left: n, bottom: r, right: s }) {
  return {
    x: Ta(t.x, n, s),
    y: Ta(t.y, e, r)
  };
}
function ja(t, e) {
  let n = e.min - t.min, r = e.max - t.max;
  return e.max - e.min < t.max - t.min && ([n, r] = [r, n]), { min: n, max: r };
}
function op(t, e) {
  return {
    x: ja(t.x, e.x),
    y: ja(t.y, e.y)
  };
}
function ap(t, e) {
  let n = 0.5;
  const r = jt(t), s = jt(e);
  return s > r ? n = /* @__PURE__ */ kn(e.min, e.max - r, t.min) : r > s && (n = /* @__PURE__ */ kn(t.min, t.max - s, e.min)), se(0, 1, n);
}
function cp(t, e) {
  const n = {};
  return e.min !== void 0 && (n.min = e.min - t.min), e.max !== void 0 && (n.max = e.max - t.min), n;
}
const Ks = 0.35;
function lp(t = Ks) {
  return t === !1 ? t = 0 : t === !0 && (t = Ks), {
    x: Pa(t, "left", "right"),
    y: Pa(t, "top", "bottom")
  };
}
function Pa(t, e, n) {
  return {
    min: Ca(t, e),
    max: Ca(t, n)
  };
}
function Ca(t, e) {
  return typeof t == "number" ? t : t[e] || 0;
}
const up = /* @__PURE__ */ new WeakMap();
class dp {
  constructor(e) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = ot(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = e;
  }
  start(e, { snapToCursor: n = !1, distanceThreshold: r } = {}) {
    const { presenceContext: s } = this.visualElement;
    if (s && s.isPresent === !1)
      return;
    const o = (f) => {
      n && this.snapToCursor(Hn(f).point), this.stopAnimation();
    }, i = (f, h) => {
      const { drag: m, dragPropagation: p, onDragStart: x } = this.getProps();
      if (m && !p && (this.openDragLock && this.openDragLock(), this.openDragLock = zf(m), !this.openDragLock))
        return;
      this.latestPointerEvent = f, this.latestPanInfo = h, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), ne((j) => {
        let T = this.getAxisMotionValue(j).get() || 0;
        if (re.test(T)) {
          const { projection: y } = this.visualElement;
          if (y && y.layout) {
            const R = y.layout.layoutBox[j];
            R && (T = jt(R) * (parseFloat(T) / 100));
          }
        }
        this.originPoint[j] = T;
      }), x && Y.update(() => x(f, h), !1, !0), Ds(this.visualElement, "transform");
      const { animationState: w } = this.visualElement;
      w && w.setActive("whileDrag", !0);
    }, a = (f, h) => {
      this.latestPointerEvent = f, this.latestPanInfo = h;
      const { dragPropagation: m, dragDirectionLock: p, onDirectionLock: x, onDrag: w } = this.getProps();
      if (!m && !this.openDragLock)
        return;
      const { offset: j } = h;
      if (p && this.currentDirection === null) {
        this.currentDirection = hp(j), this.currentDirection !== null && x && x(this.currentDirection);
        return;
      }
      this.updateAxis("x", h.point, j), this.updateAxis("y", h.point, j), this.visualElement.render(), w && Y.update(() => w(f, h), !1, !0);
    }, l = (f, h) => {
      this.latestPointerEvent = f, this.latestPanInfo = h, this.stop(f, h), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, d = () => {
      const { dragSnapToOrigin: f } = this.getProps();
      (f || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: u } = this.getProps();
    this.panSession = new Ml(e, {
      onSessionStart: o,
      onStart: i,
      onMove: a,
      onSessionEnd: l,
      resumeAnimation: d
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: u,
      distanceThreshold: r,
      contextWindow: Al(this.visualElement),
      element: this.visualElement.current
    });
  }
  /**
   * @internal
   */
  stop(e, n) {
    const r = e || this.latestPointerEvent, s = n || this.latestPanInfo, o = this.isDragging;
    if (this.cancel(), !o || !s || !r)
      return;
    const { velocity: i } = s;
    this.startAnimation(i);
    const { onDragEnd: a } = this.getProps();
    a && Y.postRender(() => a(r, s));
  }
  /**
   * @internal
   */
  cancel() {
    this.isDragging = !1;
    const { projection: e, animationState: n } = this.visualElement;
    e && (e.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: r } = this.getProps();
    !r && this.openDragLock && (this.openDragLock(), this.openDragLock = null), n && n.setActive("whileDrag", !1);
  }
  /**
   * Clean up the pan session without modifying other drag state.
   * This is used during unmount to ensure event listeners are removed
   * without affecting projection animations or drag locks.
   * @internal
   */
  endPanSession() {
    this.panSession && this.panSession.end(), this.panSession = void 0;
  }
  updateAxis(e, n, r) {
    const { drag: s } = this.getProps();
    if (!r || !cr(e, s, this.currentDirection))
      return;
    const o = this.getAxisMotionValue(e);
    let i = this.originPoint[e] + r[e];
    this.constraints && this.constraints[e] && (i = sp(i, this.constraints[e], this.elastic[e])), o.set(i);
  }
  resolveConstraints() {
    const { dragConstraints: e, dragElastic: n } = this.getProps(), r = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout, s = this.constraints;
    e && Ge(e) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : e && r ? this.constraints = ip(r.layoutBox, e) : this.constraints = !1, this.elastic = lp(n), s !== this.constraints && !Ge(e) && r && this.constraints && !this.hasMutatedConstraints && ne((o) => {
      this.constraints !== !1 && this.getAxisMotionValue(o) && (this.constraints[o] = cp(r.layoutBox[o], this.constraints[o]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: e, onMeasureDragConstraints: n } = this.getProps();
    if (!e || !Ge(e))
      return !1;
    const r = e.current;
    le(r !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
    const { projection: s } = this.visualElement;
    if (!s || !s.layout)
      return !1;
    const o = wh(r, s.root, this.visualElement.getTransformPagePoint());
    let i = op(s.layout.layoutBox, o);
    if (n) {
      const a = n(xh(i));
      this.hasMutatedConstraints = !!a, a && (i = Qc(a));
    }
    return i;
  }
  startAnimation(e) {
    const { drag: n, dragMomentum: r, dragElastic: s, dragTransition: o, dragSnapToOrigin: i, onDragTransitionEnd: a } = this.getProps(), l = this.constraints || {}, d = ne((u) => {
      if (!cr(u, n, this.currentDirection))
        return;
      let f = l && l[u] || {};
      i && (f = { min: 0, max: 0 });
      const h = s ? 200 : 1e6, m = s ? 40 : 1e7, p = {
        type: "inertia",
        velocity: r ? e[u] : 0,
        bounceStiffness: h,
        bounceDamping: m,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...o,
        ...f
      };
      return this.startAxisValueAnimation(u, p);
    });
    return Promise.all(d).then(a);
  }
  startAxisValueAnimation(e, n) {
    const r = this.getAxisMotionValue(e);
    return Ds(this.visualElement, e), r.start(mi(e, r, 0, n, this.visualElement, !1));
  }
  stopAnimation() {
    ne((e) => this.getAxisMotionValue(e).stop());
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(e) {
    const n = `_drag${e.toUpperCase()}`, r = this.visualElement.getProps(), s = r[n];
    return s || this.visualElement.getValue(e, (r.initial ? r.initial[e] : void 0) || 0);
  }
  snapToCursor(e) {
    ne((n) => {
      const { drag: r } = this.getProps();
      if (!cr(n, r, this.currentDirection))
        return;
      const { projection: s } = this.visualElement, o = this.getAxisMotionValue(n);
      if (s && s.layout) {
        const { min: i, max: a } = s.layout.layoutBox[n], l = o.get() || 0;
        o.set(e[n] - q(i, a, 0.5) + l);
      }
    });
  }
  /**
   * When the viewport resizes we want to check if the measured constraints
   * have changed and, if so, reposition the element within those new constraints
   * relative to where it was before the resize.
   */
  scalePositionWithinConstraints() {
    if (!this.visualElement.current)
      return;
    const { drag: e, dragConstraints: n } = this.getProps(), { projection: r } = this.visualElement;
    if (!Ge(n) || !r || !this.constraints)
      return;
    this.stopAnimation();
    const s = { x: 0, y: 0 };
    ne((i) => {
      const a = this.getAxisMotionValue(i);
      if (a && this.constraints !== !1) {
        const l = a.get();
        s[i] = ap({ min: l, max: l }, this.constraints[i]);
      }
    });
    const { transformTemplate: o } = this.visualElement.getProps();
    this.visualElement.current.style.transform = o ? o({}, "") : "none", r.root && r.root.updateScroll(), r.updateLayout(), this.constraints = !1, this.resolveConstraints(), ne((i) => {
      if (!cr(i, e, null))
        return;
      const a = this.getAxisMotionValue(i), { min: l, max: d } = this.constraints[i];
      a.set(q(l, d, s[i]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    up.set(this.visualElement, this);
    const e = this.visualElement.current, n = Mn(e, "pointerdown", (d) => {
      const { drag: u, dragListener: f = !0 } = this.getProps(), h = d.target, m = h !== e && Zf(h);
      u && f && !m && this.start(d);
    });
    let r;
    const s = () => {
      const { dragConstraints: d } = this.getProps();
      Ge(d) && d.current && (this.constraints = this.resolveRefConstraints(), r || (r = fp(e, d.current, () => this.scalePositionWithinConstraints())));
    }, { projection: o } = this.visualElement, i = o.addEventListener("measure", s);
    o && !o.layout && (o.root && o.root.updateScroll(), o.updateLayout()), Y.read(s);
    const a = Dn(window, "resize", () => this.scalePositionWithinConstraints()), l = o.addEventListener("didUpdate", (({ delta: d, hasLayoutChanged: u }) => {
      this.isDragging && u && (ne((f) => {
        const h = this.getAxisMotionValue(f);
        h && (this.originPoint[f] += d[f].translate, h.set(h.get() + d[f].translate));
      }), this.visualElement.render());
    }));
    return () => {
      a(), n(), i(), l && l(), r && r();
    };
  }
  getProps() {
    const e = this.visualElement.getProps(), { drag: n = !1, dragDirectionLock: r = !1, dragPropagation: s = !1, dragConstraints: o = !1, dragElastic: i = Ks, dragMomentum: a = !0 } = e;
    return {
      ...e,
      drag: n,
      dragDirectionLock: r,
      dragPropagation: s,
      dragConstraints: o,
      dragElastic: i,
      dragMomentum: a
    };
  }
}
function Sa(t) {
  let e = !0;
  return () => {
    if (e) {
      e = !1;
      return;
    }
    t();
  };
}
function fp(t, e, n) {
  const r = No(t, Sa(n)), s = No(e, Sa(n));
  return () => {
    r(), s();
  };
}
function cr(t, e, n) {
  return (e === !0 || e === t) && (n === null || n === t);
}
function hp(t, e = 10) {
  let n = null;
  return Math.abs(t.y) > e ? n = "y" : Math.abs(t.x) > e && (n = "x"), n;
}
class mp extends ye {
  constructor(e) {
    super(e), this.removeGroupControls = Wt, this.removeListeners = Wt, this.controls = new dp(e);
  }
  mount() {
    const { dragControls: e } = this.node.getProps();
    e && (this.removeGroupControls = e.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Wt;
  }
  update() {
    const { dragControls: e } = this.node.getProps(), { dragControls: n } = this.node.prevProps || {};
    e !== n && (this.removeGroupControls(), e && (this.removeGroupControls = e.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const xs = (t) => (e, n) => {
  t && Y.update(() => t(e, n), !1, !0);
};
class pp extends ye {
  constructor() {
    super(...arguments), this.removePointerDownListener = Wt;
  }
  onPointerDown(e) {
    this.session = new Ml(e, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Al(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: e, onPanStart: n, onPan: r, onPanEnd: s } = this.node.getProps();
    return {
      onSessionStart: xs(e),
      onStart: xs(n),
      onMove: xs(r),
      onEnd: (o, i) => {
        delete this.session, s && Y.postRender(() => s(o, i));
      }
    };
  }
  mount() {
    this.removePointerDownListener = Mn(this.node.current, "pointerdown", (e) => this.onPointerDown(e));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let ys = !1;
class gp extends Eu {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: e, layoutGroup: n, switchLayoutGroup: r, layoutId: s } = this.props, { projection: o } = e;
    o && (n.group && n.group.add(o), r && r.register && s && r.register(o), ys && o.root.didUpdate(), o.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), o.setOptions({
      ...o.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), xr.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(e) {
    const { layoutDependency: n, visualElement: r, drag: s, isPresent: o } = this.props, { projection: i } = r;
    return i && (i.isPresent = o, e.layoutDependency !== n && i.setOptions({
      ...i.options,
      layoutDependency: n
    }), ys = !0, s || e.layoutDependency !== n || n === void 0 || e.isPresent !== o ? i.willUpdate() : this.safeToRemove(), e.isPresent !== o && (o ? i.promote() : i.relegate() || Y.postRender(() => {
      const a = i.getStack();
      (!a || !a.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { projection: e } = this.props.visualElement;
    e && (e.root.didUpdate(), yi.postRender(() => {
      !e.currentAnimation && e.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: e, layoutGroup: n, switchLayoutGroup: r } = this.props, { projection: s } = e;
    ys = !0, s && (s.scheduleCheckAfterUnmount(), n && n.group && n.group.remove(s), r && r.deregister && r.deregister(s));
  }
  safeToRemove() {
    const { safeToRemove: e } = this.props;
    e && e();
  }
  render() {
    return null;
  }
}
function El(t) {
  const [e, n] = jm(), r = wt(Xa);
  return c.jsx(gp, { ...t, layoutGroup: r, switchLayoutGroup: wt(Rl), isPresent: e, safeToRemove: n });
}
const xp = {
  pan: {
    Feature: pp
  },
  drag: {
    Feature: mp,
    ProjectionNode: wl,
    MeasureLayout: El
  }
};
function Ia(t, e, n) {
  const { props: r } = t;
  t.animationState && r.whileHover && t.animationState.setActive("whileHover", n === "Start");
  const s = "onHover" + n, o = r[s];
  o && Y.postRender(() => o(e, Hn(e)));
}
class yp extends ye {
  mount() {
    const { current: e } = this.node;
    e && (this.unmount = Yf(e, (n, r) => (Ia(this.node, r, "Start"), (s) => Ia(this.node, s, "End"))));
  }
  unmount() {
  }
}
class bp extends ye {
  constructor() {
    super(...arguments), this.isActive = !1;
  }
  onFocus() {
    let e = !1;
    try {
      e = this.node.current.matches(":focus-visible");
    } catch {
      e = !0;
    }
    !e || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = _n(Dn(this.node.current, "focus", () => this.onFocus()), Dn(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Ra(t, e, n) {
  const { props: r } = t;
  if (t.current instanceof HTMLButtonElement && t.current.disabled)
    return;
  t.animationState && r.whileTap && t.animationState.setActive("whileTap", n === "Start");
  const s = "onTap" + (n === "End" ? "" : n), o = r[s];
  o && Y.postRender(() => o(e, Hn(e)));
}
class wp extends ye {
  mount() {
    const { current: e } = this.node;
    if (!e)
      return;
    const { globalTapTarget: n, propagate: r } = this.node.props;
    this.unmount = Qf(e, (s, o) => (Ra(this.node, o, "Start"), (i, { success: a }) => Ra(this.node, i, a ? "End" : "Cancel")), {
      useGlobalTarget: n,
      stopPropagation: r?.tap === !1
    });
  }
  unmount() {
  }
}
const zs = /* @__PURE__ */ new WeakMap(), bs = /* @__PURE__ */ new WeakMap(), vp = (t) => {
  const e = zs.get(t.target);
  e && e(t);
}, Tp = (t) => {
  t.forEach(vp);
};
function jp({ root: t, ...e }) {
  const n = t || document;
  bs.has(n) || bs.set(n, {});
  const r = bs.get(n), s = JSON.stringify(e);
  return r[s] || (r[s] = new IntersectionObserver(Tp, { root: t, ...e })), r[s];
}
function Pp(t, e, n) {
  const r = jp(e);
  return zs.set(t, n), r.observe(t), () => {
    zs.delete(t), r.unobserve(t);
  };
}
const Cp = {
  some: 0,
  all: 1
};
class Sp extends ye {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    this.unmount();
    const { viewport: e = {} } = this.node.getProps(), { root: n, margin: r, amount: s = "some", once: o } = e, i = {
      root: n ? n.current : void 0,
      rootMargin: r,
      threshold: typeof s == "number" ? s : Cp[s]
    }, a = (l) => {
      const { isIntersecting: d } = l;
      if (this.isInView === d || (this.isInView = d, o && !d && this.hasEnteredView))
        return;
      d && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", d);
      const { onViewportEnter: u, onViewportLeave: f } = this.node.getProps(), h = d ? u : f;
      h && h(l);
    };
    return Pp(this.node.current, i, a);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: e, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(Ip(e, n)) && this.startObserver();
  }
  unmount() {
  }
}
function Ip({ viewport: t = {} }, { viewport: e = {} } = {}) {
  return (n) => t[n] !== e[n];
}
const Rp = {
  inView: {
    Feature: Sp
  },
  tap: {
    Feature: wp
  },
  focus: {
    Feature: bp
  },
  hover: {
    Feature: yp
  }
}, Fp = {
  layout: {
    ProjectionNode: wl,
    MeasureLayout: El
  }
}, Ap = {
  ...Qm,
  ...Rp,
  ...xp,
  ...Fp
}, U = /* @__PURE__ */ Gm(Ap, Xm), Fa = (t) => {
  let e;
  const n = /* @__PURE__ */ new Set(), r = (d, u) => {
    const f = typeof d == "function" ? d(e) : d;
    if (!Object.is(f, e)) {
      const h = e;
      e = u ?? (typeof f != "object" || f === null) ? f : Object.assign({}, e, f), n.forEach((m) => m(e, h));
    }
  }, s = () => e, a = { setState: r, getState: s, getInitialState: () => l, subscribe: (d) => (n.add(d), () => n.delete(d)) }, l = e = t(r, s, a);
  return a;
}, Mp = ((t) => t ? Fa(t) : Fa), kp = (t) => t;
function Ep(t, e = kp) {
  const n = ae.useSyncExternalStore(
    t.subscribe,
    ae.useCallback(() => e(t.getState()), [t, e]),
    ae.useCallback(() => e(t.getInitialState()), [t, e])
  );
  return ae.useDebugValue(n), n;
}
const Aa = (t) => {
  const e = Mp(t), n = (r) => Ep(e, r);
  return Object.assign(n, e), n;
}, Np = ((t) => t ? Aa(t) : Aa);
function Op(t) {
  return nt(t) && !Rt(t) && !Gn(t) && Symbol.asyncIterator in t;
}
function Rt(t) {
  return Array.isArray(t);
}
function Nl(t) {
  return typeof t == "bigint";
}
function Yn(t) {
  return typeof t == "boolean";
}
function Ii(t) {
  return t instanceof globalThis.Date;
}
function Dp(t) {
  return typeof t == "function";
}
function Vp(t) {
  return nt(t) && !Rt(t) && !Gn(t) && Symbol.iterator in t;
}
function Lp(t) {
  return t === null;
}
function ie(t) {
  return typeof t == "number";
}
function nt(t) {
  return typeof t == "object" && t !== null;
}
function Ol(t) {
  return t instanceof globalThis.RegExp;
}
function J(t) {
  return typeof t == "string";
}
function $p(t) {
  return typeof t == "symbol";
}
function Gn(t) {
  return t instanceof globalThis.Uint8Array;
}
function tt(t) {
  return t === void 0;
}
function Bp(t) {
  return t.map((e) => Rr(e));
}
function Up(t) {
  return new Date(t.getTime());
}
function Wp(t) {
  return new Uint8Array(t);
}
function _p(t) {
  return new RegExp(t.source, t.flags);
}
function Kp(t) {
  const e = {};
  for (const n of Object.getOwnPropertyNames(t))
    e[n] = Rr(t[n]);
  for (const n of Object.getOwnPropertySymbols(t))
    e[n] = Rr(t[n]);
  return e;
}
function Rr(t) {
  return Rt(t) ? Bp(t) : Ii(t) ? Up(t) : Gn(t) ? Wp(t) : Ol(t) ? _p(t) : nt(t) ? Kp(t) : t;
}
function Et(t) {
  return Rr(t);
}
function Ri(t, e) {
  return Et(e === void 0 ? t : { ...e, ...t });
}
function zp(t) {
  return t !== null && typeof t == "object";
}
function Hp(t) {
  return globalThis.Array.isArray(t) && !globalThis.ArrayBuffer.isView(t);
}
function Yp(t) {
  return t === void 0;
}
function Gp(t) {
  return typeof t == "number";
}
var Hs;
(function(t) {
  t.InstanceMode = "default", t.ExactOptionalPropertyTypes = !1, t.AllowArrayObject = !1, t.AllowNaN = !1, t.AllowNullVoid = !1;
  function e(i, a) {
    return t.ExactOptionalPropertyTypes ? a in i : i[a] !== void 0;
  }
  t.IsExactOptionalProperty = e;
  function n(i) {
    const a = zp(i);
    return t.AllowArrayObject ? a : a && !Hp(i);
  }
  t.IsObjectLike = n;
  function r(i) {
    return n(i) && !(i instanceof Date) && !(i instanceof Uint8Array);
  }
  t.IsRecordLike = r;
  function s(i) {
    return t.AllowNaN ? Gp(i) : Number.isFinite(i);
  }
  t.IsNumberLike = s;
  function o(i) {
    const a = Yp(i);
    return t.AllowNullVoid ? a || i === null : a;
  }
  t.IsVoidLike = o;
})(Hs || (Hs = {}));
function Xp(t) {
  return globalThis.Object.freeze(t).map((e) => Fr(e));
}
function qp(t) {
  const e = {};
  for (const n of Object.getOwnPropertyNames(t))
    e[n] = Fr(t[n]);
  for (const n of Object.getOwnPropertySymbols(t))
    e[n] = Fr(t[n]);
  return globalThis.Object.freeze(e);
}
function Fr(t) {
  return Rt(t) ? Xp(t) : Ii(t) ? t : Gn(t) ? t : Ol(t) ? t : nt(t) ? qp(t) : t;
}
function F(t, e) {
  const n = e !== void 0 ? { ...e, ...t } : t;
  switch (Hs.InstanceMode) {
    case "freeze":
      return Fr(n);
    case "clone":
      return Et(n);
    default:
      return n;
  }
}
class Ve extends Error {
  constructor(e) {
    super(e);
  }
}
const Ut = /* @__PURE__ */ Symbol.for("TypeBox.Transform"), Xn = /* @__PURE__ */ Symbol.for("TypeBox.Readonly"), fe = /* @__PURE__ */ Symbol.for("TypeBox.Optional"), Dr = /* @__PURE__ */ Symbol.for("TypeBox.Hint"), O = /* @__PURE__ */ Symbol.for("TypeBox.Kind");
function Fi(t) {
  return nt(t) && t[Xn] === "Readonly";
}
function be(t) {
  return nt(t) && t[fe] === "Optional";
}
function Dl(t) {
  return $(t, "Any");
}
function Vl(t) {
  return $(t, "Argument");
}
function hn(t) {
  return $(t, "Array");
}
function Vr(t) {
  return $(t, "AsyncIterator");
}
function Lr(t) {
  return $(t, "BigInt");
}
function qn(t) {
  return $(t, "Boolean");
}
function mn(t) {
  return $(t, "Computed");
}
function pn(t) {
  return $(t, "Constructor");
}
function Zp(t) {
  return $(t, "Date");
}
function gn(t) {
  return $(t, "Function");
}
function xn(t) {
  return $(t, "Integer");
}
function Ht(t) {
  return $(t, "Intersect");
}
function $r(t) {
  return $(t, "Iterator");
}
function $(t, e) {
  return nt(t) && O in t && t[O] === e;
}
function Ll(t) {
  return Yn(t) || ie(t) || J(t);
}
function Le(t) {
  return $(t, "Literal");
}
function $e(t) {
  return $(t, "MappedKey");
}
function Dt(t) {
  return $(t, "MappedResult");
}
function Zn(t) {
  return $(t, "Never");
}
function Jp(t) {
  return $(t, "Not");
}
function Ai(t) {
  return $(t, "Null");
}
function yn(t) {
  return $(t, "Number");
}
function ee(t) {
  return $(t, "Object");
}
function Br(t) {
  return $(t, "Promise");
}
function Ur(t) {
  return $(t, "Record");
}
function St(t) {
  return $(t, "Ref");
}
function $l(t) {
  return $(t, "RegExp");
}
function Jn(t) {
  return $(t, "String");
}
function Mi(t) {
  return $(t, "Symbol");
}
function Be(t) {
  return $(t, "TemplateLiteral");
}
function Qp(t) {
  return $(t, "This");
}
function Wr(t) {
  return nt(t) && Ut in t;
}
function Ue(t) {
  return $(t, "Tuple");
}
function ki(t) {
  return $(t, "Undefined");
}
function ut(t) {
  return $(t, "Union");
}
function tg(t) {
  return $(t, "Uint8Array");
}
function eg(t) {
  return $(t, "Unknown");
}
function ng(t) {
  return $(t, "Unsafe");
}
function rg(t) {
  return $(t, "Void");
}
function sg(t) {
  return nt(t) && O in t && J(t[O]);
}
function ge(t) {
  return Dl(t) || Vl(t) || hn(t) || qn(t) || Lr(t) || Vr(t) || mn(t) || pn(t) || Zp(t) || gn(t) || xn(t) || Ht(t) || $r(t) || Le(t) || $e(t) || Dt(t) || Zn(t) || Jp(t) || Ai(t) || yn(t) || ee(t) || Br(t) || Ur(t) || St(t) || $l(t) || Jn(t) || Mi(t) || Be(t) || Qp(t) || Ue(t) || ki(t) || ut(t) || tg(t) || eg(t) || ng(t) || rg(t) || sg(t);
}
const ig = [
  "Argument",
  "Any",
  "Array",
  "AsyncIterator",
  "BigInt",
  "Boolean",
  "Computed",
  "Constructor",
  "Date",
  "Enum",
  "Function",
  "Integer",
  "Intersect",
  "Iterator",
  "Literal",
  "MappedKey",
  "MappedResult",
  "Not",
  "Null",
  "Number",
  "Object",
  "Promise",
  "Record",
  "Ref",
  "RegExp",
  "String",
  "Symbol",
  "TemplateLiteral",
  "This",
  "Tuple",
  "Undefined",
  "Union",
  "Uint8Array",
  "Unknown",
  "Void"
];
function Bl(t) {
  try {
    return new RegExp(t), !0;
  } catch {
    return !1;
  }
}
function Ei(t) {
  if (!J(t))
    return !1;
  for (let e = 0; e < t.length; e++) {
    const n = t.charCodeAt(e);
    if (n >= 7 && n <= 13 || n === 27 || n === 127)
      return !1;
  }
  return !0;
}
function Ul(t) {
  return Ni(t) || mt(t);
}
function Sn(t) {
  return tt(t) || Nl(t);
}
function z(t) {
  return tt(t) || ie(t);
}
function Ni(t) {
  return tt(t) || Yn(t);
}
function _(t) {
  return tt(t) || J(t);
}
function og(t) {
  return tt(t) || J(t) && Ei(t) && Bl(t);
}
function ag(t) {
  return tt(t) || J(t) && Ei(t);
}
function Wl(t) {
  return tt(t) || mt(t);
}
function Ar(t) {
  return nt(t) && t[fe] === "Optional";
}
function Zt(t) {
  return B(t, "Any") && _(t.$id);
}
function cg(t) {
  return B(t, "Argument") && ie(t.index);
}
function We(t) {
  return B(t, "Array") && t.type === "array" && _(t.$id) && mt(t.items) && z(t.minItems) && z(t.maxItems) && Ni(t.uniqueItems) && Wl(t.contains) && z(t.minContains) && z(t.maxContains);
}
function Oi(t) {
  return B(t, "AsyncIterator") && t.type === "AsyncIterator" && _(t.$id) && mt(t.items);
}
function _r(t) {
  return B(t, "BigInt") && t.type === "bigint" && _(t.$id) && Sn(t.exclusiveMaximum) && Sn(t.exclusiveMinimum) && Sn(t.maximum) && Sn(t.minimum) && Sn(t.multipleOf);
}
function _e(t) {
  return B(t, "Boolean") && t.type === "boolean" && _(t.$id);
}
function lg(t) {
  return B(t, "Computed") && J(t.target) && Rt(t.parameters) && t.parameters.every((e) => mt(e));
}
function Kr(t) {
  return B(t, "Constructor") && t.type === "Constructor" && _(t.$id) && Rt(t.parameters) && t.parameters.every((e) => mt(e)) && mt(t.returns);
}
function zr(t) {
  return B(t, "Date") && t.type === "Date" && _(t.$id) && z(t.exclusiveMaximumTimestamp) && z(t.exclusiveMinimumTimestamp) && z(t.maximumTimestamp) && z(t.minimumTimestamp) && z(t.multipleOfTimestamp);
}
function Hr(t) {
  return B(t, "Function") && t.type === "Function" && _(t.$id) && Rt(t.parameters) && t.parameters.every((e) => mt(e)) && mt(t.returns);
}
function he(t) {
  return B(t, "Integer") && t.type === "integer" && _(t.$id) && z(t.exclusiveMaximum) && z(t.exclusiveMinimum) && z(t.maximum) && z(t.minimum) && z(t.multipleOf);
}
function _l(t) {
  return nt(t) && Object.entries(t).every(([e, n]) => Ei(e) && mt(n));
}
function Ke(t) {
  return B(t, "Intersect") && !(J(t.type) && t.type !== "object") && Rt(t.allOf) && t.allOf.every((e) => mt(e) && !pg(e)) && _(t.type) && (Ni(t.unevaluatedProperties) || Wl(t.unevaluatedProperties)) && _(t.$id);
}
function Di(t) {
  return B(t, "Iterator") && t.type === "Iterator" && _(t.$id) && mt(t.items);
}
function B(t, e) {
  return nt(t) && O in t && t[O] === e;
}
function Kl(t) {
  return we(t) && J(t.const);
}
function zl(t) {
  return we(t) && ie(t.const);
}
function Hl(t) {
  return we(t) && Yn(t.const);
}
function we(t) {
  return B(t, "Literal") && _(t.$id) && ug(t.const);
}
function ug(t) {
  return Yn(t) || ie(t) || J(t);
}
function dg(t) {
  return B(t, "MappedKey") && Rt(t.keys) && t.keys.every((e) => ie(e) || J(e));
}
function fg(t) {
  return B(t, "MappedResult") && _l(t.properties);
}
function ve(t) {
  return B(t, "Never") && nt(t.not) && Object.getOwnPropertyNames(t.not).length === 0;
}
function rn(t) {
  return B(t, "Not") && mt(t.not);
}
function Vi(t) {
  return B(t, "Null") && t.type === "null" && _(t.$id);
}
function Ct(t) {
  return B(t, "Number") && t.type === "number" && _(t.$id) && z(t.exclusiveMaximum) && z(t.exclusiveMinimum) && z(t.maximum) && z(t.minimum) && z(t.multipleOf);
}
function Z(t) {
  return B(t, "Object") && t.type === "object" && _(t.$id) && _l(t.properties) && Ul(t.additionalProperties) && z(t.minProperties) && z(t.maxProperties);
}
function Li(t) {
  return B(t, "Promise") && t.type === "Promise" && _(t.$id) && mt(t.item);
}
function ht(t) {
  return B(t, "Record") && t.type === "object" && _(t.$id) && Ul(t.additionalProperties) && nt(t.patternProperties) && ((e) => {
    const n = Object.getOwnPropertyNames(e.patternProperties);
    return n.length === 1 && Bl(n[0]) && nt(e.patternProperties) && mt(e.patternProperties[n[0]]);
  })(t);
}
function hg(t) {
  return B(t, "Ref") && _(t.$id) && J(t.$ref);
}
function Vn(t) {
  return B(t, "RegExp") && _(t.$id) && J(t.source) && J(t.flags) && z(t.maxLength) && z(t.minLength);
}
function Jt(t) {
  return B(t, "String") && t.type === "string" && _(t.$id) && z(t.minLength) && z(t.maxLength) && og(t.pattern) && ag(t.format);
}
function Ln(t) {
  return B(t, "Symbol") && t.type === "symbol" && _(t.$id);
}
function $n(t) {
  return B(t, "TemplateLiteral") && t.type === "string" && J(t.pattern) && t.pattern[0] === "^" && t.pattern[t.pattern.length - 1] === "$";
}
function mg(t) {
  return B(t, "This") && _(t.$id) && J(t.$ref);
}
function pg(t) {
  return nt(t) && Ut in t;
}
function Yr(t) {
  return B(t, "Tuple") && t.type === "array" && _(t.$id) && ie(t.minItems) && ie(t.maxItems) && t.minItems === t.maxItems && // empty
  (tt(t.items) && tt(t.additionalItems) && t.minItems === 0 || Rt(t.items) && t.items.every((e) => mt(e)));
}
function Ee(t) {
  return B(t, "Undefined") && t.type === "undefined" && _(t.$id);
}
function de(t) {
  return B(t, "Union") && _(t.$id) && nt(t) && Rt(t.anyOf) && t.anyOf.every((e) => mt(e));
}
function Qn(t) {
  return B(t, "Uint8Array") && t.type === "Uint8Array" && _(t.$id) && z(t.minByteLength) && z(t.maxByteLength);
}
function Qt(t) {
  return B(t, "Unknown") && _(t.$id);
}
function gg(t) {
  return B(t, "Unsafe");
}
function Gr(t) {
  return B(t, "Void") && t.type === "void" && _(t.$id);
}
function xg(t) {
  return nt(t) && O in t && J(t[O]) && !ig.includes(t[O]);
}
function mt(t) {
  return nt(t) && (Zt(t) || cg(t) || We(t) || _e(t) || _r(t) || Oi(t) || lg(t) || Kr(t) || zr(t) || Hr(t) || he(t) || Ke(t) || Di(t) || we(t) || dg(t) || fg(t) || ve(t) || rn(t) || Vi(t) || Ct(t) || Z(t) || Li(t) || ht(t) || hg(t) || Vn(t) || Jt(t) || Ln(t) || $n(t) || mg(t) || Yr(t) || Ee(t) || de(t) || Qn(t) || Qt(t) || gg(t) || Gr(t) || xg(t));
}
const yg = "(true|false)", yr = "(0|[1-9][0-9]*)", Yl = "(.*)", bg = "(?!.*)", sn = `^${yr}$`, on = `^${Yl}$`, wg = `^${bg}$`;
function vg(t, e) {
  return t.includes(e);
}
function Tg(t) {
  return [...new Set(t)];
}
function jg(t, e) {
  return t.filter((n) => e.includes(n));
}
function Pg(t, e) {
  return t.reduce((n, r) => jg(n, r), e);
}
function Cg(t) {
  return t.length === 1 ? t[0] : t.length > 1 ? Pg(t.slice(1), t[0]) : [];
}
function Sg(t) {
  const e = [];
  for (const n of t)
    e.push(...n);
  return e;
}
function Bn(t) {
  return F({ [O]: "Any" }, t);
}
function $i(t, e) {
  return F({ [O]: "Array", type: "array", items: t }, e);
}
function Ig(t) {
  return F({ [O]: "Argument", index: t });
}
function Bi(t, e) {
  return F({ [O]: "AsyncIterator", type: "AsyncIterator", items: t }, e);
}
function at(t, e, n) {
  return F({ [O]: "Computed", target: t, parameters: e }, n);
}
function Rg(t, e) {
  const { [e]: n, ...r } = t;
  return r;
}
function Nt(t, e) {
  return e.reduce((n, r) => Rg(n, r), t);
}
function rt(t) {
  return F({ [O]: "Never", not: {} }, t);
}
function pt(t) {
  return F({
    [O]: "MappedResult",
    properties: t
  });
}
function Ui(t, e, n) {
  return F({ [O]: "Constructor", type: "Constructor", parameters: t, returns: e }, n);
}
function tr(t, e, n) {
  return F({ [O]: "Function", type: "Function", parameters: t, returns: e }, n);
}
function Ys(t, e) {
  return F({ [O]: "Union", anyOf: t }, e);
}
function Fg(t) {
  return t.some((e) => be(e));
}
function Ma(t) {
  return t.map((e) => be(e) ? Ag(e) : e);
}
function Ag(t) {
  return Nt(t, [fe]);
}
function Mg(t, e) {
  return Fg(t) ? Pe(Ys(Ma(t), e)) : Ys(Ma(t), e);
}
function bn(t, e) {
  return t.length === 1 ? F(t[0], e) : t.length === 0 ? rt(e) : Mg(t, e);
}
function gt(t, e) {
  return t.length === 0 ? rt(e) : t.length === 1 ? F(t[0], e) : Ys(t, e);
}
class ka extends Ve {
}
function kg(t) {
  return t.replace(/\\\$/g, "$").replace(/\\\*/g, "*").replace(/\\\^/g, "^").replace(/\\\|/g, "|").replace(/\\\(/g, "(").replace(/\\\)/g, ")");
}
function Wi(t, e, n) {
  return t[e] === n && t.charCodeAt(e - 1) !== 92;
}
function ce(t, e) {
  return Wi(t, e, "(");
}
function Un(t, e) {
  return Wi(t, e, ")");
}
function Gl(t, e) {
  return Wi(t, e, "|");
}
function Eg(t) {
  if (!(ce(t, 0) && Un(t, t.length - 1)))
    return !1;
  let e = 0;
  for (let n = 0; n < t.length; n++)
    if (ce(t, n) && (e += 1), Un(t, n) && (e -= 1), e === 0 && n !== t.length - 1)
      return !1;
  return !0;
}
function Ng(t) {
  return t.slice(1, t.length - 1);
}
function Og(t) {
  let e = 0;
  for (let n = 0; n < t.length; n++)
    if (ce(t, n) && (e += 1), Un(t, n) && (e -= 1), Gl(t, n) && e === 0)
      return !0;
  return !1;
}
function Dg(t) {
  for (let e = 0; e < t.length; e++)
    if (ce(t, e))
      return !0;
  return !1;
}
function Vg(t) {
  let [e, n] = [0, 0];
  const r = [];
  for (let o = 0; o < t.length; o++)
    if (ce(t, o) && (e += 1), Un(t, o) && (e -= 1), Gl(t, o) && e === 0) {
      const i = t.slice(n, o);
      i.length > 0 && r.push(an(i)), n = o + 1;
    }
  const s = t.slice(n);
  return s.length > 0 && r.push(an(s)), r.length === 0 ? { type: "const", const: "" } : r.length === 1 ? r[0] : { type: "or", expr: r };
}
function Lg(t) {
  function e(s, o) {
    if (!ce(s, o))
      throw new ka("TemplateLiteralParser: Index must point to open parens");
    let i = 0;
    for (let a = o; a < s.length; a++)
      if (ce(s, a) && (i += 1), Un(s, a) && (i -= 1), i === 0)
        return [o, a];
    throw new ka("TemplateLiteralParser: Unclosed group parens in expression");
  }
  function n(s, o) {
    for (let i = o; i < s.length; i++)
      if (ce(s, i))
        return [o, i];
    return [o, s.length];
  }
  const r = [];
  for (let s = 0; s < t.length; s++)
    if (ce(t, s)) {
      const [o, i] = e(t, s), a = t.slice(o, i + 1);
      r.push(an(a)), s = i;
    } else {
      const [o, i] = n(t, s), a = t.slice(o, i);
      a.length > 0 && r.push(an(a)), s = i - 1;
    }
  return r.length === 0 ? { type: "const", const: "" } : r.length === 1 ? r[0] : { type: "and", expr: r };
}
function an(t) {
  return Eg(t) ? an(Ng(t)) : Og(t) ? Vg(t) : Dg(t) ? Lg(t) : { type: "const", const: kg(t) };
}
function _i(t) {
  return an(t.slice(1, t.length - 1));
}
class $g extends Ve {
}
function Bg(t) {
  return t.type === "or" && t.expr.length === 2 && t.expr[0].type === "const" && t.expr[0].const === "0" && t.expr[1].type === "const" && t.expr[1].const === "[1-9][0-9]*";
}
function Ug(t) {
  return t.type === "or" && t.expr.length === 2 && t.expr[0].type === "const" && t.expr[0].const === "true" && t.expr[1].type === "const" && t.expr[1].const === "false";
}
function Wg(t) {
  return t.type === "const" && t.const === ".*";
}
function Wn(t) {
  return Bg(t) || Wg(t) ? !1 : Ug(t) ? !0 : t.type === "and" ? t.expr.every((e) => Wn(e)) : t.type === "or" ? t.expr.every((e) => Wn(e)) : t.type === "const" ? !0 : (() => {
    throw new $g("Unknown expression type");
  })();
}
function _g(t) {
  const e = _i(t.pattern);
  return Wn(e);
}
class Kg extends Ve {
}
function* Xl(t) {
  if (t.length === 1)
    return yield* t[0];
  for (const e of t[0])
    for (const n of Xl(t.slice(1)))
      yield `${e}${n}`;
}
function* zg(t) {
  return yield* Xl(t.expr.map((e) => [...Xr(e)]));
}
function* Hg(t) {
  for (const e of t.expr)
    yield* Xr(e);
}
function* Yg(t) {
  return yield t.const;
}
function* Xr(t) {
  return t.type === "and" ? yield* zg(t) : t.type === "or" ? yield* Hg(t) : t.type === "const" ? yield* Yg(t) : (() => {
    throw new Kg("Unknown expression");
  })();
}
function ql(t) {
  const e = _i(t.pattern);
  return Wn(e) ? [...Xr(e)] : [];
}
function et(t, e) {
  return F({
    [O]: "Literal",
    const: t,
    type: typeof t
  }, e);
}
function Zl(t) {
  return F({ [O]: "Boolean", type: "boolean" }, t);
}
function Ki(t) {
  return F({ [O]: "BigInt", type: "bigint" }, t);
}
function ze(t) {
  return F({ [O]: "Number", type: "number" }, t);
}
function Ne(t) {
  return F({ [O]: "String", type: "string" }, t);
}
function* Gg(t) {
  const e = t.trim().replace(/"|'/g, "");
  return e === "boolean" ? yield Zl() : e === "number" ? yield ze() : e === "bigint" ? yield Ki() : e === "string" ? yield Ne() : yield (() => {
    const n = e.split("|").map((r) => et(r.trim()));
    return n.length === 0 ? rt() : n.length === 1 ? n[0] : bn(n);
  })();
}
function* Xg(t) {
  if (t[1] !== "{") {
    const e = et("$"), n = Gs(t.slice(1));
    return yield* [e, ...n];
  }
  for (let e = 2; e < t.length; e++)
    if (t[e] === "}") {
      const n = Gg(t.slice(2, e)), r = Gs(t.slice(e + 1));
      return yield* [...n, ...r];
    }
  yield et(t);
}
function* Gs(t) {
  for (let e = 0; e < t.length; e++)
    if (t[e] === "$") {
      const n = et(t.slice(0, e)), r = Xg(t.slice(e));
      return yield* [n, ...r];
    }
  yield et(t);
}
function qg(t) {
  return [...Gs(t)];
}
class Zg extends Ve {
}
function Jg(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Jl(t, e) {
  return Be(t) ? t.pattern.slice(1, t.pattern.length - 1) : ut(t) ? `(${t.anyOf.map((n) => Jl(n, e)).join("|")})` : yn(t) ? `${e}${yr}` : xn(t) ? `${e}${yr}` : Lr(t) ? `${e}${yr}` : Jn(t) ? `${e}${Yl}` : Le(t) ? `${e}${Jg(t.const.toString())}` : qn(t) ? `${e}${yg}` : (() => {
    throw new Zg(`Unexpected Kind '${t[O]}'`);
  })();
}
function Ea(t) {
  return `^${t.map((e) => Jl(e, "")).join("")}$`;
}
function Mr(t) {
  const n = ql(t).map((r) => et(r));
  return bn(n);
}
function Ql(t, e) {
  const n = J(t) ? Ea(qg(t)) : Ea(t);
  return F({ [O]: "TemplateLiteral", type: "string", pattern: n }, e);
}
function Qg(t) {
  return ql(t).map((n) => n.toString());
}
function tx(t) {
  const e = [];
  for (const n of t)
    e.push(...Te(n));
  return e;
}
function ex(t) {
  return [t.toString()];
}
function Te(t) {
  return [...new Set(Be(t) ? Qg(t) : ut(t) ? tx(t.anyOf) : Le(t) ? ex(t.const) : yn(t) ? ["[number]"] : xn(t) ? ["[number]"] : [])];
}
function nx(t, e, n) {
  const r = {};
  for (const s of Object.getOwnPropertyNames(e))
    r[s] = qr(t, Te(e[s]), n);
  return r;
}
function rx(t, e, n) {
  return nx(t, e.properties, n);
}
function sx(t, e, n) {
  const r = rx(t, e, n);
  return pt(r);
}
function tu(t, e) {
  return t.map((n) => eu(n, e));
}
function ix(t) {
  return t.filter((e) => !Zn(e));
}
function ox(t, e) {
  return iu(ix(tu(t, e)));
}
function ax(t) {
  return t.some((e) => Zn(e)) ? [] : t;
}
function cx(t, e) {
  return bn(ax(tu(t, e)));
}
function lx(t, e) {
  return e in t ? t[e] : e === "[number]" ? bn(t) : rt();
}
function ux(t, e) {
  return e === "[number]" ? t : rt();
}
function dx(t, e) {
  return e in t ? t[e] : rt();
}
function eu(t, e) {
  return Ht(t) ? ox(t.allOf, e) : ut(t) ? cx(t.anyOf, e) : Ue(t) ? lx(t.items ?? [], e) : hn(t) ? ux(t.items, e) : ee(t) ? dx(t.properties, e) : rt();
}
function nu(t, e) {
  return e.map((n) => eu(t, n));
}
function Na(t, e) {
  return bn(nu(t, e));
}
function qr(t, e, n) {
  if (St(t) || St(e)) {
    const r = "Index types using Ref parameters require both Type and Key to be of TSchema";
    if (!ge(t) || !ge(e))
      throw new Ve(r);
    return at("Index", [t, e]);
  }
  return Dt(e) ? sx(t, e, n) : $e(e) ? px(t, e, n) : F(ge(e) ? Na(t, Te(e)) : Na(t, e), n);
}
function fx(t, e, n) {
  return { [e]: qr(t, [e], Et(n)) };
}
function hx(t, e, n) {
  return e.reduce((r, s) => ({ ...r, ...fx(t, s, n) }), {});
}
function mx(t, e, n) {
  return hx(t, e.keys, n);
}
function px(t, e, n) {
  const r = mx(t, e, n);
  return pt(r);
}
function zi(t, e) {
  return F({ [O]: "Iterator", type: "Iterator", items: t }, e);
}
function gx(t) {
  return globalThis.Object.keys(t).filter((e) => !be(t[e]));
}
function xx(t, e) {
  const n = gx(t), r = n.length > 0 ? { [O]: "Object", type: "object", required: n, properties: t } : { [O]: "Object", type: "object", properties: t };
  return F(r, e);
}
var lt = xx;
function ru(t, e) {
  return F({ [O]: "Promise", type: "Promise", item: t }, e);
}
function yx(t) {
  return F(Nt(t, [Xn]));
}
function bx(t) {
  return F({ ...t, [Xn]: "Readonly" });
}
function wx(t, e) {
  return e === !1 ? yx(t) : bx(t);
}
function je(t, e) {
  const n = e ?? !0;
  return Dt(t) ? jx(t, n) : wx(t, n);
}
function vx(t, e) {
  const n = {};
  for (const r of globalThis.Object.getOwnPropertyNames(t))
    n[r] = je(t[r], e);
  return n;
}
function Tx(t, e) {
  return vx(t.properties, e);
}
function jx(t, e) {
  const n = Tx(t, e);
  return pt(n);
}
function wn(t, e) {
  return F(t.length > 0 ? { [O]: "Tuple", type: "array", items: t, additionalItems: !1, minItems: t.length, maxItems: t.length } : { [O]: "Tuple", type: "array", minItems: t.length, maxItems: t.length }, e);
}
function su(t, e) {
  return t in e ? $t(t, e[t]) : pt(e);
}
function Px(t) {
  return { [t]: et(t) };
}
function Cx(t) {
  const e = {};
  for (const n of t)
    e[n] = et(n);
  return e;
}
function Sx(t, e) {
  return vg(e, t) ? Px(t) : Cx(e);
}
function Ix(t, e) {
  const n = Sx(t, e);
  return su(t, n);
}
function In(t, e) {
  return e.map((n) => $t(t, n));
}
function Rx(t, e) {
  const n = {};
  for (const r of globalThis.Object.getOwnPropertyNames(e))
    n[r] = $t(t, e[r]);
  return n;
}
function $t(t, e) {
  const n = { ...e };
  return (
    // unevaluated modifier types
    be(e) ? Pe($t(t, Nt(e, [fe]))) : Fi(e) ? je($t(t, Nt(e, [Xn]))) : (
      // unevaluated mapped types
      Dt(e) ? su(t, e.properties) : $e(e) ? Ix(t, e.keys) : (
        // unevaluated types
        pn(e) ? Ui(In(t, e.parameters), $t(t, e.returns), n) : gn(e) ? tr(In(t, e.parameters), $t(t, e.returns), n) : Vr(e) ? Bi($t(t, e.items), n) : $r(e) ? zi($t(t, e.items), n) : Ht(e) ? Ce(In(t, e.allOf), n) : ut(e) ? gt(In(t, e.anyOf), n) : Ue(e) ? wn(In(t, e.items ?? []), n) : ee(e) ? lt(Rx(t, e.properties), n) : hn(e) ? $i($t(t, e.items), n) : Br(e) ? ru($t(t, e.item), n) : e
      )
    )
  );
}
function Fx(t, e) {
  const n = {};
  for (const r of t)
    n[r] = $t(r, e);
  return n;
}
function Ax(t, e, n) {
  const r = ge(t) ? Te(t) : t, s = e({ [O]: "MappedKey", keys: r }), o = Fx(r, s);
  return lt(o, n);
}
function Mx(t) {
  return F(Nt(t, [fe]));
}
function kx(t) {
  return F({ ...t, [fe]: "Optional" });
}
function Ex(t, e) {
  return e === !1 ? Mx(t) : kx(t);
}
function Pe(t, e) {
  const n = e ?? !0;
  return Dt(t) ? Dx(t, n) : Ex(t, n);
}
function Nx(t, e) {
  const n = {};
  for (const r of globalThis.Object.getOwnPropertyNames(t))
    n[r] = Pe(t[r], e);
  return n;
}
function Ox(t, e) {
  return Nx(t.properties, e);
}
function Dx(t, e) {
  const n = Ox(t, e);
  return pt(n);
}
function Xs(t, e = {}) {
  const n = t.every((s) => ee(s)), r = ge(e.unevaluatedProperties) ? { unevaluatedProperties: e.unevaluatedProperties } : {};
  return F(e.unevaluatedProperties === !1 || ge(e.unevaluatedProperties) || n ? { ...r, [O]: "Intersect", type: "object", allOf: t } : { ...r, [O]: "Intersect", allOf: t }, e);
}
function Vx(t) {
  return t.every((e) => be(e));
}
function Lx(t) {
  return Nt(t, [fe]);
}
function Oa(t) {
  return t.map((e) => be(e) ? Lx(e) : e);
}
function $x(t, e) {
  return Vx(t) ? Pe(Xs(Oa(t), e)) : Xs(Oa(t), e);
}
function iu(t, e = {}) {
  if (t.length === 1)
    return F(t[0], e);
  if (t.length === 0)
    return rt(e);
  if (t.some((n) => Wr(n)))
    throw new Error("Cannot intersect transform types");
  return $x(t, e);
}
function Ce(t, e) {
  if (t.length === 1)
    return F(t[0], e);
  if (t.length === 0)
    return rt(e);
  if (t.some((n) => Wr(n)))
    throw new Error("Cannot intersect transform types");
  return Xs(t, e);
}
function er(...t) {
  const [e, n] = typeof t[0] == "string" ? [t[0], t[1]] : [t[0].$id, t[1]];
  if (typeof e != "string")
    throw new Ve("Ref: $ref must be a string");
  return F({ [O]: "Ref", $ref: e }, n);
}
function Bx(t, e) {
  return at("Awaited", [at(t, e)]);
}
function Ux(t) {
  return at("Awaited", [er(t)]);
}
function Wx(t) {
  return Ce(ou(t));
}
function _x(t) {
  return gt(ou(t));
}
function Kx(t) {
  return Zr(t);
}
function ou(t) {
  return t.map((e) => Zr(e));
}
function Zr(t, e) {
  return F(mn(t) ? Bx(t.target, t.parameters) : Ht(t) ? Wx(t.allOf) : ut(t) ? _x(t.anyOf) : Br(t) ? Kx(t.item) : St(t) ? Ux(t.$ref) : t, e);
}
function au(t) {
  const e = [];
  for (const n of t)
    e.push(Hi(n));
  return e;
}
function zx(t) {
  const e = au(t);
  return Sg(e);
}
function Hx(t) {
  const e = au(t);
  return Cg(e);
}
function Yx(t) {
  return t.map((e, n) => n.toString());
}
function Gx(t) {
  return ["[number]"];
}
function Xx(t) {
  return globalThis.Object.getOwnPropertyNames(t);
}
function qx(t) {
  return [];
}
function Hi(t) {
  return Ht(t) ? zx(t.allOf) : ut(t) ? Hx(t.anyOf) : Ue(t) ? Yx(t.items ?? []) : hn(t) ? Gx(t.items) : ee(t) ? Xx(t.properties) : Ur(t) ? qx(t.patternProperties) : [];
}
function Zx(t, e) {
  return at("KeyOf", [at(t, e)]);
}
function Jx(t) {
  return at("KeyOf", [er(t)]);
}
function Qx(t, e) {
  const n = Hi(t), r = ty(n), s = bn(r);
  return F(s, e);
}
function ty(t) {
  return t.map((e) => e === "[number]" ? ze() : et(e));
}
function Yi(t, e) {
  return mn(t) ? Zx(t.target, t.parameters) : St(t) ? Jx(t.$ref) : Dt(t) ? ry(t, e) : Qx(t, e);
}
function ey(t, e) {
  const n = {};
  for (const r of globalThis.Object.getOwnPropertyNames(t))
    n[r] = Yi(t[r], Et(e));
  return n;
}
function ny(t, e) {
  return ey(t.properties, e);
}
function ry(t, e) {
  const n = ny(t, e);
  return pt(n);
}
function sy(t) {
  const e = [];
  for (const n of t)
    e.push(...Hi(n));
  return Tg(e);
}
function iy(t) {
  return t.filter((e) => !Zn(e));
}
function oy(t, e) {
  const n = [];
  for (const r of t)
    n.push(...nu(r, [e]));
  return iy(n);
}
function ay(t, e) {
  const n = {};
  for (const r of e)
    n[r] = iu(oy(t, r));
  return n;
}
function cy(t, e) {
  const n = sy(t), r = ay(t, n);
  return lt(r, e);
}
function cu(t) {
  return F({ [O]: "Date", type: "Date" }, t);
}
function lu(t) {
  return F({ [O]: "Null", type: "null" }, t);
}
function uu(t) {
  return F({ [O]: "Symbol", type: "symbol" }, t);
}
function du(t) {
  return F({ [O]: "Undefined", type: "undefined" }, t);
}
function fu(t) {
  return F({ [O]: "Uint8Array", type: "Uint8Array" }, t);
}
function Jr(t) {
  return F({ [O]: "Unknown" }, t);
}
function ly(t) {
  return t.map((e) => Gi(e, !1));
}
function uy(t) {
  const e = {};
  for (const n of globalThis.Object.getOwnPropertyNames(t))
    e[n] = je(Gi(t[n], !1));
  return e;
}
function lr(t, e) {
  return e === !0 ? t : je(t);
}
function Gi(t, e) {
  return Op(t) || Vp(t) ? lr(Bn(), e) : Rt(t) ? je(wn(ly(t))) : Gn(t) ? fu() : Ii(t) ? cu() : nt(t) ? lr(lt(uy(t)), e) : Dp(t) ? lr(tr([], Jr()), e) : tt(t) ? du() : Lp(t) ? lu() : $p(t) ? uu() : Nl(t) ? Ki() : ie(t) || Yn(t) || J(t) ? et(t) : lt({});
}
function dy(t, e) {
  return F(Gi(t, !0), e);
}
function fy(t, e) {
  return pn(t) ? wn(t.parameters, e) : rt(e);
}
function hy(t, e) {
  if (tt(t))
    throw new Error("Enum undefined or empty");
  const n = globalThis.Object.getOwnPropertyNames(t).filter((o) => isNaN(o)).map((o) => t[o]), s = [...new Set(n)].map((o) => et(o));
  return gt(s, { ...e, [Dr]: "Enum" });
}
class my extends Ve {
}
var b;
(function(t) {
  t[t.Union = 0] = "Union", t[t.True = 1] = "True", t[t.False = 2] = "False";
})(b || (b = {}));
function Kt(t) {
  return t === b.False ? t : b.True;
}
function vn(t) {
  throw new my(t);
}
function st(t) {
  return ve(t) || Ke(t) || de(t) || Qt(t) || Zt(t);
}
function it(t, e) {
  return ve(e) ? pu() : Ke(e) ? Qr(t, e) : de(e) ? qi(t, e) : Qt(e) ? bu() : Zt(e) ? Xi() : vn("StructuralRight");
}
function Xi(t, e) {
  return b.True;
}
function py(t, e) {
  return Ke(e) ? Qr(t, e) : de(e) && e.anyOf.some((n) => Zt(n) || Qt(n)) ? b.True : de(e) ? b.Union : Qt(e) || Zt(e) ? b.True : b.Union;
}
function gy(t, e) {
  return Qt(t) ? b.False : Zt(t) ? b.Union : ve(t) ? b.True : b.False;
}
function xy(t, e) {
  return Z(e) && ts(e) ? b.True : st(e) ? it(t, e) : We(e) ? Kt(W(t.items, e.items)) : b.False;
}
function yy(t, e) {
  return st(e) ? it(t, e) : Oi(e) ? Kt(W(t.items, e.items)) : b.False;
}
function by(t, e) {
  return st(e) ? it(t, e) : Z(e) ? yt(t, e) : ht(e) ? Yt(t, e) : _r(e) ? b.True : b.False;
}
function hu(t, e) {
  return Hl(t) || _e(t) ? b.True : b.False;
}
function wy(t, e) {
  return st(e) ? it(t, e) : Z(e) ? yt(t, e) : ht(e) ? Yt(t, e) : _e(e) ? b.True : b.False;
}
function vy(t, e) {
  return st(e) ? it(t, e) : Z(e) ? yt(t, e) : Kr(e) ? t.parameters.length > e.parameters.length ? b.False : t.parameters.every((n, r) => Kt(W(e.parameters[r], n)) === b.True) ? Kt(W(t.returns, e.returns)) : b.False : b.False;
}
function Ty(t, e) {
  return st(e) ? it(t, e) : Z(e) ? yt(t, e) : ht(e) ? Yt(t, e) : zr(e) ? b.True : b.False;
}
function jy(t, e) {
  return st(e) ? it(t, e) : Z(e) ? yt(t, e) : Hr(e) ? t.parameters.length > e.parameters.length ? b.False : t.parameters.every((n, r) => Kt(W(e.parameters[r], n)) === b.True) ? Kt(W(t.returns, e.returns)) : b.False : b.False;
}
function mu(t, e) {
  return we(t) && ie(t.const) || Ct(t) || he(t) ? b.True : b.False;
}
function Py(t, e) {
  return he(e) || Ct(e) ? b.True : st(e) ? it(t, e) : Z(e) ? yt(t, e) : ht(e) ? Yt(t, e) : b.False;
}
function Qr(t, e) {
  return e.allOf.every((n) => W(t, n) === b.True) ? b.True : b.False;
}
function Cy(t, e) {
  return t.allOf.some((n) => W(n, e) === b.True) ? b.True : b.False;
}
function Sy(t, e) {
  return st(e) ? it(t, e) : Di(e) ? Kt(W(t.items, e.items)) : b.False;
}
function Iy(t, e) {
  return we(e) && e.const === t.const ? b.True : st(e) ? it(t, e) : Z(e) ? yt(t, e) : ht(e) ? Yt(t, e) : Jt(e) ? yu(t) : Ct(e) ? gu(t) : he(e) ? mu(t) : _e(e) ? hu(t) : b.False;
}
function pu(t, e) {
  return b.False;
}
function Ry(t, e) {
  return b.True;
}
function Da(t) {
  let [e, n] = [t, 0];
  for (; rn(e); )
    e = e.not, n += 1;
  return n % 2 === 0 ? e : Jr();
}
function Fy(t, e) {
  return rn(t) ? W(Da(t), e) : rn(e) ? W(t, Da(e)) : vn("Invalid fallthrough for Not");
}
function Ay(t, e) {
  return st(e) ? it(t, e) : Z(e) ? yt(t, e) : ht(e) ? Yt(t, e) : Vi(e) ? b.True : b.False;
}
function gu(t, e) {
  return zl(t) || Ct(t) || he(t) ? b.True : b.False;
}
function My(t, e) {
  return st(e) ? it(t, e) : Z(e) ? yt(t, e) : ht(e) ? Yt(t, e) : he(e) || Ct(e) ? b.True : b.False;
}
function It(t, e) {
  return Object.getOwnPropertyNames(t.properties).length === e;
}
function Va(t) {
  return ts(t);
}
function La(t) {
  return It(t, 0) || It(t, 1) && "description" in t.properties && de(t.properties.description) && t.properties.description.anyOf.length === 2 && (Jt(t.properties.description.anyOf[0]) && Ee(t.properties.description.anyOf[1]) || Jt(t.properties.description.anyOf[1]) && Ee(t.properties.description.anyOf[0]));
}
function ws(t) {
  return It(t, 0);
}
function $a(t) {
  return It(t, 0);
}
function ky(t) {
  return It(t, 0);
}
function Ey(t) {
  return It(t, 0);
}
function Ny(t) {
  return ts(t);
}
function Oy(t) {
  const e = ze();
  return It(t, 0) || It(t, 1) && "length" in t.properties && Kt(W(t.properties.length, e)) === b.True;
}
function Dy(t) {
  return It(t, 0);
}
function ts(t) {
  const e = ze();
  return It(t, 0) || It(t, 1) && "length" in t.properties && Kt(W(t.properties.length, e)) === b.True;
}
function Vy(t) {
  const e = tr([Bn()], Bn());
  return It(t, 0) || It(t, 1) && "then" in t.properties && Kt(W(t.properties.then, e)) === b.True;
}
function xu(t, e) {
  return W(t, e) === b.False || Ar(t) && !Ar(e) ? b.False : b.True;
}
function yt(t, e) {
  return Qt(t) ? b.False : Zt(t) ? b.Union : ve(t) || Kl(t) && Va(e) || zl(t) && ws(e) || Hl(t) && $a(e) || Ln(t) && La(e) || _r(t) && ky(e) || Jt(t) && Va(e) || Ln(t) && La(e) || Ct(t) && ws(e) || he(t) && ws(e) || _e(t) && $a(e) || Qn(t) && Ny(e) || zr(t) && Ey(e) || Kr(t) && Dy(e) || Hr(t) && Oy(e) ? b.True : ht(t) && Jt(qs(t)) ? e[Dr] === "Record" ? b.True : b.False : ht(t) && Ct(qs(t)) && It(e, 0) ? b.True : b.False;
}
function Ly(t, e) {
  return st(e) ? it(t, e) : ht(e) ? Yt(t, e) : Z(e) ? (() => {
    for (const n of Object.getOwnPropertyNames(e.properties)) {
      if (!(n in t.properties) && !Ar(e.properties[n]))
        return b.False;
      if (Ar(e.properties[n]))
        return b.True;
      if (xu(t.properties[n], e.properties[n]) === b.False)
        return b.False;
    }
    return b.True;
  })() : b.False;
}
function $y(t, e) {
  return st(e) ? it(t, e) : Z(e) && Vy(e) ? b.True : Li(e) ? Kt(W(t.item, e.item)) : b.False;
}
function qs(t) {
  return sn in t.patternProperties ? ze() : on in t.patternProperties ? Ne() : vn("Unknown record key pattern");
}
function Zs(t) {
  return sn in t.patternProperties ? t.patternProperties[sn] : on in t.patternProperties ? t.patternProperties[on] : vn("Unable to get record value schema");
}
function Yt(t, e) {
  const [n, r] = [qs(e), Zs(e)];
  return Kl(t) && Ct(n) && Kt(W(t, r)) === b.True ? b.True : Qn(t) && Ct(n) || Jt(t) && Ct(n) || We(t) && Ct(n) ? W(t, r) : Z(t) ? (() => {
    for (const s of Object.getOwnPropertyNames(t.properties))
      if (xu(r, t.properties[s]) === b.False)
        return b.False;
    return b.True;
  })() : b.False;
}
function By(t, e) {
  return st(e) ? it(t, e) : Z(e) ? yt(t, e) : ht(e) ? W(Zs(t), Zs(e)) : b.False;
}
function Uy(t, e) {
  const n = Vn(t) ? Ne() : t, r = Vn(e) ? Ne() : e;
  return W(n, r);
}
function yu(t, e) {
  return we(t) && J(t.const) || Jt(t) ? b.True : b.False;
}
function Wy(t, e) {
  return st(e) ? it(t, e) : Z(e) ? yt(t, e) : ht(e) ? Yt(t, e) : Jt(e) ? b.True : b.False;
}
function _y(t, e) {
  return st(e) ? it(t, e) : Z(e) ? yt(t, e) : ht(e) ? Yt(t, e) : Ln(e) ? b.True : b.False;
}
function Ky(t, e) {
  return $n(t) ? W(Mr(t), e) : $n(e) ? W(t, Mr(e)) : vn("Invalid fallthrough for TemplateLiteral");
}
function zy(t, e) {
  return We(e) && t.items !== void 0 && t.items.every((n) => W(n, e.items) === b.True);
}
function Hy(t, e) {
  return ve(t) ? b.True : Qt(t) ? b.False : Zt(t) ? b.Union : b.False;
}
function Yy(t, e) {
  return st(e) ? it(t, e) : Z(e) && ts(e) || We(e) && zy(t, e) ? b.True : Yr(e) ? tt(t.items) && !tt(e.items) || !tt(t.items) && tt(e.items) ? b.False : tt(t.items) && !tt(e.items) || t.items.every((n, r) => W(n, e.items[r]) === b.True) ? b.True : b.False : b.False;
}
function Gy(t, e) {
  return st(e) ? it(t, e) : Z(e) ? yt(t, e) : ht(e) ? Yt(t, e) : Qn(e) ? b.True : b.False;
}
function Xy(t, e) {
  return st(e) ? it(t, e) : Z(e) ? yt(t, e) : ht(e) ? Yt(t, e) : Gr(e) ? Jy(t) : Ee(e) ? b.True : b.False;
}
function qi(t, e) {
  return e.anyOf.some((n) => W(t, n) === b.True) ? b.True : b.False;
}
function qy(t, e) {
  return t.anyOf.every((n) => W(n, e) === b.True) ? b.True : b.False;
}
function bu(t, e) {
  return b.True;
}
function Zy(t, e) {
  return ve(e) ? pu() : Ke(e) ? Qr(t, e) : de(e) ? qi(t, e) : Zt(e) ? Xi() : Jt(e) ? yu(t) : Ct(e) ? gu(t) : he(e) ? mu(t) : _e(e) ? hu(t) : We(e) ? gy(t) : Yr(e) ? Hy(t) : Z(e) ? yt(t, e) : Qt(e) ? b.True : b.False;
}
function Jy(t, e) {
  return Ee(t) || Ee(t) ? b.True : b.False;
}
function Qy(t, e) {
  return Ke(e) ? Qr(t, e) : de(e) ? qi(t, e) : Qt(e) ? bu() : Zt(e) ? Xi() : Z(e) ? yt(t, e) : Gr(e) ? b.True : b.False;
}
function W(t, e) {
  return (
    // resolvable
    $n(t) || $n(e) ? Ky(t, e) : Vn(t) || Vn(e) ? Uy(t, e) : rn(t) || rn(e) ? Fy(t, e) : (
      // standard
      Zt(t) ? py(t, e) : We(t) ? xy(t, e) : _r(t) ? by(t, e) : _e(t) ? wy(t, e) : Oi(t) ? yy(t, e) : Kr(t) ? vy(t, e) : zr(t) ? Ty(t, e) : Hr(t) ? jy(t, e) : he(t) ? Py(t, e) : Ke(t) ? Cy(t, e) : Di(t) ? Sy(t, e) : we(t) ? Iy(t, e) : ve(t) ? Ry() : Vi(t) ? Ay(t, e) : Ct(t) ? My(t, e) : Z(t) ? Ly(t, e) : ht(t) ? By(t, e) : Jt(t) ? Wy(t, e) : Ln(t) ? _y(t, e) : Yr(t) ? Yy(t, e) : Li(t) ? $y(t, e) : Qn(t) ? Gy(t, e) : Ee(t) ? Xy(t, e) : de(t) ? qy(t, e) : Qt(t) ? Zy(t, e) : Gr(t) ? Qy(t, e) : vn(`Unknown left type operand '${t[O]}'`)
    )
  );
}
function nr(t, e) {
  return W(t, e);
}
function t0(t, e, n, r, s) {
  const o = {};
  for (const i of globalThis.Object.getOwnPropertyNames(t))
    o[i] = Zi(t[i], e, n, r, Et(s));
  return o;
}
function e0(t, e, n, r, s) {
  return t0(t.properties, e, n, r, s);
}
function n0(t, e, n, r, s) {
  const o = e0(t, e, n, r, s);
  return pt(o);
}
function r0(t, e, n, r) {
  const s = nr(t, e);
  return s === b.Union ? gt([n, r]) : s === b.True ? n : r;
}
function Zi(t, e, n, r, s) {
  return Dt(t) ? n0(t, e, n, r, s) : $e(t) ? F(a0(t, e, n, r, s)) : F(r0(t, e, n, r), s);
}
function s0(t, e, n, r, s) {
  return {
    [t]: Zi(et(t), e, n, r, Et(s))
  };
}
function i0(t, e, n, r, s) {
  return t.reduce((o, i) => ({ ...o, ...s0(i, e, n, r, s) }), {});
}
function o0(t, e, n, r, s) {
  return i0(t.keys, e, n, r, s);
}
function a0(t, e, n, r, s) {
  const o = o0(t, e, n, r, s);
  return pt(o);
}
function c0(t, e) {
  return Ji(Mr(t), e);
}
function l0(t, e) {
  const n = t.filter((r) => nr(r, e) === b.False);
  return n.length === 1 ? n[0] : gt(n);
}
function Ji(t, e, n = {}) {
  return Be(t) ? F(c0(t, e), n) : Dt(t) ? F(f0(t, e), n) : F(ut(t) ? l0(t.anyOf, e) : nr(t, e) !== b.False ? rt() : t, n);
}
function u0(t, e) {
  const n = {};
  for (const r of globalThis.Object.getOwnPropertyNames(t))
    n[r] = Ji(t[r], e);
  return n;
}
function d0(t, e) {
  return u0(t.properties, e);
}
function f0(t, e) {
  const n = d0(t, e);
  return pt(n);
}
function h0(t, e) {
  return Qi(Mr(t), e);
}
function m0(t, e) {
  const n = t.filter((r) => nr(r, e) !== b.False);
  return n.length === 1 ? n[0] : gt(n);
}
function Qi(t, e, n) {
  return Be(t) ? F(h0(t, e), n) : Dt(t) ? F(x0(t, e), n) : F(ut(t) ? m0(t.anyOf, e) : nr(t, e) !== b.False ? t : rt(), n);
}
function p0(t, e) {
  const n = {};
  for (const r of globalThis.Object.getOwnPropertyNames(t))
    n[r] = Qi(t[r], e);
  return n;
}
function g0(t, e) {
  return p0(t.properties, e);
}
function x0(t, e) {
  const n = g0(t, e);
  return pt(n);
}
function y0(t, e) {
  return pn(t) ? F(t.returns, e) : rt(e);
}
function wu(t) {
  return je(Pe(t));
}
function He(t, e, n) {
  return F({ [O]: "Record", type: "object", patternProperties: { [t]: e } }, n);
}
function to(t, e, n) {
  const r = {};
  for (const s of t)
    r[s] = e;
  return lt(r, { ...n, [Dr]: "Record" });
}
function b0(t, e, n) {
  return _g(t) ? to(Te(t), e, n) : He(t.pattern, e, n);
}
function w0(t, e, n) {
  return to(Te(gt(t)), e, n);
}
function v0(t, e, n) {
  return to([t.toString()], e, n);
}
function T0(t, e, n) {
  return He(t.source, e, n);
}
function j0(t, e, n) {
  const r = tt(t.pattern) ? on : t.pattern;
  return He(r, e, n);
}
function P0(t, e, n) {
  return He(on, e, n);
}
function C0(t, e, n) {
  return He(wg, e, n);
}
function S0(t, e, n) {
  return lt({ true: e, false: e }, n);
}
function I0(t, e, n) {
  return He(sn, e, n);
}
function R0(t, e, n) {
  return He(sn, e, n);
}
function vu(t, e, n = {}) {
  return ut(t) ? w0(t.anyOf, e, n) : Be(t) ? b0(t, e, n) : Le(t) ? v0(t.const, e, n) : qn(t) ? S0(t, e, n) : xn(t) ? I0(t, e, n) : yn(t) ? R0(t, e, n) : $l(t) ? T0(t, e, n) : Jn(t) ? j0(t, e, n) : Dl(t) ? P0(t, e, n) : Zn(t) ? C0(t, e, n) : rt(n);
}
function eo(t) {
  return globalThis.Object.getOwnPropertyNames(t.patternProperties)[0];
}
function F0(t) {
  const e = eo(t);
  return e === on ? Ne() : e === sn ? ze() : Ne({ pattern: e });
}
function Tu(t) {
  return t.patternProperties[eo(t)];
}
function A0(t, e) {
  return e.parameters = rr(t, e.parameters), e.returns = te(t, e.returns), e;
}
function M0(t, e) {
  return e.parameters = rr(t, e.parameters), e.returns = te(t, e.returns), e;
}
function k0(t, e) {
  return e.allOf = rr(t, e.allOf), e;
}
function E0(t, e) {
  return e.anyOf = rr(t, e.anyOf), e;
}
function N0(t, e) {
  return tt(e.items) || (e.items = rr(t, e.items)), e;
}
function O0(t, e) {
  return e.items = te(t, e.items), e;
}
function D0(t, e) {
  return e.items = te(t, e.items), e;
}
function V0(t, e) {
  return e.items = te(t, e.items), e;
}
function L0(t, e) {
  return e.item = te(t, e.item), e;
}
function $0(t, e) {
  const n = _0(t, e.properties);
  return { ...e, ...lt(n) };
}
function B0(t, e) {
  const n = te(t, F0(e)), r = te(t, Tu(e)), s = vu(n, r);
  return { ...e, ...s };
}
function U0(t, e) {
  return e.index in t ? t[e.index] : Jr();
}
function W0(t, e) {
  const n = Fi(e), r = be(e), s = te(t, e);
  return n && r ? wu(s) : n && !r ? je(s) : !n && r ? Pe(s) : s;
}
function _0(t, e) {
  return globalThis.Object.getOwnPropertyNames(e).reduce((n, r) => ({ ...n, [r]: W0(t, e[r]) }), {});
}
function rr(t, e) {
  return e.map((n) => te(t, n));
}
function te(t, e) {
  return pn(e) ? A0(t, e) : gn(e) ? M0(t, e) : Ht(e) ? k0(t, e) : ut(e) ? E0(t, e) : Ue(e) ? N0(t, e) : hn(e) ? O0(t, e) : Vr(e) ? D0(t, e) : $r(e) ? V0(t, e) : Br(e) ? L0(t, e) : ee(e) ? $0(t, e) : Ur(e) ? B0(t, e) : Vl(e) ? U0(t, e) : e;
}
function K0(t, e) {
  return te(e, Ri(t));
}
function z0(t) {
  return F({ [O]: "Integer", type: "integer" }, t);
}
function H0(t, e, n) {
  return {
    [t]: Tn(et(t), e, Et(n))
  };
}
function Y0(t, e, n) {
  return t.reduce((s, o) => ({ ...s, ...H0(o, e, n) }), {});
}
function G0(t, e, n) {
  return Y0(t.keys, e, n);
}
function X0(t, e, n) {
  const r = G0(t, e, n);
  return pt(r);
}
function q0(t) {
  const [e, n] = [t.slice(0, 1), t.slice(1)];
  return [e.toLowerCase(), n].join("");
}
function Z0(t) {
  const [e, n] = [t.slice(0, 1), t.slice(1)];
  return [e.toUpperCase(), n].join("");
}
function J0(t) {
  return t.toUpperCase();
}
function Q0(t) {
  return t.toLowerCase();
}
function tb(t, e, n) {
  const r = _i(t.pattern);
  if (!Wn(r))
    return { ...t, pattern: ju(t.pattern, e) };
  const i = [...Xr(r)].map((d) => et(d)), a = Pu(i, e), l = gt(a);
  return Ql([l], n);
}
function ju(t, e) {
  return typeof t == "string" ? e === "Uncapitalize" ? q0(t) : e === "Capitalize" ? Z0(t) : e === "Uppercase" ? J0(t) : e === "Lowercase" ? Q0(t) : t : t.toString();
}
function Pu(t, e) {
  return t.map((n) => Tn(n, e));
}
function Tn(t, e, n = {}) {
  return (
    // Intrinsic-Mapped-Inference
    $e(t) ? X0(t, e, n) : (
      // Standard-Inference
      Be(t) ? tb(t, e, n) : ut(t) ? gt(Pu(t.anyOf, e), n) : Le(t) ? et(ju(t.const, e), n) : (
        // Default Type
        F(t, n)
      )
    )
  );
}
function eb(t, e = {}) {
  return Tn(t, "Capitalize", e);
}
function nb(t, e = {}) {
  return Tn(t, "Lowercase", e);
}
function rb(t, e = {}) {
  return Tn(t, "Uncapitalize", e);
}
function sb(t, e = {}) {
  return Tn(t, "Uppercase", e);
}
function ib(t, e, n) {
  const r = {};
  for (const s of globalThis.Object.getOwnPropertyNames(t))
    r[s] = es(t[s], e, Et(n));
  return r;
}
function ob(t, e, n) {
  return ib(t.properties, e, n);
}
function ab(t, e, n) {
  const r = ob(t, e, n);
  return pt(r);
}
function cb(t, e) {
  return t.map((n) => no(n, e));
}
function lb(t, e) {
  return t.map((n) => no(n, e));
}
function ub(t, e) {
  const { [e]: n, ...r } = t;
  return r;
}
function db(t, e) {
  return e.reduce((n, r) => ub(n, r), t);
}
function fb(t, e, n) {
  const r = Nt(t, [Ut, "$id", "required", "properties"]), s = db(n, e);
  return lt(s, r);
}
function hb(t) {
  const e = t.reduce((n, r) => Ll(r) ? [...n, et(r)] : n, []);
  return gt(e);
}
function no(t, e) {
  return Ht(t) ? Ce(cb(t.allOf, e)) : ut(t) ? gt(lb(t.anyOf, e)) : ee(t) ? fb(t, e, t.properties) : lt({});
}
function es(t, e, n) {
  const r = Rt(e) ? hb(e) : e, s = ge(e) ? Te(e) : e, o = St(t), i = St(e);
  return Dt(t) ? ab(t, s, n) : $e(e) ? xb(t, e, n) : o && i ? at("Omit", [t, r], n) : !o && i ? at("Omit", [t, r], n) : o && !i ? at("Omit", [t, r], n) : F({ ...no(t, s), ...n });
}
function mb(t, e, n) {
  return { [e]: es(t, [e], Et(n)) };
}
function pb(t, e, n) {
  return e.reduce((r, s) => ({ ...r, ...mb(t, s, n) }), {});
}
function gb(t, e, n) {
  return pb(t, e.keys, n);
}
function xb(t, e, n) {
  const r = gb(t, e, n);
  return pt(r);
}
function yb(t, e, n) {
  const r = {};
  for (const s of globalThis.Object.getOwnPropertyNames(t))
    r[s] = ns(t[s], e, Et(n));
  return r;
}
function bb(t, e, n) {
  return yb(t.properties, e, n);
}
function wb(t, e, n) {
  const r = bb(t, e, n);
  return pt(r);
}
function vb(t, e) {
  return t.map((n) => ro(n, e));
}
function Tb(t, e) {
  return t.map((n) => ro(n, e));
}
function jb(t, e) {
  const n = {};
  for (const r of e)
    r in t && (n[r] = t[r]);
  return n;
}
function Pb(t, e, n) {
  const r = Nt(t, [Ut, "$id", "required", "properties"]), s = jb(n, e);
  return lt(s, r);
}
function Cb(t) {
  const e = t.reduce((n, r) => Ll(r) ? [...n, et(r)] : n, []);
  return gt(e);
}
function ro(t, e) {
  return Ht(t) ? Ce(vb(t.allOf, e)) : ut(t) ? gt(Tb(t.anyOf, e)) : ee(t) ? Pb(t, e, t.properties) : lt({});
}
function ns(t, e, n) {
  const r = Rt(e) ? Cb(e) : e, s = ge(e) ? Te(e) : e, o = St(t), i = St(e);
  return Dt(t) ? wb(t, s, n) : $e(e) ? Fb(t, e, n) : o && i ? at("Pick", [t, r], n) : !o && i ? at("Pick", [t, r], n) : o && !i ? at("Pick", [t, r], n) : F({ ...ro(t, s), ...n });
}
function Sb(t, e, n) {
  return {
    [e]: ns(t, [e], Et(n))
  };
}
function Ib(t, e, n) {
  return e.reduce((r, s) => ({ ...r, ...Sb(t, s, n) }), {});
}
function Rb(t, e, n) {
  return Ib(t, e.keys, n);
}
function Fb(t, e, n) {
  const r = Rb(t, e, n);
  return pt(r);
}
function Ab(t, e) {
  return at("Partial", [at(t, e)]);
}
function Mb(t) {
  return at("Partial", [er(t)]);
}
function kb(t) {
  const e = {};
  for (const n of globalThis.Object.getOwnPropertyNames(t))
    e[n] = Pe(t[n]);
  return e;
}
function Eb(t, e) {
  const n = Nt(t, [Ut, "$id", "required", "properties"]), r = kb(e);
  return lt(r, n);
}
function Ba(t) {
  return t.map((e) => Cu(e));
}
function Cu(t) {
  return (
    // Mappable
    mn(t) ? Ab(t.target, t.parameters) : St(t) ? Mb(t.$ref) : Ht(t) ? Ce(Ba(t.allOf)) : ut(t) ? gt(Ba(t.anyOf)) : ee(t) ? Eb(t, t.properties) : (
      // Intrinsic
      Lr(t) || qn(t) || xn(t) || Le(t) || Ai(t) || yn(t) || Jn(t) || Mi(t) || ki(t) ? t : (
        // Passthrough
        lt({})
      )
    )
  );
}
function so(t, e) {
  return Dt(t) ? Db(t, e) : F({ ...Cu(t), ...e });
}
function Nb(t, e) {
  const n = {};
  for (const r of globalThis.Object.getOwnPropertyNames(t))
    n[r] = so(t[r], Et(e));
  return n;
}
function Ob(t, e) {
  return Nb(t.properties, e);
}
function Db(t, e) {
  const n = Ob(t, e);
  return pt(n);
}
function Vb(t, e) {
  return at("Required", [at(t, e)]);
}
function Lb(t) {
  return at("Required", [er(t)]);
}
function $b(t) {
  const e = {};
  for (const n of globalThis.Object.getOwnPropertyNames(t))
    e[n] = Nt(t[n], [fe]);
  return e;
}
function Bb(t, e) {
  const n = Nt(t, [Ut, "$id", "required", "properties"]), r = $b(e);
  return lt(r, n);
}
function Ua(t) {
  return t.map((e) => Su(e));
}
function Su(t) {
  return (
    // Mappable
    mn(t) ? Vb(t.target, t.parameters) : St(t) ? Lb(t.$ref) : Ht(t) ? Ce(Ua(t.allOf)) : ut(t) ? gt(Ua(t.anyOf)) : ee(t) ? Bb(t, t.properties) : (
      // Intrinsic
      Lr(t) || qn(t) || xn(t) || Le(t) || Ai(t) || yn(t) || Jn(t) || Mi(t) || ki(t) ? t : (
        // Passthrough
        lt({})
      )
    )
  );
}
function io(t, e) {
  return Dt(t) ? _b(t, e) : F({ ...Su(t), ...e });
}
function Ub(t, e) {
  const n = {};
  for (const r of globalThis.Object.getOwnPropertyNames(t))
    n[r] = io(t[r], e);
  return n;
}
function Wb(t, e) {
  return Ub(t.properties, e);
}
function _b(t, e) {
  const n = Wb(t, e);
  return pt(n);
}
function Kb(t, e) {
  return e.map((n) => St(n) ? oo(t, n.$ref) : Ot(t, n));
}
function oo(t, e) {
  return e in t ? St(t[e]) ? oo(t, t[e].$ref) : Ot(t, t[e]) : rt();
}
function zb(t) {
  return Zr(t[0]);
}
function Hb(t) {
  return qr(t[0], t[1]);
}
function Yb(t) {
  return Yi(t[0]);
}
function Gb(t) {
  return so(t[0]);
}
function Xb(t) {
  return es(t[0], t[1]);
}
function qb(t) {
  return ns(t[0], t[1]);
}
function Zb(t) {
  return io(t[0]);
}
function Jb(t, e, n) {
  const r = Kb(t, n);
  return e === "Awaited" ? zb(r) : e === "Index" ? Hb(r) : e === "KeyOf" ? Yb(r) : e === "Partial" ? Gb(r) : e === "Omit" ? Xb(r) : e === "Pick" ? qb(r) : e === "Required" ? Zb(r) : rt();
}
function Qb(t, e) {
  return $i(Ot(t, e));
}
function tw(t, e) {
  return Bi(Ot(t, e));
}
function ew(t, e, n) {
  return Ui(sr(t, e), Ot(t, n));
}
function nw(t, e, n) {
  return tr(sr(t, e), Ot(t, n));
}
function rw(t, e) {
  return Ce(sr(t, e));
}
function sw(t, e) {
  return zi(Ot(t, e));
}
function iw(t, e) {
  return lt(globalThis.Object.keys(e).reduce((n, r) => ({ ...n, [r]: Ot(t, e[r]) }), {}));
}
function ow(t, e) {
  const [n, r] = [Ot(t, Tu(e)), eo(e)], s = Ri(e);
  return s.patternProperties[r] = n, s;
}
function aw(t, e) {
  return St(e) ? { ...oo(t, e.$ref), [Ut]: e[Ut] } : e;
}
function cw(t, e) {
  return wn(sr(t, e));
}
function lw(t, e) {
  return gt(sr(t, e));
}
function sr(t, e) {
  return e.map((n) => Ot(t, n));
}
function Ot(t, e) {
  return (
    // Modifiers
    be(e) ? F(Ot(t, Nt(e, [fe])), e) : Fi(e) ? F(Ot(t, Nt(e, [Xn])), e) : (
      // Transform
      Wr(e) ? F(aw(t, e), e) : (
        // Types
        hn(e) ? F(Qb(t, e.items), e) : Vr(e) ? F(tw(t, e.items), e) : mn(e) ? F(Jb(t, e.target, e.parameters)) : pn(e) ? F(ew(t, e.parameters, e.returns), e) : gn(e) ? F(nw(t, e.parameters, e.returns), e) : Ht(e) ? F(rw(t, e.allOf), e) : $r(e) ? F(sw(t, e.items), e) : ee(e) ? F(iw(t, e.properties), e) : Ur(e) ? F(ow(t, e)) : Ue(e) ? F(cw(t, e.items || []), e) : ut(e) ? F(lw(t, e.anyOf), e) : e
      )
    )
  );
}
function uw(t, e) {
  return e in t ? Ot(t, t[e]) : rt();
}
function dw(t) {
  return globalThis.Object.getOwnPropertyNames(t).reduce((e, n) => ({ ...e, [n]: uw(t, n) }), {});
}
class fw {
  constructor(e) {
    const n = dw(e), r = this.WithIdentifiers(n);
    this.$defs = r;
  }
  /** `[Json]` Imports a Type by Key. */
  Import(e, n) {
    const r = { ...this.$defs, [e]: F(this.$defs[e], n) };
    return F({ [O]: "Import", $defs: r, $ref: e });
  }
  // prettier-ignore
  WithIdentifiers(e) {
    return globalThis.Object.getOwnPropertyNames(e).reduce((n, r) => ({ ...n, [r]: { ...e[r], $id: r } }), {});
  }
}
function hw(t) {
  return new fw(t);
}
function mw(t, e) {
  return F({ [O]: "Not", not: t }, e);
}
function pw(t, e) {
  return gn(t) ? wn(t.parameters, e) : rt();
}
let gw = 0;
function xw(t, e = {}) {
  tt(e.$id) && (e.$id = `T${gw++}`);
  const n = Ri(t({ [O]: "This", $ref: `${e.$id}` }));
  return n.$id = e.$id, F({ [Dr]: "Recursive", ...n }, e);
}
function yw(t, e) {
  const n = J(t) ? new globalThis.RegExp(t) : t;
  return F({ [O]: "RegExp", type: "RegExp", source: n.source, flags: n.flags }, e);
}
function bw(t) {
  return Ht(t) ? t.allOf : ut(t) ? t.anyOf : Ue(t) ? t.items ?? [] : [];
}
function ww(t) {
  return bw(t);
}
function vw(t, e) {
  return gn(t) ? F(t.returns, e) : rt(e);
}
class Tw {
  constructor(e) {
    this.schema = e;
  }
  Decode(e) {
    return new jw(this.schema, e);
  }
}
class jw {
  constructor(e, n) {
    this.schema = e, this.decode = n;
  }
  EncodeTransform(e, n) {
    const o = { Encode: (i) => n[Ut].Encode(e(i)), Decode: (i) => this.decode(n[Ut].Decode(i)) };
    return { ...n, [Ut]: o };
  }
  EncodeSchema(e, n) {
    const r = { Decode: this.decode, Encode: e };
    return { ...n, [Ut]: r };
  }
  Encode(e) {
    return Wr(this.schema) ? this.EncodeTransform(e, this.schema) : this.EncodeSchema(e, this.schema);
  }
}
function Pw(t) {
  return new Tw(t);
}
function Cw(t = {}) {
  return F({ [O]: t[O] ?? "Unsafe" }, t);
}
function Sw(t) {
  return F({ [O]: "Void", type: "void" }, t);
}
const Iw = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Any: Bn,
  Argument: Ig,
  Array: $i,
  AsyncIterator: Bi,
  Awaited: Zr,
  BigInt: Ki,
  Boolean: Zl,
  Capitalize: eb,
  Composite: cy,
  Const: dy,
  Constructor: Ui,
  ConstructorParameters: fy,
  Date: cu,
  Enum: hy,
  Exclude: Ji,
  Extends: Zi,
  Extract: Qi,
  Function: tr,
  Index: qr,
  InstanceType: y0,
  Instantiate: K0,
  Integer: z0,
  Intersect: Ce,
  Iterator: zi,
  KeyOf: Yi,
  Literal: et,
  Lowercase: nb,
  Mapped: Ax,
  Module: hw,
  Never: rt,
  Not: mw,
  Null: lu,
  Number: ze,
  Object: lt,
  Omit: es,
  Optional: Pe,
  Parameters: pw,
  Partial: so,
  Pick: ns,
  Promise: ru,
  Readonly: je,
  ReadonlyOptional: wu,
  Record: vu,
  Recursive: xw,
  Ref: er,
  RegExp: yw,
  Required: io,
  Rest: ww,
  ReturnType: vw,
  String: Ne,
  Symbol: uu,
  TemplateLiteral: Ql,
  Transform: Pw,
  Tuple: wn,
  Uint8Array: fu,
  Uncapitalize: rb,
  Undefined: du,
  Union: gt,
  Unknown: Jr,
  Unsafe: Cw,
  Uppercase: sb,
  Void: Sw
}, Symbol.toStringTag, { value: "Module" })), A = Iw, br = A.Object({
  x: A.Number(),
  y: A.Number()
});
A.Object({
  x: A.Number(),
  y: A.Number(),
  width: A.Number(),
  height: A.Number()
});
A.Object({
  id: A.String(),
  text: A.String(),
  x: A.Number(),
  y: A.Number(),
  fontSize: A.Number(),
  fontFamily: A.String(),
  color: A.String()
});
A.Union([
  A.Literal("pencil"),
  A.Literal("eraser"),
  A.Literal("blur"),
  A.Literal("text"),
  A.Literal("crop")
]);
const Rw = A.Union([
  A.Literal("inactive"),
  A.Literal("creating"),
  A.Literal("set"),
  A.Literal("moving"),
  A.Literal("resizing")
]);
A.Union([
  A.Literal("none"),
  A.Literal("grayscale"),
  A.Literal("sepia"),
  A.Literal("vintage")
]);
const Fw = A.Union([
  A.Literal("marked"),
  A.Literal("unmarked")
]);
A.Object({
  color: A.String(),
  brushSize: A.Number(),
  fontFamily: A.String()
});
A.Object({
  brightness: A.Number(),
  contrast: A.Number()
});
A.Object({
  radius: A.Number(),
  mode: Fw
});
A.Object({
  mode: A.Boolean(),
  guide: A.Union([A.String(), A.Null()]),
  start: A.Union([br, A.Null()]),
  end: A.Union([br, A.Null()]),
  state: Rw,
  handle: A.Union([A.Null(), A.String()]),
  dragOffset: A.Union([br, A.Null()]),
  aspectRatios: A.Record(A.String(), A.String()),
  customRatioX: A.String(),
  customRatioY: A.String()
});
A.Object({
  zoom: A.Number(),
  pan: br,
  isPanning: A.Boolean()
});
A.Object({
  states: A.Array(A.Unknown()),
  index: A.Number()
});
const Aw = {}, Mw = {
  currentTool: "crop",
  drawingColor: "#4F46E5",
  brushSize: 5,
  fontFamily: "Arial",
  textObjects: [],
  selectedTextId: null,
  isMovingText: !1,
  textDragOffset: { x: 0, y: 0 },
  brightness: 100,
  contrast: 100,
  currentFilter: "none",
  blurRadius: 25,
  blurMode: "marked",
  cropMode: !1,
  cropGuide: null,
  cropStart: null,
  cropEnd: null,
  cropState: "inactive",
  activeHandle: null,
  dragOffset: null,
  aspectRatios: Aw,
  customRatioX: "2",
  customRatioY: "1",
  zoom: 1,
  pan: { x: 0, y: 0 },
  isPanning: !1,
  history: [],
  historyIndex: -1
}, zt = Np((t, e) => ({
  ...Mw,
  // Tool
  setCurrentTool: (n) => t({ currentTool: n }),
  // Drawing
  setDrawingColor: (n) => t({ drawingColor: n }),
  setBrushSize: (n) => t({ brushSize: n }),
  setFontFamily: (n) => t({ fontFamily: n }),
  // Text objects
  addTextObject: (n) => t((r) => ({
    textObjects: [...r.textObjects, n],
    selectedTextId: n.id
  })),
  updateTextObject: (n, r) => t((s) => ({
    textObjects: s.textObjects.map(
      (o) => o.id === n ? { ...o, ...r } : o
    )
  })),
  removeTextObject: (n) => t((r) => ({
    textObjects: r.textObjects.filter((s) => s.id !== n),
    selectedTextId: r.selectedTextId === n ? null : r.selectedTextId
  })),
  setSelectedTextId: (n) => t({ selectedTextId: n }),
  setIsMovingText: (n) => t({ isMovingText: n }),
  setTextDragOffset: (n) => t({ textDragOffset: n }),
  clearTextObjects: () => t({ textObjects: [], selectedTextId: null }),
  // Adjustments
  setBrightness: (n) => t({ brightness: n }),
  setContrast: (n) => t({ contrast: n }),
  setCurrentFilter: (n) => t({ currentFilter: n }),
  // Blur
  setBlurRadius: (n) => t({ blurRadius: n }),
  setBlurMode: (n) => t({ blurMode: n }),
  // Crop
  setCropMode: (n) => t({ cropMode: n }),
  setCropGuide: (n) => t({ cropGuide: n }),
  setCropStart: (n) => t({ cropStart: n }),
  setCropEnd: (n) => t({ cropEnd: n }),
  setCropState: (n) => t({ cropState: n }),
  setActiveHandle: (n) => t({ activeHandle: n }),
  setDragOffset: (n) => t({ dragOffset: n }),
  setAspectRatio: (n, r) => t((s) => ({
    aspectRatios: { ...s.aspectRatios, [n]: r }
  })),
  setCustomRatioX: (n) => t({ customRatioX: n }),
  setCustomRatioY: (n) => t({ customRatioY: n }),
  resetCrop: () => t({
    cropMode: !1,
    cropGuide: null,
    cropStart: null,
    cropEnd: null,
    cropState: "inactive",
    activeHandle: null,
    dragOffset: null
  }),
  // Zoom/Pan
  setZoom: (n) => t({ zoom: Math.min(Math.max(n, 0.1), 10) }),
  setPan: (n) => t({ pan: n }),
  setIsPanning: (n) => t({ isPanning: n }),
  // History - fixed implementation
  saveCanvasState: () => {
    const { history: n, historyIndex: r, canvasRef: s } = e(), o = s.current;
    if (!o) return;
    const i = o.getContext("2d");
    if (!i) return;
    const a = i.getImageData(0, 0, o.width, o.height), l = n.slice(0, r + 1);
    l.push(a), l.length > 20 && l.shift(), t({
      history: l,
      historyIndex: l.length - 1
    });
  },
  undo: () => {
    const { history: n, historyIndex: r, canvasRef: s } = e();
    if (r <= 0 || !s.current) return;
    const o = r - 1, i = n[o], a = s.current, l = a.getContext("2d");
    !l || !i || (a.width = i.width, a.height = i.height, l.putImageData(i, 0, 0), t({ historyIndex: o }));
  },
  redo: () => {
    const { history: n, historyIndex: r, canvasRef: s } = e();
    if (r >= n.length - 1 || !s.current) return;
    const o = r + 1, i = n[o], a = s.current, l = a.getContext("2d");
    !l || !i || (a.width = i.width, a.height = i.height, l.putImageData(i, 0, 0), t({ historyIndex: o }));
  },
  clearHistory: () => t({ history: [], historyIndex: -1 }),
  // Refs - initialized lazily
  canvasRef: { current: null },
  containerRef: { current: null },
  overlayRef: { current: null },
  fileInputRef: { current: null },
  // Actions
  loadImageUrl: (n) => {
    const { canvasRef: r, saveCanvasState: s, autoFit: o } = e(), i = r.current;
    if (!i) return;
    const a = new Image();
    a.crossOrigin = "anonymous", a.onload = () => {
      i.width = a.width, i.height = a.height;
      const l = i.getContext("2d");
      l && (l.drawImage(a, 0, 0), s(), o());
    }, a.onerror = () => {
      console.error("Failed to load image from URL:", n);
    }, a.src = n;
  },
  exportImage: (n = "png", r = 0.92, s = 1) => {
    const { canvasRef: o } = e(), i = o.current;
    if (!i) return;
    let a = i;
    if (s !== 1) {
      const u = document.createElement("canvas");
      u.width = i.width * s, u.height = i.height * s;
      const f = u.getContext("2d");
      f && (f.imageSmoothingEnabled = !0, f.imageSmoothingQuality = "high", f.drawImage(i, 0, 0, u.width, u.height), a = u);
    }
    const l = document.createElement("a"), d = n === "jpeg" ? "jpg" : n;
    l.download = `wimp-export-${Date.now()}.${d}`, l.href = a.toDataURL(`image/${n}`, r), l.click();
  },
  autoFit: () => {
    const { canvasRef: n, containerRef: r } = e(), s = n.current, o = r.current;
    if (!s || !o) return;
    const i = s.width, a = s.height, l = o.clientWidth - 32, d = o.clientHeight - 32;
    if (i === 0 || a === 0) return;
    const u = l / i, f = d / a, h = Math.min(u, f, 1);
    t({ zoom: h, pan: { x: 0, y: 0 } });
  },
  zoomIn: () => t((n) => ({
    zoom: Math.min(n.zoom * 1.25, 10)
  })),
  zoomOut: () => t((n) => ({
    zoom: Math.max(n.zoom / 1.25, 0.1)
  })),
  resetZoom: () => t({ zoom: 1, pan: { x: 0, y: 0 } }),
  fitToScreen: () => e().autoFit()
})), kw = () => {
  const t = vt(null), e = vt(null), n = vt(null), r = vt(null);
  return De(() => {
    const s = zt.getState();
    s.canvasRef.current = t.current, s.containerRef.current = e.current, s.overlayRef.current = n.current, s.fileInputRef.current = r.current;
  }, []), {
    canvasRef: t,
    containerRef: e,
    overlayRef: n,
    fileInputRef: r
  };
}, Ew = () => {
  const {
    zoom: t,
    pan: e,
    isPanning: n,
    setZoom: r,
    setPan: s,
    setIsPanning: o,
    autoFit: i,
    zoomIn: a,
    zoomOut: l,
    resetZoom: d,
    fitToScreen: u,
    canvasRef: f,
    containerRef: h
  } = zt(), m = vt({ x: 0, y: 0, distance: void 0 }), p = H((v) => {
    if (v.ctrlKey || v.metaKey) {
      v.preventDefault();
      const P = v.deltaY > 0 ? 0.9 : 1.1;
      r(t * P);
    }
  }, [t, r]), x = H((v) => {
    if (v.touches.length === 2) {
      v.preventDefault();
      const P = v.touches[0].clientX - v.touches[1].clientX, D = v.touches[0].clientY - v.touches[1].clientY;
      m.current = {
        x: (v.touches[0].clientX + v.touches[1].clientX) / 2,
        y: (v.touches[0].clientY + v.touches[1].clientY) / 2,
        distance: Math.sqrt(P * P + D * D)
      };
    } else v.touches.length === 1 && (o(!0), m.current = { x: v.touches[0].clientX, y: v.touches[0].clientY });
  }, [o]), w = H((v) => {
    if (v.touches.length === 2 && m.current.distance) {
      v.preventDefault();
      const P = v.touches[0].clientX - v.touches[1].clientX, D = v.touches[0].clientY - v.touches[1].clientY, E = Math.sqrt(P * P + D * D), L = E / m.current.distance;
      r(t * L), m.current.distance = E;
    } else if (v.touches.length === 1 && n) {
      const P = v.touches[0].clientX - m.current.x, D = v.touches[0].clientY - m.current.y;
      s({ x: e.x + P, y: e.y + D }), m.current = { x: v.touches[0].clientX, y: v.touches[0].clientY };
    }
  }, [t, e, n, r, s]), j = H(() => {
    o(!1), m.current.distance = void 0;
  }, [o]), T = H((v) => {
    v.button === 0 && (o(!0), m.current = { x: v.clientX, y: v.clientY });
  }, [o]), y = H((v) => {
    if (!n) return;
    const P = v.clientX - m.current.x, D = v.clientY - m.current.y;
    s({ x: e.x + P, y: e.y + D }), m.current = { x: v.clientX, y: v.clientY };
  }, [n, e, s]), R = H(() => {
    o(!1);
  }, [o]);
  return De(() => {
    const v = (P) => {
      (P.ctrlKey || P.metaKey) && (P.key === "=" || P.key === "+" ? (P.preventDefault(), a()) : P.key === "-" ? (P.preventDefault(), l()) : P.key === "0" && (P.preventDefault(), u()));
    };
    return window.addEventListener("keydown", v), () => window.removeEventListener("keydown", v);
  }, [a, l, u]), {
    zoom: t,
    pan: e,
    isPanning: n,
    autoFit: i,
    zoomIn: a,
    zoomOut: l,
    resetZoom: d,
    fitToScreen: u,
    handleWheel: p,
    handleTouchStart: x,
    handleTouchMove: w,
    handleTouchEnd: j,
    handlePanStart: T,
    handlePanMove: y,
    handlePanEnd: R,
    canvasRef: f,
    containerRef: h
  };
}, Nw = () => {
  const {
    canvasRef: t,
    fileInputRef: e,
    saveCanvasState: n,
    autoFit: r,
    loadImageUrl: s,
    exportImage: o
  } = zt(), i = H((l) => {
    const d = l.target.files?.[0];
    if (!d) return;
    const u = new FileReader();
    u.onload = (f) => {
      const h = new Image();
      h.onload = () => {
        const m = t.current;
        if (!m) return;
        m.width = h.width, m.height = h.height;
        const p = m.getContext("2d");
        p && (p.drawImage(h, 0, 0), n(), r());
      }, h.src = f.target?.result;
    }, u.readAsDataURL(d);
  }, [t, n, r]), a = H(() => {
    e.current?.click();
  }, [e]);
  return {
    fileInputRef: e,
    handleFileUpload: i,
    triggerFileUpload: a,
    loadImageUrl: s,
    exportImage: o
  };
}, Iu = Oe(void 0), Ow = ({ children: t }) => {
  const e = kw(), n = Ew(), r = Nw(), {
    history: s,
    historyIndex: o,
    saveCanvasState: i,
    undo: a,
    redo: l,
    canvasRef: d,
    containerRef: u,
    overlayRef: f,
    fileInputRef: h
  } = zt(), m = {
    canvasRef: e.canvasRef,
    overlayRef: e.overlayRef,
    containerRef: e.containerRef,
    fileInputRef: e.fileInputRef,
    handleFileUpload: r.handleFileUpload,
    triggerFileUpload: r.triggerFileUpload,
    exportImage: r.exportImage,
    saveCanvasState: i,
    undo: a,
    redo: l,
    historyIndex: o,
    historyLength: s.length,
    zoom: n.zoom,
    pan: n.pan,
    isPanning: n.isPanning,
    zoomIn: n.zoomIn,
    zoomOut: n.zoomOut,
    fitToScreen: n.fitToScreen,
    handleWheel: n.handleWheel,
    handleTouchStart: n.handleTouchStart,
    handleTouchMove: n.handleTouchMove,
    handleTouchEnd: n.handleTouchEnd,
    handlePanStart: n.handlePanStart,
    handlePanMove: n.handlePanMove,
    handlePanEnd: n.handlePanEnd,
    loadImageUrl: r.loadImageUrl
  };
  return /* @__PURE__ */ c.jsx(Iu.Provider, { value: m, children: t });
}, Se = () => {
  const t = wt(Iu);
  if (t === void 0)
    throw new Error("useCanvas must be used within a CanvasProvider");
  return t;
}, ao = ({ children: t }) => {
  const { overlayRef: e } = zt(), [n, r] = ae.useState(!1);
  return ae.useEffect(() => {
    r(!0);
  }, []), !n || !e.current ? null : Nu.createPortal(
    /* @__PURE__ */ c.jsx("div", { className: "absolute inset-0 pointer-events-none", children: t }),
    e.current
  );
}, Dw = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
  /* @__PURE__ */ c.jsx("path", { d: "M3 7v6h6" }),
  /* @__PURE__ */ c.jsx("path", { d: "M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" })
] }), Vw = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
  /* @__PURE__ */ c.jsx("path", { d: "M21 7v6h-6" }),
  /* @__PURE__ */ c.jsx("path", { d: "M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13" })
] }), Lw = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
  /* @__PURE__ */ c.jsx("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }),
  /* @__PURE__ */ c.jsx("polyline", { points: "21 3 21 9 15 9" })
] }), $w = () => /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ c.jsx("path", { d: "M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2" }) }), Bw = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
  /* @__PURE__ */ c.jsx("path", { d: "M3 12h18" }),
  /* @__PURE__ */ c.jsx("path", { d: "M7 8l-4 4 4 4" }),
  /* @__PURE__ */ c.jsx("path", { d: "M17 8l4 4-4 4" })
] }), Uw = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
  /* @__PURE__ */ c.jsx("path", { d: "M12 3v18" }),
  /* @__PURE__ */ c.jsx("path", { d: "M8 7l4-4 4 4" }),
  /* @__PURE__ */ c.jsx("path", { d: "M8 17l4 4 4-4" })
] }), Ww = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
  /* @__PURE__ */ c.jsx("circle", { cx: "11", cy: "11", r: "8" }),
  /* @__PURE__ */ c.jsx("line", { x1: "21", y1: "21", x2: "16.65", y2: "16.65" }),
  /* @__PURE__ */ c.jsx("line", { x1: "11", y1: "8", x2: "11", y2: "14" }),
  /* @__PURE__ */ c.jsx("line", { x1: "8", y1: "11", x2: "14", y2: "11" })
] }), _w = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
  /* @__PURE__ */ c.jsx("circle", { cx: "11", cy: "11", r: "8" }),
  /* @__PURE__ */ c.jsx("line", { x1: "21", y1: "21", x2: "16.65", y2: "16.65" }),
  /* @__PURE__ */ c.jsx("line", { x1: "8", y1: "11", x2: "14", y2: "11" })
] }), Kw = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
  /* @__PURE__ */ c.jsx("path", { d: "M8 3H5a2 2 0 0 0-2 2v3" }),
  /* @__PURE__ */ c.jsx("path", { d: "M21 8V5a2 2 0 0 0-2-2h-3" }),
  /* @__PURE__ */ c.jsx("path", { d: "M3 16v3a2 2 0 0 0 2 2h3" }),
  /* @__PURE__ */ c.jsx("path", { d: "M16 21h3a2 2 0 0 0 2-2v-3" })
] }), zw = ({ isExtension: t }) => {
  const { canvasRef: e, saveCanvasState: n, undo: r, redo: s, zoom: o, zoomIn: i, zoomOut: a, fitToScreen: l } = Se(), d = zt((x) => x.historyIndex), u = zt((x) => x.history.length), f = H((x) => {
    const w = e.current;
    if (!w) return;
    const j = w.getContext("2d");
    if (!j) return;
    n();
    const T = document.createElement("canvas"), y = T.getContext("2d");
    x === 90 || x === 270 ? (T.width = w.height, T.height = w.width) : (T.width = w.width, T.height = w.height), y.translate(T.width / 2, T.height / 2), y.rotate(x * Math.PI / 180), y.drawImage(w, -w.width / 2, -w.height / 2), w.width = T.width, w.height = T.height, j.drawImage(T, 0, 0), n();
  }, [e, n]), h = H((x) => {
    const w = e.current;
    if (!w) return;
    const j = w.getContext("2d");
    if (!j) return;
    n();
    const T = document.createElement("canvas");
    T.width = w.width, T.height = w.height;
    const y = T.getContext("2d");
    x === "horizontal" ? (y.scale(-1, 1), y.drawImage(w, -w.width, 0)) : (y.scale(1, -1), y.drawImage(w, 0, -w.height)), j.clearRect(0, 0, w.width, w.height), j.drawImage(T, 0, 0), n();
  }, [e, n]), m = d > 0, p = d < u - 1;
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      className: "toolbar-container animate-float",
      children: [
        /* @__PURE__ */ c.jsxs("div", { className: "toolbar-group", children: [
          /* @__PURE__ */ c.jsx(
            U.button,
            {
              className: "btn-tool",
              onClick: (x) => {
                x.stopPropagation(), r();
              },
              disabled: !m,
              title: "Undo (Ctrl+Z)",
              "aria-label": "Undo",
              "aria-disabled": !m,
              whileHover: { scale: 1.1 },
              whileTap: { scale: 0.95 },
              children: /* @__PURE__ */ c.jsx(Dw, {})
            }
          ),
          /* @__PURE__ */ c.jsx(
            U.button,
            {
              className: "btn-tool",
              onClick: (x) => {
                x.stopPropagation(), s();
              },
              disabled: !p,
              title: "Redo (Ctrl+Y)",
              "aria-label": "Redo",
              "aria-disabled": !p,
              whileHover: { scale: 1.1 },
              whileTap: { scale: 0.95 },
              children: /* @__PURE__ */ c.jsx(Vw, {})
            }
          )
        ] }),
        /* @__PURE__ */ c.jsx("div", { className: "toolbar-divider" }),
        /* @__PURE__ */ c.jsxs("div", { className: "toolbar-group", children: [
          /* @__PURE__ */ c.jsx(
            U.button,
            {
              className: "btn-tool",
              onClick: (x) => {
                x.stopPropagation(), f(90);
              },
              title: "Rotate 90 degrees clockwise",
              "aria-label": "Rotate 90 degrees clockwise",
              whileHover: { scale: 1.1, rotate: 90 },
              whileTap: { scale: 0.95 },
              children: /* @__PURE__ */ c.jsx(Lw, {})
            }
          ),
          /* @__PURE__ */ c.jsx(
            U.button,
            {
              className: "btn-tool",
              onClick: (x) => {
                x.stopPropagation(), f(180);
              },
              title: "Rotate 180 degrees",
              "aria-label": "Rotate 180 degrees",
              whileHover: { scale: 1.1, rotate: 180 },
              whileTap: { scale: 0.95 },
              children: /* @__PURE__ */ c.jsx($w, {})
            }
          )
        ] }),
        /* @__PURE__ */ c.jsx("div", { className: "toolbar-divider" }),
        /* @__PURE__ */ c.jsxs("div", { className: "toolbar-group", children: [
          /* @__PURE__ */ c.jsx(
            U.button,
            {
              className: "btn-tool",
              onClick: (x) => {
                x.stopPropagation(), h("horizontal");
              },
              title: "Flip horizontal",
              "aria-label": "Flip horizontal",
              whileHover: { scale: 1.1 },
              whileTap: { scale: 0.95 },
              children: /* @__PURE__ */ c.jsx(Bw, {})
            }
          ),
          /* @__PURE__ */ c.jsx(
            U.button,
            {
              className: "btn-tool",
              onClick: (x) => {
                x.stopPropagation(), h("vertical");
              },
              title: "Flip vertical",
              "aria-label": "Flip vertical",
              whileHover: { scale: 1.1 },
              whileTap: { scale: 0.95 },
              children: /* @__PURE__ */ c.jsx(Uw, {})
            }
          )
        ] }),
        /* @__PURE__ */ c.jsx("div", { className: "toolbar-divider" }),
        /* @__PURE__ */ c.jsxs("div", { className: "toolbar-group", children: [
          /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              className: "btn-icon-sm btn-icon",
              onClick: (x) => {
                x.stopPropagation(), a();
              },
              title: "Zoom out (Ctrl+-)",
              "aria-label": "Zoom out",
              children: /* @__PURE__ */ c.jsx(_w, {})
            }
          ),
          /* @__PURE__ */ c.jsxs("span", { className: "zoom-display", role: "status", "aria-live": "polite", children: [
            Math.round(o * 100),
            "%"
          ] }),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              className: "btn-icon-sm btn-icon",
              onClick: (x) => {
                x.stopPropagation(), i();
              },
              title: "Zoom in (Ctrl++)",
              "aria-label": "Zoom in",
              children: /* @__PURE__ */ c.jsx(Ww, {})
            }
          )
        ] }),
        /* @__PURE__ */ c.jsx("div", { className: "toolbar-group", children: /* @__PURE__ */ c.jsx(
          U.button,
          {
            className: "btn-icon-sm btn-icon",
            onClick: (x) => {
              x.stopPropagation(), l();
            },
            title: "Fit to screen (Ctrl+0)",
            "aria-label": "Fit to screen",
            whileHover: { scale: 1.1 },
            whileTap: { scale: 0.95 },
            children: /* @__PURE__ */ c.jsx(Kw, {})
          }
        ) })
      ]
    }
  );
}, Hw = (t, e, n) => ({
  x: Math.max(0, Math.min(t, n.width)),
  y: Math.max(0, Math.min(e, n.height))
}), Wa = (t) => {
  if (t === "1:1") return "1:1";
  const [e, n] = t.split(":").map(Number);
  return `${n}:${e}`;
}, ur = (t, e) => {
  if (!t || !e) return null;
  const n = Math.min(t.x, e.x), r = Math.min(t.y, e.y), s = Math.abs(e.x - t.x), o = Math.abs(e.y - t.y);
  return { x: n, y: r, width: s, height: o };
}, Yw = (t, e, n) => {
  if (!n) return null;
  const r = 6;
  return Math.abs(t - n.x) <= r && Math.abs(e - n.y) <= r ? "nw" : Math.abs(t - (n.x + n.width)) <= r && Math.abs(e - n.y) <= r ? "ne" : Math.abs(t - n.x) <= r && Math.abs(e - (n.y + n.height)) <= r ? "sw" : Math.abs(t - (n.x + n.width)) <= r && Math.abs(e - (n.y + n.height)) <= r ? "se" : null;
}, Gw = (t, e, n) => n ? t >= n.x && t <= n.x + n.width && e >= n.y && e <= n.y + n.height : !1, cn = (t, e) => {
  if (!e) return { x: 0, y: 0 };
  const n = e.getBoundingClientRect();
  let r, s;
  if ("touches" in t && t.touches.length > 0)
    r = t.touches[0].clientX, s = t.touches[0].clientY;
  else if ("clientX" in t)
    r = t.clientX, s = t.clientY;
  else
    return { x: 0, y: 0 };
  const o = (r - n.left) * (e.width / n.width), i = (s - n.top) * (e.height / n.height);
  return Hw(o, i, e);
}, Xw = (t, e, n, r) => {
  const { width: s, height: o, data: i } = t, a = e.data, l = new ImageData(new Uint8ClampedArray(i), s, o), d = l.data, u = [];
  for (let f = 0; f < i.length; f += 4) {
    const h = a[f + 3] > 128;
    (r === "marked" ? h : !h) && u.push(f / 4);
  }
  if (u.length > 0) {
    const f = new Uint8ClampedArray(i), h = n * n;
    for (const m of u) {
      const p = m % s, x = Math.floor(m / s);
      let w = 0, j = 0, T = 0, y = 0;
      const R = Math.max(0, p - n), v = Math.min(s - 1, p + n), P = Math.max(0, x - n), D = Math.min(o - 1, x + n);
      for (let L = P; L <= D; L++)
        for (let G = R; G <= v; G++) {
          const Pt = G - p, ct = L - x;
          if (Pt * Pt + ct * ct <= h) {
            const Ft = (L * s + G) * 4;
            w += f[Ft], j += f[Ft + 1], T += f[Ft + 2], y++;
          }
        }
      const E = m * 4;
      d[E] = y > 0 ? w / y : f[E], d[E + 1] = y > 0 ? j / y : f[E + 1], d[E + 2] = y > 0 ? T / y : f[E + 2];
    }
  }
  return l;
}, _a = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-4 h-4", children: [
  /* @__PURE__ */ c.jsx("path", { d: "M6.13 1L6 16a2 2 0 0 0 2 2h15" }),
  /* @__PURE__ */ c.jsx("path", { d: "M1 6.13L16 6a2 2 0 0 1 2 2v15" })
] }), qw = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-3.5 h-3.5", children: [
  /* @__PURE__ */ c.jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
  /* @__PURE__ */ c.jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
] }), Zw = () => /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-3.5 h-3.5", children: /* @__PURE__ */ c.jsx("polyline", { points: "20 6 9 17 4 12" }) }), Jw = () => {
  const { canvasRef: t, saveCanvasState: e } = Se(), {
    cropMode: n,
    cropGuide: r,
    cropStart: s,
    cropEnd: o,
    cropState: i,
    activeHandle: a,
    dragOffset: l,
    aspectRatios: d,
    customRatioX: u,
    customRatioY: f,
    setCropMode: h,
    setCropGuide: m,
    setCropStart: p,
    setCropEnd: x,
    setCropState: w,
    setActiveHandle: j,
    setDragOffset: T,
    setAspectRatio: y,
    setCustomRatioX: R,
    setCustomRatioY: v,
    resetCrop: P
  } = zt(), [D, E] = kt({}), L = H((C) => {
    h(!0), m(C), p(null), x(null), w("inactive"), T(null), j(null);
  }, [h, m, p, x, w, T, j]), G = H((C) => {
    const S = Wa(C);
    y(C, S), L(S);
  }, [y, L]), Pt = H((C, S) => {
    S.preventDefault();
    const N = Date.now(), g = D[C] || 0;
    if (N - g < 300) {
      const I = Wa(d[C] || C);
      y(C, I), L(I);
    } else
      L(d[C] || C);
    E((I) => ({ ...I, [C]: N }));
  }, [D, d, y, L]), ct = H(() => {
    P();
  }, [P]), Ft = H(() => {
    const C = t.current;
    if (!C || !s || !o) return;
    const S = ur(s, o);
    if (!S || S.width <= 0 || S.height <= 0) return;
    e();
    const N = document.createElement("canvas");
    N.width = S.width, N.height = S.height;
    const g = C.getContext("2d"), I = N.getContext("2d");
    if (g && I) {
      const k = g.getImageData(S.x, S.y, S.width, S.height);
      I.putImageData(k, 0, 0), C.width = S.width, C.height = S.height, g.drawImage(N, 0, 0), e();
    }
    ct();
  }, [t, s, o, e, ct]), oe = (C) => {
    const S = t.current;
    if (!S) return;
    const { x: N, y: g } = cn(C, S);
    if (i === "inactive" || i === "creating")
      p({ x: N, y: g }), x({ x: N, y: g }), w("creating");
    else if (i === "set") {
      const I = ur(s, o), k = Yw(N, g, I);
      k ? (j(k), w("resizing")) : Gw(N, g, I) ? (T({ x: N - I.x, y: g - I.y }), w("moving")) : (p({ x: N, y: g }), x({ x: N, y: g }), w("creating"));
    }
  }, Vt = (C) => {
    const S = t.current;
    if (!S || !s) return;
    const { x: N, y: g } = cn(C, S);
    if (i === "creating") {
      let I = N, k = g;
      if (r) {
        const [V, At] = r.split(":").map(Number), bt = V / At, K = Math.abs(N - s.x), Mt = Math.abs(g - s.y);
        K / Mt > bt ? k = s.y + (g > s.y ? K / bt : -K / bt) : I = s.x + (N > s.x ? Mt * bt : -Mt * bt);
        const Ye = { x: Math.max(0, Math.min(I, S.width)), y: Math.max(0, Math.min(k, S.height)) };
        I = Ye.x, k = Ye.y;
      }
      x({ x: I, y: k });
    } else if (i === "moving" && l && o) {
      const I = ur(s, o), k = Math.max(0, Math.min(N - l.x, S.width - I.width)), V = Math.max(0, Math.min(g - l.y, S.height - I.height));
      p({ x: k, y: V }), x({ x: k + I.width, y: V + I.height });
    } else if (i === "resizing" && a && o) {
      let I = { ...s }, k = { ...o };
      if (a.includes("e") && (k.x = N), a.includes("w") && (I.x = N), a.includes("s") && (k.y = g), a.includes("n") && (I.y = g), r) {
        const [V, At] = r.split(":").map(Number), bt = V / At, K = k.x - I.x, Mt = k.y - I.y;
        (a === "nw" || a === "se") && (Math.abs(K) / Math.abs(Mt) > bt ? k.x = I.x + Mt * bt : k.y = I.y + K / bt);
      }
      p({ x: Math.max(0, Math.min(I.x, S.width)), y: Math.max(0, Math.min(I.y, S.height)) }), x({ x: Math.max(0, Math.min(k.x, S.width)), y: Math.max(0, Math.min(k.y, S.height)) });
    }
  }, Lt = () => {
    ["creating", "moving", "resizing"].includes(i) && w("set"), j(null), T(null);
  }, Ie = () => {
    if (!n || !s || !o) return null;
    const C = ur(s, o);
    return C ? /* @__PURE__ */ c.jsx(ao, { children: /* @__PURE__ */ c.jsx(
      "div",
      {
        className: "absolute inset-0 cursor-crosshair overflow-hidden pointer-events-auto",
        style: { touchAction: "none" },
        onMouseDown: oe,
        onMouseMove: Vt,
        onMouseUp: Lt,
        onMouseLeave: Lt,
        onTouchStart: oe,
        onTouchMove: Vt,
        onTouchEnd: Lt,
        children: /* @__PURE__ */ c.jsxs("div", { className: "relative w-full h-full pointer-events-none", children: [
          /* @__PURE__ */ c.jsx("div", { className: "absolute bg-black/50", style: { left: 0, top: 0, width: "100%", height: C.y } }),
          /* @__PURE__ */ c.jsx("div", { className: "absolute bg-black/50", style: { left: 0, top: C.y + C.height, width: "100%", height: "100%" } }),
          /* @__PURE__ */ c.jsx("div", { className: "absolute bg-black/50", style: { left: 0, top: C.y, width: C.x, height: C.height } }),
          /* @__PURE__ */ c.jsx("div", { className: "absolute bg-black/50", style: { left: C.x + C.width, top: C.y, width: "100%", height: C.height } }),
          /* @__PURE__ */ c.jsxs("div", { className: "absolute border-2 border-green-500 border-dashed pointer-events-auto", style: { left: C.x, top: C.y, width: C.width, height: C.height }, children: [
            /* @__PURE__ */ c.jsx("div", { className: "absolute -left-2 -top-2 w-4 h-4 bg-green-500 border border-white" }),
            /* @__PURE__ */ c.jsx("div", { className: "absolute -right-2 -top-2 w-4 h-4 bg-green-500 border border-white" }),
            /* @__PURE__ */ c.jsx("div", { className: "absolute -left-2 -bottom-2 w-4 h-4 bg-green-500 border border-white" }),
            /* @__PURE__ */ c.jsx("div", { className: "absolute -right-2 -bottom-2 w-4 h-4 bg-green-500 border border-white" }),
            /* @__PURE__ */ c.jsxs("div", { className: "absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full text-green-500 text-xs font-bold bg-white/80 px-1 rounded", children: [
              Math.round(C.width),
              " x ",
              Math.round(C.height)
            ] })
          ] })
        ] })
      }
    ) }) : null;
  };
  return /* @__PURE__ */ c.jsxs("div", { className: "premium-card overflow-hidden", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "panel-header-neutral", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
        /* @__PURE__ */ c.jsx(_a, {}),
        /* @__PURE__ */ c.jsx("h3", { className: "text-sm font-black text-white uppercase tracking-widest", children: "Crop and Resize" })
      ] }),
      /* @__PURE__ */ c.jsx("p", { className: "text-[10px] text-slate-400 font-bold uppercase tracking-tight", children: "Select area - Precision handles" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "p-5 space-y-5", children: [
      /* @__PURE__ */ c.jsx(
        U.button,
        {
          className: `btn-premium w-full ${n ? "btn-premium-destructive" : "btn-premium-primary"}`,
          onClick: () => {
            n ? ct() : h(!0);
          },
          "aria-pressed": n,
          whileHover: { scale: 1.02 },
          whileTap: { scale: 0.98 },
          children: n ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
            /* @__PURE__ */ c.jsx(qw, {}),
            "Cancel"
          ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
            /* @__PURE__ */ c.jsx(_a, {}),
            "Start Cropping"
          ] })
        }
      ),
      n && i === "set" && /* @__PURE__ */ c.jsxs(
        "button",
        {
          className: "btn-premium btn-premium-primary w-full bg-gradient-to-r from-emerald-500 to-teal-600 shadow-emerald-500/20",
          onClick: Ft,
          children: [
            /* @__PURE__ */ c.jsx(Zw, {}),
            "Apply Changes"
          ]
        }
      ),
      /* @__PURE__ */ c.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ c.jsx("p", { className: "text-[10px] font-black text-slate-500 uppercase tracking-widest", children: "Aspect Ratio" }),
          /* @__PURE__ */ c.jsx("div", { className: "h-px flex-1 bg-white/5 ml-3" })
        ] }),
        /* @__PURE__ */ c.jsx("div", { className: "grid grid-cols-3 gap-2", children: ["1:1", "4:3", "16:9", "9:16", "3:2", "2:3", "4:5", "5:4", "free"].map((C) => /* @__PURE__ */ c.jsx(
          U.button,
          {
            className: `py-2 px-1 rounded-lg font-bold text-[10px] transition-all uppercase tracking-tighter ${r === (d[C] || C) || C === "free" && !r ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20" : "glass text-slate-400 hover:text-white hover:bg-white/10"}`,
            onClick: () => L(d[C] || C),
            onDoubleClick: () => C !== "free" && G(C),
            onTouchEnd: (S) => C !== "free" && Pt(C, S),
            "aria-pressed": r === (d[C] || C) || C === "free" && !r,
            whileHover: { scale: 1.05 },
            whileTap: { scale: 0.95 },
            children: C === "free" ? "Free" : C
          },
          C
        )) })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 pt-2", children: [
        /* @__PURE__ */ c.jsx("span", { className: "text-[10px] font-black text-slate-500 uppercase", children: "Custom:" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            type: "text",
            value: u,
            onChange: (C) => R(C.target.value),
            className: "input-premium w-14 text-center py-1 font-bold text-indigo-400",
            placeholder: "16",
            "aria-label": "Custom aspect ratio width"
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: "text-slate-600 font-bold", children: ":" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            type: "text",
            value: f,
            onChange: (C) => v(C.target.value),
            className: "input-premium w-14 text-center py-1 font-bold text-indigo-400",
            placeholder: "9",
            "aria-label": "Custom aspect ratio height"
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            className: "ml-auto btn-premium btn-premium-secondary py-1 px-4 text-[10px]",
            onClick: () => L(`${u}:${f}`),
            children: "Set"
          }
        )
      ] }),
      s && o && /* @__PURE__ */ c.jsx("div", { className: "glass-dark rounded-xl p-3 text-center border border-indigo-500/20", children: /* @__PURE__ */ c.jsxs("span", { className: "text-xs font-black text-indigo-400 tracking-widest uppercase", children: [
        Math.round(Math.abs(o.x - s.x)),
        " ",
        /* @__PURE__ */ c.jsx("span", { className: "text-slate-600", children: "x" }),
        " ",
        Math.round(Math.abs(o.y - s.y))
      ] }) })
    ] }),
    n && Ie()
  ] });
}, dt = [];
for (let t = 0; t < 256; ++t)
  dt.push((t + 256).toString(16).slice(1));
function Qw(t, e = 0) {
  return (dt[t[e + 0]] + dt[t[e + 1]] + dt[t[e + 2]] + dt[t[e + 3]] + "-" + dt[t[e + 4]] + dt[t[e + 5]] + "-" + dt[t[e + 6]] + dt[t[e + 7]] + "-" + dt[t[e + 8]] + dt[t[e + 9]] + "-" + dt[t[e + 10]] + dt[t[e + 11]] + dt[t[e + 12]] + dt[t[e + 13]] + dt[t[e + 14]] + dt[t[e + 15]]).toLowerCase();
}
let vs;
const tv = new Uint8Array(16);
function ev() {
  if (!vs) {
    if (typeof crypto > "u" || !crypto.getRandomValues)
      throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
    vs = crypto.getRandomValues.bind(crypto);
  }
  return vs(tv);
}
const nv = typeof crypto < "u" && crypto.randomUUID && crypto.randomUUID.bind(crypto), Ka = { randomUUID: nv };
function rv(t, e, n) {
  if (Ka.randomUUID && !t)
    return Ka.randomUUID();
  t = t || {};
  const r = t.random ?? t.rng?.() ?? ev();
  if (r.length < 16)
    throw new Error("Random bytes length must be >= 16");
  return r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, Qw(r);
}
const za = () => /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-4 h-4", children: /* @__PURE__ */ c.jsx("path", { d: "M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" }) }), sv = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-4 h-4", children: [
  /* @__PURE__ */ c.jsx("path", { d: "M20 20H7L3 16c-.6-.6-.6-1.5 0-2.1l10-10c.6-.6 1.5-.6 2.1 0l6.9 6.9c.6.6.6 1.5 0 2.1L14 21" }),
  /* @__PURE__ */ c.jsx("path", { d: "M6 11l8 8" })
] }), iv = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-4 h-4", children: [
  /* @__PURE__ */ c.jsx("polyline", { points: "4 7 4 4 20 4 20 7" }),
  /* @__PURE__ */ c.jsx("line", { x1: "9", y1: "20", x2: "15", y2: "20" }),
  /* @__PURE__ */ c.jsx("line", { x1: "12", y1: "4", x2: "12", y2: "20" })
] }), ov = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-3.5 h-3.5", children: [
  /* @__PURE__ */ c.jsx("polyline", { points: "3 6 5 6 21 6" }),
  /* @__PURE__ */ c.jsx("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
] }), av = () => /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-3.5 h-3.5", children: /* @__PURE__ */ c.jsx("polyline", { points: "20 6 9 17 4 12" }) }), cv = () => {
  const { canvasRef: t, saveCanvasState: e } = Se(), {
    currentTool: n,
    setCurrentTool: r,
    drawingColor: s,
    brushSize: o,
    fontFamily: i,
    setDrawingColor: a,
    setBrushSize: l,
    setFontFamily: d,
    textObjects: u,
    selectedTextId: f,
    isMovingText: h,
    textDragOffset: m,
    addTextObject: p,
    updateTextObject: x,
    removeTextObject: w,
    setSelectedTextId: j,
    setIsMovingText: T,
    setTextDragOffset: y,
    clearTextObjects: R
  } = zt(), [v, P] = kt(!1), [D, E] = kt(!1), [L, G] = kt({ x: 0, y: 0 }), Pt = n === "pencil" || n === "eraser" || n === "text", ct = H(() => {
    f && (w(f), j(null));
  }, [f, w, j]), Ft = H(() => {
    const S = t.current;
    if (!S || u.length === 0) return;
    const N = S.getContext("2d");
    N && (e(), u.forEach((g) => {
      N.save(), N.font = `${g.fontSize * 2}px ${g.fontFamily}`, N.fillStyle = g.color, N.textBaseline = "top", N.fillText(g.text, g.x, g.y), N.restore();
    }), R(), e());
  }, [t, u, e, R]), oe = (S) => {
    if (!Pt) return;
    const N = t.current;
    if (!N) return;
    const { x: g, y: I } = cn(S, N);
    if (n === "text") {
      const k = [...u].reverse().find((V) => {
        const At = N.getContext("2d");
        At.save(), At.font = `${V.fontSize * 2}px ${V.fontFamily}`;
        const bt = At.measureText(V.text), K = g >= V.x && g <= V.x + bt.width && I >= V.y && I <= V.y + V.fontSize * 2;
        return At.restore(), K;
      });
      if (k)
        j(k.id), E(!0), G({ x: g - k.x, y: I - k.y });
      else {
        const V = {
          id: rv(),
          text: "New Text",
          x: g,
          y: I,
          fontSize: o * 2,
          fontFamily: i,
          color: s
        };
        p(V), j(V.id);
      }
    } else {
      P(!0), e();
      const k = N.getContext("2d");
      k && (k.beginPath(), k.moveTo(g, I), k.strokeStyle = n === "eraser" ? "#FFFFFF" : s, k.lineWidth = o, k.lineCap = "round", k.lineJoin = "round");
    }
  }, Vt = (S) => {
    const N = t.current;
    if (!N) return;
    const { x: g, y: I } = cn(S, N);
    if (D && f)
      u.find((V) => V.id === f) && x(f, { x: g - L.x, y: I - L.y });
    else if (v) {
      const k = N.getContext("2d");
      k && (k.lineTo(g, I), k.stroke());
    }
  }, Lt = () => {
    v && e(), P(!1), E(!1);
  }, Ie = (S) => {
  }, C = () => Pt ? /* @__PURE__ */ c.jsx(ao, { children: /* @__PURE__ */ c.jsx(
    "div",
    {
      className: "absolute inset-0 pointer-events-auto",
      onMouseDown: oe,
      onMouseMove: Vt,
      onMouseUp: Lt,
      onDoubleClick: Ie,
      onTouchStart: oe,
      onTouchMove: Vt,
      onTouchEnd: Lt,
      children: u.map((S) => /* @__PURE__ */ c.jsx(
        "div",
        {
          className: `absolute border-2 ${S.id === f ? "border-blue-500 bg-blue-500/10" : "border-transparent"} pointer-events-none rounded`,
          style: {
            left: S.x,
            top: S.y,
            fontSize: S.fontSize * 2,
            fontFamily: S.fontFamily,
            color: S.color,
            whiteSpace: "nowrap",
            userSelect: "none"
          },
          children: S.text
        },
        S.id
      ))
    }
  ) }) : null;
  return /* @__PURE__ */ c.jsxs("div", { className: "premium-card overflow-hidden", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "panel-header-neutral", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
        /* @__PURE__ */ c.jsx(za, {}),
        /* @__PURE__ */ c.jsx("h3", { className: "text-sm font-black text-white uppercase tracking-widest", children: "Creative Suite" })
      ] }),
      /* @__PURE__ */ c.jsx("p", { className: "text-[10px] text-slate-400 font-bold uppercase tracking-tight", children: "Artistic tools and Typography" })
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "p-5 space-y-6", children: /* @__PURE__ */ c.jsxs("div", { className: "flex flex-col gap-2", children: [
      [
        { id: "pencil", label: "Pencil", icon: za },
        { id: "eraser", label: "Eraser", icon: sv },
        { id: "text", label: "Text Tool", icon: iv }
      ].map((S) => /* @__PURE__ */ c.jsxs(
        U.button,
        {
          className: `btn-premium w-full text-xs font-black uppercase tracking-widest ${n === S.id ? "btn-premium-primary" : "btn-premium-secondary"}`,
          onClick: () => r(S.id),
          "aria-pressed": n === S.id,
          whileHover: { scale: 1.02 },
          whileTap: { scale: 0.98 },
          children: [
            /* @__PURE__ */ c.jsx(S.icon, {}),
            S.label
          ]
        },
        S.id
      )),
      n === "text" && /* @__PURE__ */ c.jsxs("div", { className: "flex flex-col gap-4 p-4 glass-dark border border-indigo-500/20 rounded-2xl mt-2 animate-slide-in-top", children: [
        f ? /* @__PURE__ */ c.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ c.jsx("label", { className: "text-[10px] font-black text-indigo-400 uppercase tracking-widest", htmlFor: "text-input", children: "Edit Text" }),
          /* @__PURE__ */ c.jsx(
            "textarea",
            {
              id: "text-input",
              value: u.find((S) => S.id === f)?.text || "",
              onChange: (S) => {
                const N = S.target.value;
                x(f, { text: N });
              },
              className: "input-premium w-full min-h-[80px] p-3 text-sm font-medium resize-none",
              placeholder: "Type your masterpiece...",
              autoFocus: !0
            }
          )
        ] }) : /* @__PURE__ */ c.jsx("p", { className: "text-[10px] text-center text-slate-500 font-bold italic py-2", children: "Click on canvas to add text" }),
        /* @__PURE__ */ c.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ c.jsx("label", { className: "text-[10px] font-black text-slate-500 uppercase tracking-widest", htmlFor: "font-select", children: "Font Style" }),
          /* @__PURE__ */ c.jsxs(
            "select",
            {
              id: "font-select",
              value: i,
              onChange: (S) => d(S.target.value),
              className: "select-premium w-full bg-slate-900 border-white/10",
              children: [
                /* @__PURE__ */ c.jsx("option", { value: "Arial", children: "Arial" }),
                /* @__PURE__ */ c.jsx("option", { value: "Georgia", children: "Georgia" }),
                /* @__PURE__ */ c.jsx("option", { value: "Courier New", children: "Courier New" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "flex gap-2 pt-2", children: [
          /* @__PURE__ */ c.jsxs(
            "button",
            {
              onClick: ct,
              disabled: !f,
              className: "btn-premium btn-premium-destructive flex-1 py-2 text-[10px]",
              children: [
                /* @__PURE__ */ c.jsx(ov, {}),
                "Delete"
              ]
            }
          ),
          /* @__PURE__ */ c.jsxs(
            "button",
            {
              onClick: Ft,
              disabled: u.length === 0,
              className: "btn-premium flex-1 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-[10px] text-white",
              children: [
                /* @__PURE__ */ c.jsx(av, {}),
                "Bake"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "pt-4 space-y-4", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ c.jsx("label", { className: "text-[10px] font-black text-slate-500 uppercase tracking-widest", htmlFor: "brush-size", children: "Brush Settings" }),
          /* @__PURE__ */ c.jsxs("span", { className: "badge", children: [
            o,
            "px"
          ] })
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "relative shrink-0", children: [
            /* @__PURE__ */ c.jsx(
              "input",
              {
                type: "color",
                id: "color-picker",
                value: s,
                onChange: (S) => a(S.target.value),
                className: "w-10 h-10 rounded-xl overflow-hidden cursor-pointer bg-transparent border-white/10 ring-2 ring-indigo-500/20"
              }
            ),
            /* @__PURE__ */ c.jsx("div", { className: "absolute inset-x-0 bottom-[-4px] h-1 rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.5)]", style: { backgroundColor: s } })
          ] }),
          /* @__PURE__ */ c.jsx(
            "input",
            {
              id: "brush-size",
              type: "range",
              min: "1",
              max: "300",
              value: o,
              onChange: (S) => l(Number(S.target.value)),
              className: "input-slider flex-1",
              "aria-label": "Brush size"
            }
          )
        ] })
      ] })
    ] }) }),
    Pt && C()
  ] });
};
function lv(t, e) {
  let n = null;
  return function(...r) {
    n && clearTimeout(n), n = setTimeout(() => {
      t.apply(this, r);
    }, e);
  };
}
const uv = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-4 h-4", children: [
  /* @__PURE__ */ c.jsx("circle", { cx: "12", cy: "12", r: "5" }),
  /* @__PURE__ */ c.jsx("line", { x1: "12", y1: "1", x2: "12", y2: "3" }),
  /* @__PURE__ */ c.jsx("line", { x1: "12", y1: "21", x2: "12", y2: "23" }),
  /* @__PURE__ */ c.jsx("line", { x1: "4.22", y1: "4.22", x2: "5.64", y2: "5.64" }),
  /* @__PURE__ */ c.jsx("line", { x1: "18.36", y1: "18.36", x2: "19.78", y2: "19.78" }),
  /* @__PURE__ */ c.jsx("line", { x1: "1", y1: "12", x2: "3", y2: "12" }),
  /* @__PURE__ */ c.jsx("line", { x1: "21", y1: "12", x2: "23", y2: "12" }),
  /* @__PURE__ */ c.jsx("line", { x1: "4.22", y1: "19.78", x2: "5.64", y2: "18.36" }),
  /* @__PURE__ */ c.jsx("line", { x1: "18.36", y1: "5.64", x2: "19.78", y2: "4.22" })
] }), dv = () => /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-3.5 h-3.5", children: /* @__PURE__ */ c.jsx("polyline", { points: "20 6 9 17 4 12" }) }), fv = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-3.5 h-3.5", children: [
  /* @__PURE__ */ c.jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
  /* @__PURE__ */ c.jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
] }), hv = () => {
  const { canvasRef: t, saveCanvasState: e } = Se(), {
    brightness: n,
    contrast: r,
    setBrightness: s,
    setContrast: o
  } = zt(), [i, a] = kt(!1), [l, d] = kt(!1), u = vt(null);
  vt(null);
  const f = H(() => {
    const p = t.current;
    if (!p) return;
    const x = p.getContext("2d");
    x && (u.current = x.getImageData(0, 0, p.width, p.height), d(!0), a(!0));
  }, [t]);
  De(() => !l || !u.current ? void 0 : (lv(() => {
    const x = t.current;
    if (!x) return;
    const w = x.getContext("2d");
    if (!w || !u.current) return;
    const j = document.createElement("canvas");
    j.width = x.width, j.height = x.height;
    const T = j.getContext("2d");
    T && (T.putImageData(u.current, 0, 0), w.filter = `brightness(${n}%) contrast(${r}%)`, w.drawImage(j, 0, 0), w.filter = "none");
  }, 50)(), () => {
  }), [n, r, l, t]);
  const h = H(() => {
    const p = t.current;
    if (!p) return;
    const x = p.getContext("2d");
    if (!x) return;
    e(), x.filter = `brightness(${n}%) contrast(${r}%)`;
    const w = document.createElement("canvas");
    w.width = p.width, w.height = p.height;
    const j = w.getContext("2d");
    j.filter = x.filter, j.drawImage(p, 0, 0), x.filter = "none", x.clearRect(0, 0, p.width, p.height), x.drawImage(w, 0, 0), u.current = null, d(!1), a(!1), e(), s(100), o(100);
  }, [t, n, r, e, s, o]), m = H(() => {
    if (u.current) {
      const p = t.current;
      if (p) {
        const x = p.getContext("2d");
        x && x.putImageData(u.current, 0, 0);
      }
    }
    u.current = null, d(!1), a(!1), s(100), o(100);
  }, [t, s, o]);
  return /* @__PURE__ */ c.jsxs("div", { className: "premium-card overflow-hidden", children: [
    /* @__PURE__ */ c.jsx("div", { className: "panel-header-neutral flex items-center justify-between", children: /* @__PURE__ */ c.jsxs("div", { children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
        /* @__PURE__ */ c.jsx(uv, {}),
        /* @__PURE__ */ c.jsx("h3", { className: "text-sm font-black text-white uppercase tracking-widest", children: "Adjustments" })
      ] }),
      /* @__PURE__ */ c.jsx("p", { className: "text-[10px] text-slate-400 font-bold uppercase tracking-tight", children: "Lighting and Contrast Control" })
    ] }) }),
    /* @__PURE__ */ c.jsxs("div", { className: "p-5 space-y-6", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ c.jsx("label", { className: "text-[10px] font-black text-slate-500 uppercase tracking-widest", htmlFor: "brightness-slider", children: "Brightness" }),
            /* @__PURE__ */ c.jsxs("span", { className: "badge", children: [
              n,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ c.jsx(
            "input",
            {
              id: "brightness-slider",
              type: "range",
              min: "0",
              max: "200",
              value: n,
              onMouseDown: f,
              onChange: (p) => {
                s(parseInt(p.target.value)), l || f();
              },
              className: "input-slider w-full",
              "aria-label": "Brightness level"
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ c.jsx("label", { className: "text-[10px] font-black text-slate-500 uppercase tracking-widest", htmlFor: "contrast-slider", children: "Contrast" }),
            /* @__PURE__ */ c.jsxs("span", { className: "badge", children: [
              r,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ c.jsx(
            "input",
            {
              id: "contrast-slider",
              type: "range",
              min: "0",
              max: "200",
              value: r,
              onMouseDown: f,
              onChange: (p) => {
                o(parseInt(p.target.value)), l || f();
              },
              className: "input-slider w-full",
              "aria-label": "Contrast level"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "flex gap-2 pt-2", children: [
        /* @__PURE__ */ c.jsxs(
          U.button,
          {
            onClick: h,
            disabled: !l,
            className: "btn-premium btn-premium-primary flex-1 py-2 text-xs",
            whileHover: { scale: 1.02 },
            whileTap: { scale: 0.98 },
            children: [
              /* @__PURE__ */ c.jsx(dv, {}),
              "Apply Adjustments"
            ]
          }
        ),
        l && /* @__PURE__ */ c.jsxs(
          U.button,
          {
            onClick: m,
            className: "btn-premium btn-premium-secondary px-4 py-2 text-xs",
            whileHover: { scale: 1.02 },
            whileTap: { scale: 0.98 },
            children: [
              /* @__PURE__ */ c.jsx(fv, {}),
              "Cancel"
            ]
          }
        )
      ] })
    ] })
  ] });
}, mv = () => /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-4 h-4", children: /* @__PURE__ */ c.jsx("path", { d: "M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" }) }), pv = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-3 h-3", children: [
  /* @__PURE__ */ c.jsx("path", { d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" }),
  /* @__PURE__ */ c.jsx("line", { x1: "12", y1: "9", x2: "12", y2: "13" }),
  /* @__PURE__ */ c.jsx("line", { x1: "12", y1: "17", x2: "12.01", y2: "17" })
] }), gv = () => {
  const { canvasRef: t, saveCanvasState: e } = Se(), {
    currentTool: n,
    setCurrentTool: r,
    blurRadius: s,
    blurMode: o,
    setBlurRadius: i,
    setBlurMode: a
  } = zt(), [l, d] = kt(!1), u = vt(null), f = n === "blur", h = H(() => {
    const j = t.current;
    if (!j) return;
    const T = u.current || document.createElement("canvas");
    u.current || (T.width = j.width, T.height = j.height, u.current = T);
    const y = j.getContext("2d"), R = T.getContext("2d");
    if (!y || !R) return;
    const v = y.getImageData(0, 0, j.width, j.height), P = R.getImageData(0, 0, T.width, T.height);
    e();
    const D = Xw(v, P, s, o);
    y.putImageData(D, 0, 0), R.clearRect(0, 0, T.width, T.height), e(), r("pencil");
  }, [t, s, o, e, r]), m = (j) => {
    const T = t.current;
    if (!T) return;
    const { x: y, y: R } = cn(j, T);
    d(!0);
    const v = u.current || document.createElement("canvas");
    u.current || (v.width = T.width, v.height = T.height, u.current = v);
    const P = v.getContext("2d");
    P && (P.strokeStyle = "black", P.lineWidth = s * 2, P.lineCap = "round", P.lineJoin = "round", P.beginPath(), P.moveTo(y, R));
  }, p = (j) => {
    if (!l) return;
    const T = t.current;
    if (!T) return;
    const { x: y, y: R } = cn(j, T), v = u.current?.getContext("2d");
    if (v) {
      v.lineTo(y, R), v.stroke();
      const P = T.getContext("2d");
      P && (P.save(), P.strokeStyle = "rgba(255,255,255,0.2)", P.lineWidth = s * 2, P.lineCap = "round", P.lineJoin = "round", P.beginPath(), P.moveTo(y - 1, R - 1), P.lineTo(y, R), P.stroke(), P.restore());
    }
  }, x = () => {
    d(!1);
  }, w = () => f ? /* @__PURE__ */ c.jsx(ao, { children: /* @__PURE__ */ c.jsx(
    "div",
    {
      className: "absolute inset-0 cursor-crosshair pointer-events-auto",
      onMouseDown: m,
      onMouseMove: p,
      onMouseUp: x,
      onTouchStart: m,
      onTouchMove: p,
      onTouchEnd: x
    }
  ) }) : null;
  return /* @__PURE__ */ c.jsxs("div", { className: "premium-card overflow-hidden", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "panel-header-neutral flex items-center justify-between", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ c.jsx(mv, {}),
          /* @__PURE__ */ c.jsx("h3", { className: "text-sm font-black text-white uppercase tracking-widest", children: "Secure Blur" })
        ] }),
        /* @__PURE__ */ c.jsx("p", { className: "text-[10px] text-slate-400 font-bold uppercase tracking-tight", children: "Privacy protection tool" })
      ] }),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          onClick: () => r(f ? "pencil" : "blur"),
          className: `btn-premium text-[10px] py-1.5 px-3 ${f ? "btn-premium-destructive" : "btn-premium-secondary"}`,
          "aria-pressed": f,
          children: f ? "Stop" : "Start"
        }
      )
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "p-5 space-y-5", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ c.jsx("label", { className: "text-[10px] font-black text-slate-500 uppercase tracking-widest", htmlFor: "blur-radius", children: "Blur Radius" }),
          /* @__PURE__ */ c.jsxs("span", { className: "badge", children: [
            s,
            "px"
          ] })
        ] }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "blur-radius",
            type: "range",
            min: "1",
            max: "300",
            value: s,
            onChange: (j) => i(parseInt(j.target.value)),
            className: "input-slider w-full",
            "aria-label": "Blur radius"
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ c.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ c.jsx("label", { className: "text-[10px] font-black text-slate-500 uppercase tracking-widest", children: "Blur Mode" }) }),
        /* @__PURE__ */ c.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ c.jsx(
            U.button,
            {
              onClick: () => a("marked"),
              className: `flex-1 py-2.5 px-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${o === "marked" ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/30" : "glass text-slate-400 hover:text-white hover:bg-white/10"}`,
              "aria-pressed": o === "marked",
              whileHover: { scale: 1.03 },
              whileTap: { scale: 0.97 },
              children: "Blur Marked"
            }
          ),
          /* @__PURE__ */ c.jsx(
            U.button,
            {
              onClick: () => a("unmarked"),
              className: `flex-1 py-2.5 px-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${o === "unmarked" ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/30" : "glass text-slate-400 hover:text-white hover:bg-white/10"}`,
              "aria-pressed": o === "unmarked",
              whileHover: { scale: 1.03 },
              whileTap: { scale: 0.97 },
              children: "Blur Others"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ c.jsx(
        U.button,
        {
          onClick: h,
          className: "btn-premium btn-premium-primary w-full py-3 text-xs",
          whileHover: { scale: 1.02 },
          whileTap: { scale: 0.98 },
          children: "Apply Secure Blur"
        }
      ),
      /* @__PURE__ */ c.jsxs("p", { className: "text-[10px] text-center text-rose-400/70 font-bold uppercase tracking-wider flex items-center justify-center gap-1", children: [
        /* @__PURE__ */ c.jsx(pv, {}),
        "Irreversible Action"
      ] })
    ] }),
    f && w()
  ] });
}, xv = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-4 h-4", children: [
  /* @__PURE__ */ c.jsx("circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor" }),
  /* @__PURE__ */ c.jsx("circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor" }),
  /* @__PURE__ */ c.jsx("circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor" }),
  /* @__PURE__ */ c.jsx("circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor" }),
  /* @__PURE__ */ c.jsx("path", { d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z" })
] }), yv = () => {
  const { canvasRef: t, saveCanvasState: e } = Se(), {
    currentFilter: n,
    setCurrentFilter: r
  } = zt(), s = ["none", "grayscale", "sepia", "vintage"], o = H((i) => {
    const a = t.current;
    if (!a) return;
    const l = a.getContext("2d");
    if (!l) return;
    e(), r(i);
    let d = "none";
    switch (i) {
      case "grayscale":
        d = "grayscale(100%)";
        break;
      case "sepia":
        d = "sepia(100%)";
        break;
      case "vintage":
        d = "sepia(50%) hue-rotate(-30deg) saturate(140%)";
        break;
    }
    const u = document.createElement("canvas");
    u.width = a.width, u.height = a.height;
    const f = u.getContext("2d");
    f.filter = d, f.drawImage(a, 0, 0), l.filter = "none", l.clearRect(0, 0, a.width, a.height), l.drawImage(u, 0, 0), e();
  }, [t, e, r]);
  return /* @__PURE__ */ c.jsxs("div", { className: "premium-card overflow-hidden", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "panel-header", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
        /* @__PURE__ */ c.jsx(xv, {}),
        /* @__PURE__ */ c.jsx("h3", { className: "text-sm font-black text-white uppercase tracking-widest", children: "Filters" })
      ] }),
      /* @__PURE__ */ c.jsx("p", { className: "text-[10px] text-slate-400 font-bold uppercase tracking-tight", children: "Color effects and presets" })
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "p-5", children: /* @__PURE__ */ c.jsx("div", { className: "grid grid-cols-2 gap-3", children: s.map((i) => /* @__PURE__ */ c.jsx(
      U.button,
      {
        onClick: () => o(i),
        className: `py-2.5 px-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all duration-200 ${n === i ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/30" : "glass text-slate-400 hover:text-white hover:bg-white/10"}`,
        "aria-pressed": n === i,
        whileHover: { scale: 1.03 },
        whileTap: { scale: 0.97 },
        children: i
      },
      i
    )) }) })
  ] });
}, bv = () => /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-3.5 h-3.5", children: /* @__PURE__ */ c.jsx("path", { d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" }) }), wv = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-3.5 h-3.5", children: [
  /* @__PURE__ */ c.jsx("polyline", { points: "3 6 5 6 21 6" }),
  /* @__PURE__ */ c.jsx("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }),
  /* @__PURE__ */ c.jsx("line", { x1: "10", y1: "11", x2: "10", y2: "17" }),
  /* @__PURE__ */ c.jsx("line", { x1: "14", y1: "11", x2: "14", y2: "17" })
] }), Ha = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-3.5 h-3.5", children: [
  /* @__PURE__ */ c.jsx("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
  /* @__PURE__ */ c.jsx("polyline", { points: "7 10 12 15 17 10" }),
  /* @__PURE__ */ c.jsx("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
] }), vv = () => /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-4 h-4", children: /* @__PURE__ */ c.jsx("path", { d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" }) }), Tv = ({
  clearCanvas: t
}) => {
  const { canvasRef: e, saveCanvasState: n, triggerFileUpload: r, exportImage: s } = Se(), [o, i] = kt("800"), [a, l] = kt("600"), [d, u] = kt("png"), [f, h] = kt(90), [m, p] = kt(100), [x, w] = kt(!1);
  De(() => {
    const y = document.createElement("canvas");
    y.width = 1, y.height = 1, w(y.toDataURL("image/avif").indexOf("data:image/avif") === 0);
  }, []);
  const j = H((y, R) => {
    const v = e.current;
    if (!v) return;
    const P = v.getContext("2d");
    if (!P) return;
    n();
    const D = document.createElement("canvas");
    D.width = y, D.height = R, D.getContext("2d").drawImage(v, 0, 0, y, R), v.width = y, v.height = R, P.drawImage(D, 0, 0), n();
  }, [e, n]), T = () => {
    s(d, f / 100, m / 100);
  };
  return /* @__PURE__ */ c.jsxs("div", { className: "premium-card overflow-hidden", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "panel-header-neutral", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
        /* @__PURE__ */ c.jsx(vv, {}),
        /* @__PURE__ */ c.jsx("h3", { className: "text-sm font-black text-white uppercase tracking-widest", children: "File Operations" })
      ] }),
      /* @__PURE__ */ c.jsx("p", { className: "text-[10px] text-slate-400 font-bold uppercase tracking-tight", children: "Load, save, and export images" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "p-5 space-y-6", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex flex-col gap-3", children: [
        /* @__PURE__ */ c.jsxs(
          U.button,
          {
            className: "btn-premium btn-premium-secondary w-full text-xs",
            onClick: r,
            whileHover: { scale: 1.02 },
            whileTap: { scale: 0.98 },
            children: [
              /* @__PURE__ */ c.jsx(bv, {}),
              "Open Image"
            ]
          }
        ),
        /* @__PURE__ */ c.jsxs(
          U.button,
          {
            className: "btn-premium btn-premium-destructive w-full text-xs",
            onClick: t,
            whileHover: { scale: 1.02 },
            whileTap: { scale: 0.98 },
            children: [
              /* @__PURE__ */ c.jsx(wv, {}),
              "Clear Canvas"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "h-px bg-white/5" }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("div", { className: "flex items-center justify-between mb-3", children: /* @__PURE__ */ c.jsx("p", { className: "text-[10px] font-black text-slate-500 uppercase tracking-widest", children: "Resize Canvas" }) }),
        /* @__PURE__ */ c.jsxs("div", { className: "flex gap-2 mb-3", children: [
          /* @__PURE__ */ c.jsx(
            U.button,
            {
              className: "btn-premium btn-premium-secondary flex-1 text-[10px] py-2 px-1",
              onClick: () => j(800, 600),
              whileHover: { scale: 1.03 },
              whileTap: { scale: 0.97 },
              children: "800x600"
            }
          ),
          /* @__PURE__ */ c.jsx(
            U.button,
            {
              className: "btn-premium btn-premium-secondary flex-1 text-[10px] py-2 px-1",
              onClick: () => j(1920, 1080),
              whileHover: { scale: 1.03 },
              whileTap: { scale: 0.97 },
              children: "1920x1080"
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "flex-1 flex items-center gap-1", children: [
            /* @__PURE__ */ c.jsx(
              "input",
              {
                type: "text",
                value: o,
                onChange: (y) => i(y.target.value),
                className: "input-premium w-full text-center py-1.5 text-xs font-bold",
                placeholder: "W",
                "aria-label": "Custom width"
              }
            ),
            /* @__PURE__ */ c.jsx("span", { className: "text-slate-600 text-xs font-bold", children: "x" }),
            /* @__PURE__ */ c.jsx(
              "input",
              {
                type: "text",
                value: a,
                onChange: (y) => l(y.target.value),
                className: "input-premium w-full text-center py-1.5 text-xs font-bold",
                placeholder: "H",
                "aria-label": "Custom height"
              }
            )
          ] }),
          /* @__PURE__ */ c.jsx(
            U.button,
            {
              className: "btn-premium btn-premium-primary text-[10px] py-1.5 px-3 whitespace-nowrap",
              onClick: () => {
                const y = parseInt(o, 10), R = parseInt(a, 10);
                !isNaN(y) && !isNaN(R) && y > 0 && R > 0 && j(y, R);
              },
              whileHover: { scale: 1.05 },
              whileTap: { scale: 0.95 },
              children: "Apply"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "h-px bg-white/5" }),
      /* @__PURE__ */ c.jsxs("div", { className: "glass-dark rounded-xl p-4 border border-indigo-500/20", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ c.jsx(Ha, {}),
          /* @__PURE__ */ c.jsx("h4", { className: "text-sm font-bold text-white uppercase tracking-tight", children: "Export Settings" })
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "space-y-3 mt-4", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ c.jsx("label", { className: "block text-[10px] font-bold text-indigo-400 uppercase tracking-wider", htmlFor: "format-select", children: "Format" }),
            /* @__PURE__ */ c.jsxs(
              "select",
              {
                id: "format-select",
                value: d,
                onChange: (y) => u(y.target.value),
                className: "select-premium w-full text-xs font-bold",
                children: [
                  /* @__PURE__ */ c.jsx("option", { value: "png", children: "PNG (Lossless)" }),
                  /* @__PURE__ */ c.jsx("option", { value: "jpeg", children: "JPEG (Compressed)" }),
                  /* @__PURE__ */ c.jsx("option", { value: "webp", children: "WebP (Efficient)" }),
                  x && /* @__PURE__ */ c.jsx("option", { value: "avif", children: "AVIF (Ultra-Efficient)" })
                ]
              }
            )
          ] }),
          (d === "png" || d === "jpeg" || d === "webp" || d === "avif") && /* @__PURE__ */ c.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ c.jsxs("div", { className: "flex justify-between items-end", children: [
              /* @__PURE__ */ c.jsx("label", { className: "text-[10px] font-bold text-indigo-400 uppercase tracking-wider", htmlFor: `${d}-quality`, children: d === "png" ? "Compression" : "Quality" }),
              /* @__PURE__ */ c.jsxs("span", { className: "badge", children: [
                f,
                "%"
              ] })
            ] }),
            /* @__PURE__ */ c.jsx(
              "input",
              {
                id: `${d}-quality`,
                type: "range",
                min: "1",
                max: "100",
                value: f,
                onChange: (y) => h(parseInt(y.target.value)),
                className: "input-slider",
                "aria-label": `${d === "png" ? "Compression" : "Quality"} level`
              }
            ),
            d === "png" && /* @__PURE__ */ c.jsx("p", { className: "text-[8px] text-slate-500 leading-tight", children: "PNG is always lossless. Higher values use more CPU." })
          ] }),
          /* @__PURE__ */ c.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ c.jsxs("div", { className: "flex justify-between items-end", children: [
              /* @__PURE__ */ c.jsx("label", { className: "text-[10px] font-bold text-indigo-400 uppercase tracking-wider", id: "scale-label", children: "Scale Factor" }),
              /* @__PURE__ */ c.jsxs("span", { className: "badge", children: [
                m,
                "%"
              ] })
            ] }),
            /* @__PURE__ */ c.jsx(
              "input",
              {
                type: "range",
                min: "10",
                max: "200",
                step: "10",
                value: m,
                onChange: (y) => p(parseInt(y.target.value)),
                className: "input-slider",
                "aria-labelledby": "scale-label"
              }
            ),
            /* @__PURE__ */ c.jsxs("div", { className: "flex justify-between text-[8px] text-slate-500 font-bold px-1", children: [
              /* @__PURE__ */ c.jsx("span", { children: "10%" }),
              /* @__PURE__ */ c.jsx("span", { children: "100%" }),
              /* @__PURE__ */ c.jsx("span", { children: "200%" })
            ] })
          ] }),
          /* @__PURE__ */ c.jsxs(
            U.button,
            {
              className: "btn-premium btn-premium-primary w-full py-3 text-xs mt-2",
              onClick: T,
              whileHover: { scale: 1.02 },
              whileTap: { scale: 0.98 },
              children: [
                /* @__PURE__ */ c.jsx(Ha, {}),
                "Save as ",
                d.toUpperCase()
              ]
            }
          )
        ] })
      ] })
    ] })
  ] });
}, jv = () => /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-4 h-4", children: /* @__PURE__ */ c.jsx("path", { d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" }) }), Pv = () => /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-4 h-4", children: [
  /* @__PURE__ */ c.jsx("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
  /* @__PURE__ */ c.jsx("polyline", { points: "7 10 12 15 17 10" }),
  /* @__PURE__ */ c.jsx("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
] }), Cv = ({ initialImageUrl: t, isExtension: e }) => {
  const {
    canvasRef: n,
    overlayRef: r,
    containerRef: s,
    fileInputRef: o,
    handleFileUpload: i,
    triggerFileUpload: a,
    exportImage: l,
    saveCanvasState: d,
    zoom: u,
    pan: f,
    isPanning: h,
    handleWheel: m,
    handleTouchStart: p,
    handleTouchMove: x,
    handleTouchEnd: w,
    handlePanStart: j,
    handlePanMove: T,
    handlePanEnd: y,
    loadImageUrl: R
  } = Se();
  ae.useEffect(() => {
    t && R(t);
  }, [t, R]);
  const v = ae.useCallback(() => {
    const P = n.current;
    P && (P.getContext("2d")?.clearRect(0, 0, P.width, P.height), d());
  }, [n, d]);
  return /* @__PURE__ */ c.jsxs(
    U.div,
    {
      className: "flex flex-col h-screen overflow-hidden bg-[#020617] text-slate-200 selection:bg-indigo-500/30 font-sans relative",
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      children: [
        /* @__PURE__ */ c.jsx("div", { className: "floating-glow w-[500px] h-[500px] bg-indigo-600 top-[-10%] left-[-10%] animate-pulse" }),
        /* @__PURE__ */ c.jsx("div", { className: "floating-glow w-[400px] h-[400px] bg-rose-600 bottom-[-10%] right-[-10%] animate-pulse", style: { animationDelay: "2s" } }),
        /* @__PURE__ */ c.jsx("input", { type: "file", ref: o, onChange: i, className: "hidden", accept: "image/*", "aria-label": "Upload image file" }),
        /* @__PURE__ */ c.jsxs(
          U.header,
          {
            initial: { opacity: 0, y: -20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5, ease: "easeOut" },
            className: "glass-dark px-8 py-4 flex justify-between items-center shrink-0 z-50 border-b border-white/5 shadow-2xl",
            children: [
              /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-6", children: [
                /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ c.jsx("div", { className: "w-8 h-8 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-lg shadow-lg flex items-center justify-center", children: /* @__PURE__ */ c.jsx("span", { className: "text-white font-black italic text-sm", children: "W" }) }),
                  /* @__PURE__ */ c.jsx("h1", { className: "text-2xl font-black tracking-tighter uppercase italic bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent", children: "WIMP" })
                ] }),
                /* @__PURE__ */ c.jsx("div", { className: "h-4 w-px bg-white/10" }),
                /* @__PURE__ */ c.jsx("p", { className: "text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] hidden sm:block", children: "Web-based Image Manipulation" })
              ] }),
              /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ c.jsxs(
                  "button",
                  {
                    className: "btn-premium btn-premium-secondary text-xs",
                    onClick: a,
                    "aria-label": "Open image file",
                    children: [
                      /* @__PURE__ */ c.jsx(jv, {}),
                      "Open"
                    ]
                  }
                ),
                /* @__PURE__ */ c.jsxs(
                  "button",
                  {
                    className: "btn-premium btn-premium-primary text-xs",
                    onClick: () => l(),
                    "aria-label": "Export image",
                    children: [
                      /* @__PURE__ */ c.jsx(Pv, {}),
                      "Export"
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ c.jsxs(
          U.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { duration: 0.6, delay: 0.2 },
            className: "flex flex-1 overflow-hidden relative z-10",
            children: [
              /* @__PURE__ */ c.jsxs(
                U.main,
                {
                  ref: s,
                  className: "flex-1 relative overflow-hidden flex items-center justify-center p-12 pattern-dots",
                  style: { touchAction: "none" },
                  onWheel: m,
                  onMouseDown: j,
                  onMouseMove: T,
                  onMouseUp: y,
                  onMouseLeave: y,
                  onTouchStart: p,
                  onTouchMove: x,
                  onTouchEnd: w,
                  children: [
                    /* @__PURE__ */ c.jsx("div", { className: "absolute top-8 left-1/2 -translate-x-1/2 z-[100]", children: /* @__PURE__ */ c.jsx(zw, { isExtension: e }) }),
                    /* @__PURE__ */ c.jsx(
                      U.div,
                      {
                        ref: r,
                        id: "canvas-overlay-container",
                        className: "relative shadow-[0_32px_64px_rgba(0,0,0,0.6)] bg-[#0f172a] rounded-xl overflow-hidden ring-1 ring-white/10 origin-center",
                        style: {
                          x: f.x,
                          y: f.y,
                          scale: u,
                          cursor: h ? "grabbing" : "default"
                        },
                        initial: { scale: 0.95, opacity: 0 },
                        animate: { scale: u, opacity: 1 },
                        transition: { duration: 0.4, delay: 0.3 },
                        children: /* @__PURE__ */ c.jsx("canvas", { ref: n, className: "block cursor-crosshair", "aria-label": "Canvas for image editing" })
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ c.jsx(
                U.aside,
                {
                  className: "w-96 glass-dark border-l border-white/5 shadow-[-20px_0_50px_rgba(0,0,0,0.3)] z-40 overflow-y-auto custom-scrollbar",
                  initial: { x: 50, opacity: 0 },
                  animate: { x: 0, opacity: 1 },
                  transition: { duration: 0.5, delay: 0.4 },
                  children: /* @__PURE__ */ c.jsxs("div", { className: "p-8 space-y-8 pb-32", children: [
                    /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                      /* @__PURE__ */ c.jsx("h2", { className: "text-sm font-black uppercase tracking-widest text-slate-500", children: "Editor Tools" }),
                      /* @__PURE__ */ c.jsx("div", { className: "h-px flex-1 bg-white/5 ml-4" })
                    ] }),
                    /* @__PURE__ */ c.jsxs("section", { className: "space-y-4", children: [
                      /* @__PURE__ */ c.jsx(
                        U.div,
                        {
                          initial: { opacity: 0, x: 20 },
                          animate: { opacity: 1, x: 0 },
                          transition: { duration: 0.4, delay: 0.5 },
                          children: /* @__PURE__ */ c.jsx(Jw, {})
                        }
                      ),
                      /* @__PURE__ */ c.jsx(
                        U.div,
                        {
                          initial: { opacity: 0, x: 20 },
                          animate: { opacity: 1, x: 0 },
                          transition: { duration: 0.4, delay: 0.6 },
                          children: /* @__PURE__ */ c.jsx(cv, {})
                        }
                      ),
                      /* @__PURE__ */ c.jsx(
                        U.div,
                        {
                          initial: { opacity: 0, x: 20 },
                          animate: { opacity: 1, x: 0 },
                          transition: { duration: 0.4, delay: 0.7 },
                          children: /* @__PURE__ */ c.jsx(hv, {})
                        }
                      ),
                      /* @__PURE__ */ c.jsx(
                        U.div,
                        {
                          initial: { opacity: 0, x: 20 },
                          animate: { opacity: 1, x: 0 },
                          transition: { duration: 0.4, delay: 0.8 },
                          children: /* @__PURE__ */ c.jsx(gv, {})
                        }
                      ),
                      /* @__PURE__ */ c.jsx(
                        U.div,
                        {
                          initial: { opacity: 0, x: 20 },
                          animate: { opacity: 1, x: 0 },
                          transition: { duration: 0.4, delay: 0.9 },
                          children: /* @__PURE__ */ c.jsx(yv, {})
                        }
                      ),
                      /* @__PURE__ */ c.jsx(
                        U.div,
                        {
                          initial: { opacity: 0, x: 20 },
                          animate: { opacity: 1, x: 0 },
                          transition: { duration: 0.4, delay: 1 },
                          className: "pt-4",
                          children: /* @__PURE__ */ c.jsx(Tv, { clearCanvas: v })
                        }
                      )
                    ] })
                  ] })
                }
              )
            ]
          }
        )
      ]
    }
  );
}, Fv = ({ initialImageUrl: t, isExtension: e }) => /* @__PURE__ */ c.jsx(Ow, { children: /* @__PURE__ */ c.jsx(Cv, { initialImageUrl: t, isExtension: e }) });
export {
  Fv as Wimp,
  kv as api,
  zt as useCanvasStore
};
