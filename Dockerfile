# Dockerfile for local testing of the portfolio
# Builds the project and serves it using a lightweight static server

FROM node:20-alpine AS build

WORKDIR /app

COPY package.json package-lock.json* ./

RUN npm install --legacy-peer-deps

COPY . .

RUN npm run build

FROM node:20-alpine AS serve

WORKDIR /usr/share/nginx/html

# Install http-server to serve the built files
RUN npm install -g http-server

COPY --from=build /app/dist .

EXPOSE 80

CMD ["http-server", ".", "-p", "80"]