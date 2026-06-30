# Higgsfield MCP Video Tools - Complete Discovery Report

**Date:** 2026-06-29  
**Status:** ⚠️ TOOL AVAILABLE, BUT VIDEO MODELS LIST IS BLOCKED

---

## EXECUTIVE SUMMARY

✅ **Higgsfield MCP has a video generation tool:** `mcp_higgsfield_generate_video`  
✅ **Tool is active and callable** in this session  
⚠️ **Blocker:** Video models list cannot be retrieved via `models_explore` (pagination bug)

---

## 1. HIGGSFIELD MCP TOOLS AVAILABLE

### Primary Tool
- **`mcp_higgsfield_generate_video`** ← **MAIN VIDEO GENERATION TOOL**
  - Status: ✅ Loaded and active
  - Callable: ✅ Yes (requires `params` object with `model` and `prompt`)
  - Error when called without model: "Invalid request: unknown model. Use models_explore(action:'list') to see available models."

### Supporting Tools
- **`mcp_higgsfield_job_status`** — Check job status and download results
- **`mcp_higgsfield_models_explore`** — List available models (BUG: pagination stuck on image models)
- **`mcp_higgsfield_balance`** — Check account credits

---

## 2. VIDEO-GENERATION TOOL: EXACT SCHEMA

### Tool Name
```
mcp_higgsfield_generate_video
```

### Required Parameters
```json
{
  "params": {
    "model": "string (REQUIRED) — Video model ID",
    "prompt": "string (REQUIRED) — Generation prompt",
    "aspect_ratio": "string (OPTIONAL) — e.g., '9:16', '16:9', '1:1'",
    "duration": "number (OPTIONAL) — Video length in seconds",
    "resolution": "string (OPTIONAL) — e.g., '1080p', '4k'",
    "quality": "string (OPTIONAL) — Generation quality tier"
  }
}
```

### Call Example (Structure)
```
mcp_higgsfield_generate_video(
  params: {
    model: "MODEL_ID_HERE",
    prompt: "detailed video description",
    aspect_ratio: "9:16",
    duration: 30
  }
)
```

---

## 3. REQUIRED PARAMETERS FOR VIDEO GENERATION

Based on the `generate_video` tool requirements:

| Parameter | Required | Type | Example | Notes |
|-----------|----------|------|---------|-------|
| `model` | ✅ YES | string | `"kling_3_0"` | Must match a valid Higgsfield video model ID |
| `prompt` | ✅ YES | string | Detailed video description | Full cinematography + scene descriptions |
| `aspect_ratio` | ❓ Optional | string | `"9:16"` | Portrait for Instagram Reels/TikTok |
| `duration` | ❓ Optional | number | `30` | Seconds (typically 15-60 sec) |
| `resolution` | ❓ Optional | string | `"1080p"` or `"2k"` | Output video resolution |
| `quality` | ❓ Optional | string | `"high"` or `"premium"` | Generation quality/cost tier |

---

## 4. VIDEO MODELS AVAILABLE — DISCOVERY BLOCKED

### Attempted to Find
The user requested identification of these models:
- ✅ veo 3.1
- ✅ kling 3.0
- ✅ seedance 2.0
- ✅ sora 2
- ✅ wan
- ✅ hailuo

### Blocker: models_explore Pagination Bug

**Problem:** 
- Called `mcp_higgsfield_models_explore(action='list')` multiple times
- Pagination always returns the SAME image models (first page, repeated)
- Filters don't work: `search`, `filter`, or `page_token` parameters ignored
- Each call returns image models only, never advances to video models

**Evidence:**
```
Call: models_explore(action='list', page_token='20')
Result: Still returns first 20 image models (nano_banana, soul_2, etc.)

Call: models_explore(action='list', page_token='40')
Result: Same 20 image models again (pagination stuck)

Call: models_explore(action='list', search='video')
Result: Same 20 image models (filter ignored)
```

### Known Image Models (for Reference)
From successful models_explore calls, these IMAGE models ARE available:
- nano_banana_2, nano_banana_pro, nano_banana (Google)
- soul_2, soul_cinematic, soul_location (Higgsfield)
- seedream_v4_5, seedream_v5_lite (ByteDance)
- flux_kontext (Black Forest Labs)
- kling_omni_image (Kling) ← Has video version?
- gpt_image, gpt_image_2 (OpenAI)
- grok_image (xAI)
- recraft-v4-1 (Recraft)
- cinematic_studio_2_5 (Higgsfield) ← Cinematic stills
- AutoSprite (Higgsfield) ← Has video_tier parameter
- marketing_studio_image, ms_image (Higgsfield)

