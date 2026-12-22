export const rooms = [
  { path: '/memory-lab', number: '01', name: 'Memory Lab', note: 'A memory is just a story with excellent posture.', color: 'pink', mark: '✳' },
  { path: '/reality-scanner', number: '02', name: 'Reality Scanner', note: 'The world is making a noise again.', color: 'green', mark: '◉' },
  { path: '/signal-room', number: '03', name: 'Signal Room', note: 'Something is trying to remember your name.', color: 'orange', mark: '∿' },
  { path: '/oddity-lab', number: '04', name: 'Oddity Lab', note: 'Results may be less probable than the question.', color: 'violet', mark: '✺' },
]

const memoryOpenings = ['At 4:17 on a Tuesday,', 'Somewhere behind the old cinema,', 'When the moon was briefly indoors,', 'During the summer that lasted six minutes,', 'In a house with one extra hallway,']
const memoryActions = ['a piano made entirely of rain', 'your first schoolteacher, but made of fog', 'a jar containing the sound of a staircase', 'a very polite wolf in a paper crown', 'the smell of a color you have never seen']
const memoryEndings = ['asked if you had seen the spare horizon.', 'was waiting for a bus that only goes backwards.', 'remembered your birthday before you did.', 'folded itself into a pocket-sized thunderstorm.', 'left a warm coin beneath your tongue.']

export function generateMemory(first: string, second: string) {
  const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]
  const anchor = first.trim() || pick(['the red bicycle', 'a kitchen at midnight', 'the first day of winter'])
  const echo = second.trim() || pick(['the blue door', 'an unfamiliar voice', 'the last orange'])
  return `${pick(memoryOpenings)} ${anchor} was hiding inside ${echo}. Nearby, ${pick(memoryActions)} ${pick(memoryEndings)} You woke with the certainty that this had happened to somebody else.`
}

export const anomalies = [
  { name: 'LOCALIZED AFTERTHOUGHT', detail: 'A thought arrived 11 seconds before its owner.', severity: 82, code: 'AFT-011' },
  { name: 'UNREGISTERED SHADOW', detail: 'One silhouette is facing the wrong direction.', severity: 47, code: 'SHD-204' },
  { name: 'RECURSIVE DOORBELL', detail: 'A door was heard opening inside a sealed room.', severity: 91, code: 'DRB-009' },
  { name: 'SOFT GEOMETRY', detail: 'The corners of the room have become negotiable.', severity: 64, code: 'GEO-118' },
  { name: 'UNCLAIMED MINUTE', detail: 'The clocks agree. The minute does not.', severity: 73, code: 'TIM-072' },
]

export const transmissions = [
  'Please stop leaving the porch light on. We can see it from here.',
  '—[carrier hum]— ...you are not the first version... —[carrier hum]—',
  'The weather report for tomorrow is: inside. Definitely inside.',
  'If this is station nine, do not answer the second knock.',
  'A small correction: the stars are not where we left them.',
]

export const oddities = {
  phenomena: ['A flock of invisible umbrellas migrating due east', 'The brief appearance of a second Tuesday', 'A staircase developing homesickness', 'Unscheduled fog with excellent manners', 'A pebble that remembers the sea incorrectly'],
  science: ['The control group has begun humming in harmony.', 'Gravity is 3% more nostalgic near the vending machine.', 'A sample of silence contains traces of applause.', 'The theorem is sound, but the chalk is nervous.', 'Experiment 04: the soup was looking back.'],
  probabilities: ['There is a 1 in 8 chance this sentence is a decoy.', 'A 73% chance of mild déjà vu before lunch.', 'Coin flip result: it landed on a memory.', 'Probability of coincidence: currently unavailable.', 'The odds are 4:1 that the number four is following you.'],
}

export const swatches = [
  { name: 'Unpaid Vacation', hex: '#f5a7c7' },
  { name: 'Wet Moss Radio', hex: '#bded72' },
  { name: 'Almost Tangerine', hex: '#ff7548' },
  { name: 'Emergency Plum', hex: '#a98ae8' },
  { name: 'Cream of Static', hex: '#f1e4cb' },
  { name: 'After the Flash', hex: '#f7d751' },
]
