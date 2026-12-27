FROM node:20-alpine AS builder
WORKDIR /app
RUN npm install -g pnpm@9.15.4
COPY pnpm-lock.yaml package.json ./
RUN pnpm install
ARG LAN_SERVER_HOST
ARG LAN_DNS_HOST
ARG LAN_GAME_HOST
ARG LAN_ROUTER_HOST
ENV LAN_SERVER_HOST=$LAN_SERVER_HOST LAN_DNS_HOST=$LAN_DNS_HOST LAN_GAME_HOST=$LAN_GAME_HOST LAN_ROUTER_HOST=$LAN_ROUTER_HOST
COPY . .
RUN pnpm build

FROM node:20-alpine AS runner
WORKDIR /app
RUN npm install -g pnpm@9.15.4
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json /app/pnpm-lock.yaml ./
COPY --from=builder /app/node_modules ./node_modules
CMD ["pnpm", "preview", "--host", "--port", "4321"]
EXPOSE 4321