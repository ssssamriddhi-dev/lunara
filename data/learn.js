export const CATEGORIES = [
  { id: 'cycle', title: 'Your cycle', blurb: 'What actually happens, and why', accent: 'orchid' },
  { id: 'normal', title: "What's normal?", blurb: 'The wide range of ordinary', accent: 'blush' },
  ];

export const ARTICLES = [
  {
    id: 'phases', icon: '◍', summary: 'Menstrual, follicular, ovulation, luteal — what each does',
    cat: 'cycle',
    title: 'The four phases',
    read: '4 min',
    body: [
      { t: 'p', v: 'A menstrual cycle is counted from the first day of one period to the day before the next. It runs in four phases, driven by shifting hormones.' },
      { t: 'h', v: 'Menstrual phase' },
      { t: 'p', v: 'Day one onwards, typically three to seven days. The uterine lining sheds because no pregnancy occurred. Oestrogen and progesterone are at their lowest, which is part of why energy often dips.' },
      { t: 'h', v: 'Follicular phase' },
      { t: 'p', v: 'Overlaps with your period and continues after. The ovaries prepare follicles, each holding an egg. Oestrogen rises. Many people notice energy and mood lifting through this phase.' },
      { t: 'h', v: 'Ovulation' },
      { t: 'p', v: 'One follicle releases an egg, usually around 12 to 16 days before the next period starts. The egg survives about 24 hours. Cervical mucus often becomes clearer and stretchier around this time.' },
      { t: 'h', v: 'Luteal phase' },
      { t: 'p', v: 'After ovulation. The empty follicle produces progesterone, thickening the lining. If no pregnancy occurs, hormones drop and the cycle restarts. PMS symptoms, if you get them, usually appear here.' },
      { t: 'note', v: 'Sources: ACOG, NHS, Mayo Clinic' },
    ],
  },
  {
    id: 'ovulation', icon: '✦', summary: 'Why it moves, and what actually detects it',
    cat: 'cycle',
    title: 'What is ovulation?',
    read: '2 min',
    body: [
      { t: 'p', v: 'Ovulation is the release of a mature egg from an ovary. It happens roughly once per cycle.' },
      { t: 'h', v: 'Timing' },
      { t: 'p', v: 'The gap between ovulation and your next period is fairly consistent, usually about 14 days. The gap between your period and ovulation varies much more. This is why the phase before ovulation is where most cycle variation comes from.' },
      { t: 'h', v: 'Signs some people notice' },
      { t: 'list', v: [
        'Clear, stretchy cervical mucus',
        'A slight rise in resting body temperature afterwards',
        'Mild one-sided pain, sometimes called mittelschmerz',
        'Changes in libido',
      ]},
      { t: 'warn', v: 'Calendar predictions estimate ovulation from past cycle lengths. They cannot detect it. Lunara says "estimated ovulation" for that reason, and should not be used to prevent or achieve pregnancy.' },
      { t: 'note', v: 'Sources: ACOG, Mayo Clinic' },
    ],
  },
  {
    id: 'why-vary', icon: '∿', summary: 'Stress, sleep, illness and the other culprits',
    cat: 'cycle',
    title: 'Why cycles vary',
    read: '2 min',
    body: [
      { t: 'p', v: 'Variation between cycles is normal. A cycle that is 28 days one month and 32 the next is not a problem in itself.' },
      { t: 'h', v: 'Common influences' },
      { t: 'list', v: [
        'Stress, and significant life changes',
        'Sleep disruption, including shift work and travel across time zones',
        'Illness',
        'Substantial weight change',
        'Intense exercise or heavy training loads',
        'Starting, stopping or changing hormonal contraception',
        'Perimenopause',
        'Thyroid conditions and other medical causes',
      ]},
      { t: 'p', v: 'Cycles are often most irregular in the first years after periods begin and in the years before menopause.' },
      { t: 'note', v: 'Sources: NHS, ACOG' },
    ],
  },
];

