FROM node:18
USER root

COPY . .
RUN cd backend && npm install
RUN cd frontend && npm install
RUN mkdir -p frontend/node_modules/.cache && chmod 775 frontend/node_modules/.cache
RUN chown node:node frontend/node_modules/.cache

USER node

ENTRYPOINT ["/bin/bash", "start.sh"]