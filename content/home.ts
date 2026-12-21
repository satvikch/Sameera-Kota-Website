// Home page copy. Stay and return-to-work times are not repeated here: they are
// read from content/data/procedures.json so the two can never disagree.
export const symptoms: Record<string, { feel: string; head: string; body: string }> = {
  'laser-proctology': { feel: 'It hurts to sit, or there’s blood', head: 'You’re not the only one putting this off', body: 'It could be piles, a fissure or a fistula. She sees all three, in private, and many can be treated with a laser. Bleeding should always be checked, so don’t guess.' },
  'hernia-repair': { feel: 'A bulge that wasn’t there before', head: 'It pops out, it goes back in. That’s a clue.', body: 'This may be a hernia: a weak spot in the muscle wall. Keyhole repair puts a mesh behind the gap, like a patch on the inside of a shirt. If the bulge turns hard and painful, get help at once.' },
  gallbladder: { feel: 'Pain after a rich meal', head: 'Don’t just blame the biryani', body: 'Pain high on the right after oily food can mean gallstones. If they are the cause, the usual answer is keyhole removal of the gallbladder.' },
  appendicectomy: { feel: 'Sudden pain, low on the right', head: 'This one shouldn’t wait. Call now.', body: 'If the pain is getting worse, or comes with fever or vomiting, it could be appendicitis. Call us or go to the nearest hospital today.' },
  'thyroid-breast': { feel: 'A lump in the neck or breast', head: 'Get it checked. Then you’ll know.', body: 'Many lumps turn out to be harmless, but only an examination and tests can tell. The same woman surgeon sees you throughout.' },
  'diabetic-foot': { feel: 'A foot wound that won’t heal', head: 'Small wound, big reason to come early', body: 'With diabetes, a sore foot can turn serious quietly. Coming in early gives your foot its best chance.' },
  'soft-tissue': { feel: 'A hot, painful swelling', head: 'Please don’t squeeze it', body: 'It may be an abscess, a pocket of pus under the skin. Draining it properly is a short procedure, and the pain usually eases soon after.' },
  'varicose-veins': { feel: 'Bulging, achy leg veins', head: 'Your legs are asking for a rest', body: 'Faulty valves let blood pool in the veins. A laser can close the vein from inside through a needle puncture, and you walk the same day.' },
  'lipoma-cyst': { feel: 'A soft lump under the skin', head: 'Usually harmless. Still worth a look.', body: 'It may be a lipoma (a fatty lump) or a cyst. If it grows, hurts or bothers you, it can usually be taken out under local anaesthetic.' },
  hydrocele: { feel: 'Swelling in the scrotum', head: 'More common than men admit', body: 'It may be a hydrocele: fluid collecting around the testicle. An examination and a scan can tell. If the swelling is sudden or very painful, get seen today.' },
};

// The Conditions menu, head to toe. x and y are places on the figure in BodyMenu (200 x 446).
export const bodyMap: readonly { title: string; spots: readonly { slug: string; x: number; y: number }[] }[] = [
  { title: 'Neck and chest', spots: [{ slug: 'thyroid-breast', x: 100, y: 91 }] },
  { title: 'Tummy', spots: [{ slug: 'gallbladder', x: 84, y: 160 }, { slug: 'appendicectomy', x: 82, y: 204 }, { slug: 'hernia-repair', x: 118, y: 212 }] },
  { title: 'Down below', spots: [{ slug: 'laser-proctology', x: 88, y: 246 }, { slug: 'hydrocele', x: 112, y: 246 }] },
  { title: 'Legs and feet', spots: [{ slug: 'varicose-veins', x: 82, y: 356 }, { slug: 'diabetic-foot', x: 124, y: 427 }] },
  { title: 'Skin, anywhere', spots: [{ slug: 'soft-tissue', x: 42, y: 184 }, { slug: 'lipoma-cyst', x: 142, y: 124 }] },
];

// Shown on the Conditions page, so a reader can look up an operation by name.
export const operations: readonly [name: string, slug: string][] = [
  ['Abscess drainage', 'soft-tissue'], ['Appendix removal, open', 'appendicectomy'], ['Appendix removal, keyhole', 'appendicectomy'],
  ['Breast lump removal', 'thyroid-breast'], ['Diabetic foot surgery', 'diabetic-foot'], ['Fissure surgery', 'laser-proctology'],
  ['Fistula surgery', 'laser-proctology'], ['Gallbladder removal, keyhole', 'gallbladder'], ['Hernia repair, open', 'hernia-repair'],
  ['Hernia repair, keyhole', 'hernia-repair'], ['Hydrocele surgery', 'hydrocele'], ['Lipoma removal', 'lipoma-cyst'],
  ['Piles surgery', 'laser-proctology'], ['Sebaceous cyst removal', 'lipoma-cyst'], ['Thyroid surgery', 'thyroid-breast'], ['Varicose vein treatment', 'varicose-veins'],
];

export const steps = [
  { art: 'cup', title: 'First, we talk', body: 'Your first visit takes thirty to forty minutes. Tell her what hurts, what worries you and what you’ve read online. No surgery needed? She’ll say so.' },
  { art: 'lens', title: 'Then, only useful tests', body: 'A scan or blood test has to earn its place. If a recent report will do, we use that one.' },
  { art: 'bag', title: 'You pack. We prepare.', body: 'You get a written checklist, and a call the day before: when to stop eating, what to bring, when to arrive.' },
  { art: 'lamp', title: 'Surgery day', body: 'Most operations take 30 to 90 minutes. Your family gets updates while they wait, and most patients are up and walking the same evening.' },
  { art: 'shoe', title: 'Back on your feet', body: 'She checks on you 7 to 10 days later. Until then, your questions are only a WhatsApp message away.' },
] as const;
