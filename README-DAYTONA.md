# VibeKit + Daytona Integration

This directory contains examples for integrating VibeKit with Daytona cloud sandboxes.

## Prerequisites

1. **Daytona Account**: Sign up at [app.daytona.io](https://app.daytona.io)
2. **Daytona API Key**: Get from [Settings > API Keys](https://app.daytona.io/settings/api-keys)
3. **Anthropic API Key**: Get from [console.anthropic.com](https://console.anthropic.com)
4. **Credits**: Ensure your Daytona account has credits available

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and add your API keys:

```bash
cp .env.example .env
# Edit .env with your API keys
```

Required variables:
- `ANTHROPIC_API_KEY`: Your Anthropic API key for Claude
- `DAYTONA_API_KEY`: Your Daytona API key

### 3. Build Docker Image

Build the Claude Code Docker image for Daytona:

```bash
npm run daytona:docker-build
```

### 4. Upload to Daytona

Upload the Docker image to your Daytona dashboard:
1. Go to [Daytona Dashboard](https://app.daytona.io)
2. Navigate to Images section
3. Upload `claude-code-image`

## Running the Integration

### Test Daytona Connection

First, verify your Daytona connection:

```bash
npm run daytona:test
```

### SDK Approach

Use the VibeKit SDK with Daytona provider:

```bash
npm run daytona:sdk
```

This runs `vibekit-daytona-sdk.js` which uses the SDK pattern.

### Configuration Object Approach

Use configuration object pattern:

```bash
npm run daytona:config
```

This runs `vibekit-daytona-config.ts` with TypeScript.

## Files

- `vibekit-daytona-sdk.js` - SDK integration example
- `vibekit-daytona-config.ts` - Configuration object example
- `Dockerfile.daytona-claude` - Docker image for Daytona
- `test_daytona_connection.py` - Python script to test Daytona connection
- `vibekit_daytona_integration.py` - Full Python integration example

## Troubleshooting

### "Depleted credits" Error

If you see this error:
```
Organization is suspended: Depleted credits
```

Add credits to your Daytona account at [app.daytona.io](https://app.daytona.io).

### Claude Installation in Docker

The Dockerfile uses the correct installation URLs:
- npm: `@anthropic-ai/claude-code`
- curl: `https://claude.ai/install.sh`

### Authentication

For Claude MAX users:
1. Run `vibekit auth login claude` locally first
2. The OAuth token will be used automatically

For API key users:
1. Set `ANTHROPIC_API_KEY` in your `.env` file

## References

- [VibeKit Daytona Documentation](https://vibekit.io/docs/sandboxes/daytona)
- [Daytona Documentation](https://docs.daytona.io)
- [Claude Code Documentation](https://docs.anthropic.com/en/docs/claude-code)