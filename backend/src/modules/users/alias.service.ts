const ADJECTIVES = [
  'Gentle', 'Quiet', 'Calm', 'Warm', 'Soft', 'Peaceful', 'Serene', 'Kind',
  'Cozy', 'Friendly', 'Mellow', 'Tranquil', 'Silent', 'Golden', 'Silver',
  'Curious', 'Patient', 'Mindful', 'Hopeful', 'Brave', 'Dreamy', 'Starry'
];

const NOUNS = [
  'Otter', 'Bunny', 'Elephant', 'Fox', 'Bear', 'Penguin', 'Panda', 'Whale',
  'Capybara', 'Deer', 'Hedgehog', 'Sparrow', 'River', 'Willow', 'Cloud',
  'Starlight', 'Breeze', 'Meadow', 'Leaf', 'Lantern', 'Clover', 'Pebble'
];

export class AliasService {
  public static generate(): string {
    const adj = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
    const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
    const num = Math.floor(100 + Math.random() * 900);
    return `${adj} ${noun} ${num}`;
  }
}
