#!/usr/bin/env python3
"""
Generate premium 3D OpenReal image using Midjourney-style prompting via available APIs.
Falls back to Gemini if Midjourney/Higgsfield not available.
"""
import os
import subprocess
from pathlib import Path

PROMPT_FILE = Path("outputs/images/2025-12-19-openreal-premium-image-prompt.md")

if not PROMPT_FILE.exists():
    print(f"❌ Prompt file not found: {PROMPT_FILE}")
    exit(1)

prompt_content = PROMPT_FILE.read_text()

# Extract just the main prompt (first 500 words)
main_prompt = prompt_content.split("---")[1].strip()[:1500]

print("🎨 Premium Image Generation")
print(f"Topic: Multi-Role Information Architecture (Cinematic 3D)")
print(f"Tier: Premium Campaign Quality")
print()
print("⚠️  Higgsfield MCP not available in this environment.")
print()
print("✅ Available options:")
print("1. Install Hermes Higgsfield plugin: `hermes plugins install higgsfield-mcp`")
print("2. Use Midjourney directly: https://midjourney.com (requires /imagine command)")
print("3. Use DALL-E 3: https://openai.com/dall-e-3")
print("4. Use our fallback: Generate via local Gemini (may be less premium)")
print()
print("📄 Prompt saved to: outputs/images/2025-12-19-openreal-premium-image-prompt.md")
print()
print("To use with Midjourney, copy and paste:")
print(main_prompt[:800] + "...")
print()

# Fallback: try Gemini if available
api_key = os.getenv("GEMINI_API_KEY")
if api_key:
    print("💡 Attempting fallback generation via Gemini...")
    print()
    
    # Create a temporary Python script to use Gemini
    fallback_script = """
import os
from pathlib import Path
from google import genai
from google.genai import types

PROMPT_FILE = Path("outputs/images/2025-12-19-openreal-premium-image-prompt.md")
OUTPUT_FILE = Path("outputs/images/openreal-premium-image-post.png")

prompt = PROMPT_FILE.read_text()

# Use just the main prompt section
main_prompt = prompt.split("---")[1].strip()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

try:
    response = client.models.generate_content(
        model="gemini-2.5-flash-image",
        contents=main_prompt,
        config=types.GenerateContentConfig(
            response_modalities=["IMAGE", "TEXT"]
        ),
    )
    
    saved = False
    for candidate in response.candidates or []:
        content = candidate.content
        if not content or not content.parts:
            continue
        
        for part in content.parts:
            inline_data = getattr(part, "inline_data", None)
            if inline_data and inline_data.data:
                OUTPUT_FILE.write_bytes(inline_data.data)
                print(f"✅ Saved premium image to {OUTPUT_FILE}")
                saved = True
                break
        
        if saved:
            break
    
    if not saved:
        print("❌ No image returned from Gemini")
        exit(1)
        
except Exception as e:
    print(f"❌ Error: {e}")
    exit(1)
"""
    
    fallback_path = Path("scripts/generate_premium_image_fallback.py")
    fallback_path.write_text(fallback_script)
    
    result = subprocess.run(
        ["/Users/elchai/.hermes/hermes-agent/venv/bin/python3", str(fallback_path)],
        env={**os.environ, "GEMINI_API_KEY": api_key}
    )
    
    if result.returncode == 0:
        print()
        print("✅ Premium image generated via Gemini fallback")
        print()
        print("Note: Gemini may not fully match the cinematic 3D quality target.")
        print("For true premium cinematic visuals, use Higgsfield MCP or Midjourney.")
    else:
        print("⚠️  Fallback generation failed")
else:
    print("⚠️  No API keys available for image generation")

