#!/bin/bash

echo "🔍 VibeKit + Daytona Integration Test Suite"
echo "==========================================="
echo ""

# Check Node.js
echo "✓ Node.js version:"
node --version
echo ""

# Check npm
echo "✓ npm version:"
npm --version
echo ""

# Check Python
echo "✓ Python version:"
python3 --version
echo ""

# Check if daytona package is installed
echo "✓ Checking Daytona Python package:"
python3 -c "import daytona; print('  Daytona SDK installed successfully')" 2>/dev/null || echo "  ❌ Daytona SDK not installed. Run: pip install daytona"
echo ""

# Check if .env file exists
echo "✓ Environment configuration:"
if [ -f ".env" ]; then
    echo "  .env file exists"
    # Check for required variables (without showing values)
    if grep -q "ANTHROPIC_API_KEY=" .env; then
        echo "  ANTHROPIC_API_KEY is set"
    else
        echo "  ⚠️  ANTHROPIC_API_KEY not found in .env"
    fi
    if grep -q "DAYTONA_API_KEY=" .env; then
        echo "  DAYTONA_API_KEY is set"
    else
        echo "  ⚠️  DAYTONA_API_KEY not found in .env"
    fi
else
    echo "  ⚠️  .env file not found. Copy .env.example to .env and add your keys"
fi
echo ""

# Check npm packages
echo "✓ NPM packages:"
if npm list @vibe-kit/sdk 2>/dev/null | grep -q "@vibe-kit/sdk"; then
    echo "  @vibe-kit/sdk installed"
else
    echo "  ❌ @vibe-kit/sdk not installed"
fi

if npm list @vibe-kit/daytona 2>/dev/null | grep -q "@vibe-kit/daytona"; then
    echo "  @vibe-kit/daytona installed"
else
    echo "  ❌ @vibe-kit/daytona not installed"
fi

if npm list tsx 2>/dev/null | grep -q "tsx"; then
    echo "  tsx installed (for TypeScript)"
else
    echo "  ❌ tsx not installed"
fi
echo ""

# Check integration files
echo "✓ Integration files:"
[ -f "vibekit-daytona-sdk.js" ] && echo "  ✅ vibekit-daytona-sdk.js" || echo "  ❌ vibekit-daytona-sdk.js missing"
[ -f "vibekit-daytona-config.ts" ] && echo "  ✅ vibekit-daytona-config.ts" || echo "  ❌ vibekit-daytona-config.ts missing"
[ -f "Dockerfile.daytona-claude" ] && echo "  ✅ Dockerfile.daytona-claude" || echo "  ❌ Dockerfile.daytona-claude missing"
[ -f "test_daytona_connection.py" ] && echo "  ✅ test_daytona_connection.py" || echo "  ❌ test_daytona_connection.py missing"
echo ""

echo "==========================================="
echo "📋 Available Commands:"
echo ""
echo "  npm run daytona:test        - Test Daytona connection (Python)"
echo "  npm run daytona:sdk         - Run SDK integration example"
echo "  npm run daytona:config      - Run config integration example"
echo "  npm run daytona:docker-build - Build Docker image for Daytona"
echo ""
echo "⚠️  Note: Ensure you have credits in your Daytona account"
echo "   Visit: https://app.daytona.io to add credits"
echo ""