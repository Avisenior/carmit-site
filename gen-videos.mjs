import { GoogleGenAI } from '@google/genai'
import * as fs from 'node:fs'
import * as path from 'node:path'

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
const STORY = path.resolve('public/story')
const OUT = path.resolve('journey-raw')
fs.mkdirSync(OUT, { recursive: true })

const MODEL = 'veo-3.1-generate-preview'

const img = (name) => {
  for (const ext of ['png', 'jpg', 'jpeg']) {
    const p = path.join(STORY, `${name}.${ext}`)
    if (fs.existsSync(p)) {
      return { imageBytes: fs.readFileSync(p).toString('base64'), mimeType: `image/${ext === 'jpg' ? 'jpeg' : ext}` }
    }
  }
  throw new Error(`image not found: ${name}`)
}

const BASE =
  'One continuous cinematic take, no cuts, smooth weighted gimbal motion at slow walking pace, ' +
  'photorealistic luxury real-estate cinematography, warm 2700K interior lighting, deep blue-hour dusk. ' +
  'No people, no on-screen text, no watermark, no morphing architecture, no flickering lights. ' +
  'The shot must end exactly on the final frame composition.'

const steps = {
  j0_hero: {
    start: 'house_exterior',
    end: 'house_exterior',
    prompt:
      `Slow graceful aerial arc around the illuminated modern villa at blue-hour dusk — the camera drifts sideways and slightly upward, revealing the curved white cove-lit volume, the glowing interiors and the palm silhouettes, then glides back to settle precisely on the exact opening composition for a seamless loop. Gentle cloud drift, palm fronds swaying softly. ${BASE}`,
  },
  jA_entry: {
    start: 'house_exterior',
    end: 'story_entry',
    prompt:
      `The camera glides forward across the deck toward the villa's glowing central entry, rises up the lit steps, passes beside the curved white cove-lit volume and crosses through the glass doors in one unbroken move — the exterior dissolving into the double-height entrance hall with its charcoal slat wall on the left and the curved white LED-traced volume on the right, decelerating to rest exactly on the final frame. ${BASE}`,
  },
  jB_kitchen: {
    start: 'story_entry',
    end: 'story_kitchen',
    prompt:
      `From the double-height entrance hall the camera glides forward and turns smoothly, passing the curved white cove-lit volume, revealing the open marble kitchen — the long white waterfall island with oak stools, brass pendants glowing above, charcoal slat cabinetry — and settles exactly on the final frame. ${BASE}`,
  },
  jC_living: {
    start: 'story_kitchen',
    end: 'story_living',
    prompt:
      `From the marble kitchen the camera glides past the island and brass pendants, turning into the sunken living room — cream boucle sofa around a travertine table, linear fireplace flickering in the charcoal slat media wall, glass walls showing the dusk garden — and settles exactly on the final frame. ${BASE}`,
  },
  jD_bedroom: {
    start: 'story_living',
    end: 'story_bedroom',
    prompt:
      `From the living room the camera glides down a warm corridor into the master suite — king bed with taupe headboard against the charcoal slat wall, warm bedside lamps, and on the right the open ensuite with a freestanding white bathtub beside the curved cove-lit wall — settling exactly on the final frame. ${BASE}`,
  },
  jE_garden: {
    start: 'story_bedroom',
    end: 'story_garden',
    prompt:
      `From the serene master suite the camera drifts toward the glowing terrace doors and passes outside into the night garden, pulling back over the infinity pool to reveal the full rear facade of the villa — the curved white cove-lit volume, warm windows, fire pit flames, palms — settling exactly on the final frame. ${BASE}`,
  },
  jF_garden_loop: {
    start: 'story_garden',
    end: 'story_garden',
    prompt:
      `A signature finale camera move over the villa's night garden, designed as a perfect seamless loop: the camera begins on the wide view, then dives slowly and gracefully down toward the infinity pool until it glides just above the water surface — the villa's glowing reflection filling the frame, gentle ripples bending the lights — then sweeps up in a smooth rising arc past the fire pit flames, curling around the lounge area, and floats back to settle precisely on the exact opening composition. One continuous breathtaking move, ending exactly where it began for an invisible loop point. ${BASE}`,
  },
}

const name = process.argv[2]
if (!name || !steps[name]) {
  console.log('usage: node gen-videos.mjs <' + Object.keys(steps).join('|') + '>')
  process.exit(1)
}
const s = steps[name]

console.log(`generating ${name}: ${s.start} -> ${s.end}`)
let op = await ai.models.generateVideos({
  model: MODEL,
  prompt: s.prompt,
  image: img(s.start),
  config: {
    aspectRatio: '16:9',
    resolution: '1080p',
    durationSeconds: 8,
    lastFrame: img(s.end),
  },
})

const t0 = Date.now()
while (!op.done) {
  await new Promise((r) => setTimeout(r, 10000))
  op = await ai.operations.getVideosOperation({ operation: op })
  process.stdout.write(`\r  waiting... ${Math.round((Date.now() - t0) / 1000)}s`)
}
console.log('')

if (op.response?.generatedVideos?.length) {
  const video = op.response.generatedVideos[0].video
  const dest = path.join(OUT, `${name}.mp4`)
  await ai.files.download({ file: video, downloadPath: dest })
  console.log(`saved: ${dest} (${(fs.statSync(dest).size / 1048576).toFixed(1)} MB)`)
} else {
  console.log('FAILED: ' + JSON.stringify(op.error || op.response || op, null, 2).slice(0, 2000))
  process.exit(2)
}
