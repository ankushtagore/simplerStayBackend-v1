# Base image
FROM node:16

# Set the working directory inside the container
WORKDIR /src/app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application files
COPY . .

# Build the TypeScript code
RUN npm run build

# Expose a port
EXPOSE 8003

# Start the application
CMD [ "npm", "start" ]
