"""
VibeKit + Daytona Integration Example
This script shows how to use Daytona sandboxes to run VibeKit Claude commands
"""

from daytona import Daytona, DaytonaConfig
from daytona.common.errors import DaytonaError
import subprocess
import os

# Daytona configuration
DAYTONA_API_KEY = "dtn_cf12c1c3a44e59fe0fcd75d9e547e8e7cf7628c49f1cdea0e19eaf6aa233b1a1"

# Your Claude authentication (from vibekit auth login claude)
# This should be set after running: vibekit auth login claude
CLAUDE_OAUTH_TOKEN = os.getenv("CLAUDE_CODE_OAUTH_TOKEN", "")

def run_claude_in_daytona(prompt: str):
    """
    Run Claude Code inside a Daytona sandbox
    """
    # Initialize Daytona
    config = DaytonaConfig(api_key=DAYTONA_API_KEY)
    daytona = Daytona(config)
    
    try:
        print("🚀 Creating Daytona sandbox...")
        sandbox = daytona.create()
        
        # Install Claude Code in the sandbox
        print("📦 Installing Claude Code in sandbox...")
        install_cmd = """
        # Install Node.js if not present
        curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
        apt-get install -y nodejs
        
        # Install Claude Code
        npm install -g @anthropic-ai/claude-code
        
        # Verify installation
        claude --version
        """
        
        response = sandbox.process.code_run(install_cmd)
        if response.exit_code != 0:
            print(f"⚠️  Installation warning: {response.result}")
        
        # Set up authentication in sandbox
        if CLAUDE_OAUTH_TOKEN:
            auth_cmd = f'export CLAUDE_CODE_OAUTH_TOKEN="{CLAUDE_OAUTH_TOKEN}"'
            sandbox.process.code_run(auth_cmd)
            print("✅ Authentication configured")
        
        # Run Claude with the prompt
        print(f"🤖 Running Claude with prompt: {prompt}")
        claude_cmd = f'claude "{prompt}"'
        
        response = sandbox.process.code_run(claude_cmd)
        
        if response.exit_code == 0:
            print("✅ Claude response:")
            print(response.result)
        else:
            print(f"❌ Error running Claude: {response.result}")
            
        # Clean up
        print("🧹 Cleaning up sandbox...")
        sandbox.kill()
        
    except DaytonaError as e:
        print(f"⚠️  Daytona Error: {e}")
        if "Depleted credits" in str(e):
            print("\n💳 Please add credits to your Daytona account at https://app.daytona.io")
            
def run_vibekit_locally_with_daytona_config():
    """
    Alternative: Run VibeKit locally but use Daytona configuration
    This is useful when you want to use VibeKit's features with Daytona's cloud backend
    """
    print("\n🔄 Alternative: Running VibeKit locally...")
    
    # Set Daytona environment variables for VibeKit
    os.environ["DAYTONA_API_KEY"] = DAYTONA_API_KEY
    os.environ["DAYTONA_WORKSPACE_ID"] = "your-workspace-id"  # Get from Daytona dashboard
    
    # Run VibeKit with Claude
    cmd = [
        "npx", "vibekit@latest",
        "claude",
        "--sandbox-type", "none",  # Use none since Daytona handles sandboxing
        "Write a hello world in Python"
    ]
    
    try:
        result = subprocess.run(cmd, capture_output=True, text=True)
        print(f"Output: {result.stdout}")
        if result.stderr:
            print(f"Errors: {result.stderr}")
    except Exception as e:
        print(f"Error running VibeKit: {e}")

if __name__ == "__main__":
    print("=" * 60)
    print("VibeKit + Daytona Integration Demo")
    print("=" * 60)
    
    # Option 1: Run Claude inside Daytona sandbox
    prompt = "Write a simple Python function to calculate fibonacci numbers"
    run_claude_in_daytona(prompt)
    
    # Option 2: Run VibeKit locally with Daytona config
    # Uncomment to test:
    # run_vibekit_locally_with_daytona_config()
    
    print("\n✨ Done!")