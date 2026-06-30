import os
from dotenv import load_dotenv
from pathlib import Path
from google import genai
from google.genai import types

load_dotenv()

PROMPT_FILE = Path("outputs/images/test-openreal-image-post-prompt.md")
OUTPUT_FILE = Path("outputs/images/test-openreal-image-post.png")

if not os.getenv("GEMINI_API_KEY"):
    raise SystemExit("Missing GEMINI_API_KEY environment variable.")

if not PROMPT_FILE.exists():
    raise SystemExit(f"Prompt file not found: {PROMPT_FILE}")

prompt = PROMPT_FILE.read_text()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

response = client.models.generate_content(
    model="gemini-2.5-flash-image",
    contents=prompt,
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
            print(f"Saved image to {OUTPUT_FILE}")
            saved = True
            break

    if saved:
        break

if not saved:
    print("No image returned.")
    print(response)
    raise SystemExit(1)
