#!/usr/bin/env bash
# Build the site and upload it to S3 + refresh CloudFront.
# Needs: AWS CLI v2 with credentials, and these env vars (from the stack outputs):
#   S3_BUCKET, CLOUDFRONT_DISTRIBUTION_ID, GATSBY_FORMS_ENDPOINT
set -euo pipefail
: "${S3_BUCKET:?Set S3_BUCKET}"
: "${CLOUDFRONT_DISTRIBUTION_ID:?Set CLOUDFRONT_DISTRIBUTION_ID}"

npm run build

# Hashed JS/CSS and static assets: cache for a year
aws s3 sync public/ "s3://$S3_BUCKET" --delete \
  --exclude "*.html" --exclude "page-data/*" --exclude "*.json" --exclude "sw.js" \
  --cache-control "public,max-age=31536000,immutable"

# HTML and Gatsby page data: always revalidate so updates show immediately
aws s3 sync public/ "s3://$S3_BUCKET" \
  --exclude "*" --include "*.html" --include "page-data/*" --include "*.json" \
  --cache-control "public,max-age=0,must-revalidate"

aws cloudfront create-invalidation --distribution-id "$CLOUDFRONT_DISTRIBUTION_ID" --paths "/*" >/dev/null
echo "Deployed to https://www.everwisebooks.com"
