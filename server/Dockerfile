# Local development image (Docker Desktop). Production runs on Render's native Node runtime.
FROM node:20-alpine
WORKDIR /app
# Prisma's engine needs OpenSSL on Alpine
RUN apk add --no-cache openssl && chown node:node /app
# run as the unprivileged "node" user, not root
USER node
COPY --chown=node:node package*.json ./
RUN npm ci
COPY --chown=node:node prisma ./prisma
RUN npx prisma generate
COPY --chown=node:node . .
EXPOSE 5001
CMD ["npm", "run", "dev"]
