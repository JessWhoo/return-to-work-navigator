// Policy copy. Each section renders `paragraphs` in order, plus an optional
// `blocks` list for sections that need a step-by-step or bulleted shape
// ({ type: 'p', text } or { type: 'list', items }).
export const privacyPolicySections = [
  {
    title: 'Information we collect',
    paragraphs: [
      'Return to Work Navigator is provided by Back to Life, Back to Work for Cancer Survivors. This policy covers the Navigator website and mobile app, including its account, planning, community, and AI tools.',
      'When you create an account, we process your email address, account identifier, profile information, and sign-in information. Authentication is managed by Base44. We also process what you choose to submit: return-to-work plans, energy and mood logs, medical or workplace notes, accommodation requests, drafts, calendar events, resource feedback, and community content.',
      'If you use coaching, support, or resume tools, we process your booking details, contact information, messages, uploaded resume, and job description. Health information is optional everywhere. You can read the guides, generate an accommodation letter, and print the worksheets without creating an account at all.'
    ]
  },
  {
    title: 'How we use information',
    paragraphs: [
      'We use information to provide and save your tools and progress, generate the AI assistance you request, arrange coaching sessions, respond to support requests, send enabled reminders, maintain security, and understand how the app performs. Navigator does not sell or rent your personal information.',
      'We do not share your information with employers, human resources departments, health or disability insurers, or data brokers. Advertising measurement, described under Analytics and device storage, never receives your saved logs or notes.'
    ]
  },
  {
    title: 'How our AI tools work',
    paragraphs: [
      'Several Navigator tools use artificial intelligence (AI) to produce a reply, a draft, or an analysis. These are the AI Coach, the legal rights advisor, the accommodation and employer-email drafters, the conversation simulator, and the resume analyzer.'
    ],
    blocks: [
      { type: 'p', text: 'When you use one of these tools, we send the following to AI services through Base44, only when you ask the tool for something:' },
      {
        type: 'list',
        items: [
          'The text you type into the tool.',
          'The saved details that tool needs to answer, such as your journey stage, a meeting you prepared, or the resource you are reading.',
          'Any file the tool uses, such as a resume you uploaded for analysis.'
        ]
      },
      { type: 'p', text: 'Because of that, treat anything you type into an AI tool as something an outside provider may process. Prompts are not anonymous, so leave out details you would not want stored or reviewed. Health information is optional, and the guides, letter generator, and worksheets work without AI at all.' },
      { type: 'p', text: 'Uploaded resumes are stored privately: they are not at a public link, and only the app reads them. The resume analyzer sends the file to AI services when you ask it to analyze a resume.' },
      { type: 'p', text: 'AI providers may process information in countries other than your own, and we do not promise that every provider has identical retention or model-training practices.' }
    ]
  },
  {
    title: 'Quality review of AI Coach replies',
    paragraphs: [
      'To help the AI Coach give answers that are clear and easy to act on when you are under stress, copies of Coach replies, and the question each reply answered, are sent to Smarter Medical Care Inc, which checks them against its AWCL communication standard.',
      "Your name, email address and account details are removed before anything is sent. Smarter Medical Care uses this content only to review and improve the Coach's replies and to study, in combined form that does not identify anyone, what makes guidance easier to follow. It does not sell this content, use it to contact you, or share it with anyone else."
    ]
  },
  {
    title: 'Other service providers',
    paragraphs: [
      'Base44 provides hosting, account authentication, database storage, and app services. Coaching administrators receive booking information, and booking details may be added to the connected Google Calendar to arrange the session. Email and messaging providers process communications needed to deliver those services, and information you send by SMS is also processed by the messaging service and your carrier.',
      'External resource websites have their own privacy practices.'
    ]
  },
  {
    title: 'Community content',
    paragraphs: [
      'Community profiles, posts, questions, and reviews are shared according to the feature you use. A display name does not make the content itself anonymous: information you write can identify you. Administrators can access some community, feedback, and booking records for operation and moderation. Do not post sensitive information you want to keep private.'
    ]
  },
  {
    title: 'Analytics and device storage',
    paragraphs: [
      'Navigator uses Base44 analytics and Google Ads conversion measurement to understand visits and tool engagement. Events can include page paths, clicked control labels, viewed headings, scroll depth, interaction timing, and performance information. These services may process device, browser, network, cookie, or similar identifiers under their own policies.',
      'The app uses browser or device storage for sign-in, preferences, navigation state, cached content, and offline records or drafts. Some information may remain on your device after sign-out. Use device or browser settings to clear stored site data, especially on shared devices; clearing unsynced offline content can remove it permanently.'
    ]
  },
  {
    title: 'Security and retention',
    paragraphs: [
      'Navigator uses HTTPS connections, platform authentication, and database access controls. Access depends on the feature and record type: records you save are tied to your account, and other patients and visitors cannot open them. No internet service or device storage is completely secure; Navigator is not an official medical-record system or a replacement for professional medical or legal advice.',
      'Saved information remains available for the features you use until it is deleted or a deletion request is handled. Separate files, AI conversations, provider logs, and backup copies may follow separate retention processes. This policy does not promise immediate removal from every provider or backup.'
    ]
  },
  {
    title: 'Deleting your data',
    blocks: [
      { type: 'p', text: 'You can delete your information in two ways, and it helps to know which one you need before you start.' },
      { type: 'p', text: '1. Records saved inside the app. The deletion control in My Profile removes the records saved for your account, including:' },
      {
        type: 'list',
        items: [
          'Checklist progress, energy, mood, and stress logs, bookmarks, and ratings',
          'Journal, medical, and workplace notes',
          'Saved drafts, meeting prep, and calendar events',
          'Community profiles, posts, replies, and direct messages',
          'Coaching bookings, feedback, and reviews'
        ]
      },
      { type: 'p', text: 'You can also delete these one at a time inside each tool.' },
      { type: 'p', text: '2. Your account and everything else. The Profile control does not remove your sign-in account, files you uploaded (such as a resume), separately stored AI Coach conversations, or backup copies. For a complete account and data deletion request, use the Contact page.' },
      { type: 'p', text: 'Tell us which account and which information you mean, but never send a password or unnecessary medical details. We may need to verify your identity before handling a request, and privacy rights depend on where you live.' },
      { type: 'p', text: 'You can export your saved logs from My Profile at any time to share with your care team. Deleting a saved record does not delete a file you uploaded, so mention any uploads you want removed in your request.' }
    ]
  },
  {
    title: 'Text messaging',
    paragraphs: ['Return Collective does not share mobile numbers, text-messaging opt-in data, or consent with third parties or affiliates for marketing or promotional purposes. Messaging service providers may process these details to deliver messages. Reply STOP to opt out of customer-care texts, or HELP for assistance; message and data rates may apply.']
  },
  {
    title: 'Policy updates and contact',
    paragraphs: ['We may update this policy when the app or its data practices change. The date above identifies the latest revision. For privacy questions or requests, use the Contact page linked below.']
  }
];