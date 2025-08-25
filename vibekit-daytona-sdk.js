/**
 * VibeKit + Daytona Integration using SDK
 * Based on official VibeKit documentation
 */

import { VibeKit } from "@vibe-kit/sdk";
import { createDaytonaProvider } from "@vibe-kit/daytona";
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

async function runClaudeInDaytona() {
  console.log("🚀 Starting VibeKit + Daytona Integration...\n");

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
    console.log("To fix this, you have two options:\n");
    console.log("Option 1: Add your Anthropic API key to .env:");
    console.log("  1. Get your API key from https://console.anthropic.com/account/keys");
    console.log("  2. Edit .env file and add: ANTHROPIC_API_KEY=sk-ant-api03-...\n");
    console.log("Option 2: Use Claude MAX OAuth authentication:");
    console.log("  1. Run: vibekit auth login claude");
    console.log("  2. Follow the browser authentication flow\n");
    process.exit(1);
  }

  // Create Daytona provider
  const daytonaProvider = createDaytonaProvider({
    apiKey: process.env.DAYTONA_API_KEY || "dtn_cf12c1c3a44e59fe0fcd75d9e547e8e7cf7628c49f1cdea0e19eaf6aa233b1a1",
    // Use Python image which Daytona's examples use
    image: process.env.DAYTONA_IMAGE_NAME || "python:3.11-slim",
    serverUrl: process.env.DAYTONA_API_URL || process.env.DAYTONA_SERVER_URL || "https://app.daytona.io/api",
  });

  // Initialize VibeKit with Claude agent and Daytona sandbox
  const vibeKit = new VibeKit()
    .withAgent({
      type: "claude",
      provider: "anthropic",
      apiKey: authToken || process.env.ANTHROPIC_API_KEY, // Use OAuth token or API key
      model: "claude-3-5-sonnet-20241022", // Latest Claude model
    })
    .withSandbox(daytonaProvider);

  try {
    console.log("📝 Generating code with Claude in Daytona sandbox...\n");
    
    // Generate code example
    const result = await vibeKit.generateCode({ 
      prompt: "Build a Python FastAPI application with user authentication using JWT tokens", 
      mode: "ask" 
    });

    console.log("✅ Code generated successfully!");
    console.log("Result:", result);

    // If the code starts a server, get the host URL
    try {
      const host = await vibeKit.getHost(8000);
      console.log(`\n🌐 Server running at: ${host}`);
    } catch (e) {
      console.log("ℹ️  No server running or port 8000 not exposed");
    }

  } catch (error) {
    console.error("❌ Error:", error.message);
    
    if (error.message.includes("Depleted credits")) {
      console.log("\n💳 Please add credits to your Daytona account at https://app.daytona.io");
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