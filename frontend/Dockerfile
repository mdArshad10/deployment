# Build stage
FROM node:22.20.0-alpine3.22 AS buildstage

WORKDIR /app

COPY package*.json ./

RUN npm install 

COPY . .

RUN npm run build


# production stage
FROM node:22.20.0-alpine3.22

WORKDIR /app

RUN npm i -g serve
ENV PATH="/usr/local/bin:$PATH"

COPY --from=buildstage /app/dist ./dist

EXPOSE 3000

CMD [ "npx","serve","-l","3000","dist" ]
