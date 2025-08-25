import { VibeKit } from "@vibe-kit/sdk";
import { createDaytonaProvider } from "@vibe-kit/daytona";

// First install: npm install @vibe-kit/sdk @vibe-kit/daytona

const daytonaProvider = createDaytonaProvider({
  apiKey: process.env.DAYTONA_API_KEY,
  image: "vibekit-claude", // Your custom image name in Daytona
  serverUrl: "https://app.daytona.io/api", // Or your self-hosted URL
});

const vibeKit = new VibeKit()
  .withAgent({
    type: "claude",
    provider: "anthropic",
    apiKey: process.env.ANTHROPIC_API_KEY,
    model: "claude-3-5-sonnet-20241022",
  })
  .withSandbox(daytonaProvider);

// Generate code in Daytona sandbox
const result = await vibeKit.generateCode({ 
  prompt: "Build a Python FastAPI application with user authentication", 
  mode: "ask" 
});

console.log(result);

// Get the host URL if running a server
const host = await vibeKit.getHost(8000);
console.log(`Server running at: ${host}`);

// Clean up when done
await vibeKit.kill();