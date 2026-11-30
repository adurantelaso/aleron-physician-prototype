// Aleron's three policies a physician agrees to before she opens a chart, each with the one
// line that says what it covers. Agreeing records the version and the time.
export const POLICY_VERSION = '2026.1';

export const POLICIES = Object.freeze([
  {
    key: 'privacy',
    name: 'Privacy',
    covers: 'How members’ health information is used, shared and kept.',
    text: [
      'You use a member’s health information only to care for that member and to run Aleron’s care of them.',
      'You open a chart only for a member you are caring for, and every chart you open is recorded.',
      'You share health information outside Aleron only with the member’s consent, or where the law requires it.',
      'Members may see, copy and ask to correct their own records, and you help when they ask.',
      'Records are kept for as long as medical records law requires, and then destroyed.',
      'If you believe health information has reached the wrong person, you tell Aleron the same day.'
    ]
  },
  {
    key: 'security',
    name: 'Security',
    covers: 'How you keep your sign-in and the records you open safe.',
    text: [
      'Your sign-in is yours alone and is never shared, including with a colleague or an assistant.',
      'You sign in with a second step every time.',
      'You lock the workspace when you step away; it also locks itself after 15 minutes without activity.',
      'You open charts only on a device with a screen lock and current software.',
      'You do not copy health information to personal email, messages or storage.',
      'If you lose a device or suspect someone else has used your sign-in, you tell Aleron at once so it can be closed.'
    ]
  },
  {
    key: 'recording',
    name: 'Recording of visits',
    covers: 'When a visit is recorded, who agrees to it, and how long the recording is kept.',
    text: [
      'A visit is recorded only when the member has agreed to it, and the member may stop the recording at any point.',
      'The recording is used to write the visit’s transcript and to draft its note, which you review and sign.',
      'The transcript is kept in the member’s chart with the visit; the audio is deleted 30 days after the visit.',
      'You tell the member at the start of the visit that it is being recorded.',
      'You do not record a visit on any device of your own.',
      'Members may ask for the transcript of any visit they were in.'
    ]
  }
]);
