---
summary: Generates or edits raster images and saves them to a path, through the codex CLI on your Codex quota or, when you ask, the Google Gemini API on your key.
---

# image-gen

`image-gen` generates or edits raster images (illustrations, photos, icons, mockups, logo concepts and transparent cutouts) and saves them to the path you specify. By default it uses the `codex` CLI's built-in image tool on your Codex login quota; on request it uses Google's Gemini image models ("Nano Banana"), billed to your API key.

## Why

`codex exec` has no option to write an image to a file path, and a plain request often returns prose or an ImageMagick drawing instead of a generated image. This skill writes a generated image to the path you specify, or reports why none was produced.

Money stays under your control: the Gemini API is used only when you ask for Google, Gemini, Nano Banana or Imagen, or agree to it after Codex fails. It never loops or requests extra variants just in case, and never falls back to the OpenAI API.

## Installation

```bash
npx skills add MrBogomips/skills/bogostudio --skill image-gen
```

This installs the same skill included in the `bogostudio` plugin, under the name `image-gen` instead of `bogostudio:image-gen`.

## Usage

Ask your agent to generate an image or edit an existing one ("make the sky purple"); mention Google or Gemini to use your API key instead of Codex. In Claude Code with the plugin you can also invoke `/bogostudio:image-gen`. The agent runs the bundled script from the skill's folder:

```bash
python3 scripts/image_gen.py -p "a lone red bicycle against a wet stone wall at dusk, cinematic photograph" -o bike.png
python3 scripts/image_gen.py --backend api -p "a lone red bicycle at dusk" -o bike.png
```

Each command saves `bike.png` and prints the path. Pass `--print-prompt` to see what would be sent without spending anything. Aspect ratio, reference images, edits, multiple takes, exact pixel size and every other option are in [Options](#options).

## Inputs and outputs

- The image is saved to the path passed to `-o`. The extension matches the actual format: PNG output requested as `bike.jpg` is saved as `bike.png`.
- Multiple takes (`-n 3`) are saved as `opt.png`, `opt-2.png` and `opt-3.png`.
- `--fit WxH` always saves a PNG file.

## Requirements

- Python 3.9 or later, standard library only. Pillow is required only for `--fit`.
- Codex backend (default): the `codex` CLI on `PATH`, logged in via `codex login`.
- API backend: network access and a Gemini API key in `GEMINI_API_KEY` or `GOOGLE_API_KEY` (read in that order), usually on a Google project with billing enabled.

## Configuration

Two environment variables persist between runs:

| Variable | Default | What it changes |
|---|---|---|
| `CODEX_BIN` | `codex` | The codex binary the Codex backend runs. |
| `GOOGLE_IMAGE_MODEL` | `gemini-nano-banana-2.1` | The Gemini image model of the API backend; `--model <id>` overrides it for one run. |

## Limitations

- With Codex, the turn runs in an empty directory with the project's `AGENTS.md`, plugins, apps, hooks and notify command left out, where codex allows it (a warning says when `codex features list` cannot be read and plugins, apps and hooks stay on). Your `~/.codex/config.toml` still applies, so provider routing keeps working, and `~/.codex/AGENTS.md` and the skills in `~/.agents/skills` still reach the model.
- Each edit generates a new image rather than patching pixels, so framing and detail drift with each pass.
- With Codex, `--aspect` is only a hint; the API rejects ratios its model lacks. Only `--fit` guarantees the exact size, by padding or cropping.
- With the API, every take is a separate billed call (`-n 3` is three calls, at most 8). With Codex, the model may return fewer takes than requested.
- Models sometimes get text, counts or requested details wrong. Check the result.

## Options

Options of `scripts/image_gen.py`:

| Option | Default | What it does |
|---|---|---|
| `-p <prompt>`, `--prompt-file <file>` | required, one of the two | What to generate, or the change to make with `--edit`. |
| `-o <file>` | required | Where to write the image. |
| `--backend codex\|api` | `codex` | The Codex login's quota, or the Gemini API billed to your key. |
| `--edit <image>` | none | The image to change; everything else is kept. |
| `-r <image>` | none | A reference image to attach; repeatable. |
| `--aspect <ratio>` | none | Aspect ratio such as `16:9`, `9:16`, `1:1`: a hint with codex, the API's own setting with api. |
| `-n <count>` | `1` | Number of images, extras saved as `<name>-2.png` and so on; with api, one billed call each, at most 8. |
| `--fit <W>x<H>` | none | Force the saved file to exactly that size, as PNG; needs Pillow. |
| `--fit-mode pad\|crop` | `pad` | How `--fit` reconciles the aspect: black bars or a center crop. |
| `--model <id>` | `GOOGLE_IMAGE_MODEL`, else `gemini-nano-banana-2.1` | api only: the Gemini model. |
| `--timeout <seconds>` | `900` for codex, `300` per API call | Seconds to wait. |
| `--print-prompt` | off | Print the prompt (codex) or the request without the key (api) and spend nothing. |

## Related skills

- **Pairs with**: [`ghost-writer`](../ghost-writer/README.md): runs the writing of the piece you illustrate.
- **Workflow**: [Write and publish an article](../../../README.md#write-and-publish-an-article): draw the cover or the illustrations of the piece.
