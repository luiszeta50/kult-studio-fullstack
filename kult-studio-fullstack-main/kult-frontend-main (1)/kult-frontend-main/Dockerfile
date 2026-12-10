FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
ENV BACKEND_HOST=kult-studio-fullstack-production.up.railway.app
RUN echo 'server {' > /etc/nginx/conf.d/default.conf && \
    echo '  listen 80;' >> /etc/nginx/conf.d/default.conf && \
    echo '  resolver 8.8.8.8 1.1.1.1 valid=30s;' >> /etc/nginx/conf.d/default.conf && \
    echo '  location / {' >> /etc/nginx/conf.d/default.conf && \
    echo '    root /usr/share/nginx/html;' >> /etc/nginx/conf.d/default.conf && \
    echo '    index index.html;' >> /etc/nginx/conf.d/default.conf && \
    echo '    try_files $uri $uri/ /index.html;' >> /etc/nginx/conf.d/default.conf && \
    echo '  }' >> /etc/nginx/conf.d/default.conf && \
    echo "  location /api/ {" >> /etc/nginx/conf.d/default.conf && \
    echo "    set \$backend_url https://${BACKEND_HOST};" >> /etc/nginx/conf.d/default.conf && \
    echo '    proxy_pass $backend_url$request_uri;' >> /etc/nginx/conf.d/default.conf && \
    echo '    proxy_ssl_server_name on;' >> /etc/nginx/conf.d/default.conf && \
    echo "    proxy_set_header Host ${BACKEND_HOST};" >> /etc/nginx/conf.d/default.conf && \
    echo '    proxy_set_header X-Real-IP $remote_addr;' >> /etc/nginx/conf.d/default.conf && \
    echo '    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;' >> /etc/nginx/conf.d/default.conf && \
    echo '    proxy_set_header X-Forwarded-Proto https;' >> /etc/nginx/conf.d/default.conf && \
    echo '  }' >> /etc/nginx/conf.d/default.conf && \
    echo '}' >> /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
