# wimp-rust

Stateless image processor behind `wimp/server`. Plan and contract:
[`docs/WIMP_WEBP.md`](../../docs/WIMP_WEBP.md).

Bytes in, bytes out. No database, no R2, no auth, no tenancy — the Hono proxy
owns all of that and forwards here over localhost.

```bash
cargo run                                  # 127.0.0.1:8790
cargo test                                 # unit + HTTP-level tests

curl -s -X POST 'http://127.0.0.1:8790/process?format=webp&quality=80&max_width=320' \
  -H 'content-type: image/png' \
  --data-binary @../benchmarks/images/image.png \
  -o /tmp/out.webp
```

| Query        | Values                                        |
| ------------ | --------------------------------------------- |
| `format`     | `webp` \| `jpeg` \| `png` \| `avif` \| `keep` |
| `quality`    | 1–100, per-format scale (AVIF 50 ≈ WebP 80)   |
| `max_width`  | pixels, `0`/absent = no limit                 |
| `max_height` | pixels, `0`/absent = no limit                 |

Response headers: `Content-Type`, `X-Wimp-Format`, `X-Wimp-Source-Format`,
`X-Wimp-Width`, `X-Wimp-Height`.

## Notes for the next change

- Heavy work runs in `spawn_blocking`; keep it that way. An AVIF encode is
  seconds of CPU and will starve a tokio worker.
- `EncodeOptions` is the only place quality defaults live. Server code should not
  invent a second set.
- `fit()` halves before the final Lanczos pass. A single big-ratio resample
  aliases badly; don't "simplify" it back to one `resize_exact`.
