FROM node:20

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Gera o Prisma Client dentro do container
RUN npx prisma generate

EXPOSE 3000

CMD ["npm", "run", "dev"]