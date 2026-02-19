// All plan content in one place for easy editing

export const PHASES = [
  {
    id: 'phase1',
    label: 'First 48hrs',
    title: 'Immediate Steps',
    color: '#c53030',
    sections: [
      {
        title: '1. At the Hospital',
        description: 'When the time comes, there is no rush. You can stay with Mum for as long as you need. The hospital will not hurry you.',
        tasks: [
          { id: 't01', title: 'Hospital formally verifies the death', detail: "A doctor at Hillingdon will confirm and note the time. You don't need to do anything for this." },
          { id: 't02', title: "Collect Mum's personal belongings from ICU", detail: 'Jewellery, phone, clothing, cards. The ward will have these bagged.' },
          { id: 't03', title: 'Ask about the Medical Certificate of Cause of Death (MCCD)', detail: 'The attending doctor issues this. You need it to register the death. Given the post-procedure complications, ask directly: "Will this be referred to the coroner?" This is normal and doesn\'t imply blame, but may delay the certificate.' },
          { id: 't04', title: 'Ask about a post-mortem', detail: 'If the coroner is involved, they may request one. You have the right to be told and to ask questions.' },
          { id: 't61', title: 'Contact: NHS Hillingdon Bereavement Team', detail: "The Bereavement Team at Hillingdon Hospital can help with paperwork, collecting belongings, and coordinating with the Medical Examiner's Office and coroner. They are your main point of contact at the hospital going forward.", owner: 'dad' },
        ],
        infoBox: {
          type: 'important',
          heading: 'Coroner Referral — What to Expect',
          text: "Because Mum's death followed a medical procedure (colonoscopy → perforation → sepsis), the hospital may be required to refer to the coroner. This is standard UK practice. It does not mean anyone is being investigated. However, the coroner controls the timeline for releasing the body and issuing paperwork. The hospital bereavement office will explain. This is also relevant to the negligence questions you and Dad have — the coroner's findings could be important later."
        }
      },
      {
        title: "Medical Examiner's Office Update",
        description: "Sarah from the Medical Examiner's Office at Hillingdon Hospital has been in touch. Here's where things stand:",
        tasks: [
          { id: 't60', title: 'Medical Examiner review in progress', detail: "An independent doctor is scrutinising Mum's medical notes. After their review, there are two possible paths: a) an inquest, or b) an investigation. The Coroner will then make the decision about the way forward. This is standard procedure — it does not mean anything has gone wrong, it's part of the process when death follows a medical procedure." },
        ]
      },
      {
        title: '2. Telling People',
        description: "There's no right order. Do whatever feels manageable. It helps to nominate one person per \"circle\" to pass the word on.",
        tasks: [
          { id: 't05', title: 'Immediate family (already aware)', detail: 'Jade, Harry, Alexa, Rich — confirm when the time comes.', owner: 'dave' },
          { id: 't06', title: 'Extended family', detail: 'Aunts, uncles, cousins. Dad will know who needs a personal call vs. hearing through family.', owner: 'dad' },
          { id: 't07', title: "Mum's close friends and neighbours", detail: 'Blaydon Close neighbours, close friends. A short call or card.', owner: 'dad-richard' },
          { id: 't08', title: "Mum's GP surgery", detail: "Ring the surgery. They'll update records and stop future appointment letters.", owner: 'anyone' },
          { id: 't09', title: "Dave's work contacts", detail: 'Tim at Zopa (already aware). CFOVUE team (already informed). No rush.', owner: 'dave' },
        ]
      },
      {
        title: '3. Choosing a Funeral Director',
        description: "This is the single most important early decision. A good funeral director takes an enormous amount off your plate — collection from hospital, paperwork, guiding options, managing the service. Engage one in the first day or two.",
        tasks: [
          { id: 't10', title: 'Funeral director: W Sherry & Sons \u2713', detail: 'W Sherry & Sons — wsherryandsons.co.uk — Contact: Ann Tunstall. Deposit of \u00a33,255 paid. Balance of \u00a32,261 due within 21 days after the funeral.', owner: 'dave-dad' },
          { id: 't11', title: 'Cremation at Breakspear Crematorium \u2713', detail: 'Breakspear Crematorium, Breakspear Road, Ruislip. Booked through W Sherry & Sons. Crematorium fee: \u00a3994 (included in funeral director total).' },
          { id: 't12', title: 'Funeral director collects Mum from Hillingdon', detail: "They coordinate directly with the hospital mortuary. You don't need to be present." },
        ],
        infoBox: {
          type: 'tip',
          heading: 'Funeral Costs — UK, 2026',
          text: "A typical UK funeral costs approximately £4,000–£6,000+. Cremation is usually less than burial. The director's fee covers services, coffin, transport, ceremony. On top: \"disbursements\" — crematorium/burial fees, minister/celebrant, flowers, death certificates. Ask for an itemised quote. Check first if Mum had a pre-paid funeral plan or life insurance."
        }
      }
    ]
  },
  {
    id: 'phase2',
    label: 'Week 1',
    title: 'Registration, Paperwork & Funeral Planning',
    color: '#d69e2e',
    sections: [
      {
        title: '4. Register the Death',
        description: 'In England, a death must be registered within 5 days (unless referred to the coroner, which pauses the clock). Registration at the register office for the area where the death occurred.',
        tasks: [
          { id: 't13', title: 'Book appointment at Uxbridge Register Office', detail: 'London Borough of Hillingdon. Book online at hillingdon.gov.uk or call. Dad should attend as next of kin.', owner: 'dad' },
          { id: 't14', title: 'Bring the MCCD from the hospital', detail: "Also bring: birth certificate, marriage certificate, NHS card, full name, DOB, address, occupation (including Dad's — they ask for married women)." },
          { id: 't15', title: 'Order 8–10 certified copies of the death certificate', detail: '~£11 each. Every bank, insurer, pension provider, solicitor wants an original. Much cheaper to order all now.' },
          { id: 't16', title: 'Use the "Tell Us Once" service', detail: 'FREE government service — reports death to HMRC, DWP, DVLA, passport office, council, electoral roll in one go. The registrar gives you a reference. Do this.' },
        ],
        infoBox: {
          type: 'info',
          heading: 'What is "Tell Us Once"?',
          text: 'A free government service notifying: DWP (state pension, benefits), HMRC, council (council tax, electoral roll), DVLA (driving licence), passport office, local council services. Online or phone, within 28 days of registration.'
        },
        infoBoxes: [
          {
            type: 'info',
            heading: 'What the Registrar Will Prepare',
            text: "The registrar will give you: 1) A certificate for burial and cremation (the 'green form') — the funeral director needs this before the funeral can go ahead. If the coroner is involved, they issue an 'order for burial' or 'certificate for cremation' instead. 2) A certificate of registration of death — for social security purposes, take this to the Benefits Agency with any pension or payment books. 3) The death certificate — if referred to the coroner, this won't be issued until after the inquest or investigation is completed. 4) The 'Tell Us Once' reference number to notify government departments."
          },
          {
            type: 'warning',
            heading: 'Who Can Register the Death?',
            text: "Only certain people can register a death: a relative of the deceased, a person present at the death, the occupier of the place of death (or bereavement office staff), the person arranging the funeral (but not the funeral director), or the executor of the will. Dad is the right person as next of kin."
          }
        ]
      },
      {
        title: '5. Planning the Funeral',
        description: 'Your funeral director walks you through all of this:',
        tasks: [
          { id: 't17', title: 'Date and time', detail: 'Typically 2–3 weeks after death. Longer if coroner involved. Funeral director checks availability.' },
          { id: 't18', title: 'Location and type of service', detail: 'Church? Crematorium chapel? Humanist/non-religious? Did Mum have a faith or preference?' },
          { id: 't19', title: 'Celebrant: Stephanie \u2713', detail: "Stephanie is confirmed as celebrant (\u00a3300, paid separately). She did Rich's father-in-law's funeral so knows the family. She will meet with us to learn about Mum and write a personalised service." },
          { id: 't20', title: 'Music, readings, and tributes', detail: "Mum's favourite songs, poems, who might speak. Even a short, simple service can be beautiful." },
          { id: 't21', title: 'Flowers, donations, or both', detail: '"Family flowers only, donations to [charity]" is very common.' },
          { id: 't22', title: 'Wake / reception', detail: 'Pub, restaurant, village hall, or the house? Think about numbers and what feels right.' },
          { id: 't23', title: 'Coffin selection', detail: 'Funeral director shows options. Not obligated to buy from them.' },
          { id: 't24', title: 'Obituary / death notice', detail: 'Local paper, national, online. Include funeral details and whether open or family only.' },
          { id: 't66', title: 'Book wake at Uxbridge Golf Club', detail: "Get a quote from Uxbridge Golf Club for the wake. Need to confirm: headcount, menu (finger buffet vs sit-down), drinks arrangement. Budget roughly \u00a315\u2013\u00a330 per head for buffet plus a drinks tab. Contact their functions/events team for availability and pricing.", owner: 'dave' },
        ],
        infoBox: {
          type: 'info',
          heading: 'Funeral Costs \u2014 Confirmed with W Sherry & Sons',
          text: "Total: \u00a35,516 (excluding wake and celebrant). Deposit paid: \u00a33,255. Balance due within 21 days after the funeral. Breakdown: Funeral director fee \u00a31,630, Collection \u00a3300, Washed & checked \u00a3400, Embalming \u00a3175, Limousine 1 (6 seats) \u00a3995, Limousine 2 \u00a3295, Coffin \u2014 Rochester (JC Atkinson) \u00a3520, Crematorium \u2014 Breakspear \u00a3994. Celebrant (Stephanie) is separate at \u00a3300 \u2014 she did Rich's father-in-law's funeral. Wake at Uxbridge Golf Club is TBC on top, depending on numbers and menu (budget roughly \u00a315\u2013\u00a330 per head for buffet plus drinks)."
        }
      },
      {
        title: '6. Immediate Financial Steps',
        tasks: [
          { id: 't25', title: 'Check for life insurance or pre-paid funeral plan', detail: 'Look through paperwork at home. Some pay out quickly and cover funeral costs.', owner: 'dad' },
          { id: 't26', title: "Locate Mum's will", detail: 'At home? With a solicitor? In a safe? If no will (intestacy), most goes to Dad as spouse under UK law.', owner: 'dad-dave' },
          { id: 't27', title: "Don't cancel bank accounts yet", detail: "Notify the bank (they freeze the account), but don't close until probate is sorted. Joint accounts usually continue." },
          { id: 't62', title: 'Check the house title — joint tenants or tenants in common?', detail: "Search the Land Registry at gov.uk (costs £3). If it's 'joint tenants', the house passes to Dad automatically — no probate needed. If 'tenants in common', Mum's share goes through probate. This is the one that catches people out.", owner: 'dave' },
          { id: 't63', title: "Call Mum's banks — do we need probate?", detail: "Ring each bank where Mum had an account in her sole name. Ask: 'Do I need a Grant of Probate to access this account?' Most banks release small balances (under £5k–£15k) without probate. Joint accounts with Dad continue automatically — just notify the bank to update records.", owner: 'dave-dad' },
          { id: 't64', title: 'Probate may not be needed', detail: "If everything was jointly held with Dad (joint bank accounts, house as joint tenants, no big savings in Mum's sole name), probate probably isn't needed — the banks and Land Registry check will confirm this. If probate IS needed, it's not urgent — focus on the funeral first." },
          { id: 't65', title: "Find out what happens to Mum's pension", detail: "Key questions to ask: Does Mum's state pension stop completely, or does Dad inherit any of it? (Married partners can often inherit some of each other's state pension — call the Pension Service on 0800 731 0469 to check.) If Mum had a private or workplace pension, contact the provider and ask: is there a survivor's pension for Dad? Is there a lump sum death benefit? Some schemes pay a percentage of Mum's pension to a surviving spouse for the rest of their life. Get the details from every pension provider — don't assume it just stops.", owner: 'dave-dad' },
        ]
      }
    ]
  },
  {
    id: 'phase3',
    label: 'Weeks 2–4',
    title: 'Admin, Accounts & Notifications',
    color: '#2b6cb0',
    sections: [
      {
        title: '7. Financial Accounts & Pensions',
        description: 'Work through steadily. Many items by phone or online with a death certificate.',
        tasks: [
          { id: 't28', title: "Mum's sole bank accounts", detail: 'Notify each bank/building society. They freeze the account. Funds released after probate.' },
          { id: 't29', title: 'Joint bank accounts with Dad', detail: "Usually continue in Dad's sole name. Notify the bank to update records." },
          { id: 't30', title: 'State pension', detail: '"Tell Us Once" should handle. Dad may inherit some — check gov.uk or Pension Service (0800 731 0469).' },
          { id: 't31', title: 'Private/workplace pensions', detail: 'Contact providers with death certificate. Some pay a lump sum or survivor\'s pension.' },
          { id: 't32', title: 'Premium Bonds (NS&I)', detail: 'Stay in the draw for 12 months. Contact NS&I to register the death.' },
          { id: 't33', title: 'Investments, stocks, shares', detail: 'ISAs, share certificates, platforms — need Grant of Probate before transfer.' },
          { id: 't34', title: 'Life insurance', detail: 'Contact provider with death certificate and claim form. Payouts can be quick (weeks).' },
        ]
      },
      {
        title: '8. Property & Home',
        tasks: [
          { id: 't35', title: 'Check how the house is owned', detail: '"Joint tenants" = passes to Dad automatically. "Tenants in common" = Mum\'s share through probate. Check Land Registry (gov.uk, £3).', owner: 'dave' },
          { id: 't36', title: 'Home insurance', detail: "Notify insurer. Update to Dad's sole name. Don't let it lapse." },
          { id: 't37', title: 'Council tax', detail: '"Tell Us Once" covers this. Dad may get 25% single-person discount.' },
          { id: 't38', title: 'Mortgage (if applicable)', detail: 'Notify lender. Check for mortgage protection insurance.' },
        ]
      },
      {
        title: '9. Utilities & Household',
        tasks: [
          { id: 't39', title: 'Gas & electricity', detail: "Contact supplier, update to Dad's name. Take meter reading on date of death." },
          { id: 't40', title: 'Water', detail: "Notify and transfer to Dad's name." },
          { id: 't41', title: 'Broadband, phone, TV packages', detail: "If in Mum's name, transfer or cancel. Most waive fees on death." },
          { id: 't42', title: 'Mobile phone', detail: 'Cancel or transfer. Keep the phone — contacts, photos, 2FA codes.' },
          { id: 't43', title: 'TV licence', detail: 'Transfer to Dad at tvlicensing.co.uk.' },
        ]
      },
      {
        title: '10. Insurance & Vehicles',
        tasks: [
          { id: 't44', title: 'Car insurance', detail: "Contact insurer immediately. Dad needs to be policyholder if he drives it. Don't let it lapse." },
          { id: 't45', title: 'V5C / car registration', detail: '"Tell Us Once" may handle DVLA, otherwise V5C/2 section or contact DVLA directly.' },
          { id: 't46', title: 'Breakdown cover, travel insurance, other policies', detail: 'Cancel or transfer as appropriate.' },
        ]
      },
      {
        title: '11. Subscriptions & Online',
        tasks: [
          { id: 't47', title: 'Check bank statements for recurring payments', detail: "3 months of statements. Cancel what's no longer needed.", owner: 'dave' },
          { id: 't48', title: "Email accounts — don't delete", detail: 'Useful for finding accounts, subscriptions, contacts.' },
          { id: 't49', title: 'Social media', detail: 'Memorialise Facebook or request deletion. No rush.' },
          { id: 't50', title: 'Register with Bereavement Register', detail: 'thebereavementregister.org.uk — free, stops mail addressed to Mum.', owner: 'dave' },
        ]
      }
    ]
  },
  {
    id: 'phase4',
    label: 'Months 2–6',
    title: 'Settling the Estate',
    color: '#718096',
    sections: [
      {
        title: '12. Probate & Legal',
        tasks: [
          { id: 't51', title: 'Decide: DIY probate or solicitor?', detail: 'Simple estate → gov.uk/applying-for-probate. Complex → get 2–3 solicitor quotes.', owner: 'dave' },
          { id: 't52', title: 'Apply for Grant of Probate / Letters of Administration', detail: 'Requires valuing the estate and submitting inheritance tax form (even if no tax due).' },
          { id: 't53', title: 'Value the estate', detail: 'All assets (property, bank balances, investments, valuables) and all debts (mortgage, loans, cards).' },
          { id: 't54', title: 'Inheritance Tax assessment', detail: "Nil-rate: £325k. Residence nil-rate: £175k. Between spouses: IHT-free. Unused allowance transfers to Dad. Get professional advice." },
          { id: 't55', title: 'Distribute per the will', detail: 'Once probate granted and debts paid, executor distributes to beneficiaries.' },
        ]
      },
      {
        title: '13. The Medical Negligence Question',
        tasks: [
          { id: 't56', title: "Request Mum's full medical records from PALS", detail: 'Write to Patient Advice & Liaison Service at Hillingdon Hospital. Free within 40 days (Access to Health Records Act).', owner: 'dave-dad' },
          { id: 't57', title: 'Request a formal meeting with the clinical team', detail: 'Dad mentioned raising this with Theresa. Get clarity on what happened and why.', owner: 'dad' },
          { id: 't58', title: 'Seek legal advice if answers unsatisfactory', detail: 'Clinical negligence solicitor — many offer free consultations and no-win-no-fee. 3-year time limit from date of death.', owner: 'dave' },
        ],
        infoBox: {
          type: 'warning',
          heading: 'Time Limit',
          text: 'You have 3 years from the date of death to bring a clinical negligence claim. No rush, but keep this in mind. Request the medical records early as they are essential for any future claim.'
        }
      }
    ]
  }
]

