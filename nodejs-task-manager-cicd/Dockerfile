
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY app.js server.js ./
COPY public ./public

EXPOSE 5000

ENV NODE_ENV=production

CMD ["npm", "start"]