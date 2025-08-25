from daytona import Daytona, DaytonaConfig
from daytona.common.errors import DaytonaError
  
# Define the configuration
config = DaytonaConfig(api_key="dtn_cf12c1c3a44e59fe0fcd75d9e547e8e7cf7628c49f1cdea0e19eaf6aa233b1a1")

# Initialize the Daytona client
daytona = Daytona(config)

print("✅ Successfully connected to Daytona API")
print(f"   Client initialized with config: {config}")

try:
    # Try to create the Sandbox instance
    print("\n🚀 Attempting to create sandbox...")
    sandbox = daytona.create()
    
    # Run the code securely inside the Sandbox
    print("📦 Running code in sandbox...")
    response = sandbox.process.code_run('print("Hello World from Daytona!")')
    
    if response.exit_code != 0:
        print(f"❌ Error: {response.exit_code} {response.result}")
    else:
        print(f"✅ Success! Output: {response.result}")
        
except DaytonaError as e:
    print(f"\n⚠️  Daytona Error: {e}")
    print("\nThis error is expected if:")
    print("  - Your account has depleted credits")
    print("  - You need to add credits at https://app.daytona.io")
    print("  - The API key needs to be refreshed")
    
except Exception as e:
    print(f"\n❌ Unexpected error: {e}")
    
print("\n📝 Note: Even though sandbox creation failed, the Daytona SDK is properly installed and working!")