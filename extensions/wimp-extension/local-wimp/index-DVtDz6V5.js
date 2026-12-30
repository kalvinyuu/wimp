const u = (t) => {
  if (typeof t == "number") return t;
  const e = t.match(/^(\d+(?:\.\d+)?)\s*(kb|mb|gb|b)?$/i);
  if (!e) throw new Error(`Invalid size: ${t}`);
  const r = parseFloat(e[1]), a = (e[2] || "b").toLowerCase(), c = {
    b: 1,
    kb: 1024,
    mb: 1024 * 1024,
    gb: 1024 * 1024 * 1024
  };
  return Math.floor(r * c[a]);
}, b = (t) => {
  if (typeof t == "string") {
    const e = t.split(".").pop()?.toLowerCase();
    return e === "jpg" ? "jpeg" : e || "png";
  }
  return (t instanceof File || t instanceof Blob) && t.type.split("/")[1] || "png";
}, d = async (t) => {
  if (t instanceof HTMLImageElement)
    return { img: t, format: b(t.src) };
  if (t instanceof HTMLCanvasElement) {
    const e = t.toDataURL();
    return await d(e);
  }
  if (t instanceof Blob)
    return d(URL.createObjectURL(t));
  if (t instanceof URL)
    return d(t.href);
  if (typeof t == "string")
    return new Promise((e, r) => {
      const a = new Image();
      a.crossOrigin = "anonymous", a.onload = () => e({ img: a, format: b(t) }), a.onerror = () => r(new Error(`Failed to load image: ${t}`)), a.src = t;
    });
  throw new Error("Unsupported input type");
}, v = async (t) => t.size, j = async (t) => {
  let e;
  if (t instanceof Blob)
    e = t;
  else if (t instanceof File)
    e = t;
  else {
    const { img: i, format: n } = await d(t), o = document.createElement("canvas");
    o.width = i.width, o.height = i.height, o.getContext("2d").drawImage(i, 0, 0), e = await new Promise(
      (g) => o.toBlob((m) => g(m), n === "jpeg" ? "image/jpeg" : `image/${n}`)
    );
  }
  const r = await v(e), { img: a, format: c } = await d(t);
  return {
    width: a.width,
    height: a.height,
    format: c,
    size: r,
    hasAlpha: c !== "jpeg"
  };
}, M = async (t, e) => {
  const r = u(e.targetSize), a = e.format || "png", c = e.quality ?? 0.8, { img: i } = await d(t);
  let n = i.width, o = i.height;
  if (e.maxWidth && n > e.maxWidth) {
    const l = e.maxWidth / n;
    n = e.maxWidth, o = Math.round(o * l);
  }
  if (e.maxHeight && o > e.maxHeight) {
    const l = e.maxHeight / o;
    o = e.maxHeight, n = Math.round(n * l);
  }
  const s = document.createElement("canvas");
  s.width = n, s.height = o;
  const g = s.getContext("2d");
  g.drawImage(i, 0, 0, n, o);
  const m = a === "jpeg" ? "image/jpeg" : `image/${a}`;
  let h = await new Promise(
    (l) => s.toBlob((f) => l(f), m, c)
  ), w = c;
  if (h.size > r && a !== "png")
    for (; h.size > r && w > 0.1; )
      w -= 0.1, h = await new Promise(
        (l) => s.toBlob((f) => l(f), m, w)
      );
  if (h.size > r && (a === "webp" || a === "avif") && (n > 800 || o > 800)) {
    const l = Math.min(800 / n, 800 / o);
    n = Math.round(n * l), o = Math.round(o * l), s.width = n, s.height = o, g.drawImage(i, 0, 0, n, o), h = await new Promise(
      (f) => s.toBlob((x) => f(x), m, w)
    );
  }
  return {
    blob: h,
    size: h.size,
    format: a,
    width: n,
    height: o
  };
}, B = async (t, e) => {
  const { img: r } = await d(t);
  let a = e.width || r.width, c = e.height || r.height;
  if (e.fit === "contain" || e.fit === "cover") {
    const g = r.width / r.height, m = a / c;
    e.fit === "contain" ? m > g ? a = Math.round(c * g) : c = Math.round(a / g) : m > g ? c = Math.round(a / g) : a = Math.round(c * g);
  }
  const i = document.createElement("canvas");
  i.width = a, i.height = c, i.getContext("2d").drawImage(r, 0, 0, a, c);
  const o = b(t), s = o === "jpeg" ? "image/jpeg" : `image/${o}`;
  return new Promise((g, m) => {
    i.toBlob((h) => {
      h ? g(h) : m(new Error("Failed to create blob"));
    }, s);
  });
}, y = async (t, e) => {
  const { img: r } = await d(t), a = document.createElement("canvas");
  a.width = r.width, a.height = r.height, a.getContext("2d").drawImage(r, 0, 0);
  const i = e.format === "jpeg" ? "image/jpeg" : `image/${e.format}`;
  return new Promise((n, o) => {
    a.toBlob((s) => {
      s ? n(s) : o(new Error("Failed to create blob"));
    }, i, e.quality ?? 0.9);
  });
}, E = async (t, e) => {
  const { img: r } = await d(t), a = document.createElement("canvas");
  a.width = r.width, a.height = r.height, a.getContext("2d").drawImage(r, 0, 0);
  const i = e?.format || b(t), n = i === "jpeg" ? "image/jpeg" : `image/${i}`, o = e?.quality ?? 0.9;
  return a.toDataURL(n, o);
}, z = async (t, e) => t instanceof Blob || t instanceof File ? t : y(t, e || { format: "png" }), I = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  compress: M,
  convert: y,
  getMetadata: j,
  resize: B,
  toBlob: z,
  toDataURL: E
}, Symbol.toStringTag, { value: "Module" }));
export {
  y as a,
  z as b,
  M as c,
  j as g,
  I as i,
  B as r,
  E as t
};
