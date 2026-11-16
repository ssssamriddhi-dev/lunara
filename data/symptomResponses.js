// Cards shown on Home when a symptom is logged.
// Four symptoms map onto Move categories that already have exercises.
// Everything else shares one neutral acknowledgement. No medical advice here.

export const SYMPTOM_MOVE = {
  cramps: {
    title: 'Cramps today?',
    body: 'There are a few gentle movements for the lower belly and back in Move.',
    cat: 'cramps',
  },
  bloating: {
    title: 'Feeling bloated?',
    body: 'Move has some easing, low-effort stretches for this.',
    cat: 'bloating',
  },
  backpain: {
    title: 'Back aching?',
    body: 'There are a few things in Move for softening the lower back.',
    cat: 'backpain',
  },
  lowenergy: {
    title: 'Running low?',
    body: 'Small movement, no pressure. Move has a few for days like this.',
    cat: 'lowenergy',
  },
};

export const SYMPTOM_GENERIC = {
  title: 'Noted.',
  body: 'Logging this is how Lunara learns your pattern. The more days you log, the more your Cycle tab can show you.',
};
