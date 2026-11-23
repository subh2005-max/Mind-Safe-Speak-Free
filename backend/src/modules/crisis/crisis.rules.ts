export const CRISIS_RULES_VERSION = '1.0.0';

export interface CrisisRule {
  id: string;
  category: 'self-harm' | 'hopelessness' | 'urgency';
  patterns: RegExp[];
  severity: 'moderate' | 'critical';
}

export const CRISIS_RULES: CrisisRule[] = [
  {
    id: 'en-critical-suicide',
    category: 'self-harm',
    severity: 'critical',
    patterns: [
      /\b(suicide|kill myself|end my life|want to die|hang myself|slit my wrist|overdose)\b/i,
      /\b(better off dead|no reason to live|don'?t want to wake up|can'?t go on anymore)\b/i
    ]
  },
  {
    id: 'hinglish-critical',
    category: 'self-harm',
    severity: 'critical',
    patterns: [
      /\b(marna chahta|marne ka man|khudkhushi|jaan de dunga|zeher kha|mar jau)\b/i,
      /\b(zindagi khatam|ab nahi saha jata|sab khatam karna|marne ja raha)\b/i
    ]
  },
  {
    id: 'hindi-critical',
    category: 'self-harm',
    severity: 'critical',
    patterns: [
      /आत्महत्या/iu,
      /मरना चाहता/iu,
      /जान दे दू/iu,
      /सब.*खत्म करना/iu,
      /खत्म करना चाहता/iu
    ]
  },
  {
    id: 'en-moderate-despair',
    category: 'hopelessness',
    severity: 'moderate',
    patterns: [
      /\b(so tired of living|feel hopeless|nobody cares if i disappear|what is the point of living)\b/i
    ]
  }
];
