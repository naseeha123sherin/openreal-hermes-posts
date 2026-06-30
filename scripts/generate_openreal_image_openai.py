import base64
import os
from pathlib import Path
from openai import OpenAI

PROMPT_FILE = Path("outputs/images/test-openreal-image-post-prompt.md")
OUTPUT_FILE = Path("outputs/images/test-openreal-image-post.png")

if not os.getenv("OPENAI_API_KEY"):
    raise SystemExit("Missing OPENAI_API_KEY environment variable.")

if not PROMPT_FILE.exists():
    raise SystemExit(f"Prompt file not found: {PROMPT_FILE}")

prompt = PROMPT_FILE.read_text()

client = OpenAI()

result = client.images.generate(
    model="gpt-image-2",
    prompt=prompt,
    size="1024x1536"
)

image_b64 = result.data[0].b64_json
OUTPUT_FILE.write_bytes(base64.b64decode(image_b64))

print(f"Saved image to {OUTPUT_FILE}")
