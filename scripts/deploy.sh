#!/bin/bash
set -e

BUCKET_NAME=${1:?Usage: deploy.sh <bucket-name> <distribution-id>}
DISTRIBUTION_ID=${2:?Usage: deploy.sh <bucket-name> <distribution-id>}

npm install
npm run build
aws s3 sync dist/linkflow-frontend-service/browser/ s3://$BUCKET_NAME --delete
aws cloudfront create-invalidation --distribution-id $DISTRIBUTION_ID --paths "/*"
