FROM node:22-bookworm-slim

ENV SHELL=/bin/bash

RUN apt-get update \
  && apt-get install --yes --no-install-recommends asciinema ca-certificates expect \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY bin ./bin
COPY src ./src
RUN npm install --global .

CMD ["bash"]
