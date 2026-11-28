FROM node:20-alpine AS runtime
WORKDIR /app
COPY app/package*.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY app/server.js ./
COPY app/public ./public
USER node
EXPOSE 3000
ENV NODE_ENV=production PORT=3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:3000/healthz || exit 1
CMD ["node", "server.js"]