ARTICLES.push(
  {
    id: 'normal-cycle', icon: '◷', summary: 'The 28-day cycle is an average, not a standard',
    cat: 'normal',
    title: 'Normal cycle and period length',
    read: '2 min',
    body: [
      { t: 'p', v: 'The "28 day cycle" is an average, not a standard. Most people do not have one.' },
      { t: 'h', v: 'Typical ranges' },
      { t: 'list', v: [
        'Cycle length: 21 to 35 days in adults',
        'Cycle length: 21 to 45 days in the years just after periods begin',
        'Period length: 2 to 7 days',
        'Total blood loss: usually 30 to 80ml across the whole period',
      ]},
      { t: 'p', v: 'What matters more than hitting an average is knowing your own pattern, and noticing when it changes and stays changed.' },
      { t: 'note', v: 'Sources: ACOG, NHS' },
    ],
  },
  {
    id: 'blood', icon: '◉', summary: 'Brown blood, clots, and what is ordinary',
    cat: 'normal',
    title: 'Blood colour and clots',
    read: '2 min',
    body: [
      { t: 'h', v: 'Colour' },
      { t: 'p', v: 'Period blood ranges from bright red to dark brown. Darker blood is usually older blood that took longer to leave the body, which is why periods often start or end brown. This is ordinary.' },
      { t: 'h', v: 'Clots' },
      { t: 'p', v: 'Small clots, roughly up to the size of a 10p coin, are common on heavier days. Clots larger than that, appearing regularly, are worth mentioning to a doctor.' },
      { t: 'h', v: 'Worth getting checked' },
      { t: 'list', v: [
        'Grey discharge, or a strong unusual smell, which can suggest infection',
        'Consistently large clots',
        'Bleeding heavy enough to disrupt daily life',
      ]},
      { t: 'note', v: 'Sources: NHS, Mayo Clinic' },
    ],
  },
  {
    id: 'pms', icon: '☾', summary: 'The symptoms, and where PMDD is different',
    cat: 'normal',
    title: 'PMS and mood changes',
    read: '3 min',
    body: [
      { t: 'p', v: 'Premenstrual syndrome describes symptoms in the days before a period, easing once it starts. Most people who menstruate experience some form of it.' },
      { t: 'h', v: 'Common experiences' },
      { t: 'list', v: [
        'Mood shifts, irritability, tearfulness, anxiety',
        'Tiredness and trouble sleeping',
        'Bloating, breast tenderness, headaches',
        'Appetite changes and cravings',
        'Difficulty concentrating',
      ]},
      { t: 'h', v: 'When it is more than PMS' },
      { t: 'p', v: 'PMDD, premenstrual dysphoric disorder, is a severe form. It can involve significant depression, anxiety or anger that seriously affects daily life, relationships or work. It is a recognised condition with real treatments.' },
      { t: 'p', v: 'If your premenstrual mood changes feel unmanageable, that is worth raising with a doctor. Tracking symptoms across two or three cycles gives them something concrete to work from.' },
      { t: 'note', v: 'Sources: ACOG, NHS, Mayo Clinic' },
    ],
  },
  );

CATEGORIES.push(
  );

ARTICLES.push(
  );

CATEGORIES.push(
  );

ARTICLES.push(
  );

ARTICLES.push(
  );

ARTICLES.push(
{
    id: 'hormones', icon: '≋', summary: 'Oestrogen, progesterone, FSH and LH',
    cat: 'cycle',
    title: 'The four hormones that run your cycle',
    read: '3 min',
    body: [
      { t: 'p', v: 'Four hormones do most of the work. Knowing what each one does makes the rest of your cycle far easier to interpret.' },
      { t: 'h', v: 'Oestrogen' },
      { t: 'p', v: 'Rises through the first half, thickening the uterine lining. Associated with rising energy, clearer skin and better mood for many people. Peaks just before ovulation, then drops sharply.' },
      { t: 'h', v: 'Progesterone' },
      { t: 'p', v: 'Rises after ovulation, maintaining the lining. Has a mildly sedating effect, which is part of why the luteal phase can feel slower. Falls sharply if no pregnancy occurs, triggering your period.' },
      { t: 'h', v: 'FSH' },
      { t: 'p', v: 'Follicle stimulating hormone. Prompts follicles in the ovary to develop at the start of each cycle.' },
      { t: 'h', v: 'LH' },
      { t: 'p', v: 'Luteinising hormone. Surges sharply to trigger ovulation. This is the surge that ovulation predictor kits detect.' },
      { t: 'h', v: 'Why this matters' },
      { t: 'p', v: 'Most of what people experience as unpredictable moods or energy across a month tracks these four curves. It is not imagined and it is not weakness.' },
      { t: 'note', v: 'Sources: ACOG, NHS, Mayo Clinic' },
    ],
  },
);
