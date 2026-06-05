FROM node:20-alpine

ENV NODE_ENV=production
ENV PORT=8080

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev && npm cache clean --force

COPY public ./public
COPY src ./src
COPY package.json ./package.json

EXPOSE 8080

USER node
CMD ["node", "src/index.js"]

