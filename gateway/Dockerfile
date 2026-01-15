FROM nginx:alpine

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Copy landing page HTML
COPY html/ /usr/share/nginx/html/

# Expose port 80
EXPOSE 80

# Start nginx (runs automatically in nginx:alpine)
CMD ["nginx", "-g", "daemon off;"]
