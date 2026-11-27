FROM node:18

WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 g++ openjdk-17-jdk-headless \
    && rm -rf /var/lib/apt/lists/*

COPY backend/package*.json ./backend/
WORKDIR /app/backend
RUN npm install

COPY backend/ ./
COPY shared/ ../shared/
RUN npx prisma generate
EXPOSE 8080

CMD ["npm","start"]