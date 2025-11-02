FROM node:18-alpine

# Vytvorenie pracovného priečinka
WORKDIR /app

# Kopírovanie package files
COPY package*.json ./

# Inštalácia závislostí
RUN npm install --production

# Kopírovanie celého projektu
COPY . .

# Vytvorenie databázového priečinka
RUN mkdir -p database

# Expose port
EXPOSE 3000

# Environment variables
ENV NODE_ENV=production
ENV PORT=3000

# Spustenie aplikácie (automaticky inicializuje databázu)
CMD ["npm", "start"]
