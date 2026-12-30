FROM node:22-alpine

# Which FileVault app to package: aws-s3 (default) or azure-sa
ARG APP=aws-s3

WORKDIR /app

# Copy manifests first so Docker caches npm install when only app code changes
COPY src/${APP}/package*.json ./
RUN npm ci --omit=dev

# Copy the app files (node_modules, dist, uploads, and .env are skipped by .dockerignore)
COPY src/${APP}/ ./

# Make sure multer has a folder to write temporary uploads to
RUN mkdir -p uploads

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

# Runs index.js directly (matching "start": "node index.js" in both package.json files)
CMD ["node", "index.js"]