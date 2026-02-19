// Will content — plain-English summaries for Dad, Dave & Rich

// ────────────────────────────────────────────────────
// MUM'S WILL
// ────────────────────────────────────────────────────

export const MUM_HEADER = {
  title: "Understanding Mum\u2019s Will",
  subtitle: 'The Last Will and Testament of Jennifer Susan Nunn \u2014 2 December 1994',
  headline: "Everything goes to Dad. Under clause 5, Mum left her entire estate to Donald absolutely. The clauses about Dave and Rich were only a fallback if Dad had died within 30 days of Mum. They don\u2019t apply.",
  note: "This will only covers assets in Mum\u2019s sole name. Jointly held assets pass to Dad automatically \u2014 see Actions tab.",
  tone: 'green',
}

export const MUM_KEY_PEOPLE = [
  { role: 'Testatrix (person who made the will)', person: 'Jennifer Susan Nunn' },
  { role: 'Sole Executor', person: 'Donald Anthony Nunn (Dad)' },
  { role: 'Backup Executors', person: 'Adrian Douglas Ward (solicitor) & Sylvia Joan Suffield (sister-in-law)' },
  { role: 'Solicitors', person: 'T Vincent Howells & Co, 60 Station Road, North Harrow, HA2 7SL' },
  { role: 'Date of Will', person: '2 December 1994' },
  { role: 'Witnesses', person: 'D. Robertson (Yateley, Surrey) & S. Hawkins (Abbots Langley, Herts)' },
]

export const MUM_CLAUSES = [
  {
    id: 'mum-clause1',
    label: 'Clause 1 \u2014 Executor',
    sublabel: 'Who manages the estate',
    content: "Dad is the Sole Executor \u2014 he\u2019s responsible for collecting assets, paying debts, and distributing what\u2019s left. If Dad couldn\u2019t act, Adrian Douglas Ward and Sylvia Joan Suffield were named as backup executors/trustees (each receiving \u00a31,000 for taking on the role).",
    defaultOpen: false,
  },
  {
    id: 'mum-clause3',
    label: 'Clause 3 \u2014 Guardian',
    sublabel: 'Guardian for children under 18',
    content: "If Dad had predeceased Mum, Sylvia Joan Suffield was nominated as guardian for any children under 18. Not relevant now \u2014 included for completeness.",
    defaultOpen: false,
  },
  {
    id: 'mum-clause4',
    label: 'Clause 4 \u2014 Specific Gift',
    sublabel: 'The lucky Dutch china sugar bowl',
    content: "Mum left her \u201clucky\u201d Dutch china sugar bowl to Adrian Douglas Ward. This is the only specific item mentioned in the will.",
    defaultOpen: false,
  },
  {
    id: 'mum-clause5',
    label: 'Clause 5 \u2014 The Main Gift',
    sublabel: 'Everything goes to Dad',
    highlightColor: 'green',
    content: "Subject to Dad surviving Mum by 30 days, the entire residuary estate passes to Donald Anthony Nunn absolutely. \u201cResiduary estate\u201d means everything Mum owned in her sole name, after paying debts, funeral costs, and the sugar bowl above.",
    explainer: "The 30-day survival clause is standard in wills. It prevents complications if both spouses die in a common accident. Since Dad is alive and well, this clause applies and he receives everything.",
    defaultOpen: true,
  },
  {
    id: 'mum-clause6',
    label: 'Clauses 6\u201311 \u2014 The Fallback',
    sublabel: 'If Dad had not survived (NOT relevant)',
    content: "These clauses would only have applied if Dad died within 30 days of Mum. In that scenario, the estate would have been held in trust for Dave and Rich equally, vesting at age 25. There\u2019s also a further fallback splitting the estate between Dad\u2019s siblings and Mum\u2019s sisters if neither Dave nor Rich had survived. None of this applies.",
    defaultOpen: false,
  },
  {
    id: 'mum-clause7',
    label: 'Clauses 7\u201318 \u2014 Administrative Powers',
    sublabel: 'Standard trustee powers (legal boilerplate)',
    content: "These give the executor broad powers over selling assets, investing, managing income, and paying expenses. Standard solicitor provisions from 1994. Key practical notes: professional trustees can charge for their services (clause 18), and the executor can allocate specific assets to beneficiaries without needing consent from others (clause 17).",
    defaultOpen: false,
  },
]

