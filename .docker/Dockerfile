## Base Node image
FROM node:24.1.0-alpine3.22 AS node24-dev-base
# Add any extra base packages below. Comment why they're added for your own 
# sanity later. Add any App specific packages further down (there's a comment).
# - `rsync` for the `dist` setup
# - `tzdata` so the `TZ` env var works for timezones
# - `vim zsh` for development env
RUN apk add --no-cache --update rsync tzdata vim zsh

# Set up a usable terminal experience for development
RUN echo "update-notifier=false" >> /home/node/.npmrc
COPY ./.docker/.vimrc /home/node/.vimrc
COPY ./.docker/.zshrc /home/node/.zshrc
COPY ./.docker/zsh-autosuggestions.zsh /home/node/zsh-autosuggestions.zsh

# Env where prod deps are installed
FROM node24-dev-base AS dev-env
ENV APP=/home/node/app
ENV IN_CONTAINER=true

RUN mkdir -p $APP && chown -R node:node /home/node/*
WORKDIR $APP
USER node

# Expose the default port from the Server, on the container
EXPOSE 3000

# # Start the app
# CMD ["node", "server"]
