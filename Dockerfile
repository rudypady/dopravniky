FROM node:18-alpine

# Vytvorenie pracovného priečinka
WORKDIR /app

# Kopírovanie package files
COPY package*.json ./

# Inštalácia závislostí
RUN npm install --production

# Kopírovanie celého projektu
COPY . .

# Inicializácia databázy
RUN npm run init-db && npm run seed

# Expose port
EXPOSE 3000

# Environment variables
ENV NODE_ENV=production
ENV PORT=3000

# Spustenie aplikácie
CMD ["npm", "start"]
