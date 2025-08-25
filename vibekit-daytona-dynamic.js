/**
 * VibeKit + Daytona Integration with Dynamic Claude Installation
 * This approach uses a standard Node image and installs Claude inside the sandbox
 */

import { VibeKit } from "@vibe-kit/sdk";
import { createDaytonaProvider } from "@vibe-kit/daytona";
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

async function runClaudeInDaytona() {
  console.log("🚀 Starting VibeKit + Daytona Integration (Dynamic Installation)...\n");

  // Try to load OAuth token for Claude MAX users
  let authToken = null;
  const oauthTokenPath = `${process.env.HOME}/.vibekit/claude-oauth-token.json`;
  
  try {
    const fs = await import('fs');
    if (fs.existsSync(oauthTokenPath)) {
      const tokenData = JSON.parse(fs.readFileSync(oauthTokenPath, 'utf8'));
      authToken = tokenData.access_token;
      console.log("✅ Using Claude MAX OAuth authentication\n");
    }
  } catch (e) {
    // OAuth token not found or invalid
  }

  // Check for API key if no OAuth token
  if (!authToken && !process.env.ANTHROPIC_API_KEY) {
    console.error("❌ No authentication found!\n");
    console.log("Please provide either:\n");
    console.log("1. Anthropic API key in .env file");
    console.log("2. Claude MAX OAuth via: vibekit auth login claude\n");
    process.exit(1);
  }

  // Create Daytona provider with a base Node.js image
  const daytonaProvider = createDaytonaProvider({
    apiKey: process.env.DAYTONA_API_KEY || "dtn_cf12c1c3a44e59fe0fcd75d9e547e8e7cf7628c49f1cdea0e19eaf6aa233b1a1",
    // Use official Node.js image that Daytona can definitely pull
    image: "node:20-slim",
    serverUrl: process.env.DAYTONA_API_URL || "https://app.daytona.io/api",
    // Custom initialization script to install Claude
    init: `
      echo "📦 Installing Claude Code in Daytona sandbox..."
      npm install -g @anthropic-ai/claude-code || echo "npm install failed"
      curl -fsSL https://claude.ai/install.sh | bash || echo "installer script failed"
      export PATH="~/.local/bin:$PATH"
      echo "✅ Claude Code installation complete"
    `
  });

  // Initialize VibeKit with Claude agent and Daytona sandbox
  const vibeKit = new VibeKit()
    .withAgent({
      type: "claude",
      provider: "anthropic",
      apiKey: authToken || process.env.ANTHROPIC_API_KEY,
      model: "claude-3-5-sonnet-20241022",
    })
    .withSandbox(daytonaProvider);

  try {
    console.log("📝 Generating code with Claude in Daytona sandbox...\n");
    console.log("Note: First run may take longer as Claude is installed in the sandbox\n");
    
    // Generate code example
    const result = await vibeKit.generateCode({ 
      prompt: "Build a simple Express.js API with a health check endpoint", 
      mode: "ask" 
    });

    console.log("✅ Code generated successfully!");
    
    if (result.code) {
      console.log("\n📄 Generated Code:");
      console.log("================");
      console.log(result.code);
    }

    // Check for running services
    try {
      const host = await vibeKit.getHost(3000);
      console.log(`\n🌐 Server running at: ${host}`);
    } catch (e) {
      console.log("ℹ️  No server running on port 3000");
    }

  } catch (error) {
    console.error("❌ Error:", error.message);
    
    if (error.message?.includes("Depleted credits")) {
      console.log("\n💳 Please add credits to your Daytona account at https://app.daytona.io");
    } else if (error.message?.includes("failed to become ready")) {
      console.log("\n⏱️  Sandbox creation timed out. This could mean:");
      console.log("  - Your Daytona account needs credits");
      console.log("  - The image is taking too long to pull");
      console.log("  - Network issues with Daytona");
    }
  } finally {
    // Clean up resources
    console.log("\n🧹 Cleaning up...");
    await vibeKit.kill();
    console.log("✅ Done!");
  }
}

// Run the integration
runClaudeInDaytona().catch(console.error);