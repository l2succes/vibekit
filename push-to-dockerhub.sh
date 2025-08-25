#!/bin/bash

echo "📦 Docker Hub Push Script for Daytona Claude Image"
echo "=================================================="
echo ""

# Check if user is logged in by trying to pull a small image
echo "🔐 Checking Docker Hub authentication..."
if ! docker pull hello-world &>/dev/null; then
    echo "⚠️  You're not logged in to Docker Hub"
    echo ""
    echo "Please run: docker login"
    echo "Then enter your Docker Hub username and password"
    exit 1
fi

# Get Docker Hub username - either from environment or ask user
DOCKER_USER="${DOCKER_HUB_USERNAME:-}"
if [ -z "$DOCKER_USER" ]; then
    echo "Enter your Docker Hub username (or set DOCKER_HUB_USERNAME env var):"
    read DOCKER_USER
    if [ -z "$DOCKER_USER" ]; then
        echo "❌ Username is required"
        exit 1
    fi
fi

echo "✓ Using Docker Hub account: $DOCKER_USER"
echo ""

# Build the image
echo "🔨 Building Docker image..."
docker build -f Dockerfile.daytona-claude -t claude-code-image . || {
    echo "❌ Build failed"
    exit 1
}

# Tag the image for Docker Hub
echo "🏷️  Tagging image for Docker Hub..."
docker tag claude-code-image $DOCKER_USER/claude-code-image:latest

# Push to Docker Hub
echo "📤 Pushing to Docker Hub..."
docker push $DOCKER_USER/claude-code-image:latest || {
    echo "❌ Push failed"
    echo "Make sure you have push access to $DOCKER_USER/claude-code-image"
    exit 1
}

echo ""
echo "✅ Success! Image pushed to Docker Hub"
echo ""
echo "📝 Next steps:"
echo "1. Update your .env file:"
echo "   DAYTONA_IMAGE_NAME=$DOCKER_USER/claude-code-image:latest"
echo ""
echo "2. Or update the scripts to use:"
echo "   image: \"$DOCKER_USER/claude-code-image:latest\""
echo ""
echo "3. Run the integration scripts:"
echo "   npm run daytona:sdk"
echo "   npm run daytona:config"