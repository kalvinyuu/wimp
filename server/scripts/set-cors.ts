import { S3Client, PutBucketCorsCommand } from "@aws-sdk/client-s3"

/**
 * One-time: set the shared R2 bucket's CORS policy so browsers can draw
 * bucket images onto a <canvas> (wimp export) without tainting it.
 *
 *   bun scripts/set-cors.ts
 *
 * Reads the same ENDPOINT / BUCKET_IMAGES / ADMIN_* vars as src/lib/r2.ts.
 * Origins default to the wimp + shopG41 hosts and local dev; override with a
 * comma-separated CORS_ORIGINS env var.
 */

const endpoint = process.env.ENDPOINT
const bucket = process.env.BUCKET_IMAGES
const accessKeyId = process.env.ADMIN_ACCESS_KEY_ID
const secretAccessKey = process.env.ADMIN_SECRET_ACCESS_KEY

if (!endpoint || !bucket || !accessKeyId || !secretAccessKey) {
  console.error("Missing ENDPOINT, BUCKET_IMAGES, ADMIN_ACCESS_KEY_ID or ADMIN_SECRET_ACCESS_KEY")
  process.exit(1)
}

const allowedOrigins = (
  process.env.CORS_ORIGINS ||
  "https://wimp.shopg41.com,https://shopg41.com,https://*.shopg41.com,http://localhost:5173,http://localhost:3000"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean)

const r2 = new S3Client({
  region: "auto",
  endpoint,
  credentials: { accessKeyId, secretAccessKey },
})

await r2.send(
  new PutBucketCorsCommand({
    Bucket: bucket,
    CORSConfiguration: {
      CORSRules: [
        {
          AllowedOrigins: allowedOrigins,
          AllowedMethods: ["GET", "HEAD", "PUT"],
          AllowedHeaders: ["*"],
          ExposeHeaders: ["ETag"],
          MaxAgeSeconds: 3600,
        },
      ],
    },
  }),
)

console.log(`CORS set on ${bucket} for:\n${allowedOrigins.join("\n")}`)
