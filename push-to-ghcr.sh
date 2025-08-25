#!/bin/bash

echo "📦 GitHub Container Registry Push Script"
echo "========================================"
echo ""

# GitHub username
GITHUB_USER="l2succes"
IMAGE_NAME="claude-code-daytona"

echo "🔐 Logging in to GitHub Container Registry..."
echo "You'll need a GitHub Personal Access Token with 'write:packages' scope"
echo ""

# Login to GitHub Container Registry
echo "Enter your GitHub Personal Access Token:"
read -s GITHUB_TOKEN

echo $GITHUB_TOKEN | docker login ghcr.io -u $GITHUB_USER --password-stdin || {
    echo "❌ Login failed"
    echo "Make sure you have a token with 'write:packages' scope"
    echo "Create one at: https://github.com/settings/tokens/new"
    exit 1
}

echo "✅ Logged in successfully"
echo ""

# Tag the image for GHCR
echo "🏷️  Tagging image for GitHub Container Registry..."
docker tag claude-code-image:latest ghcr.io/$GITHUB_USER/$IMAGE_NAME:latest

# Push to GHCR
echo "📤 Pushing to GitHub Container Registry..."
docker push ghcr.io/$GITHUB_USER/$IMAGE_NAME:latest || {
    echo "❌ Push failed"
    exit 1
}

echo ""
echo "✅ Success! Image pushed to GitHub Container Registry"
echo ""
echo "📝 Next steps:"
echo "1. Make the image public (optional):"
echo "   Go to: https://github.com/$GITHUB_USER?tab=packages"
echo "   Click on the package and change visibility"
echo ""
echo "2. Update your scripts to use:"
echo "   image: \"ghcr.io/$GITHUB_USER/$IMAGE_NAME:latest\""
echo ""
echo "3. No authentication needed for public images!"