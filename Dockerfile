
FROM oven/bun:1.4.5-debian

WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1

RUN chown bun:bun /app

USER bun

COPY --chown=bun:bun package.json bun.lock bunfig.toml ./

RUN bun --version && \
    test "$(bun --version)" = "1.4.5" && \
    bun install --frozen-lockfile --ignore-scripts

COPY --chown=bun:bun . .

ENV NODE_ENV=production

RUN bun run build

ENV PORT=3000
ENV HOSTNAME=0.0.0.0

EXPOSE 3000

CMD ["bun", "run", "start", "--hostname", "0.0.0.0", "--port", "3000"]
