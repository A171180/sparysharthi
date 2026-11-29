# Static app served by nginx. No build step, no secrets, no environment variables needed.
FROM nginx:1.27-alpine
COPY index.html /usr/share/nginx/html/index.html
COPY css /usr/share/nginx/html/css
COPY js /usr/share/nginx/html/js
COPY data /usr/share/nginx/html/data
EXPOSE 80