export const MUM_SCENARIOS = [
  {
    icon: '\u2705',
    title: 'Everything Jointly Held',
    subtitle: 'Most likely scenario',
    highlight: true,
    content: "If the house, bank accounts, and investments are all held jointly as joint tenants, they pass to Dad automatically. The will is essentially irrelevant. Probate may not be needed at all.",
  },
  {
    icon: '\uD83D\uDCCB',
    title: "Some Assets in Mum\u2019s Sole Name",
    subtitle: 'Probate needed',
    content: "If Mum held any accounts or assets in her sole name, those fall under the will and go to Dad. Dad would need to apply for a Grant of Probate as the named executor. Threshold varies by institution (typically \u00a35,000\u2013\u00a350,000).",
  },
  {
    icon: '\uD83C\uDFE0',
    title: 'House as Tenants in Common',
    subtitle: 'Probate needed for property',
    content: "If the house was held as tenants in common (not joint tenants), Mum\u2019s share doesn\u2019t pass automatically. It goes to Dad under the will, but probate is needed to transfer it. The Land Registry search (\u00a33) confirms which applies.",
  },
]

export const MUM_IMPORTANT_NOTES = [
  {
    type: 'info',
    heading: 'Inheritance Tax',
    text: "Assets passing between spouses are completely free from IHT (the \u201cspouse exemption\u201d). No IHT on Mum\u2019s estate. However, Dad\u2019s estate is now larger \u2014 his own IHT planning becomes important. Dad inherits Mum\u2019s unused nil-rate band (\u00a3325,000) and potentially her residence nil-rate band (\u00a3175,000).",
  },
  {
    type: 'warning',
    heading: 'The Will is 31 Years Old',
    text: "Made in 1994. The solicitors (T Vincent Howells & Co) may no longer exist and the backup executor/guardian may not be contactable. This doesn\u2019t affect validity \u2014 it was properly executed and witnessed.",
  },
  {
    type: 'important',
    heading: 'Clinical Negligence \u2014 Separate from the Will',
    text: "The 3-year time limit runs from 17 February 2026. This is a separate matter from probate and the will. See the main plan for details.",
  },
]

export const MUM_WILL_TASKS = [
  { id: 'w01', title: 'Land Registry search on 14 Blaydon Close', detail: "Search at gov.uk (costs \u00a33) \u2014 confirms whether the house is held as joint tenants or tenants in common. This is the single most important check. Do it this week.", owner: 'dave-richard' },
  { id: 'w02', title: "Call each bank/building society", detail: "Ask if Mum\u2019s accounts are joint or sole, and what their probate threshold is. Most banks release small balances (under \u00a35k\u2013\u00a315k) without probate. Do it this week.", owner: 'dad' },
  { id: 'w03', title: "Check Premium Bonds \u2014 sole or joint?", detail: "Contact NS&I to find out. Premium Bonds stay in the draw for 12 months after death. Do it this week.", owner: 'dad-dave' },
  { id: 'w04', title: "Check pensions \u2014 nominated beneficiaries", detail: "Pensions often have nominated beneficiaries that override the will. Contact each pension provider and ask who the nominated beneficiary is. Do it this week.", owner: 'dad' },
  { id: 'w05', title: "Check investments/ISAs \u2014 joint or sole?", detail: "Find out whether any investment accounts or ISAs are in Mum\u2019s sole name. If so, they\u2019ll need probate to transfer. Do it this week.", owner: 'dad' },
  { id: 'w06', title: "Find and review Dad\u2019s will", detail: "Dad\u2019s will may also be from 1994 and could need updating. Find it and have a read when you\u2019re ready.", owner: 'dad-dave' },
  { id: 'w07', title: "Store Mum\u2019s original will safely", detail: "The original will may be needed for probate. Keep it somewhere safe \u2014 a fireproof box or with a solicitor. Do this now.", owner: 'dad' },
  { id: 'w08', title: "If probate needed: Dad applies as executor", detail: "Apply at gov.uk/applying-for-probate (DIY) or instruct a solicitor (typically \u00a31,500\u2013\u00a35,000). Only needed if Mum had significant assets in her sole name.", owner: 'dad-dave' },
  { id: 'w09', title: 'Deliver the \u201clucky\u201d Dutch china sugar bowl to Adrian Douglas Ward', detail: "The only specific gift in the will. Deliver when the time is right.", owner: 'dad' },
  { id: 'w10', title: "Consider updating Dad\u2019s will", detail: "Dad\u2019s will is 31 years old and circumstances have changed significantly. Worth reviewing with a solicitor in the coming months. Not urgent.", owner: 'dad' },
]

// ────────────────────────────────────────────────────
// DAD'S WILL
// ────────────────────────────────────────────────────

