FROM nginx:alpine

# Copy all static files to nginx html directory
COPY . /usr/share/nginx/html

# Fix permissions for nginx to read files
RUN chmod -R 755 /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Nginx runs automatically in the nginx:alpine image