export const DOCUMENTS = [
  "Mum's will (and any codicils)",
  'Birth certificate',
  'Marriage certificate',
  'Death certificates (order 8–10)',
  'MCCD (from hospital)',
  'NHS card / number',
  'National Insurance number',
  'Passport',
  'Driving licence',
  'Property deeds / Land Registry',
  'Bank & building society statements',
  'Pension documents (state & private)',
  'Insurance policies (life, home, car, health)',
  'Premium Bonds certificates',
  'Investment / share certificates',
  'Recent tax returns / HMRC letters',
  'Utility bills (to identify providers)',
  'V5C vehicle registration',
]

export const CONTACTS = [
  { role: 'Funeral Director', when: 'Day 1–2', how: 'Hospital bereavement office, NAFD' },
  { role: 'Register Office', when: 'Within 5 days', how: 'Uxbridge Register Office' },
  { role: 'Probate Solicitor', when: 'Weeks 2–4', how: 'Law Society, recommendation' },
  { role: 'Clinical Negligence Solicitor', when: 'When ready (3yr limit)', how: 'Law Society, AvMA' },
  { role: 'Accountant', when: 'Months 2–3', how: "Dad's accountant or recommendation" },
  { role: 'Hospital PALS', when: 'When ready', how: 'Hillingdon Hospital' },
  { role: 'W Sherry & Sons (Funeral Director)', when: 'Confirmed', how: 'wsherryandsons.co.uk — Ann Tunstall' },
  { role: 'Uxbridge Golf Club (Wake)', when: 'TBC', how: 'Contact functions/events team for quote' },
  { role: 'Stephanie (Celebrant)', when: 'Confirmed', how: '\u00a3300 — paid separately' },
  { role: 'Hillingdon Bereavement Team', when: 'Ongoing', how: 'NHS Hillingdon Hospital' },
]