export const DAD_HEADER = {
  title: "Understanding Dad\u2019s Will",
  subtitle: 'The Last Will and Testament of Donald Anthony Nunn \u2014 30 November 1994',
  headline: "Dad\u2019s will needs updating. It leaves everything to Mum (clause 4), but since Mum has now passed away, that clause can never apply. The fallback clauses mean Dad\u2019s estate would currently pass to Dave and Rich equally \u2014 but the named executrix (Mum) can no longer act, and the backup executors from 1994 may not be contactable. Dad should make a new will.",
  note: "There is no urgency \u2014 Dad\u2019s existing will is still legally valid and the fallback provisions would work. But updating it would let Dad choose his own executors, reflect his current wishes, and potentially save on inheritance tax.",
  tone: 'amber',
}

export const DAD_KEY_PEOPLE = [
  { role: 'Testator (person who made the will)', person: 'Donald Anthony Nunn' },
  { role: 'Sole Executrix (NAMED)', person: 'Jennifer Susan Nunn (Mum)', alert: 'deceased, cannot act' },
  { role: 'Backup Executors/Trustees', person: "Adrian Douglas Ward (Solicitor) & Sylvia Joan Suffield (Dad\u2019s sister)" },
  { role: 'Guardian for children under 18', person: 'Sylvia Joan Suffield (no longer relevant \u2014 children are adults)' },
  { role: 'Solicitors', person: 'T Vincent Howells & Co, 60 Station Road, North Harrow, HA2 7SL' },
  { role: 'Date of Will', person: '30 November 1994' },
  { role: 'Witnesses', person: 'G.F.H. Jones & G.D. Block (both Bank Officials, Midland Bank plc, 431 Oxford Street, London W1R 2DA)' },
]

export const DAD_CLAUSES = [
  {
    id: 'dad-clause1',
    label: 'Clause 1 \u2014 Executrix',
    sublabel: 'Who manages the estate',
    content: "Mum (Jennifer) was named as Sole Executrix. Since Mum has predeceased Dad, she cannot act. The backup executors are Adrian Douglas Ward (solicitor) and Sylvia Joan Suffield (Dad\u2019s sister), who would each receive \u00a31,000 for taking on the role. Important question: are Adrian and Sylvia still alive and willing to act, 31 years later? If not, the court can appoint administrators \u2014 but this is another reason to make a new will with current executors.",
    defaultOpen: false,
  },
  {
    id: 'dad-clause3',
    label: 'Clause 3 \u2014 Guardian',
    sublabel: 'Guardian for children under 18',
    content: "Sylvia Joan Suffield was nominated as guardian if both parents died while children were under 18. Not relevant \u2014 Dave and Rich are adults.",
    defaultOpen: false,
  },
  {
    id: 'dad-clause4',
    label: 'Clause 4 \u2014 The Main Gift',
    sublabel: 'Everything to Mum \u2014 BUT SHE HAS PREDECEASED',
    highlightColor: 'amber',
    content: "The will leaves the entire residuary estate to Jennifer Susan Nunn absolutely, subject to her surviving Dad by 30 days. Since Mum passed away on 17 February 2026 \u2014 before Dad \u2014 this clause cannot apply. The estate falls through to the fallback provisions in clause 5 onwards.",
    explainer: "This is the most important point. The main gift in Dad\u2019s will has failed because the intended beneficiary (Mum) died first. The will is still valid, but the fallback clauses now determine what happens to the estate.",
    defaultOpen: true,
  },
  {
    id: 'dad-clause5',
    label: 'Clauses 5 & 9 \u2014 The Fallback (NOW THE OPERATIVE CLAUSES)',
    sublabel: 'Everything to Dave and Rich equally',
    highlightColor: 'green',
    content: "Since Mum cannot inherit, the estate passes to the trustees to sell and convert to money. Under clause 9, the residuary estate is then held on trust for all of Dad\u2019s children living at his death who reach age 25, in equal shares. Since Dave and Rich are both well over 25, they would each receive 50% absolutely. If either had predeceased Dad leaving children who reach 21, those grandchildren would take their parent\u2019s share by substitution.",
    explainer: "This is how the estate would be distributed under the CURRENT will. Dad may want to make a new will with different arrangements.",
    defaultOpen: true,
  },
  {
    id: 'dad-clause10',
    label: 'Clause 10 \u2014 The Longstop',
    sublabel: 'If neither Dave nor Rich survived (extremely unlikely)',
    content: "If neither Dave nor Rich (nor qualifying grandchildren) survived, the estate would split: half to Dad\u2019s brothers and sister, half to Mum\u2019s sisters. Extremely unlikely to be relevant, but included for completeness.",
    defaultOpen: false,
  },
  {
    id: 'dad-clause-admin',
    label: 'Clauses 5\u20138, 11\u201317 \u2014 Administrative Powers',
    sublabel: 'Standard trustee powers (legal boilerplate)',
    content: "Same standard 1994 solicitor provisions as Mum\u2019s will \u2014 broad powers over selling, investing, managing income, maintenance of minors, advancement of capital, and professional trustee charging. All standard.",
    defaultOpen: false,
  },
]

