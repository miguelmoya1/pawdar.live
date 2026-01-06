FROM node:22-alpine

WORKDIR /shared
COPY shared/package*.json ./
COPY shared .
RUN npm install && npm run build

WORKDIR /app

COPY backend/package*.json ./

RUN npm install

COPY backend .

RUN npm run build

ENV PORT 8080
EXPOSE 8080

CMD ["node", "dist/src/main"]