import { GoogleGenAI } from '@google/genai'
import * as fs from 'node:fs'
import * as path from 'node:path'

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
const STORY = path.resolve('public/story')
const MODEL = 'gemini-3-pro-image-preview'

const loadImg = (name) => {
  for (const ext of ['png', 'jpg', 'jpeg', 'webp']) {
    const p = path.join(STORY, `${name}.${ext}`)
    if (fs.existsSync(p)) {
      const mime = ext === 'jpg' ? 'jpeg' : ext
      return { inlineData: { mimeType: `image/${mime}`, data: fs.readFileSync(p).toString('base64') } }
    }
  }
  throw new Error(`reference not found: ${name}`)
}

// עוגן עקביות אחיד — הבית של @image1 הוא מקור האמת
const ANCHOR =
  'CRITICAL CONSISTENCY: this must be the exact same luxury modern villa shown in the reference photos. ' +
  'Reproduce the identical architectural language: charcoal vertical timber-slat feature walls, crisp white ' +
  'smooth curved stucco volume traced by a hidden warm LED cove strip, dark grey aluminium window frames, ' +
  'floor-to-ceiling glazing, light grey large-format stone floors, warm 2700K interior lighting, deep blue-hour ' +
  'dusk sky through every window with cypress and palm silhouettes outside. Same materials, same colours, same ' +
  'mood, same evening. Photorealistic architectural photography, full-frame camera, tilt-shift lens, f/8, ' +
  'perfectly straight verticals, ultra sharp, high dynamic range, subtle natural grain, luxury real-estate ' +
  'magazine quality. No people, no text, no watermark.'

// כל שלב: הבית מבחוץ = image1 תמיד; החדר הקודם = image2 להמשכיות פנים
const steps = [
  {
    file: 'house_exterior',
    refs: [],
    body:
      'Generate the FRONT EXTERIOR of a luxury modern two-story villa at blue-hour dusk, front elevation, ' +
      'symmetrical wide shot. Two full floors plus a rooftop terrace with glass balustrades. Large ' +
      'floor-to-ceiling panoramic windows revealing warmly lit interiors. Wide light-grey wood-plank deck steps ' +
      'with embedded step lights leading up to a central double-height glazed entry with dark-framed glass doors. ' +
      'The signature feature: a tall sculptural curved white smooth-stucco vertical volume in the centre, its ' +
      'rounded edge traced by a hidden warm LED cove strip. Dark charcoal vertical timber-slat cladding across the ' +
      'rest of the facade, crisp white horizontal balcony bands with glass balustrades. Curved concrete planters ' +
      'with tropical plants and ornamental grasses flanking the steps, a tall cypress on the left and palms on the ' +
      'right. Recessed warm downlights under the cantilevered balconies, garden uplights.',
  },
  {
    file: 'story_entry',
    refs: ['house_exterior'],
    body:
      'Generate the INTERIOR double-height entrance hall of this villa, the space directly behind the central ' +
      'glazed front doors seen in the reference. Wide eye-level shot looking straight down the hall: on the right ' +
      'the sculptural curved white cove-lit stucco volume from the facade continues indoors and rises through the ' +
      'double-height void; on the left a charcoal vertical timber-slat feature wall; the hall opens straight ahead ' +
      'through a bright threshold into the warmly lit open living space with the dusk garden glowing at the far end. ' +
      'Full-height dark-framed glazing on both sides. A calm, grand, welcoming arrival — no grand staircase crammed ' +
      'at the doorway, keep it clean and minimal.',
  },
  {
    file: 'story_kitchen',
    refs: ['house_exterior', 'story_entry'],
    body:
      'Generate the KITCHEN of this same villa, opening off the entrance hall shown in the second reference. Continue ' +
      'the identical floor, wall panelling, curved white cove wall and lighting from the second reference. Wide shot ' +
      'of the open kitchen: long white marble waterfall island with four oak bar stools, dark charcoal timber-slat ' +
      'cabinetry wall with integrated black appliances, brass pendant lights over the island, fresh vegetables, a ' +
      'fruit bowl and herbs on the counter, floor-to-ceiling window at the end showing the dusk garden, open sightline ' +
      'to the living room. Honed white marble with grey veining, brushed brass fixtures, under-cabinet warm LED strips.',
  },
  {
    file: 'story_living',
    refs: ['house_exterior', 'story_kitchen'],
    body:
      'Generate the LIVING ROOM of this same villa, adjoining the kitchen shown in the second reference. Continue the ' +
      'identical floor, wall panelling, curved white cove ceiling and lighting. Wide shot of the sunken luxury living ' +
      'room: large cream boucle modular sofa around a travertine coffee table, curved white cove-lit ceiling, charcoal ' +
      'timber-slat media wall with a long linear fireplace flickering and a mounted TV, full-height sliding glass wall ' +
      'showing the dusk terrace, garden and pool. Soft wool rug, olive tree in a black planter, warm table lamps.',
  },
  {
    file: 'story_bedroom',
    refs: ['house_exterior', 'story_living'],
    body:
      'Generate the MASTER SUITE of this same villa. Continue the identical materials, warm oak flooring, wall ' +
      'panelling and lighting from the second reference. Wide shot of the master bedroom: king bed with a tall ' +
      'upholstered taupe headboard and crisp white bedding facing a floor-to-ceiling window with the dusk sky; on the ' +
      'right, through a wide opening, the open ensuite bathroom is visible — freestanding white oval bathtub, backlit ' +
      'mirror, oak double vanity, brushed brass taps. Warm bedside lamps on stone nightstands, sheer linen curtains, ' +
      'charcoal timber-slat wall behind the headboard with hidden warm LED cove.',
  },
  {
    file: 'story_garden',
    refs: ['house_exterior'],
    body:
      'Generate the BACK GARDEN of this same villa at blue-hour dusk, viewed from the lawn looking toward the rear of ' +
      'the house. The building must be recognisably the SAME villa as the reference: same curved white cove-lit stucco ' +
      'volume, same charcoal vertical timber-slat cladding, same two floors plus rooftop terrace with glass ' +
      'balustrades. Wide shot: infinity-edge pool with still water reflecting the warmly lit glass facade, light grey ' +
      'deck, outdoor lounge sofa set with a fire pit, covered patio with an outdoor dining table under the cantilevered ' +
      'roof, sculptural garden lighting among tropical plants and cypress trees, the glass rear facade revealing the ' +
      'warm living room inside. Warm underwater pool lights, garden uplights.',
  },
]

const onlyArg = process.argv[2] // optionally generate a single step by file name

for (const step of steps) {
  if (onlyArg && step.file !== onlyArg) continue
  process.stdout.write(`\n=== ${step.file}  (refs: ${step.refs.join(', ')}) ... `)
  const contents = [
    { text: `${ANCHOR}\n\n${step.body}\n\n16:9 aspect ratio, maximum detail.` },
    ...step.refs.map(loadImg),
  ]
  try {
    const res = await ai.models.generateContent({
      model: MODEL,
      contents,
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
        imageConfig: { aspectRatio: '16:9', imageSize: '4K' },
      },
    })
    let saved = false
    for (const part of res.candidates[0].content.parts) {
      if (part.inlineData && !part.thought) {
        fs.writeFileSync(path.join(STORY, `${step.file}.png`), Buffer.from(part.inlineData.data, 'base64'))
        saved = true
      }
    }
    console.log(saved ? 'OK' : 'NO IMAGE RETURNED')
  } catch (e) {
    console.log('FAIL: ' + (e?.message || e))
  }
}
console.log('\ndone.')