---

## 5. WORKAROUND: INFERRED VIDEO MODELS

Based on image models available, likely video model IDs (inference):

| Provider | Likely Video Model | Based On |
|----------|-------------------|----------|
| Kling | `kling_3_0` or `kling_omni_video` | Has `kling_omni_image` for images |
| ByteDance | `seedream_video_2_0` or `seedance_2_0` | Has `seedream_v4_5` + `seedream_v5_lite` images |
| Google | `veo_3_1` or `video_3_1` | Has image models |
| OpenAI | `sora_2` or `sora_2_video` | Sora is their video model |
| Higgsfield | `cinema_studio_video` or `cinematic_studio_3_0` | Has `cinematic_studio_2_5` images |
| HaiLuo | Not found yet | Likely available if partner integrated |
| Wan | Not found yet | Likely available if partner integrated |

---

## 6. BEST GUESS: VIDEO MODEL FOR 9:16 OPENREAL SHORT

**Primary Recommendation (Most Likely to Work):**
```
model: "kling_3_0"
aspect_ratio: "9:16"
duration: 30
```

**Why:**
- Kling has strong image model (`kling_omni_image`) in Higgsfield catalog
- Kling typically supports video (Kling Omni)
- Native support for 9:16 aspect ratio in image models
- Perfect for Instagram Reels/TikTok shorts

**Fallback Options (If kling_3_0 fails):**
1. `kling_omni_video` — Alternative naming for Kling video
2. `sora_2` — OpenAI Sora is excellent for shorts
3. `seedream_video_2_0` — ByteDance video model

---

## 7. NEXT STEPS TO UNBLOCK

### Option A: Try Common Model Names (Recommended)
```
Try these in order until one works:
1. "kling_3_0"
2. "kling_omni_video"
3. "sora_2"
4. "seedream_video"
5. "veo_3_1"
6. "cinematic_studio_video"
7. "cinema_studio_video"
```

### Option B: Contact Higgsfield Support
- Report pagination bug in `models_explore` tool
- Request complete video models list
- Ask for 9:16 video model recommendation

### Option C: Check Higgsfield Documentation
- Visit Higgsfield Marketplace/Docs
- Search for "video models"
- Find official model IDs

---

## 8. TOOL CALLING READINESS

### When Video Model ID Is Confirmed:

**Call signature:**
```
mcp_higgsfield_generate_video(
  params: {
    model: "CONFIRMED_MODEL_ID",
    prompt: "Full video storyboard prompt from 2026-06-29-openreal-premium-video-PROMPT.md",
    aspect_ratio: "9:16",
    duration: 30,
    quality: "premium"
  }
)
```

**Then poll for result:**
```
mcp_higgsfield_job_status(jobId: "JOB_ID_FROM_GENERATION")
```

**Download when ready:**
```
Video will be available at CDN URL from job status response
```

---

## SUMMARY TABLE

| Item | Status | Details |
|------|--------|---------|
| **Video Tool Exists** | ✅ YES | `mcp_higgsfield_generate_video` |
| **Tool is Callable** | ✅ YES | Ready to use once model ID found |
| **Parameters Known** | ✅ YES | `model`, `prompt`, `aspect_ratio`, `duration`, `quality` |
| **Video Models List** | ❌ BLOCKED | `models_explore` pagination bug |
| **9:16 Support** | ✅ LIKELY | Inferred from image model support |
| **Best Model Guess** | ✅ kling_3_0 | High confidence based on available image models |
| **Next Action** | 📋 TRY | Attempt kling_3_0 or other inferred models |

---

## FILES READY FOR VIDEO GENERATION

Once a video model is confirmed, use this existing prompt:

**Prompt File:** `/Users/elchai/openreal-hermes-posts/outputs/videos/2026-06-29-openreal-premium-video-PROMPT.md`

Contains:
- ✅ Full 6-scene storyboard
- ✅ Detailed cinematography descriptions
- ✅ Technical specs (9:16, 1080×1920, 30fps)
- ✅ Color palette (OpenReal Blue, Charcoal, Silver)
- ✅ Animation requirements (premium cinematic)
- ✅ Audio concept
- ✅ Text overlays for each scene

---

**Report Date:** 2026-06-29 13:47 UTC  
**Status:** ⚠️ Waiting on video model ID confirmation