export const DAD_SCENARIOS = [
  {
    icon: '\u2705',
    title: 'The Will Still Works',
    subtitle: 'No legal emergency',
    highlight: true,
    content: "Dad\u2019s will is still legally valid even though the main beneficiary has died. The fallback clauses provide a clear distribution plan (50/50 to Dave and Rich). There\u2019s no legal emergency.",
  },
  {
    icon: '\u26A0\uFE0F',
    title: 'But It Needs Updating',
    subtitle: 'Recommended',
    content: "The named executrix (Mum) can\u2019t act. The backup executors are from 1994 and may not be contactable. Dad should make a new will to: choose current executors (e.g. Dave and Rich), reflect his actual wishes for distribution, potentially include gifts for grandchildren (Alexa and Harry), and plan for inheritance tax.",
  },
  {
    icon: '\uD83D\uDCB7',
    title: 'Inheritance Tax Planning',
    subtitle: 'Worth discussing',
    content: "Dad has now inherited Mum\u2019s estate plus her unused nil-rate band (\u00a3325,000) and potentially her residence nil-rate band (\u00a3175,000). Combined with his own allowances, up to \u00a31 million could be sheltered from IHT when leaving to direct descendants. A new will could be structured to maximise these allowances. Worth discussing with a solicitor or accountant.",
  },
]

export const DAD_PENSION_INFO = {
  type: 'info',
  heading: "Dad\u2019s Midland Bank Pension",
  text: "We found a 1995 letter confirming Dad has a deferred pension from the Midland Bank Pension Scheme (reference 01140086), worth \u00a319,000.08 per annum at age 60. Midland Bank is now part of HSBC. Dad may already be receiving this pension. Actions: check whether there was a spouse\u2019s pension element paying to Mum (which would now stop), and whether there are any death benefit nominations to update now that Mum has passed.",
}

export const DAD_IMPORTANT_NOTES = [
  {
    type: 'info',
    heading: 'Inheritance Tax Position',
    text: "Dad now holds the combined estate plus Mum\u2019s transferable nil-rate band (\u00a3325,000) and potentially her residence nil-rate band (\u00a3175,000). Combined with Dad\u2019s own allowances, up to \u00a31 million could be sheltered from IHT when leaving the family home to Dave and Rich. A properly structured new will could maximise these allowances.",
  },
  {
    type: 'warning',
    heading: 'The Will is 31 Years Old',
    text: "Made in 1994. The named executrix (Mum) has died. The backup executors from 1994 may no longer be contactable. The solicitors (T Vincent Howells & Co) may no longer exist. None of this affects validity \u2014 but it\u2019s all reason to make a fresh will.",
  },
]

export const DAD_WILL_TASKS = [
  { id: 'w11', title: "Dad to make a new will", detail: "Appoint current executors (e.g. Dave and Rich), reflect Dad\u2019s wishes, consider gifts for grandchildren (Alexa and Harry), and plan for IHT. A solicitor can do this for \u00a3300\u2013\u00a3500. Not urgent, but important in the coming months.", owner: 'dad-dave' },
  { id: 'w12', title: "Check if Adrian Douglas Ward and Sylvia Joan Suffield are still contactable", detail: "They\u2019re the backup executors under the current will. If neither is available, the court could appoint administrators \u2014 another reason for a new will. Do this when ready.", owner: 'dave-richard' },
  { id: 'w13', title: "Contact HSBC Pension Scheme (formerly Midland Bank)", detail: "Reference 01140086. Check: is Dad receiving this pension? Was there a spouse\u2019s pension element paying to Mum (which would now stop)? Are there death benefit nominations to update? Do it this week.", owner: 'dad-dave' },
  { id: 'w14', title: "Review IHT position with a solicitor or accountant", detail: "Dad now holds the combined estate plus Mum\u2019s transferable nil-rate band. A new will could be structured to maximise the \u00a31 million IHT shelter when leaving to direct descendants. Worth discussing in months 2\u20136.", owner: 'dad' },
  { id: 'w15', title: "Store Dad\u2019s original will safely alongside Mum\u2019s", detail: "Keep both originals somewhere safe \u2014 a fireproof box or with a solicitor. Do this now.", owner: 'dad' },
]