export const PROBATE_EXPLAINER = [
  {
    q: 'What is probate?',
    a: "Probate is the legal process of dealing with someone's estate (money, property, possessions) after they die. It gives someone the legal authority to access bank accounts, sell property, and distribute assets."
  },
  {
    q: 'What if there\'s a will?',
    a: 'The named "executor" applies to the Probate Registry for a Grant of Probate — legal authority to carry out the will\'s instructions.'
  },
  {
    q: 'What if there\'s no will?',
    a: 'An "administrator" (usually closest relative — Dad) applies for Letters of Administration. Same effect, but the estate follows UK intestacy rules.'
  },
  {
    q: 'Do you definitely need it?',
    a: "Not always. If everything was jointly held with Dad (joint bank accounts, house as \"joint tenants\"), assets pass automatically. But if Mum held anything in her sole name — savings, Premium Bonds, investments — you'll almost certainly need it."
  },
  {
    q: 'How long does it take?',
    a: '8–12 weeks from application for the grant itself. Full estate settlement: 6–12 months.'
  },
  {
    q: 'DIY or solicitor?',
    a: 'Simple estates: apply yourself at gov.uk/applying-for-probate. Complex (property, investments, IHT): a solicitor is worth it. Typical cost: £1,500–£5,000 or 1–2% of estate value.'
  }
]

export const OWNER_CONFIG = {
  dad: { label: 'Dad', bg: '#ebf8ff', color: '#2b6cb0' },
  dave: { label: 'Dave', bg: '#f0fff4', color: '#276749' },
  richard: { label: 'Rich', bg: '#faf5ff', color: '#6b46c1' },
  'dad-richard': { label: 'Dad & Rich', bg: '#ebf8ff', color: '#2b6cb0' },
  'dave-dad': { label: 'Dave & Dad', bg: '#f0fff4', color: '#276749' },
  'dave-richard': { label: 'Dave & Rich', bg: '#f0fff4', color: '#276749' },
  'dad-dave': { label: 'Dad & Dave', bg: '#ebf8ff', color: '#2b6cb0' },
  anyone: { label: 'Anyone', bg: '#fffbeb', color: '#975a16' },
}

export const INFO_BOX_STYLES = {
  important: { bg: '#fff5f5', border: '#c53030' },
  warning: { bg: '#fffbeb', border: '#d69e2e' },
  tip: { bg: '#f0fff4', border: '#38a169' },
  info: { bg: '#f0f4f8', border: '#4a90d9' },
}
