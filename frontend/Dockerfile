FROM node:20-alpine

# Install library pendukung untuk build binary di Alpine
RUN apk add --no-cache libc6-compat

WORKDIR /app

# Salin file package saja dulu
COPY package*.json ./

# Hapus cache npm dan install ulang semua
RUN npm cache clean --force && npm install

# Baru salin sisa kodenya
COPY . .

# Tambahkan ini untuk memastikan lightningcss mengenali environment
ENV NEXT_TELEMETRY_DISABLED 1

CMD ["npm", "run", "dev"]