/**
 * VibeKit + Daytona Integration using Configuration Object
 * Based on official VibeKit documentation
 */

import { VibeKit } from "@vibe-kit/sdk";
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import os from 'os';

// Load environment variables
dotenv.config();

async function runWithConfig() {
  console.log("🚀 Starting VibeKit + Daytona (Config approach)...\n");

  // Try to load OAuth token for Claude MAX users
  let authToken: string | null = null;
  const oauthTokenPath = path.join(os.homedir(), '.vibekit', 'claude-oauth-token.json');
  
  try {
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

  // Try the SDK approach with configuration instead
  const { createDaytonaProvider } = await import("@vibe-kit/daytona");
  
  // Create Daytona provider
  const daytonaProvider = createDaytonaProvider({
    apiKey: process.env.DAYTONA_API_KEY || "dtn_cf12c1c3a44e59fe0fcd75d9e547e8e7cf7628c49f1cdea0e19eaf6aa233b1a1",
    // Use Node.js image which is more suitable for running Claude/VibeKit
    image: process.env.DAYTONA_IMAGE_NAME || "node:20",
    serverUrl: process.env.DAYTONA_API_URL || process.env.DAYTONA_SERVER_URL || "https://app.daytona.io/api",
  });

  // Initialize VibeKit with Claude agent and Daytona sandbox
  const vibeKit = new VibeKit()
    .withAgent({
      type: "claude",
      provider: "anthropic",
      apiKey: authToken || process.env.ANTHROPIC_API_KEY!,
      model: "claude-3-5-sonnet-20241022",
    })
    .withSandbox(daytonaProvider);

  try {
    console.log("📝 Generating code with configuration approach...\n");
    
    // Example: Build a more complex application
    const result = await vibeKit.generateCode({ 
      prompt: `
        Create a complete REST API with the following requirements:
        1. User registration and login with JWT authentication
        2. CRUD operations for a "tasks" resource
        3. PostgreSQL database with proper migrations
        4. Input validation and error handling
        5. API documentation with Swagger/OpenAPI
        Use Python FastAPI framework
      `, 
      mode: "ask" 
    });

    console.log("✅ Code generated successfully!");
    
    // Display the generated code
    if (result.code) {
      console.log("\n📄 Generated Code:");
      console.log("================");
      console.log(result.code);
    }

    // Check for running services
    const ports = [8000, 3000, 8080];
    for (const port of ports) {
      try {
        const host = await vibeKit.getHost(port);
        console.log(`\n🌐 Service on port ${port}: ${host}`);
      } catch (e) {
        // Port not available
      }
    }

  } catch (error: any) {
    console.error("❌ Error:", error.message);
    
    if (error.message?.includes("Depleted credits")) {
      console.log("\n💳 Please add credits to your Daytona account at https://app.daytona.io");
      console.log("   Once you have credits, this will create a secure cloud sandbox for code generation!");
    }
  } finally {
    // Clean up
    console.log("\n🧹 Cleaning up resources...");
    await vibeKit.kill();
    console.log("✅ Complete!");
  }
}

// Run the example
runWithConfig().catch(console.error);