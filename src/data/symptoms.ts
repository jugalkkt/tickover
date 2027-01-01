export type Advice = 'stop' | 'soon' | 'fine';
export const adviceLabels: Record<Advice, string> = { stop: 'Stop driving', soon: 'Book it in soon', fine: 'Nothing to worry about' };
export interface Symptom { id: string; sound: string; title: string; causes: string[]; advice: Advice; action: string; book?: 'check' | 'diagnostics' }

export const symptoms: Symptom[] = [
  { id: 'grinding', sound: 'Grrrrk', title: 'Grinding when you brake', advice: 'stop', causes: ['Brake pads worn down to the metal', 'A damaged brake disc'], action: 'Park somewhere safe and leave it there. Stopping distances can be much longer. Call for recovery.' },
  { id: 'squeal', sound: 'Eeeeek', title: 'Squealing when you brake', advice: 'soon', book: 'check', causes: ['Pads close to their limit', 'Dust or glaze on the pads'], action: 'Have the brakes checked this week. If it turns to grinding, or the pedal feels soft, stop driving.' },
  { id: 'clunk', sound: 'Clunk', title: 'A clunk over speed bumps', advice: 'soon', book: 'check', causes: ['A worn suspension joint or bush', 'A broken spring'], action: 'Take it gently and book a check. Stop driving if the steering feels loose, you hear scraping as you turn, or the car sits low on one side.' },
  { id: 'red-light', sound: 'Ping!', title: 'A red warning light', advice: 'stop', causes: ['Low oil pressure', 'Brake fault', 'Battery not charging'], action: 'Pull over when it is safe, switch off the engine and check the handbook. Call for recovery if it stays on.' },
  { id: 'amber-light', sound: 'Blink', title: 'An amber warning light', advice: 'soon', book: 'diagnostics', causes: ['An engine or emissions fault', 'Low tyre pressure', 'A tired sensor'], action: 'Check your tyres, then book a warning light check. If an engine light is flashing, stop driving.' },
  { id: 'burning', sound: 'Pffff', title: 'A burning smell', advice: 'stop', causes: ['Oil leaking onto hot metal', 'An electrical fault', 'A sticking brake'], action: 'Stop, switch off and get everyone out. If you see smoke or flames, move well away and call 999.' },
  { id: 'overheating', sound: 'Hisssss', title: 'Steam, or the needle in the red', advice: 'stop', causes: ['A coolant leak', 'A failed water pump or fan'], action: 'Pull over and switch off. Never open the coolant cap while the engine is hot. Call for recovery.' },
  { id: 'roar', sound: 'Brrrrap', title: 'Suddenly much louder', advice: 'soon', book: 'check', causes: ['A hole in the exhaust', 'A loose exhaust joint'], action: 'Book it in this week. If you can smell fumes inside the car, stop driving and get some fresh air.' },
  { id: 'drip', sound: 'Drip', title: 'Clear water under the car', advice: 'fine', causes: ['Your air con is doing its job on a warm day'], action: 'Just water is normal. If the drip is coloured, oily or sweet-smelling, leave the car parked and call us.' },
];
