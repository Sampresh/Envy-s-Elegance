# Local development image (Docker Desktop). Production runs on Vercel.
FROM node:20-alpine
WORKDIR /app
RUN apk add --no-cache libc6-compat && chown node:node /app
# run as the unprivileged "node" user, not root
USER node
COPY --chown=node:node package*.json ./
RUN npm ci
# .next is a named volume: create it here so the volume starts out owned by "node"
RUN mkdir -p .next
COPY --chown=node:node . .
EXPOSE 3000
CMD ["npm", "run", "dev"]
