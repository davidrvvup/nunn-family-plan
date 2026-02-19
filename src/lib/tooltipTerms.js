// Plain-English explanations for terms a 76-year-old might not know.
// Tone: warm, simple, reassuring — not legal jargon.

export const TOOLTIP_TERMS = {
  // Medical & Hospital
  'MCCD': "The Medical Certificate of Cause of Death \u2014 the form a doctor fills in to confirm how someone died. You need it to register the death. The hospital arranges this.",
  'coroner': "An independent official who looks into certain deaths \u2014 such as those that are unexpected or follow a medical procedure. Being referred to the coroner is very routine and doesn\u2019t mean anyone is in trouble.",
  'post-mortem': "A medical examination after death to understand the cause more clearly. If the coroner requests one, it is handled respectfully and with care.",
  'sepsis': "A very serious condition where the body\u2019s response to an infection starts to damage its own organs. It develops quickly and needs urgent hospital treatment.",
  'ICU': "Intensive Care Unit \u2014 the part of the hospital providing round-the-clock specialist care for people who are very seriously ill.",
  'PALS': "Patient Advice and Liaison Service \u2014 a friendly, free team at the hospital who help with questions, concerns, requesting medical records, or making a formal complaint.",
  'clinical negligence': "When hospital care falls below the standard you\u2019d reasonably expect, and it causes harm. A specialist solicitor can advise whether there may be a legal case.",
  'AvMA': "Action against Medical Accidents \u2014 a charity offering free, independent advice and support to people affected by mistakes in medical care.",
  'Medical Examiner': "An independent, senior doctor who reviews the circumstances and cause of death. They are separate from the hospital team and work alongside the coroner. Their review is a normal part of the process.",
  'inquest': "A formal hearing, led by the coroner, to establish the facts about a death \u2014 who the person was, when and where they died, and how. It is a fact-finding process, not a trial, and families can attend and ask questions.",

  // Legal & Probate
  'probate': "The legal process that gives someone the authority to deal with a person\u2019s money, property, and belongings after they pass away.",
  'Grant of Probate': "An official court document that confirms you have the legal right to handle someone\u2019s estate \u2014 their money, property, and possessions.",
  'Probate Registry': "The court office that handles applications for Grants of Probate and Letters of Administration.",
  'Letters of Administration': "Similar to a Grant of Probate, but used when there\u2019s no will. It gives someone (usually the closest relative) the legal authority to deal with the estate.",
  'executor': "The person named in a will to carry out its wishes \u2014 sorting out finances, distributing belongings, and making sure everything is taken care of properly.",
  'intestacy': "When someone passes away without leaving a will. The law decides who inherits \u2014 for married couples, most usually goes to the surviving husband or wife.",
  'codicil': "A short, formal document that makes a small change or addition to an existing will \u2014 without needing to rewrite the whole thing.",
  'codicils': "Short, formal documents that make small changes or additions to an existing will \u2014 without needing to rewrite the whole thing.",
  'beneficiaries': "The people named in a will (or decided by law) who will receive money, property, or belongings from the estate.",

  // Tax & Financial
  'nil-rate band': "The amount someone can leave behind before any inheritance tax is due \u2014 currently \u00a3325,000. Below this, no tax is payable.",
  'residence nil-rate band': "An extra tax-free allowance (currently \u00a3175,000) when a family home is left to children or grandchildren. This is on top of the standard nil-rate band.",
  'IHT': "Inheritance Tax \u2014 a tax on what someone leaves behind if the total value is above a certain amount. Between husband and wife, everything passes completely tax-free.",
  'inheritance tax': "A tax on what someone leaves behind (money, property, possessions) if the total value is above a certain threshold. Between husband and wife, everything passes tax-free.",
  'NS&I': "National Savings & Investments \u2014 the government\u2019s own savings provider. It includes things like Premium Bonds and savings certificates.",
  'Premium Bonds': "A government savings product where, instead of earning interest, your bond numbers go into a monthly prize draw. Your money itself is always safe.",
  'ISAs': "Individual Savings Accounts \u2014 savings or investment accounts where you don\u2019t pay tax on the interest or growth.",

  // Property
  'joint tenants': "A way of owning a home together where, if one person dies, their share passes automatically to the other \u2014 no legal process needed for the property.",
  'tenants in common': "A way of owning a home together where each person owns a separate share. If one dies, their share doesn\u2019t pass automatically \u2014 it goes through their will or the rules of intestacy.",
  'Land Registry': "The government office that keeps records of who owns which property in England and Wales. You can check ownership online for a small fee.",

  // Government Services
  'Tell Us Once': "A free government service that reports a death to most government departments in one go \u2014 pensions, tax, council, driving licence, passport. Saves you making lots of separate phone calls.",
  'HMRC': "HM Revenue & Customs \u2014 the government\u2019s tax office. They need to know about a death to sort out any final tax matters.",
  'DWP': "Department for Work and Pensions \u2014 the government department that handles state pensions and benefits.",
  'DVLA': "Driver and Vehicle Licensing Agency \u2014 the government office that handles driving licences and car registration.",
  'V5C': "The car\u2019s registration document \u2014 the logbook. It needs updating when the registered keeper changes.",
  'Bereavement Register': "A free service that stops junk mail and marketing letters being sent to someone who has died. It helps spare the distress of post arriving in their name.",

  // Funeral
  'NAFD': "National Association of Funeral Directors \u2014 a professional body whose members follow a code of practice. A good sign of a reputable funeral director.",
  'disbursements': "Extra costs the funeral director pays on your behalf \u2014 things like the crematorium fee, the minister\u2019s fee, or death certificate copies. These appear as separate items on the bill.",
  'celebrant': "A person (not a religious minister) who writes and leads a personalised funeral service. They\u2019ll meet you beforehand to learn about your loved one and create something meaningful.",

  // Other
  'no-win-no-fee': "An arrangement with a solicitor where you only pay their legal fees if the case succeeds. If it doesn\u2019t win, you don\u2019t owe them anything.",
  'testatrix': "The person who made the will. \u2018Testatrix\u2019 is the traditional term for a woman; \u2018testator\u2019 for a man. It just means the will-maker.",
  'testator': "The person who made the will. \u2018Testator\u2019 is the traditional term for a man; \u2018testatrix\u2019 for a woman. It just means the will-maker.",
  'executrix': "The female form of \u2018executor\u2019 \u2014 the person named in a will to manage the estate. In Dad\u2019s will, Mum was named as executrix, but since she has passed away, the backup executors would step in.",
  'transferable nil-rate band': "When one spouse dies and doesn\u2019t use their full inheritance tax allowance, the unused portion can be transferred to the surviving spouse. This means Dad may have up to double the normal tax-free threshold.",
  'residuary estate': "Everything that\u2019s left over after paying debts, funeral costs, and any specific gifts (like the sugar bowl). This is the main part of the estate.",
  'spouse exemption': "A rule that means everything passing between husband and wife is completely free from inheritance tax \u2014 no matter how much it\u2019s worth.",
  'certified copies': "Official copies of the death certificate with a special stamp. Banks, insurers, and solicitors need these \u2014 ordinary photocopies won\u2019t be accepted.",
  '2FA': "Two-factor authentication \u2014 those extra security codes that apps and banks send to a phone when you log in. Keeping the phone means you can still receive these.",
}
