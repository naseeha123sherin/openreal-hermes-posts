# Hermes Command Router for OpenReal

When the user types a short command, execute the full workflow without asking for a long prompt.

## Command: create image post

Create one complete OpenReal image post package.

Steps:
1. Read AGENTS.md and all OpenReal knowledge files.
2. Choose a fresh topic from knowledge/content-pillars.md.
3. Avoid repeating the most recent topic or visual metaphor.
4. Write:
   - LinkedIn post
   - Instagram caption
   - X/Twitter post
5. Create:
   - image generation prompt
   - negative prompt
   - logo placement notes
   - compliance review
   - QA score
6. Choose provider:
   - Use Gemini / Nano Banana for normal image posts.
   - Use Higgsfield MCP for premium, cinematic, futuristic, advanced 3D, or campaign-quality visuals.
7. Generate the image.
8. Overlay the real OpenReal logo locally.
9. Save everything locally.
10. Do not publish.

Files to save:
- outputs/posts/openreal-image-post-YYYY-MM-DD.md
- outputs/images/openreal-image-prompt-YYYY-MM-DD.md
- outputs/images/openreal-image-result-YYYY-MM-DD.md
- outputs/images/openreal-image-YYYY-MM-DD.png
- outputs/images/openreal-image-final-YYYY-MM-DD.png

## Command: create premium image post

Use Higgsfield MCP for generation.

Follow the same image post workflow, but choose Higgsfield MCP instead of Gemini.

## Command: create 3D image post

Use Higgsfield MCP for generation.

## Command: create video post

Create one complete OpenReal short video package and generate it with Higgsfield MCP.

Steps:
1. Read AGENTS.md and all OpenReal knowledge files.
2. Choose a fresh topic from knowledge/content-pillars.md.
3. Write:
   - video concept
   - 10-30 second script
   - storyboard
   - scene-by-scene prompt
   - LinkedIn caption
   - Instagram caption
   - X/Twitter post
4. Run compliance review.
5. If safe, use Higgsfield MCP to generate the video.
6. Save result URL/job ID and downloadable file if available.
7. Do not publish.

Files to save:
- outputs/posts/openreal-video-post-YYYY-MM-DD.md
- outputs/videos/openreal-video-prompt-YYYY-MM-DD.md
- outputs/videos/openreal-video-storyboard-YYYY-MM-DD.md
- outputs/videos/openreal-video-result-YYYY-MM-DD.md
- outputs/videos/openreal-video-YYYY-MM-DD.mp4 if downloadable

## Command: create reel

Same as create video post.
Use vertical 9:16 format.

## Command: create short video

Same as create video post.
Use vertical 9:16 format unless user says otherwise.

## Universal OpenReal rules

Never describe OpenReal as:
- marketplace
- exchange
- broker
- investment platform
- public listing platform
- trading venue

Never use public copy with:
- invest now
- buy now
- return
- yield
- ROI
- liquidity
- guaranteed return
- guaranteed exit
- passive income
- token price
- public offer language
- live trading
- order book
- secondary market is live

Allowed positioning:
- compliance-native infrastructure
- private asset ownership records
- registry workflow
- controlled transfer
- approval workflow
- audit trail
- operational governance
- private asset administration
- compliance before state change

## Reference Video Requirement

For "create video post", "create reel", and "create short video":

Always use:
- knowledge/reference-style/openreal-video-reference-style.md
- knowledge/reference-style/openreal-video-production-checklist.md

The video prompt must include:
1. OpenReal topic
2. Script / voiceover
3. Scene-by-scene storyboard
4. Higgsfield generation prompt
5. Reference style requirements
6. Negative prompt
7. Compliance review
8. QA score

The generated video should match the reference video's production style while using OpenReal-safe content and OpenReal brand rules.

Do not create a generic video prompt.
Do not use plain slides.
Do not use static scenes unless the reference uses them.
Do not use random people unless explicitly requested.
Do not use cheap AI transitions.
Do not use crypto, trading, marketplace, investment, yield, ROI, or liquidity visuals.
