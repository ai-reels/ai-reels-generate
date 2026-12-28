# ai-reels-generate

Claude plugin for [AI Reels](https://aireels.co) Generate: AI images (Nano Banana) and AI
video clips with sound (Gemini Omni, Veo), on your AI Reels account and credits.

It adds the `ai-reels-generate` connector (`https://aireels.co/mcp/gen`) and three
skills: `ai-reels-generate` (single images, clips and music), `ai-short` (a whole Short from an
idea) and `ugc-ad` (a product ad with an AI presenter). Reels from your own photos and clips from long videos are in the
separate `ai-reels` plugin; the two share one account, credits and projects.

## Install

claude.ai and Claude Desktop: *Customize → Plugins → Add → Add marketplace*, choose
*Add from a repository* and enter `ai-reels/ai-reels-generate`. In the *Discover* tab, click *Add*
next to *AI Reels Generate* and sign in. Skills need *Code execution and file creation*, under
*Settings → Capabilities*.

Claude Code:

```bash
/plugin install ai-reels-generate --marketplace ai-reels/ai-reels-generate
```

Or: `claude plugin marketplace add ai-reels/ai-reels-generate`, then
`claude plugin install ai-reels-generate@ai-reels-generate-marketplace`. Sign in with `/mcp` →
`ai-reels-generate`. Guide: https://aireels.co/connect/generate

Privacy: https://aireels.co/privacy · Terms: https://aireels.co/terms
