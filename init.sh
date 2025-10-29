#!/bin/bash

# Create necessary directories
mkdir -p src/components src/data

# Install dependencies
npm install

# Initialize git repository
git init

# Create .gitignore
echo "node_modules/
dist/
.DS_Store
.env" > .gitignore

echo "Project initialized successfully!"
echo "Run 'npm run dev' to start the development server" 