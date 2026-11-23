# 🌿 Mind Safe Speak Free

> **Speak freely. Stay anonymous. Be heard.**  
> An anonymous, student-focused mental wellness and peer-support sanctuary designed with warmth, empathy, and safety.

---

## 🧸 Brand & Visual Identity

- **Mascot**: **Mellow**, a warm-hearted otter who floats peacefully through life's currents. Mellow serves as the emotional guide with custom SVG states: *Happy*, *Listening*, *Calm*, *Caring*, *Breathing*, and *Crisis* (reassuring and calm).
- **Animal Companions**:
  - **Mellow the Otter** (Gentle, patient, soothing presence)
  - **Pip the Bunny** (Quiet listener, soft comfort, zero pressure)
  - **Ollie the Elephant** (Grounded anchor, holds heavy thoughts)
- **Aesthetic**: Warm cream backgrounds, soft pastel tones (sage, ocean, peach, lavender), rounded cards (`rounded-3xl` / `rounded-4xl`), gentle gradients, organic SVGs, and friendly typography (Plus Jakarta Sans & Quicksand).

---

## 🚀 Key Features

### 1. 🌌 5-Step Onboarding Flow
- **Screen 1 (Midnight-Blue Sanctuary)**: Dark night sky, glowing moon, stars, Mellow mascot, college email input, and privacy reassurance.
- **Screen 2 (Simulated Verification)**: 6-digit verification code input with auto-advance, cooldown timer, resend button, and honest prototype disclosure (*demo code `734912`*).
- **Screen 3 (Companion Selection)**: Choose between Mellow (Otter), Pip (Bunny), and Ollie (Elephant) with personality descriptions.
- **Screen 4 (Anonymous Identity)**: Nature-inspired anonymous alias generator (`QuietRiver42`, `SoftCloud17`, `GentleOwl08`, `BlueFern21`, `CalmPebble36`) with one-click re-roll.
- **Screen 5 (Welcome Celebration)**: Warm greeting with the chosen companion and entry into the sanctuary.

### 2. 🏡 Warm Pastel Dashboard
- Mellow greeting banner with active companion and anonymous alias.
- **Mood Check-in**: *"How are you feeling today?"* with 4 options (Calm 🌿, Okay ⛅, Low 🌧️, Overwhelmed 🌊), gentle non-judgmental validation from Mellow, optional reflection note, and local storage persistence.
- **Quick Pathways**: Fast shortcuts to Talk to Mellow, Private Journal, and Breathing Exercises.
- **Emergency Button**: Highly prominent 24/7 crisis access on every screen.

### 3. 🌊 4 Immersive Thematic Community Rooms
Each room features custom lightweight SVG & CSS atmospheres:
1. **Calm Waves** (`calm-waves`): Soft sky, gentle clouds, pastel sun, layered ocean waves. *For racing thoughts and worry.*
2. **Study Lamp** (`study-lamp`): Warm peach/amber gradient, night window with stars, desk lamp glow, and cozy book silhouettes. *For exams, deadlines, and academic pressure.*
3. **Campfire Night** (`campfire-night`): Dark midnight-blue sky, stars, mountain silhouettes, and glowing animated campfire. *For feeling alone or disconnected.*
4. **Quiet Forest** (`quiet-forest`): Light green gradient sky, layered pine trees, and floating leaf particles. *For when you are completely drained.*
- **Interactive Chat Features**:
  - Mix of light and dark message bubbles, anonymous handles, and companion avatars.
  - Realistic and empathetic student conversations (no repetitive dummy text).
  - Instant message sending with local persistence.
  - Simulated typing indicator.
  - **In-Room Moderation UI**: Report button on peer messages opening a reporting modal with reason selection and simulated moderation notice.

### 4. 🤖 AI Companion ("Talk to Mellow")
- Clearly identifies as an AI wellness guide (not a therapist or medical provider).
- Pre-configured empathetic contextual responses covering overwhelm, loneliness, exams, sleep, numbness, and breathing.
- Suggested conversation starters.
- **🚨 Fixed-Rule Crisis Safety Flow**: Automatically detects crisis-related phrases (e.g. self-harm, suicide, hopelessness) and immediately interrupts normal chat to display a supportive crisis modal with direct phone links to verified Indian helplines.

### 5. 📖 Private Journal ("Talk to Yourself")
- Private notebook interface for unedited emotional reflection.
- 6 Guided prompts (e.g. *"What has been weighing on me today?"*, *"What made me feel safe today?"*).
- Mood tagging and date stamps.
- Full entry management: Write, Search, Filter by mood, Edit, and Delete with confirmation.
- **Privacy Notice**: Transparent disclosure that entries are saved locally in the browser and never transmitted over the network or sent to AI.

### 6. 🌬️ Breathing & Calming Activities
- **Box Breathing**: Animated expanding and contracting circle with 4s Inhale, 4s Hold, 4s Exhale, 2s Hold, phase timer, cycle counter, and Play/Pause/Reset controls.
- **5-4-3-2-1 Sensory Grounding**: Step-by-step interactive tool guiding students through 5 things they see, 4 they feel, 3 they hear, 2 they smell, and 1 they taste.
- **Gratitude Reflection & Stretches**: 3 gratitude text inputs + 4 gentle seated desk stretches for college study fatigue.

### 7. 📚 Mental Wellness Resources
- Categorized articles: *Academic Stress*, *Anxiety & Grounding*, *Loneliness*, *Sleep & Rest*, *Emotional Wellbeing*, and *Seeking Professional Support*.
- Actionable micro-practices and non-medical educational disclaimers.

### 8. 🆘 Dedicated Emergency Support Page & Global Modal
- Accessible from the top navbar, mobile navigation, dashboard, rooms, and AI page.
- Direct 1-click calls to verified 24/7 public helplines in India:
  - **Tele-MANAS**: `14416` (National Tele-Mental Health Programme)
  - **KIRAN**: `1800-599-0019` (Govt Mental Health Helpline)
  - **Vandrevala Foundation**: `9999 666 555`
  - **NIMHANS Psychosocial Support**: `080-46110007`
  - **National Emergency Response**: `112`
- Copyable SMS/text templates for reaching out to friends, family, or campus mentors.

### 9. ⚙️ Profile & Settings
- View and regenerate anonymous alias.
- Switch active animal companion guide.
- Review recent mood check-in history.
- Community guidelines & safety pledge modal.
- Clear local prototype data and simulated sign-out.

---

## 🛠️ Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS + Custom Soft Pastels & Keyframe Animations
- **Icons**: Lucide React
- **Routing**: React Router DOM (v6)
- **State & Storage**: React Context + LocalStorage Synchronization (`mindsafe_speakfree_v1`)

---

## 💻 Running the Application Locally

```bash
# 1. Install dependencies (already installed in workspace)
npm install

# 2. Start development server
npm run dev

# 3. Build production bundle
npm run build
```

Open your browser at `http://localhost:3000` (or the port provided by Vite).

---

## 🔒 Privacy & Safety Disclaimer

*Mind Safe Speak Free is an educational frontend prototype. It simulates an anonymous student mental wellness sanctuary. The application does not collect real student records, does not send emails, and does not provide clinical diagnosis or emergency medical dispatch. Real public crisis helplines are provided for informational and emergency safety.*
