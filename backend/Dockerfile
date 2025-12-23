FROM node:24.2.0-alpine

WORKDIR /app
COPY backend/package*.json ./
COPY shared /shared

# Build shared module first
WORKDIR /shared
RUN npm install && npm run build

WORKDIR /app
RUN npm ci

COPY backend .

EXPOSE 3000
CMD ["npm", "run", "start:prod"]