FROM node:20-alpine

WORKDIR /app

# Install dependencies first for better caching
COPY package*.json ./
RUN npm install

# Copy the rest of the application
COPY . .

# The challenge requires exposing port 3006
EXPOSE 3006

# Start Vite, forcing it to use port 3006 and expose it to the Docker network
CMD ["npm", "run", "dev", "--", "--port", "3006", "--host", "0.0.0.0"]