import { day, type T } from './data'

export type Bi = { hi: string; en: string }

export type HelpMockupType =
  | 'registration'
  | 'login'
  | 'profile'
  | 'card'
  | 'payment'
  | 'receipt'
  | 'marriage'
  | 'death'
  | 'donation'
  | 'apply'
  | 'applications'
  | 'rules'
  | 'history'
  | 'support'
  | 'admin'

export type HelpStep = {
  title: Bi
  detail: Bi
  tip?: Bi
}

export type HelpGuide = {
  id: string
  order: number
  published: boolean
  category: 'registration' | 'account' | 'payments' | 'sahyog' | 'rules' | 'support'
  iconKey: string
  title: Bi
  summary: Bi
  route: string
  routeLabel: Bi
  mockupType: HelpMockupType
  screenshotUrl?: string
  videoUrl?: string
  note?: Bi
  steps: HelpStep[]
}

export type AdminModuleGuide = {
  id: string
  tabRoute: string
  title: Bi
  whereToFind: Bi
  infoAvailable: Bi
  howToAdd: Bi
  howToView: Bi
  howToEdit: Bi
  howToDelete: Bi
  searchAndFilter: Bi
  exportReports: Bi
  permissions: Bi
}

export type HelpTutorialStep = {
  title: Bi
  instruction: Bi
  hint: Bi
  mockupType: HelpMockupType
  actionRoute?: string
  actionLabel?: Bi
}

export type HelpTutorial = {
  id: string
  title: Bi
  description: Bi
  duration: Bi
  steps: HelpTutorialStep[]
}

export type HelpFaq = {
  id: string
  order: number
  published: boolean
  category: string
  question: Bi
  answer: Bi
  relatedRoute?: string
  relatedLabel?: Bi
}

export type SupportTicket = {
  id: string
  name: string
  mobile: string
  subject: string
  message: string
  date: string
  status: 'Open' | 'In Progress' | 'Resolved'
  adminReply?: string
}

export type ContextualHelpEntry = {
  title: Bi
  summary: Bi
  guideId?: string
  adminTabId?: string
  quickSteps: Bi[]
}

export const faqCategories: { id: string; label: Bi }[] = [
  { id: 'membership', label: { hi: 'सदस्यता और रजिस्ट्रेशन', en: 'Membership & Registration' } },
  { id: 'login', label: { hi: 'लॉगिन और प्रोफ़ाइल', en: 'Login & Profile' } },
  { id: 'payment', label: { hi: 'भुगतान और रसीद', en: 'Payments & Receipts' } },
  { id: 'sahyog', label: { hi: 'सहायता और दान', en: 'Assistance & Donations' } },
  { id: 'applications', label: { hi: 'आवेदन और स्थिति', en: 'Applications & Tracking' } },
  { id: 'general', label: { hi: 'नियम और सहायता', en: 'Rules & Support' } },
]

export const initialHelpGuides: HelpGuide[] = [
  {
    id: 'register',
    order: 1,
    published: true,
    category: 'registration',
    iconKey: 'UserPlus',
    title: { hi: '1. नया सदस्य कैसे बनें?', en: '1. How to Become a New Member?' },
    summary: {
      hi: '7 आसान चरणों में रजिस्ट्रेशन फ़ॉर्म भरें, पहचान दस्तावेज़ अपलोड करें, शुल्क चुनें और अपनी सदस्यता ID पाएँ।',
      en: 'Complete the 7-step registration form, upload a sample ID document, choose a plan, and get your Member ID.',
    },
    route: 'register',
    routeLabel: { hi: 'रजिस्ट्रेशन पेज खोलें', en: 'Open Registration Page' },
    mockupType: 'registration',
    note: {
      hi: 'नोट: इस पोर्टल में पहचान के लिए Voter ID, Driving licence या Other approved ID का विकल्प है (असली आधार या निजी दस्तावेज़ न डालें)। शुल्क: वार्षिक ₹350 (₹100 रजिस्ट्रेशन + ₹250) या आजीवन ₹3,100 (₹100 + ₹3,000)।',
      en: 'Note: Identity options are Voter ID, Driving licence, or Other approved ID (do not enter real Aadhaar or personal documents). Fee: Annual ₹350 (₹100 reg + ₹250) or Lifetime ₹3,100 (₹100 + ₹3,000).',
    },
    steps: [
      {
        title: { hi: 'रजिस्ट्रेशन पेज खोलें', en: 'Open the Registration Page' },
        detail: {
          hi: 'मुख्य वेबसाइट के ऊपर दाईं ओर "सदस्य बनें" बटन या सदस्यता पेज पर "नया सदस्य रजिस्ट्रेशन" बटन दबाएँ (#register)।',
          en: 'Click "Join now" in the top header or "Register now" on the Membership page (#register).',
        },
      },
      {
        title: { hi: 'चरण 1: व्यक्तिगत जानकारी भरें', en: 'Step 1: Fill Personal Details' },
        detail: {
          hi: 'पूरा नाम, पिता का नाम, जन्म की तारीख, लिंग और 10 अंकों का मोबाइल नंबर भरें। ईमेल, पति का नाम और प्रोफ़ाइल फ़ोटो वैकल्पिक हैं।',
          en: 'Enter Full name, Father’s name, Date of birth, Gender, and 10-digit Mobile number. Email, Husband’s name, and Profile photo are optional.',
        },
      },
      {
        title: { hi: 'चरण 2: पते की जानकारी भरें', en: 'Step 2: Fill Address Details' },
        detail: {
          hi: 'अपना गाँव, ग्राम पंचायत, ब्लॉक, तहसील, ज़िला, राज्य (डिफ़ॉल्ट Uttar Pradesh), 6 अंकों का पिन कोड और पूरा पता लिखें।',
          en: 'Enter Village, Gram panchayat, Block, Tehsil, District, State (default Uttar Pradesh), 6-digit PIN code, and Complete address.',
        },
      },
      {
        title: { hi: 'चरण 3: काम और नामांकित व्यक्ति (Nominee) की जानकारी', en: 'Step 3: Occupation & Nominee Details' },
        detail: {
          hi: 'अपना काम/पेशा, नामांकित व्यक्ति (Nominee) का नाम, उनसे संबंध और उनका 10 अंकों का मोबाइल नंबर दर्ज करें।',
          en: 'Fill in Occupation, Nominee name, Relationship to nominee, and Nominee’s 10-digit mobile number.',
        },
      },
      {
        title: { hi: 'चरण 4: पहचान दस्तावेज़ अपलोड करें', en: 'Step 4: Upload Identity Document' },
        detail: {
          hi: '"पहचान दस्तावेज़ का प्रकार" चुनें (Voter ID, Driving licence या Other approved ID) और 5 MB तक की JPG/PNG/WEBP/PDF फ़ाइल अपलोड करें।',
          en: 'Select Identity document type (Voter ID, Driving licence, or Other approved ID) and upload a JPG/PNG/WEBP/PDF file up to 5 MB.',
        },
        tip: {
          hi: 'डेमो में केवल नमूना फ़ाइल अपलोड करें; असली आधार या सरकारी दस्तावेज़ न डालें।',
          en: 'Upload only a sample file in this demo; do not upload real Aadhaar or personal documents.',
        },
      },
      {
        title: { hi: 'चरण 5 और 6: योजना चुनें, जाँचें और जमा करें', en: 'Steps 5 & 6: Select Plan, Review & Submit' },
        detail: {
          hi: 'वार्षिक (₹350 कुल) या आजीवन (₹3,100 कुल) योजना चुनें। सभी विवरण जाँचें—किसी हिस्से को बदलने के लिए "बदलें" दबाएँ—फिर नियम स्वीकार कर "रजिस्ट्रेशन जमा करें" पर क्लिक करें।',
          en: 'Choose Annual (₹350 total) or Lifetime (₹3,100 total). Review all groups using "Edit" if needed, accept the demo terms checkbox, and click "Submit registration".',
        },
      },
      {
        title: { hi: 'चरण 7: भुगतान पूरा करें और Member ID व मंज़ूरी देखें', en: 'Step 7: Complete Payment & Check Member ID / Approval' },
        detail: {
          hi: 'UPI, Google Pay, PhonePe, कार्ड या नेट बैंकिंग चुनकर "डेमो भुगतान करें" दबाएँ। पूरा होने पर "मेरा डैशबोर्ड" पर जाएँ—यहाँ आपको आपका नया FRCT-XXXX सदस्य ID और "मंज़ूरी बाकी / सक्रिय" स्थिति दिखेगी।',
          en: 'Select UPI, Google Pay, PhonePe, Card, or Net banking and click "Simulate payment". Open "My dashboard" to see your new FRCT-XXXX Member ID and approval status ("Pending" or "Active").',
        },
      },
    ],
  },
  {
    id: 'login',
    order: 2,
    published: true,
    category: 'account',
    iconKey: 'LogIn',
    title: { hi: '2. लॉगिन कैसे करें?', en: '2. How to Log In?' },
    summary: {
      hi: 'मोबाइल नंबर और पासवर्ड या डेमो OTP से सदस्य और एडमिन पोर्टल में प्रवेश करने का तरीका।',
      en: 'How to sign in to the Member or Admin portal using mobile number with password or demo OTP.',
    },
    route: 'login',
    routeLabel: { hi: 'लॉगिन पेज खोलें', en: 'Open Login Page' },
    mockupType: 'login',
    steps: [
      {
        title: { hi: 'लॉगिन पेज पर जाएँ', en: 'Go to the Login Page' },
        detail: {
          hi: 'ऊपर दाईं ओर "लॉगिन" बटन या फ़ुटर में "सदस्य लॉगिन / एडमिन लॉगिन" लिंक पर क्लिक करें।',
          en: 'Click "Log in" in the top bar or "Member login / Admin login" in the footer.',
        },
      },
      {
        title: { hi: 'मोबाइल नंबर और पासवर्ड या OTP चुनें', en: 'Choose Password or OTP Login' },
        detail: {
          hi: '10 अंकों का रजिस्टर्ड मोबाइल नंबर डालें। आप पासवर्ड से या "OTP से लॉगिन" चुनकर डेमो OTP (000000) से लॉगिन कर सकते हैं।',
          en: 'Enter your 10-digit mobile number. Use Password or click "Use OTP" and press "Show demo OTP" (000000).',
        },
      },
      {
        title: { hi: 'पासवर्ड भूल जाने पर क्या करें?', en: 'What if You Forget Your Password?' },
        detail: {
          hi: '"पासवर्ड भूल गए?" बटन दबाने पर डेमो संदेश दिखता है। आप तुरंत "OTP से लॉगिन" या सीधे "डेमो खोलें" बटन से डैशबोर्ड खोल सकते हैं।',
          en: 'Clicking "Forgot password?" displays the demo notice. You can immediately switch to "Use OTP" or click "Open demo" to access the portal.',
        },
      },
    ],
  },
  {
    id: 'profile',
    order: 3,
    published: true,
    category: 'account',
    iconKey: 'UserRound',
    title: { hi: '3. प्रोफाइल कैसे अपडेट करें?', en: '3. How to Update Your Profile?' },
    summary: {
      hi: 'मेरी प्रोफ़ाइल टैब से अपना नाम, मोबाइल नंबर, गाँव, ज़िला और ब्लॉक कैसे बदलें।',
      en: 'View and update your name, mobile number, village, district, and block from My Profile.',
    },
    route: 'member/profile',
    routeLabel: { hi: 'मेरी प्रोफ़ाइल खोलें', en: 'Open My Profile' },
    mockupType: 'profile',
    steps: [
      {
        title: { hi: 'मेरी प्रोफ़ाइल टैब खोलें', en: 'Open My Profile Tab' },
        detail: {
          hi: 'सदस्य डैशबोर्ड के बाएँ मेनू में "मेरी प्रोफ़ाइल" (#member/profile) पर क्लिक करें, या होम डैशबोर्ड पर "प्रोफ़ाइल अपडेट करें" बटन दबाएँ।',
          en: 'Click "My profile" (#member/profile) in the Member sidebar, or click "Update profile" on the Dashboard overview.',
        },
      },
      {
        title: { hi: 'अपनी जानकारी देखें', en: 'Review Existing Details' },
        detail: {
          hi: 'यहाँ आपका सदस्य ID, मोबाइल, ईमेल, गाँव, ज़िला, ब्लॉक और पूरा पता दिखाई देता है।',
          en: 'Your Member ID, Mobile, Email, Village, District, Block, and Address are displayed clearly.',
        },
      },
      {
        title: { hi: 'जानकारी बदलें और सहेजें', en: 'Edit and Save Changes' },
        detail: {
          hi: '"प्रोफ़ाइल बदलें" बटन दबाएँ, नाम, मोबाइल, गाँव, ज़िला या ब्लॉक बदलें और "सहेजें" पर क्लिक करें।',
          en: 'Click "Edit profile", update Name, Mobile, Village, District, or Block, and press "Save".',
        },
      },
    ],
  },
  {
    id: 'membership',
    order: 4,
    published: true,
    category: 'account',
    iconKey: 'IdCard',
    title: { hi: '4. सदस्यता कैसे देखें और कार्ड डाउनलोड करें?', en: '4. How to View Membership & Download Card?' },
    summary: {
      hi: 'अपनी सदस्यता की स्थिति, वैधता तारीख, QR डिजिटल कार्ड और SVG कार्ड डाउनलोड करना सीखें।',
      en: 'Check membership status, validity date, digital card preview, and download your card.',
    },
    route: 'member/membership',
    routeLabel: { hi: 'मेरी सदस्यता खोलें', en: 'Open My Membership' },
    mockupType: 'card',
    steps: [
      {
        title: { hi: 'सदस्य डैशबोर्ड या मेरी सदस्यता खोलें', en: 'Open Overview or My Membership' },
        detail: {
          hi: 'डैशबोर्ड (#member/overview) पर आपको स्थिति, ID और वैधता दिखती है। डिजिटल कार्ड देखने के लिए बाएँ मेनू से "मेरी सदस्यता" (#member/membership) चुनें।',
          en: 'Check status, ID, and validity on Overview (#member/overview), or open "My membership" (#member/membership) from the sidebar.',
        },
      },
      {
        title: { hi: 'सदस्यता स्थिति समझें', en: 'Understand Membership Status' },
        detail: {
          hi: '"मंज़ूरी बाकी" का मतलब है समिति की जाँच जारी है। एडमिन मंज़ूरी के बाद स्थिति "सक्रिय" हो जाती है।',
          en: '"Pending" means committee approval is awaited. Once approved by Admin, status turns "Active".',
        },
      },
      {
        title: { hi: 'कार्ड डाउनलोड करें', en: 'Download Membership Card' },
        detail: {
          hi: 'जब सदस्यता "सक्रिय" हो, तो "कार्ड डाउनलोड करें" बटन दबाएँ। आपका डिजिटल कार्ड SVG फ़ाइल के रूप में सेव हो जाएगा।',
          en: 'When your status is "Active", click "Download card" to save your digital membership card as an SVG file.',
        },
      },
    ],
  },
  {
    id: 'payment',
    order: 5,
    published: true,
    category: 'payments',
    iconKey: 'CreditCard',
    title: { hi: '5. पेमेंट कैसे करें?', en: '5. How to Make a Payment?' },
    summary: {
      hi: 'UPI, Google Pay, PhonePe, कार्ड या नेट बैंकिंग से सदस्यता शुल्क, नवीनीकरण या दान का डेमो भुगतान करें।',
      en: 'Pay membership fees, renewals, or donations using UPI, Google Pay, PhonePe, Card, or Net banking.',
    },
    route: 'member/renewal',
    routeLabel: { hi: 'सदस्यता नवीनीकरण / भुगतान खोलें', en: 'Open Renewal & Payment' },
    mockupType: 'payment',
    steps: [
      {
        title: { hi: 'भुगतान बटन (Pay) कहाँ मिलता है?', en: 'Where to Find Payment Buttons?' },
        detail: {
          hi: 'नए रजिस्ट्रेशन के चरण 7 (#register), सदस्य डैशबोर्ड पर "सदस्यता शुल्क भरें", "सदस्यता नवीनीकरण" (#member/renewal में "डेमो शुल्क भरें"), और "दान" (#member/donations में "डेमो दान करें") पर भुगतान का विकल्प मिलता है।',
          en: 'Payment options appear at Step 7 of Registration (#register), "Pay membership fee" on Overview, "Pay demo fee" in Renewal (#member/renewal), and "Make a demo donation" in Donations (#member/donations).',
        },
      },
      {
        title: { hi: 'UPI / Google Pay / PhonePe चुनें', en: 'Select UPI / Google Pay / PhonePe' },
        detail: {
          hi: 'भुगतान डायलॉग में कुल राशि देखें और UPI, Google Pay, PhonePe, Debit card, Credit card या Net banking में से एक चुनें।',
          en: 'Verify the total amount and pick UPI, Google Pay, PhonePe, Debit card, Credit card, or Net banking.',
        },
      },
      {
        title: { hi: 'भुगतान पूरा करें या असफल स्थिति समझें', en: 'Confirm Payment & Handle Failed Attempts' },
        detail: {
          hi: '"डेमो भुगतान करें" दबाएँ। यदि "डेमो भुगतान असफल" दिखे (या आप असफल भुगतान देखें दबाएँ), तो लेनदेन Failed के रूप में दर्ज होता है—फिर से "डेमो भुगतान करें" दबाकर तुरंत पुनः प्रयास करें। यह डेमो है, असली पैसा नहीं कटता।',
          en: 'Click "Simulate payment". If payment shows Failed, it is recorded in history and you can retry immediately. No real money is charged in this demo.',
        },
      },
    ],
  },
  {
    id: 'receipt',
    order: 6,
    published: true,
    category: 'payments',
    iconKey: 'Download',
    title: { hi: '6. पेमेंट रसीद कैसे डाउनलोड करें?', en: '6. How to Download a Payment Receipt?' },
    summary: {
      hi: 'अपने सफल भुगतानों की ट्रांज़ैक्शन ID देखें और रसीद डाउनलोड करें।',
      en: 'Check your Transaction ID and download receipts for successful payments.',
    },
    route: 'member/payments',
    routeLabel: { hi: 'भुगतान का रिकॉर्ड खोलें', en: 'Open Payment History' },
    mockupType: 'receipt',
    steps: [
      {
        title: { hi: 'भुगतान का रिकॉर्ड टैब खोलें', en: 'Open Payment History' },
        detail: {
          hi: 'सदस्य डैशबोर्ड के बाएँ मेनू में "भुगतान का रिकॉर्ड" (#member/payments) पर क्लिक करें।',
          en: 'Click "Payment history" (#member/payments) in the Member Dashboard sidebar.',
        },
      },
      {
        title: { hi: 'ट्रांज़ैक्शन ID और सफल स्थिति जाँचें', en: 'Check Transaction ID and Status' },
        detail: {
          hi: 'तालिका में हर भुगतान की ट्रांज़ैक्शन ID (जैसे TX-26081), विवरण, राशि, तारीख, तरीका और स्थिति दिखती है। केवल "सफल" (Successful) भुगतानों के लिए रसीद सक्रिय रहती है।',
          en: 'Each row shows Transaction ID (e.g., TX-26081), Purpose, Amount, Date, Method, and Status. Receipt download is enabled for "Successful" payments.',
        },
      },
      {
        title: { hi: 'रसीद बटन दबाएँ', en: 'Click the Receipt Button' },
        detail: {
          hi: 'उस पंक्ति के दाईं ओर "रसीद" (Receipt) बटन दबाएँ। आपकी ट्रांज़ैक्शन रसीद (.txt फ़ाइल) तुरंत डाउनलोड हो जाएगी।',
          en: 'Click the "Receipt" button in the Action column to download your demo receipt (.txt file) immediately.',
        },
      },
    ],
  },
  {
    id: 'marriage-sahyog',
    order: 7,
    published: true,
    category: 'sahyog',
    iconKey: 'HeartHandshake',
    title: { hi: '7. बेटी विवाह सहयोग कैसे करें?', en: '7. How to Contribute or Apply for Marriage Assistance?' },
    summary: {
      hi: 'विवाह सहायता योजना में दान (सहयोग) करने और सहायता के लिए आवेदन करने की पूरी प्रक्रिया।',
      en: 'How to contribute via Donations or apply under the Marriage Assistance (विवाह सहायता) scheme.',
    },
    route: 'member/donations',
    routeLabel: { hi: 'दान / विवाह सहायता खोलें', en: 'Open Donations' },
    mockupType: 'marriage',
    note: {
      hi: 'नोट: वर्तमान पोर्टल में "विवाह सहायता" (अधिकतम ₹25,000) सहायता योजना (#apply/marriage) और "दान" टैब (#member/donations) में उपलब्ध है। अलग से खाताधारक-वार या अलर्ट सूची अभी इस पोर्टल में नहीं है; सभी सूचनाएँ "सूचनाएँ" टैब में दिखती हैं।',
      en: 'Note: In the current portal, Marriage Assistance (up to ₹25,000) is available under Schemes (#apply/marriage) and Donations (#member/donations). Separate account-holder ledgers are not present; updates appear in Notifications.',
    },
    steps: [
      {
        title: { hi: 'विवाह सहायता में दान (सहयोग) कैसे करें?', en: 'How to Contribute to Marriage Assistance?' },
        detail: {
          hi: 'सदस्य डैशबोर्ड में "दान" (#member/donations) खोलें और "डेमो दान करें" बटन दबाएँ।',
          en: 'Open "Donations" (#member/donations) in the Member Dashboard and click "Make a demo donation".',
        },
      },
      {
        title: { hi: 'राशि और उद्देश्य चुनें', en: 'Enter Amount & Select Category' },
        detail: {
          hi: 'दान की राशि (₹1 से ₹1,00,000) भरें और "दान का उद्देश्य" ड्रॉपडाउन में "विवाह सहायता" (Marriage assistance) चुनें।',
          en: 'Enter an amount (₹1–₹1,00,000) and select "Marriage assistance" from the Donation category dropdown.',
        },
      },
      {
        title: { hi: 'भुगतान पूरा कर रसीद डाउनलोड करें', en: 'Complete Payment & Download Receipt' },
        detail: {
          hi: 'UPI/कार्ड से "डेमो भुगतान करें" दबाएँ। इसके बाद "दान" या "भुगतान का रिकॉर्ड" तालिका से "रसीद" बटन दबाकर रसीद डाउनलोड करें।',
          en: 'Complete the demo payment and download the receipt directly from the Donations or Payment history table.',
        },
      },
      {
        title: { hi: 'विवाह सहायता के लिए आवेदन कैसे करें?', en: 'How to Apply for Marriage Assistance?' },
        detail: {
          hi: 'सहायता प्राप्त करने के लिए "सहायता योजनाएँ" (#schemes) या "सहायता आवेदन" (#apply/marriage) खोलें, विवाह का प्रमाण और आय प्रमाण पत्र अपलोड कर आवेदन जमा करें।',
          en: 'To apply for assistance, open Assistance schemes (#schemes) or #apply/marriage, upload wedding proof and income certificate, and submit.',
        },
      },
    ],
  },
  {
    id: 'death-sahyog',
    order: 8,
    published: true,
    category: 'sahyog',
    iconKey: 'Flower2',
    title: { hi: '8. मृत्यु सहयोग कैसे करें?', en: '8. How to Contribute or Apply for Bereavement Assistance?' },
    summary: {
      hi: 'मृत्यु सहायता योजना में सहयोग (दान) करने, आवेदन जमा करने और भुगतान व रसीद देखने की विधि।',
      en: 'How to donate toward Bereavement Assistance (मृत्यु सहायता), submit an application, and download receipts.',
    },
    route: 'apply/death',
    routeLabel: { hi: 'मृत्यु सहायता आवेदन खोलें', en: 'Open Bereavement Application' },
    mockupType: 'death',
    note: {
      hi: 'नोट: वर्तमान पोर्टल में "मृत्यु सहायता" (अधिकतम ₹25,000) सहायता आवेदन (#apply/death) और "दान" (#member/donations) में उपलब्ध है। अलर्ट और स्थिति अपडेट "सूचनाएँ" (#member/notifications) और "सहायता आवेदन" (#member/applications) में दिखते हैं।',
      en: 'Note: Bereavement Assistance (up to ₹25,000) is implemented in Assistance Applications (#apply/death) and Donations (#member/donations). Updates appear in Notifications and Applications.',
    },
    steps: [
      {
        title: { hi: 'मृत्यु सहायता में सहयोग (दान) कैसे करें?', en: 'How to Contribute to Bereavement Assistance?' },
        detail: {
          hi: '"दान" (#member/donations) खोलें, "डेमो दान करें" दबाएँ, राशि भरें और उद्देश्य में "मृत्यु सहायता" चुनकर डेमो भुगतान पूरा करें।',
          en: 'Open "Donations" (#member/donations), click "Make a demo donation", choose "Bereavement assistance", and complete payment.',
        },
      },
      {
        title: { hi: 'मृत्यु सहायता आवेदन कैसे भरें?', en: 'How to Apply for Bereavement Assistance?' },
        detail: {
          hi: '"सहायता आवेदन" (#apply) खोलें और "मृत्यु सहायता" चुनें (या सीधे #apply/death खोलें)। माँगी गई राशि (अधिकतम ₹25,000) और कारण लिखें।',
          en: 'Open Assistance application (#apply) and choose "Bereavement assistance" (#apply/death). Enter requested amount (max ₹25,000) and details.',
        },
      },
      {
        title: { hi: 'ज़रूरी दस्तावेज़ अपलोड कर जमा करें', en: 'Upload Required Documents & Submit' },
        detail: {
          hi: 'मृत्यु प्रमाण पत्र और संबंध का प्रमाण (नमूना फ़ाइल, 5 MB तक) अपलोड करें, "आवेदन देखें" से जाँचें और "आवेदन जमा करें" दबाएँ।',
          en: 'Upload death certificate and proof of relationship (sample file up to 5 MB), preview, and click "Submit application".',
        },
      },
      {
        title: { hi: 'स्थिति जाँचें और रसीद डाउनलोड करें', en: 'Check Status & Download Receipt' },
        detail: {
          hi: 'आवेदन स्थिति #member/applications में देखें, और किए गए दान की रसीद #member/donations या #member/payments से डाउनलोड करें।',
          en: 'Track application progress at #member/applications, and download donation receipts from #member/donations or #member/payments.',
        },
      },
    ],
  },
  {
    id: 'annual-donation',
    order: 9,
    published: true,
    category: 'payments',
    iconKey: 'CalendarDays',
    title: { hi: '9. वार्षिक शुल्क एवं दान कैसे जमा करें?', en: '9. How to Pay Annual Renewal or Voluntary Donations?' },
    summary: {
      hi: 'वार्षिक सदस्यता नवीनीकरण (₹250) और स्वैच्छिक दान जमा करने, बाकी शुल्क जाँचने व रसीद पाने की विधि।',
      en: 'Pay annual membership renewal (₹250) or voluntary donations, check expiry, and download receipts.',
    },
    route: 'member/renewal',
    routeLabel: { hi: 'सदस्यता नवीनीकरण खोलें', en: 'Open Membership Renewal' },
    mockupType: 'donation',
    steps: [
      {
        title: { hi: 'वार्षिक शुल्क और वैधता कहाँ देखें?', en: 'Where to Check Annual Fee & Validity?' },
        detail: {
          hi: 'सदस्य डैशबोर्ड (#member/overview) या "सदस्यता नवीनीकरण" (#member/renewal) में आपकी वैधता तारीख और ₹250 वार्षिक नवीनीकरण शुल्क दिखता है (आजीवन सदस्यों के लिए नवीनीकरण आवश्यक नहीं है)।',
          en: 'Your expiry date and ₹250 annual renewal fee appear on Overview (#member/overview) and Renewal (#member/renewal) (disabled for Lifetime members).',
        },
      },
      {
        title: { hi: 'वार्षिक शुल्क या दान कैसे भरें?', en: 'How to Pay Annual Renewal or Donation?' },
        detail: {
          hi: 'नवीनीकरण के लिए #member/renewal में "डेमो शुल्क भरें" दबाएँ। अतिरिक्त दान के लिए #member/donations में "डेमो दान करें" दबाकर राशि (₹1–₹1,00,000) व योजना चुनें।',
          en: 'For renewal, click "Pay demo fee" in #member/renewal. For voluntary donations, click "Make a demo donation" in #member/donations and enter amount & category.',
        },
      },
      {
        title: { hi: 'पिछला रिकॉर्ड और रसीद देखें', en: 'View History & Download Receipt' },
        detail: {
          hi: 'उसी पेज के नीचे आपके पुराने नवीनीकरण/दान की तालिका, तारीख फ़िल्टर और "रसीद" डाउनलोड बटन मिलते हैं।',
          en: 'The table below shows all previous renewals/donations with date filters and a "Receipt" download button.',
        },
      },
    ],
  },
  {
    id: 'apply-assistance',
    order: 10,
    published: true,
    category: 'sahyog',
    iconKey: 'ClipboardList',
    title: { hi: '10. सहयोग आवेदन कैसे करें?', en: '10. How to Submit an Assistance Application?' },
    summary: {
      hi: 'विवाह, चिकित्सा, शिक्षा, मृत्यु या आर्थिक सहायता के लिए ऑनलाइन आवेदन भरने, मसौदा सहेजने और जमा करने की विधि।',
      en: 'Apply for Marriage, Medical, Education, Bereavement, or Financial assistance, save drafts, and submit.',
    },
    route: 'apply',
    routeLabel: { hi: 'सहायता आवेदन फ़ॉर्म खोलें', en: 'Open Application Form' },
    mockupType: 'apply',
    steps: [
      {
        title: { hi: 'आवेदन फ़ॉर्म खोलें और योजना चुनें', en: 'Open Form & Select a Scheme' },
        detail: {
          hi: 'डैशबोर्ड में "सहायता आवेदन" → "नया आवेदन" दबाएँ (#apply), या पब्लिक पेज "सहायता योजनाएँ" (#schemes) से योजना के नीचे "आवेदन करें" चुनें। 5 योजनाएँ हैं: विवाह (₹25,000), चिकित्सा (₹30,000), शिक्षा (₹15,000), मृत्यु (₹25,000), आर्थिक (₹20,000)।',
          en: 'Go to Assistance applications → "New application" (#apply), or click "Apply now" on #schemes. Choose from Marriage (₹25k), Medical (₹30k), Education (₹15k), Bereavement (₹25k), or Financial (₹20k).',
        },
      },
      {
        title: { hi: 'राशि, विवरण और दस्तावेज़ भरें', en: 'Fill Amount, Details & Upload Document' },
        detail: {
          hi: 'आपका नाम, सदस्य ID, मोबाइल और गाँव अपने-आप भर जाते हैं। माँगी गई राशि, योजना के अनुसार दस्तावेज़ (5 MB तक PDF/JPG/PNG/WEBP) और कारण भरें।',
          en: 'Applicant name, Membership ID, Mobile, and Village are pre-filled. Enter requested amount, upload the supporting document (up to 5 MB), and write the reason.',
        },
      },
      {
        title: { hi: 'मसौदा सहेजें या जाँचकर जमा करें', en: 'Save as Draft or Preview & Submit' },
        detail: {
          hi: 'आप चाहें तो "मसौदा सहेजें" दबाकर बाद में पूरा कर सकते हैं, या "आवेदन देखें" → "आवेदन जमा करें" दबाकर SA-XXXX आवेदन ID प्राप्त कर सकते हैं।',
          en: 'Use "Save as draft" to finish later, or click "Preview application" → "Submit application" to receive your SA-XXXX Application ID.',
        },
      },
    ],
  },
  {
    id: 'application-status',
    order: 11,
    published: true,
    category: 'sahyog',
    iconKey: 'Activity',
    title: { hi: '11. आवेदन की स्थिति कैसे देखें?', en: '11. How to Track Application Status?' },
    summary: {
      hi: 'अपने जमा किए गए और मसौदा आवेदनों की जाँच, 5-चरणीय टाइमलाइन और हर स्टेटस का मतलब समझें।',
      en: 'Track submitted and draft applications, view the 5-step progress timeline, and understand every status.',
    },
    route: 'member/applications',
    routeLabel: { hi: 'मेरे आवेदन देखें', en: 'View My Applications' },
    mockupType: 'applications',
    steps: [
      {
        title: { hi: 'सहायता आवेदन सूची खोलें', en: 'Open Assistance Applications List' },
        detail: {
          hi: 'सदस्य डैशबोर्ड के बाएँ मेनू (या मोबाइल निचले मेनू) से "सहायता आवेदन" (#member/applications) खोलें।',
          en: 'Open "Assistance applications" (#member/applications) from the Member sidebar or mobile bottom bar.',
        },
      },
      {
        title: { hi: 'खोजें और फ़िल्टर करें', en: 'Search & Filter Applications' },
        detail: {
          hi: 'आप आवेदन ID से खोज सकते हैं या "स्थिति" और "योजना" के आधार पर अपने आवेदन फ़िल्टर कर सकते हैं।',
          en: 'Search by Application ID or filter by Status and Scheme.',
        },
      },
      {
        title: { hi: 'विवरण और 5-चरणीय टाइमलाइन देखें', en: 'Open Details & 5-Step Timeline' },
        detail: {
          hi: 'किसी भी आवेदन के सामने "विवरण देखें" दबाएँ (या मसौदा के लिए "मसौदा खोलें")। पॉपअप में 5 चरण दिखते हैं: 1. आवेदन जमा, 2. दस्तावेज़ की जाँच, 3. समिति की जाँच, 4. फ़ैसला, 5. सहायता का भुगतान।',
          en: 'Click "View details" (or "Open draft" for drafts). The modal shows a 5-step timeline: Submitted → Document verification → Committee review → Decision → Assistance disbursement.',
        },
      },
      {
        title: { hi: 'हर स्थिति का मतलब समझें', en: 'Understand Status Meanings' },
        detail: {
          hi: '• जमा हुआ (Submitted): आवेदन प्राप्त हुआ • जाँच जारी (Under review): समिति देख रही है • दस्तावेज़ चाहिए (Documents required): अतिरिक्त कागज़ ज़रूरी • मंज़ूर (Approved): सहायता स्वीकृत • अस्वीकृत (Rejected): आवेदन अस्वीकृत • भुगतान जारी (Payment released): सहायता राशि जारी कर दी गई है।',
          en: '• Submitted: Received • Under review: Committee reviewing • Documents required: Additional proof needed • Approved: Approved • Rejected: Not approved • Payment released: Assistance disbursed.',
        },
      },
    ],
  },
  {
    id: 'rules',
    order: 12,
    published: true,
    category: 'rules',
    iconKey: 'ShieldCheck',
    title: { hi: '12. नियमावली और पात्रता कैसे पढ़ें?', en: '12. How to Read Rules, Eligibility & Terms?' },
    summary: {
      hi: 'सदस्यता नियम, सभी 5 सहायता योजनाओं की पात्रता, ज़रूरी दस्तावेज़ और ट्रस्ट की घोषणाएँ कहाँ पढ़ें।',
      en: 'Where to read membership rules, eligibility for all 5 schemes, required documents, and latest notices.',
    },
    route: 'schemes',
    routeLabel: { hi: 'योजनाएँ व पात्रता देखें', en: 'View Schemes & Rules' },
    mockupType: 'rules',
    note: {
      hi: 'नोट: वर्तमान वेबसाइट पर नियम व पात्रता सीधे वेब पेज (#membership, #schemes, #terms, #privacy) पर पढ़ी जा सकती है; अलग PDF नियमावली डाउनलोड बटन नहीं है।',
      en: 'Note: Rules and eligibility are displayed directly on #membership, #schemes, #terms, and #privacy; there is no separate PDF rules download button.',
    },
    steps: [
      {
        title: { hi: 'सदस्यता नियम और FAQs पढ़ें', en: 'Read Membership Rules' },
        detail: {
          hi: 'मुख्य मेनू में "सदस्यता" (#membership) खोलें। यहाँ "कौन सदस्य बन सकता है?" (18+ वर्ष के निवासी), "सदस्यता नियम" और अक्सर पूछे जाने वाले सवाल दिए हैं।',
          en: 'Open "Membership" (#membership) from the top menu to read "Who can join?" (residents aged 18+), Membership rules, and FAQs.',
        },
      },
      {
        title: { hi: 'विवाह, मृत्यु व अन्य योजनाओं की पात्रता देखें', en: 'Read Scheme Eligibility & Documents' },
        detail: {
          hi: '"सहायता योजनाएँ" (#schemes) पर जाएँ। यहाँ विवाह, चिकित्सा, शिक्षा, मृत्यु और आर्थिक सहायता की पात्रता, अधिकतम राशि और ज़रूरी दस्तावेज़ लिखे हैं।',
          en: 'Open "Assistance schemes" (#schemes) to inspect eligibility, maximum assistance amount, and required documents for all 5 schemes.',
        },
      },
      {
        title: { hi: 'नियम-शर्तें और नई सूचनाएँ देखें', en: 'Check Terms & Latest Notices' },
        detail: {
          hi: 'फ़ुटर में "नियम और शर्तें" (#terms) तथा "गोपनीयता नीति" (#privacy) पढ़ें। ताज़ा घोषणाएँ होमपेज और सदस्य डैशबोर्ड के "सूचनाएँ" (#member/notifications) में दिखती हैं।',
          en: 'Read "Terms and conditions" (#terms) and "Privacy policy" (#privacy) in the footer, and check latest announcements on the homepage or #member/notifications.',
        },
      },
    ],
  },
  {
    id: 'payment-history',
    order: 13,
    published: true,
    category: 'payments',
    iconKey: 'Wallet',
    title: { hi: '13. अपना पेमेंट हिस्ट्री कैसे देखें?', en: '13. How to View Your Payment History?' },
    summary: {
      hi: 'तारीख, स्थिति और ट्रांज़ैक्शन ID के हिसाब से अपने सभी पुराने भुगतान खोजें और रसीद पाएँ।',
      en: 'Search and filter all past payments by date, status, or Transaction ID and download receipts.',
    },
    route: 'member/payments',
    routeLabel: { hi: 'भुगतान का रिकॉर्ड खोलें', en: 'Open Payment History' },
    mockupType: 'history',
    steps: [
      {
        title: { hi: 'भुगतान का रिकॉर्ड खोलें', en: 'Open Payment History' },
        detail: {
          hi: 'सदस्य डैशबोर्ड में "भुगतान का रिकॉर्ड" (#member/payments) पर जाएँ। डैशबोर्ड होम पर भी कुल भुगतान और कुल दान की रकम दिखती है।',
          en: 'Go to "Payment history" (#member/payments) in the Member Dashboard. Summary totals also appear on Overview.',
        },
      },
      {
        title: { hi: 'स्थिति, शब्द या तारीख से फ़िल्टर करें', en: 'Filter by Status, Search, or Date' },
        detail: {
          hi: 'ऊपर दिए गए फ़िल्टर से "सफल / मंज़ूरी बाकी / असफल / वापस किया" चुनें, ID या उद्देश्य लिखकर खोजें, या "इस तारीख से / इस तारीख तक" चुनें।',
          en: 'Filter by Status (Successful, Pending, Failed, Refunded), search by Transaction ID or purpose, or select From/To dates.',
        },
      },
      {
        title: { hi: 'पुरानी रसीद डाउनलोड करें', en: 'Download Any Past Receipt' },
        detail: {
          hi: 'तालिका के दाईं ओर "रसीद" बटन दबाकर किसी भी पुराने सफल भुगतान की रसीद दोबारा डाउनलोड करें।',
          en: 'Click "Receipt" next to any past Successful transaction to re-download it anytime.',
        },
      },
    ],
  },
  {
    id: 'contact-support',
    order: 14,
    published: true,
    category: 'support',
    iconKey: 'Headphones',
    title: { hi: '14. सहायता के लिए संपर्क कैसे करें?', en: '14. How to Contact Support?' },
    summary: {
      hi: 'WhatsApp सहायता, कार्यालय पता, फ़ोन, ईमेल और ऑनलाइन शिकायत/सहायता टिकट दर्ज करने की विधि।',
      en: 'Use WhatsApp Help, office phone/email, or submit a support query and track your ticket number.',
    },
    route: 'help/support',
    routeLabel: { hi: 'सहायता टिकट व संपर्क खोलें', en: 'Open Support & Tickets' },
    mockupType: 'support',
    steps: [
      {
        title: { hi: 'WhatsApp या संपर्क पेज का उपयोग करें', en: 'Use WhatsApp Button or Contact Page' },
        detail: {
          hi: 'किसी भी पब्लिक पेज पर नीचे दाईं ओर हरे "WhatsApp" बटन या ऊपर "मदद चाहिए?" पर क्लिक करें, या "संपर्क" (#contact) पेज खोलें।',
          en: 'Click the floating green "WhatsApp" button, "Need help?" in the top utility bar, or open the Contact page (#contact).',
        },
      },
      {
        title: { hi: 'ऑनलाइन सहायता टिकट (Query) दर्ज करें', en: 'Submit a Support Query Ticket' },
        detail: {
          hi: 'सहायता केंद्र के "संपर्क एवं सहायता टिकट" सेक्शन या सदस्य डैशबोर्ड में "मदद और सहयोग" (#member/support) पर अपना नाम, मोबाइल और सवाल लिखकर जमा करें।',
          en: 'Submit your name, mobile, and question in the Help Center Support section or in Member Dashboard → "Help & support" (#member/support).',
        },
      },
      {
        title: { hi: 'टिकट नंबर से स्थिति और एडमिन जवाब देखें', en: 'Track Ticket Status & Admin Reply' },
        detail: {
          hi: 'जमा करते ही आपको एक टिकट नंबर (जैसे TKT-101) मिलता है। आप सहायता केंद्र के टिकट ट्रैकर में स्थिति (Open / In Progress / Resolved) और एडमिन का जवाब देख सकते हैं।',
          en: 'You receive a Ticket ID (e.g., TKT-101) immediately. Track status (Open / In Progress / Resolved) and read the Admin reply right in the tracker.',
        },
      },
    ],
  },
]

export const adminModuleGuides: AdminModuleGuide[] = [
  {
    id: 'overview',
    tabRoute: 'admin/overview',
    title: { hi: '1. एडमिन डैशबोर्ड (Dashboard)', en: '1. Admin Dashboard (Overview)' },
    whereToFind: { hi: 'एडमिन साइडबार में पहला टैब "डैशबोर्ड" (#admin/overview)।', en: 'First tab "Dashboard" (#admin/overview) in the Admin sidebar.' },
    infoAvailable: { hi: '7 प्रमुख आँकड़े (कुल सदस्य, सक्रिय, मंज़ूरी बाकी, समाप्त, सदस्यता आय, कुल दान, बाकी आवेदन), 6 चार्ट और हाल की 6 गतिविधियाँ।', en: '7 KPI cards (Total/Active/Pending/Expired members, Membership revenue, Donations, Pending assistance), 6 bar charts, and 6 recent activities.' },
    howToAdd: { hi: 'यहाँ से नया रिकॉर्ड सीधे नहीं जोड़ा जाता; संबंधित टैब (सदस्य, भुगतान आदि) का उपयोग करें।', en: 'Read-only overview; add records in the respective management tabs.' },
    howToView: { hi: 'डैशबोर्ड खोलते ही सभी आँकड़े, ग्राफ़ और हाल की गतिविधियाँ दिखती हैं।', en: 'All KPIs, charts, and recent activity appear automatically.' },
    howToEdit: { hi: 'डेटा अन्य टैब में बदलते ही डैशबोर्ड अपने-आप अपडेट हो जाता है।', en: 'Metrics update automatically as changes are made in other tabs.' },
    howToDelete: { hi: 'यहाँ से रिकॉर्ड हटाए नहीं जाते।', en: 'Deletion is not performed from Overview.' },
    searchAndFilter: { hi: 'अधिकांश फ़िल्टर "रिपोर्ट" टैब में हैं; डैशबोर्ड ताज़ा सारांश दिखाता है।', en: 'Detailed date/type filters are in Reports; Dashboard shows live summary.' },
    exportReports: { hi: 'CSV या प्रिंट/PDF निर्यात के लिए "रिपोर्ट" (#admin/reports) टैब खोलें।', en: 'Use the Reports tab (#admin/reports) for CSV and Print/PDF exports.' },
    permissions: { hi: 'Super Admin तथा Reports/Overview देखने की अनुमति वाले एडमिन।', en: 'Super Admin and roles with Reports/Overview access.' },
  },
  {
    id: 'members',
    tabRoute: 'admin/members',
    title: { hi: '2. सदस्य प्रबंधन और नया सदस्य (Members & Add Member)', en: '2. Member Management & New Member Registration' },
    whereToFind: { hi: 'एडमिन साइडबार में "सदस्य" (#admin/members)।', en: 'Click "Members" (#admin/members) in the Admin sidebar.' },
    infoAvailable: { hi: 'सदस्य ID, नाम, मोबाइल, गाँव, ज़िला, योजना, रजिस्ट्रेशन तारीख और स्थिति।', en: 'Member ID, Name, Mobile, Village, District, Plan, Registration date, and Status.' },
    howToAdd: { hi: '"नया सदस्य" बटन से एक सदस्य जोड़ें, या "एक साथ जोड़ें" (Bulk import) से "नाम,गाँव,ज़िला,ब्लॉक" प्रारूप में कई सदस्य जोड़ें।', en: 'Click "Add member" for a single entry, or "Bulk import" with lines formatted as name,village,district,block.' },
    howToView: { hi: 'तालिका में किसी भी सदस्य के सामने "विवरण" (Details) बटन दबाकर पूरी प्रोफ़ाइल, योजना, दस्तावेज़ व भुगतान स्थिति देखें।', en: 'Click "Details" on any row to inspect full member profile, plan, identity document, and payment status.' },
    howToEdit: { hi: 'सदस्य विवरण मोडल में "बदलें" दबाकर नाम, मोबाइल, गाँव, ज़िला, ब्लॉक संपादित करें या स्थिति (मंज़ूर/अस्वीकार/निलंबित/अधिक जानकारी) बदलें।', en: 'Inside the Details modal, click "Edit" to modify details or use status buttons (Approve, Reject, Suspend, Request more info).' },
    howToDelete: { hi: 'सदस्य विवरण मोडल में लाल "हटाएँ" (Delete) बटन दबाएँ और पुष्टि करें।', en: 'Click "Delete" inside the Member Details modal and confirm deletion.' },
    searchAndFilter: { hi: 'नाम/ID/गाँव/मोबाइल से खोजें; ज़िला, ब्लॉक, गाँव, स्थिति और तारीख सीमा से फ़िल्टर करें।', en: 'Search by Name/ID/Village/Mobile; filter by District, Block, Village, Status, and Date range.' },
    exportReports: { hi: 'फ़िल्टर की गई सूची डाउनलोड करने के लिए "Excel के लिए CSV" बटन दबाएँ।', en: 'Click "Excel-compatible CSV" to export the filtered member list.' },
    permissions: { hi: '"Members" अनुमति वाले एडमिन (Super Admin, District/Block/Village Admin)।', en: 'Requires "Members" permission (Super Admin, District/Block/Village Admin).' },
  },
  {
    id: 'approvals',
    tabRoute: 'admin/approvals',
    title: { hi: '3. सदस्यता मंज़ूरी (Membership Approvals)', en: '3. Membership Approvals' },
    whereToFind: { hi: 'एडमिन साइडबार में "सदस्यता मंज़ूरी" (#admin/approvals)।', en: 'Click "Membership approvals" (#admin/approvals) in the Admin sidebar.' },
    infoAvailable: { hi: 'केवल "मंज़ूरी बाकी" (Pending) सदस्यता आवेदनों की सूची।', en: 'Pre-filtered list of all registrations with "Pending" approval status.' },
    howToAdd: { hi: 'नए रजिस्ट्रेशन (#register) और एडमिन द्वारा जोड़े गए Pending सदस्य यहाँ अपने-आप आते हैं।', en: 'New registrations from #register and pending entries appear here automatically.' },
    howToView: { hi: 'सदस्य के आगे "विवरण" पर क्लिक करके पहचान दस्तावेज़ व भुगतान स्थिति जाँचें।', en: 'Click "Details" to inspect the applicant’s sample identity document and payment status.' },
    howToEdit: { hi: 'विवरण मोडल में "मंज़ूर करें" (Active), "अस्वीकार करें" (Rejected), "निलंबित करें" या "अधिक जानकारी माँगें" दबाएँ।', en: 'Use "Approve", "Reject", "Suspend", or "Request more information" inside the Details modal.' },
    howToDelete: { hi: 'आवश्यक होने पर विवरण मोडल में "हटाएँ" विकल्प से रिकॉर्ड हटाया जा सकता है।', en: 'Records can be removed via "Delete" inside the Details modal if needed.' },
    searchAndFilter: { hi: 'खोज बॉक्स, ज़िला, ब्लॉक, गाँव और तारीख फ़िल्टर उपलब्ध हैं।', en: 'Search box plus District, Block, Village, and Date range filters.' },
    exportReports: { hi: 'सदस्य रिपोर्ट के लिए "सदस्य" या "रिपोर्ट" टैब से CSV एक्सपोर्ट करें।', en: 'Export member CSV reports from the Members or Reports tab.' },
    permissions: { hi: '"Members" अनुमति व समिति अनुमोदन अधिकार वाले एडमिन।', en: 'Requires "Members" approval permission.' },
  },
  {
    id: 'plans',
    tabRoute: 'admin/plans',
    title: { hi: '4. सदस्यता योजनाएँ (Membership Plans)', en: '4. Membership Plans' },
    whereToFind: { hi: 'एडमिन साइडबार में "सदस्यता योजनाएँ" (#admin/plans)।', en: 'Click "Membership plans" (#admin/plans) in the Admin sidebar.' },
    infoAvailable: { hi: 'वार्षिक (रजिस्ट्रेशन ₹100 + शुल्क ₹250) और आजीवन (रजिस्ट्रेशन ₹100 + शुल्क ₹3,000) योजनाओं की शुल्क तालिका।', en: 'Fee table for Annual (₹100 registration + ₹250 fee) and Lifetime (₹100 + ₹3,000 fee) plans.' },
    howToAdd: { hi: 'वर्तमान डेमो में दोनों मानक योजनाएँ पूर्व-निर्धारित हैं।', en: 'Both standard plans are pre-configured in the current demo.' },
    howToView: { hi: 'टैब खोलने पर सीधे योजना और शुल्क की तालिका दिखती है।', en: 'Opens directly to the fee structure table.' },
    howToEdit: { hi: 'फ़िलहाल योजना शुल्क डेमो में लॉक हैं; वेबसाइट जानकारी #admin/content में बदली जा सकती है।', en: 'Plan rates are fixed in this demo; descriptive text can be edited in Website content.' },
    howToDelete: { hi: 'योजनाएँ हटाने का विकल्प नहीं है।', en: 'Plans cannot be deleted.' },
    searchAndFilter: { hi: 'केवल 2 योजनाएँ होने के कारण फ़िल्टर की आवश्यकता नहीं है।', en: 'No filter required for the two plan rows.' },
    exportReports: { hi: 'योजना-वार सदस्य वितरण चार्ट "डैशबोर्ड" और "रिपोर्ट" में देखें।', en: 'Plan distribution analytics are available in Overview and Reports.' },
    permissions: { hi: 'Super Admin / सभी डैशबोर्ड एडमिन।', en: 'Viewable by Admin workspace users.' },
  },
  {
    id: 'payments',
    tabRoute: 'admin/payments',
    title: { hi: '5. भुगतान प्रबंधन और रसीद (Payments & Receipts)', en: '5. Payment Management & Receipts' },
    whereToFind: { hi: 'एडमिन साइडबार में "भुगतान" (#admin/payments)।', en: 'Click "Payments" (#admin/payments) in the Admin sidebar.' },
    infoAvailable: { hi: 'सभी सदस्यों के ट्रांज़ैक्शन: ID, सदस्य का नाम, विवरण (Membership/Donation/Renewal), राशि, तारीख, तरीका और स्थिति।', en: 'All transactions across members: ID, Member name, Purpose, Amount, Date, Method, and Status.' },
    howToAdd: { hi: 'रजिस्ट्रेशन, नवीनीकरण और दान से होने वाले सभी लेनदेन यहाँ अपने-आप जुड़ते हैं।', en: 'Transactions from registration, renewal, and donations are recorded here automatically.' },
    howToView: { hi: 'तालिका में सभी लेनदेन दिखते हैं; सफल भुगतानों की "रसीद" (.txt) डाउनलोड की जा सकती है।', en: 'View all rows; click "Receipt" on Successful payments to download the .txt receipt.' },
    howToEdit: { hi: 'भुगतान रिकॉर्ड सुरक्षा हेतु सीधे संपादित नहीं किए जाते।', en: 'Transaction records are immutable for audit integrity.' },
    howToDelete: { hi: 'लेनदेन हटाए नहीं जाते।', en: 'Transactions cannot be deleted.' },
    searchAndFilter: { hi: 'भुगतान स्थिति (Successful/Pending/Failed/Refunded), खोज (ID/सदस्य/उद्देश्य) और तारीख सीमा से फ़िल्टर करें।', en: 'Filter by Status, search by ID/member/purpose, and filter by From/To dates.' },
    exportReports: { hi: '"रिपोर्ट (CSV)" बटन दबाकर वर्तमान फ़िल्टर किए गए लेनदेन CSV में डाउनलोड करें।', en: 'Click "Export report (CSV)" to download filtered transactions.' },
    permissions: { hi: '"Payments" अनुमति वाले एडमिन (Super Admin, Finance Admin)।', en: 'Requires "Payments" permission (Super Admin, Finance Admin).' },
  },
  {
    id: 'donations',
    tabRoute: 'admin/donations',
    title: { hi: '6. दान प्रबंधन (Donation Management)', en: '6. Donation Management' },
    whereToFind: { hi: 'एडमिन साइडबार में "दान" (#admin/donations)।', en: 'Click "Donations" (#admin/donations) in the Admin sidebar.' },
    infoAvailable: { hi: 'केवल "दान" (Donation) उद्देश्य वाले सभी लेनदेन, राशि, तारीख, भुगतान माध्यम और रसीद।', en: 'All Donation transactions with Member name, Amount, Date, Method, Status, and Receipt.' },
    howToAdd: { hi: 'सदस्य पोर्टल (#member/donations) से किए गए सभी दान यहाँ दिखते हैं।', en: 'Donations made in the Member Portal (#member/donations) appear here.' },
    howToView: { hi: 'तालिका में दान देखें और सफल दान के सामने "रसीद" बटन से रसीद डाउनलोड करें।', en: 'Inspect all donations and download receipts for Successful entries.' },
    howToEdit: { hi: 'ऑडिट के लिए दान रिकॉर्ड संपादित नहीं होते।', en: 'Donation records are read-only.' },
    howToDelete: { hi: 'हटाने की अनुमति नहीं है।', en: 'Cannot be deleted.' },
    searchAndFilter: { hi: 'स्थिति, खोज और तारीख सीमा से फ़िल्टर उपलब्ध हैं।', en: 'Filter by Status, Search query, and Date range.' },
    exportReports: { hi: '"रिपोर्ट (CSV)" से दान रिकॉर्ड एक्सपोर्ट करें।', en: 'Use "Export report (CSV)" to download donation data.' },
    permissions: { hi: '"Payments" / "Reports" अनुमति वाले एडमिन।', en: 'Requires "Payments" or "Reports" permission.' },
  },
  {
    id: 'applications',
    tabRoute: 'admin/applications',
    title: { hi: '7. सहायता आवेदन प्रबंधन (Application Management)', en: '7. Assistance Application Management' },
    whereToFind: { hi: 'एडमिन साइडबार में "सहायता आवेदन" (#admin/applications)।', en: 'Click "Assistance applications" (#admin/applications) in the Admin sidebar.' },
    infoAvailable: { hi: 'सभी जमा किए गए सहायता आवेदन (Draft को छोड़कर): ID, सदस्य, योजना (विवाह/चिकित्सा/शिक्षा/मृत्यु/आर्थिक), तारीख, राशि और स्थिति।', en: 'All submitted applications (excluding drafts): ID, Member, Scheme, Date, Amount, and Status.' },
    howToAdd: { hi: 'सदस्य #apply फ़ॉर्म से नए आवेदन जमा करते हैं।', en: 'Members submit applications through #apply.' },
    howToView: { hi: '"विवरण देखें" दबाकर पूरा विवरण, अपलोड किया गया दस्तावेज़, 5-चरणीय टाइमलाइन और गतिविधि इतिहास देखें।', en: 'Click "View details" to read the description, document filename, 5-step timeline, and activity log.' },
    howToEdit: { hi: 'विवरण मोडल के एडमिन फ़ॉर्म से कार्रवाई चुनें (Submitted / Under review / Documents required / Approved / Rejected / Payment released), मंज़ूर राशि, जाँच करने वाला व नोट लिखकर "बदलाव सहेजें" दबाएँ।', en: 'Update Status, Approved amount, Assigned reviewer, and Internal note in the Details modal and click "Save changes".' },
    howToDelete: { hi: 'ऑडिट रिकॉर्ड के लिए आवेदन हटाए नहीं जाते; अस्वीकृत करने के लिए Rejected चुनें।', en: 'Applications are retained for audit; use "Rejected" status instead of deleting.' },
    searchAndFilter: { hi: 'खोज (ID/सदस्य), स्थिति और योजना फ़िल्टर।', en: 'Search by ID/member and filter by Status or Scheme.' },
    exportReports: { hi: 'सहायता वितरण रिपोर्ट "रिपोर्ट" (#admin/reports) टैब से एक्सपोर्ट करें।', en: 'Export assistance distribution reports from #admin/reports.' },
    permissions: { hi: '"Applications" अनुमति (Super Admin, Application Reviewer)।', en: 'Requires "Applications" permission (Super Admin, Application Reviewer).' },
  },
  {
    id: 'committee',
    tabRoute: 'admin/committee',
    title: { hi: '8. समिति प्रबंधन (Committee Management)', en: '8. Committee Management' },
    whereToFind: { hi: 'एडमिन साइडबार में "समिति प्रबंधन" (#admin/committee)।', en: 'Click "Committee management" (#admin/committee) in the Admin sidebar.' },
    infoAvailable: { hi: 'पब्लिक वेबसाइट (#home, #about, #committee) पर दिखने वाले समिति सदस्यों के नाम।', en: 'Committee member names displayed on the Public website (#home, #about, #committee).' },
    howToAdd: { hi: 'टेक्स्ट बॉक्स में नई पंक्ति में नाम जोड़ें और "सहेजें" दबाएँ।', en: 'Add a new line with the member’s name in the text area and click "Save".' },
    howToView: { hi: 'टेक्स्ट बॉक्स में वर्तमान सूची और वेबसाइट के #committee पेज पर प्रोफ़ाइल कार्ड दिखते हैं।', en: 'Current names appear in the editor and as cards on #committee.' },
    howToEdit: { hi: 'किसी भी पंक्ति में नाम बदलकर "सहेजें" दबाएँ।', en: 'Edit any line and click "Save".' },
    howToDelete: { hi: 'किसी सदस्य को हटाने के लिए उसकी पंक्ति मिटाकर "सहेजें" दबाएँ।', en: 'Remove a line and click "Save" to delete a committee member.' },
    searchAndFilter: { hi: 'सरल पंक्ति-आधारित संपादक है; फ़िल्टर की ज़रूरत नहीं।', en: 'Direct line-by-line list editor.' },
    exportReports: { hi: 'समिति सूची सीधे टेक्स्ट से कॉपी की जा सकती है।', en: 'Copy names directly from the text box.' },
    permissions: { hi: '"Content" अनुमति या Super Admin।', en: 'Requires "Content" permission or Super Admin.' },
  },
  {
    id: 'villages',
    tabRoute: 'admin/villages',
    title: { hi: '9. गाँव प्रबंधन (Village Management)', en: '9. Village Management' },
    whereToFind: { hi: 'एडमिन साइडबार में "गाँव प्रबंधन" (#admin/villages)।', en: 'Click "Village management" (#admin/villages) in the Admin sidebar.' },
    infoAvailable: { hi: 'प्रत्येक पंजीकृत गाँव का नाम और उस गाँव में कुल सदस्यों की संख्या।', en: 'Each registered village name and its member count.' },
    howToAdd: { hi: 'जब कोई नया गाँव किसी सदस्य की प्रोफ़ाइल में जुड़ता है, वह यहाँ अपने-आप सूची में आ जाता है।', en: 'New villages appear automatically when a member is added or registers with that village.' },
    howToView: { hi: 'तालिका में गाँव और सदस्य संख्या देखें।', en: 'View village counts in the table.' },
    howToEdit: { hi: 'सदस्य के गाँव को "सदस्य" (#admin/members) टैब से बदला जा सकता है।', en: 'Edit a member’s village from the Members tab (#admin/members).' },
    howToDelete: { hi: 'सदस्य हटने/बदलने पर खाली गाँव अपने-आप हट जाता है।', en: 'Empty villages disappear automatically when no members belong to them.' },
    searchAndFilter: { hi: 'गाँव-वार सदस्य सूची देखने के लिए #admin/members में गाँव फ़िल्टर का उपयोग करें।', en: 'Use the Village filter in #admin/members to inspect individual members.' },
    exportReports: { hi: 'गाँव-वार रिपोर्ट "रिपोर्ट" (#admin/reports → गाँव के अनुसार) से CSV में निर्यात करें।', en: 'Export Village-wise CSV reports from #admin/reports.' },
    permissions: { hi: '"Members" / "Reports" अनुमति वाले एडमिन।', en: 'Admin users with Members/Reports access.' },
  },
  {
    id: 'districts',
    tabRoute: 'admin/districts',
    title: { hi: '10. ज़िला प्रबंधन (District Management)', en: '10. District Management' },
    whereToFind: { hi: 'एडमिन साइडबार में "ज़िला प्रबंधन" (#admin/districts)।', en: 'Click "District management" (#admin/districts) in the Admin sidebar.' },
    infoAvailable: { hi: 'प्रत्येक ज़िले का नाम और उस ज़िले में पंजीकृत सदस्यों की संख्या।', en: 'Registered districts and total member counts per district.' },
    howToAdd: { hi: 'नए सदस्य पंजीकरण के साथ नया ज़िला स्वतः जुड़ जाता है।', en: 'Districts are added automatically from member records.' },
    howToView: { hi: 'टैब खोलने पर ज़िला-वार तालिका दिखती है।', en: 'Table displays all districts and counts.' },
    howToEdit: { hi: 'सदस्य का ज़िला "सदस्य" (#admin/members) से अपडेट करें।', en: 'Update a member’s district in #admin/members.' },
    howToDelete: { hi: 'ज़िला अपने-आप सदस्य डेटा से सिंक रहता है।', en: 'Synced automatically with member data.' },
    searchAndFilter: { hi: '#admin/members में ज़िला फ़िल्टर से सदस्य देखें।', en: 'Filter members by district in #admin/members.' },
    exportReports: { hi: '#admin/reports में "ज़िले के अनुसार" चुनकर CSV एक्सपोर्ट करें।', en: 'Select "District-wise" in #admin/reports to export CSV.' },
    permissions: { hi: '"Members" / "Reports" अनुमति वाले एडमिन।', en: 'Admin users with Members/Reports access.' },
  },
  {
    id: 'notices',
    tabRoute: 'admin/notices',
    title: { hi: '11. सूचना और घोषणाएँ (Notices & Announcements)', en: '11. Notices & Announcements' },
    whereToFind: { hi: 'एडमिन साइडबार में "सूचना और घोषणाएँ" (#admin/notices)।', en: 'Click "Notices & announcements" (#admin/notices) in the Admin sidebar.' },
    infoAvailable: { hi: 'पब्लिक वेबसाइट और सहायता केंद्र पर दिखने वाली सभी ट्रस्ट घोषणाएँ।', en: 'All announcements shown on the Public website, Member notifications, and Help Center.' },
    howToAdd: { hi: '"सूचना का शीर्षक" और "संदेश" भरकर "डेमो सूचना जोड़ें" बटन दबाएँ। (हिंदी / English दोनों लिखने के लिए "/" से अलग करें)।', en: 'Fill Title and Message and click "Add demo notification" (separate Hindi / English with " / ").' },
    howToView: { hi: 'फॉर्म के ठीक नीचे सभी मौजूदा घोषणाएँ तारीख सहित दिखती हैं।', en: 'All active notices appear below the form with dates.' },
    howToEdit: { hi: 'नई सूचना जोड़कर अपडेट साझा करें।', en: 'Post a new notice to publish updates.' },
    howToDelete: { hi: 'डेमो में पुरानी सूचनाएँ क्रम से नीचे दिखती हैं।', en: 'Recent notices appear at the top of the feed.' },
    searchAndFilter: { hi: 'तारीख के अनुसार नवीनतम सूचना सबसे ऊपर दिखती है।', en: 'Sorted with newest notices first.' },
    exportReports: { hi: 'घोषणाएँ सीधे स्क्रीन पर पढ़ी जा सकती हैं।', en: 'Visible on Public Home, Member Notifications, and Help Center.' },
    permissions: { hi: '"Content" अनुमति वाले एडमिन।', en: 'Requires "Content" permission.' },
  },
  {
    id: 'notifications',
    tabRoute: 'admin/notifications',
    title: { hi: '12. नोटिफ़िकेशन प्रबंधन (Notifications)', en: '12. Notification Management' },
    whereToFind: { hi: 'एडमिन साइडबार में "नोटिफ़िकेशन" (#admin/notifications)।', en: 'Click "Notifications" (#admin/notifications) in the Admin sidebar.' },
    infoAvailable: { hi: 'OTP SMS, WhatsApp रसीद, रजिस्ट्रेशन, भुगतान, आवेदन स्थिति व नवीनीकरण रिमाइंडर का डेमो लॉग।', en: 'Demo notification log across channels (OTP SMS, WhatsApp receipt, Registration/Payment/Application/Renewal).' },
    howToAdd: { hi: 'शीर्षक, संदेश और "सूचना का प्रकार" (चैनल) चुनकर "डेमो सूचना जोड़ें" दबाएँ।', en: 'Enter Title, Message, choose Notification type channel, and click "Add demo notification".' },
    howToView: { hi: 'नीचे की सूची में सभी सूचनाएँ "नहीं भेजा / Not sent" डेमो स्थिति बैज के साथ दिखती हैं।', en: 'All logged entries display below with the "Not sent" demo badge.' },
    howToEdit: { hi: 'भेजे गए लॉग इतिहास के रूप में रहते हैं।', en: 'Notification logs remain as history.' },
    howToDelete: { hi: 'लॉग इतिहास हटाया नहीं जाता।', en: 'Logs are retained.' },
    searchAndFilter: { hi: 'चैनल चुनकर नई सूचना बनाई जाती है।', en: 'Filter by channel when creating.' },
    exportReports: { hi: 'ब्राउज़र प्रिंट से सूची सहेज सकते हैं।', en: 'Viewable directly in the portal.' },
    permissions: { hi: 'Super Admin / संचार एडमिन।', en: 'Admin workspace access.' },
  },
  {
    id: 'reports',
    tabRoute: 'admin/reports',
    title: { hi: '13. रिपोर्ट और विश्लेषण (Reports & Analytics)', en: '13. Reports & Analytics' },
    whereToFind: { hi: 'एडमिन साइडबार में "रिपोर्ट" (#admin/reports)।', en: 'Click "Reports & analytics" (#admin/reports) in the Admin sidebar.' },
    infoAvailable: { hi: '8 रिपोर्ट प्रकार: रजिस्ट्रेशन, गाँव के अनुसार, ज़िले के अनुसार, वार्षिक संग्रह, दान, सहायता वितरण, बाकी शुल्क, समाप्त सदस्यता + KPI व 6 चार्ट।', en: '8 report types: Registrations, Village-wise, District-wise, Annual collection, Donations, Assistance distribution, Pending fees, Membership expiry + KPIs & 6 charts.' },
    howToAdd: { hi: 'रिपोर्ट मौजूदा लाइव डेटा से स्वतः बनती है।', en: 'Reports are generated automatically from live portal data.' },
    howToView: { hi: '"रिपोर्ट प्रकार" ड्रॉपडाउन चुनें—नीचे तालिका और विश्लेषणात्मक चार्ट तुरंत अपडेट होते हैं।', en: 'Select a "Report type" to update the table, KPIs, and bar charts immediately.' },
    howToEdit: { hi: 'तारीख और प्रकार चुनकर रिपोर्ट का दायरा बदलें।', en: 'Adjust Date range and Report type to refine output.' },
    howToDelete: { hi: 'विश्लेषण केवल देखने/एक्सपोर्ट करने के लिए है।', en: 'Read-only analytics view.' },
    searchAndFilter: { hi: '"इस तारीख से", "इस तारीख तक" और "रिपोर्ट प्रकार" फ़िल्टर।', en: 'From date, To date, and Report type filters.' },
    exportReports: { hi: '"Excel के लिए CSV" से डेटा डाउनलोड करें या "प्रिंट / PDF" बटन से PDF के रूप में सहेजें।', en: 'Click "Excel-compatible CSV" or "Print / PDF" (browser print dialog).' },
    permissions: { hi: '"Reports" अनुमति वाले एडमिन (Super Admin, District Admin, Finance Admin)।', en: 'Requires "Reports" permission (Super Admin, District Admin, Finance Admin).' },
  },
  {
    id: 'content',
    tabRoute: 'admin/content',
    title: { hi: '14. वेबसाइट सामग्री प्रबंधन (Website Content)', en: '14. Website Content Management' },
    whereToFind: { hi: 'एडमिन साइडबार में "वेबसाइट सामग्री" (#admin/content)।', en: 'Click "Website content" (#admin/content) in the Admin sidebar.' },
    infoAvailable: { hi: 'होम परिचय, ट्रस्ट की कहानी, सदस्यता जानकारी, गैलरी कैप्शन, संपर्क का पता, नियम-शर्तें और गोपनीयता नीति।', en: 'Homepage intro, About & history, Membership info, Gallery caption, Contact address, Terms & conditions, Privacy policy.' },
    howToAdd: { hi: 'किसी भी खाली फ़ील्ड में नया टेक्स्ट लिखकर सहेजें।', en: 'Enter custom text in any field and save.' },
    howToView: { hi: 'मौजूदा ओवरराइड टेक्स्ट संपादक में और पब्लिक वेबसाइट पर दिखता है।', en: 'Saved overrides appear in the form and immediately on the Public pages.' },
    howToEdit: { hi: 'टेक्स्ट बॉक्स में बदलाव करके "सामग्री सहेजें" दबाएँ।', en: 'Modify any textarea and click "Save content".' },
    howToDelete: { hi: 'फ़ील्ड खाली करके सहेजने पर डिफ़ॉल्ट टेक्स्ट वापस आ जाता है।', en: 'Clear a field and save to restore the default bilingual text.' },
    searchAndFilter: { hi: 'सभी 7 अनुभाग एक ही फ़ॉर्म में स्पष्ट रूप से लेबल किए गए हैं।', en: 'All 7 content blocks are clearly labeled on one form.' },
    exportReports: { hi: 'सामग्री पब्लिक पोर्टल पर लाइव दिखती है।', en: 'Live on the Public website.' },
    permissions: { hi: '"Content" अनुमति (Super Admin)।', en: 'Requires "Content" permission (Super Admin).' },
  },
  {
    id: 'roles',
    tabRoute: 'admin/roles',
    title: { hi: '15. एडमिन और भूमिकाएँ (Admin Users & Roles)', en: '15. User Roles & Permissions' },
    whereToFind: { hi: 'एडमिन साइडबार में "एडमिन और भूमिकाएँ" (#admin/roles)।', en: 'Click "Admin users & roles" (#admin/roles) in the Admin sidebar.' },
    infoAvailable: { hi: '6 भूमिकाएँ (Super Admin, District Admin, Block Admin, Village Admin, Finance Admin, Application Reviewer) और 5 अनुमतियाँ (Members, Payments, Applications, Content, Reports)।', en: '6 roles (Super Admin, District/Block/Village Admin, Finance Admin, Application Reviewer) across 5 permissions (Members, Payments, Applications, Content, Reports).' },
    howToAdd: { hi: 'भूमिका ड्रॉपडाउन चुनकर संबंधित चेकबॉक्स चालू/बंद करें।', en: 'Select a Role from the dropdown and toggle permission checkboxes.' },
    howToView: { hi: 'भूमिका चुनते ही उसकी सक्रिय अनुमतियाँ चेक की हुई दिखती हैं।', en: 'Active permissions appear checked for the selected role.' },
    howToEdit: { hi: 'चेकबॉक्स बदलें और "अनुमतियाँ सहेजें" बटन दबाएँ।', en: 'Toggle checkboxes and click "Save permissions".' },
    howToDelete: { hi: 'अनुमति हटाने के लिए चेकबॉक्स अनचेक करके सहेजें।', en: 'Uncheck a permission and save to revoke it.' },
    searchAndFilter: { hi: 'भूमिका ड्रॉपडाउन से किसी भी रोल को चुनें।', en: 'Switch roles via the Role selector.' },
    exportReports: { hi: 'यह डेमो इंटरफ़ेस में अनुमति मैट्रिक्स को सहेजता है।', en: 'Saves the permission matrix in session state.' },
    permissions: { hi: 'केवल Super Admin के लिए अनुशंसित।', en: 'Recommended for Super Admin only.' },
  },
  {
    id: 'settings',
    tabRoute: 'admin/settings',
    title: { hi: '16. सेटिंग्स (Settings)', en: '16. Settings' },
    whereToFind: { hi: 'एडमिन साइडबार में "सेटिंग्स" (#admin/settings)।', en: 'Click "Settings" (#admin/settings) in the Admin sidebar.' },
    infoAvailable: { hi: 'सदस्यता मंज़ूरी सेटिंग: "सफल डेमो भुगतान के बाद सदस्यता अपने-आप सक्रिय करें"।', en: 'Membership approval toggle: "Activate membership after successful demo payment".' },
    howToAdd: { hi: 'चेकबॉक्स द्वारा ऑटो-अनुमोदन चालू या बंद करें।', en: 'Toggle the checkbox on or off.' },
    howToView: { hi: 'वर्तमान स्थिति चेकबॉक्स में दिखती है।', en: 'Current setting is reflected in the checkbox state.' },
    howToEdit: { hi: 'चेकबॉक्स पर क्लिक करते ही बदलाव तुरंत लागू हो जाता है।', en: 'Clicking the checkbox updates registration behavior immediately.' },
    howToDelete: { hi: 'ऑटो-मंज़ूरी बंद करने के लिए अनचेक करें (तब नए सदस्य Pending रहेंगे)।', en: 'Uncheck to require manual committee approval for new registrations.' },
    searchAndFilter: { hi: 'एकल मुख्य सेटिंग पैनल।', en: 'Single focused settings panel.' },
    exportReports: { hi: 'N/A', en: 'N/A' },
    permissions: { hi: 'केवल Super Admin।', en: 'Super Admin only.' },
  },
  {
    id: 'help-manage',
    tabRoute: 'admin/help-manage',
    title: { hi: '17. सहायता केंद्र प्रबंधन (Help Center Management)', en: '17. Help Center Management (CMS)' },
    whereToFind: { hi: 'एडमिन साइडबार में "सहायता केंद्र प्रबंधन" (#admin/help-manage)।', en: 'Click "Help Center CMS" (#admin/help-manage) in the Admin sidebar.' },
    infoAvailable: { hi: 'सभी उपयोगकर्ता गाइड, स्क्रीनशॉट व वीडियो लिंक, FAQs और सदस्य सहायता टिकट।', en: 'All user guides, screenshots/video URLs, FAQs, and member support tickets.' },
    howToAdd: { hi: 'नया गाइड जोड़ें, नया FAQ जोड़ें या किसी गाइड में स्क्रीनशॉट/वीडियो लिंक जोड़ें।', en: 'Add new guides, create FAQs, or attach screenshots and tutorial video URLs.' },
    howToView: { hi: 'गाइड सूची, FAQ सूची और सहायता टिकट टैब में सभी रिकॉर्ड देखें।', en: 'Browse Guides, FAQs, and Support Tickets sub-tabs.' },
    howToEdit: { hi: 'हिंदी और अंग्रेज़ी शीर्षक/सामग्री बदलें, प्रदर्शन क्रम (Display Order) सेट करें, Publish/Unpublish करें या टिकट का जवाब लिखें।', en: 'Edit Hindi/English content, change display order, publish/unpublish, or post Admin replies to tickets.' },
    howToDelete: { hi: 'पुराने गाइड या FAQ के सामने "हटाएँ" बटन दबाएँ।', en: 'Click "Delete" next to outdated guides or FAQs.' },
    searchAndFilter: { hi: 'शीर्षक, श्रेणी या प्रकाशन स्थिति से फ़िल्टर करें।', en: 'Filter by category, search query, or published status.' },
    exportReports: { hi: 'बदलाव तुरंत पब्लिक व सदस्य सहायता केंद्र में दिखाई देते हैं।', en: 'Changes go live immediately in the Public & Member Help Center.' },
    permissions: { hi: 'केवल अधिकृत Content / Super Admin।', en: 'Authorized Content / Super Admin only.' },
  },
]

export const initialHelpTutorials: HelpTutorial[] = [
  {
    id: 'tut-register',
    title: { hi: 'ट्यूटोरियल 1: नया सदस्य रजिस्ट्रेशन', en: 'Tutorial 1: New Member Registration' },
    description: {
      hi: 'नए सदस्य के रूप में जुड़ने के 7 वास्तविक चरण अभ्यास के साथ सीखें।',
      en: 'Learn the actual 7 steps to register as a new FRCT member.',
    },
    duration: { hi: '3 मिनट', en: '3 mins' },
    steps: [
      {
        title: { hi: 'चरण 1: रजिस्ट्रेशन पेज खोलें', en: 'Step 1: Open Registration' },
        instruction: {
          hi: 'वेबसाइट के ऊपर "सदस्य बनें" बटन दबाएँ (#register)। आपको 7 चरणों की पट्टी ऊपर दिखाई देगी।',
          en: 'Click "Join now" in the header (#register). You will see the 7-step progress bar at the top.',
        },
        hint: { hi: 'बिना लॉगिन किए सीधे नया रजिस्ट्रेशन शुरू किया जा सकता है।', en: 'Anyone can start registration without logging in first.' },
        mockupType: 'registration',
        actionRoute: 'register',
        actionLabel: { hi: 'रजिस्ट्रेशन पेज पर जाएँ', en: 'Go to Registration' },
      },
      {
        title: { hi: 'चरण 2: व्यक्तिगत जानकारी भरें', en: 'Step 2: Fill Personal Details' },
        instruction: {
          hi: 'पूरा नाम, पिता का नाम, जन्म की तारीख, लिंग और 10 अंकों का मोबाइल नंबर भरकर "आगे बढ़ें" दबाएँ।',
          en: 'Enter Full name, Father’s name, Date of birth, Gender, and 10-digit Mobile number, then click "Continue".',
        },
        hint: { hi: 'ईमेल, पति का नाम और फ़ोटो डालना वैकल्पिक है।', en: 'Email, Husband’s name, and Photo are optional.' },
        mockupType: 'registration',
      },
      {
        title: { hi: 'चरण 3: पते की जानकारी भरें', en: 'Step 3: Fill Address Details' },
        instruction: {
          hi: 'गाँव, ग्राम पंचायत, ब्लॉक, तहसील, ज़िला, राज्य, 6 अंकों का पिन कोड और पूरा पता दर्ज करें।',
          en: 'Fill Village, Gram panchayat, Block, Tehsil, District, State, 6-digit PIN code, and Complete address.',
        },
        hint: { hi: 'पिन कोड में ठीक 6 अंक डालें।', en: 'PIN code must be exactly 6 digits.' },
        mockupType: 'registration',
      },
      {
        title: { hi: 'चरण 4: काम और नामांकित व्यक्ति (Nominee) जोड़ें', en: 'Step 4: Add Occupation & Nominee Details' },
        instruction: {
          hi: 'अपना पेशा, नामांकित व्यक्ति का नाम, संबंध और उनका 10 अंकों का मोबाइल नंबर भरें।',
          en: 'Enter Occupation, Nominee name, Relationship, and Nominee’s 10-digit mobile.',
        },
        hint: { hi: 'नामांकित व्यक्ति परिवार का भरोसेमंद सदस्य होना चाहिए।', en: 'Choose a trusted family member as your nominee.' },
        mockupType: 'registration',
      },
      {
        title: { hi: 'चरण 5: पहचान दस्तावेज़ और योजना चुनें', en: 'Step 5: Identity Verification & Membership Plan' },
        instruction: {
          hi: 'Voter ID / Driving licence / Other approved ID चुनकर नमूना फ़ाइल (5 MB तक) अपलोड करें। अगले चरण में वार्षिक (₹350) या आजीवन (₹3,100) योजना चुनें।',
          en: 'Pick Voter ID / Driving licence / Other approved ID and upload a sample file (max 5 MB). Next, pick Annual (₹350) or Lifetime (₹3,100).',
        },
        hint: { hi: 'असली आधार या निजी कागज़ात अपलोड न करें; केवल नमूना फ़ाइल चुनें।', en: 'Do not upload real Aadhaar or sensitive documents in this demo.' },
        mockupType: 'payment',
      },
      {
        title: { hi: 'चरण 6: समीक्षा करें, जमा करें और भुगतान पूरा करें', en: 'Step 6: Review, Submit & Complete Payment' },
        instruction: {
          hi: 'सारी जानकारी जाँचकर नियम चेकबॉक्स टिक करें और "रजिस्ट्रेशन जमा करें" दबाएँ। इसके बाद UPI / Google Pay / PhonePe / कार्ड से "डेमो भुगतान करें" दबाएँ।',
          en: 'Review details, tick the terms checkbox, click "Submit registration", then simulate payment with UPI / Google Pay / PhonePe / Card.',
        },
        hint: { hi: 'भुगतान सफल होते ही आपका नया सदस्य ID अपने-आप बन जाता है।', en: 'Your new Member ID is generated right when payment succeeds.' },
        mockupType: 'payment',
      },
      {
        title: { hi: 'चरण 7: डैशबोर्ड में अपना Member ID और स्थिति देखें', en: 'Step 7: Check Member ID & Approval in Dashboard' },
        instruction: {
          hi: 'पुष्टि स्क्रीन पर "मेरा डैशबोर्ड" बटन दबाएँ (#member/overview)। यहाँ आपको अपना FRCT-XXXX सदस्य ID और "मंज़ूरी बाकी / सक्रिय" स्थिति दिखेगी।',
          en: 'Click "My dashboard" (#member/overview) on the confirmation screen to see your FRCT-XXXX Member ID and approval status.',
        },
        hint: { hi: 'एडमिन मंज़ूरी के बाद आप "मेरी सदस्यता" से कार्ड डाउनलोड कर सकते हैं।', en: 'Once approved by Admin, download your card from My Membership.' },
        mockupType: 'card',
        actionRoute: 'member/overview',
        actionLabel: { hi: 'सदस्य डैशबोर्ड देखें', en: 'View Member Dashboard' },
      },
    ],
  },
  {
    id: 'tut-marriage-sahyog',
    title: { hi: 'ट्यूटोरियल 2: विवाह / सहायता योजना में दान (सहयोग) करें', en: 'Tutorial 2: Contribute / Donate to Marriage or Assistance Schemes' },
    description: {
      hi: 'दान टैब से विवाह सहायता या अन्य योजनाओं में सहयोग करने और रसीद डाउनलोड करने के चरण।',
      en: 'Step-by-step guide to donating to Marriage Assistance or other schemes and downloading a receipt.',
    },
    duration: { hi: '2 मिनट', en: '2 mins' },
    steps: [
      {
        title: { hi: 'चरण 1: सदस्य पोर्टल में लॉगिन करें', en: 'Step 1: Log In to Member Portal' },
        instruction: {
          hi: '"लॉगिन" (#login) पेज पर जाकर "डेमो खोलें" दबाएँ ताकि आपका सदस्य डैशबोर्ड खुल जाए।',
          en: 'Open Login (#login) and click "Open demo" to enter your Member Dashboard.',
        },
        hint: { hi: 'लॉगिन के लिए पासवर्ड या डेमो OTP 000000 किसी का भी उपयोग कर सकते हैं।', en: 'You can use password or demo OTP 000000.' },
        mockupType: 'login',
        actionRoute: 'login',
        actionLabel: { hi: 'लॉगिन खोलें', en: 'Open Login' },
      },
      {
        title: { hi: 'चरण 2: "दान" टैब खोलें', en: 'Step 2: Open Donations Tab' },
        instruction: {
          hi: 'बाएँ मेनू में "दान" (#member/donations) पर क्लिक करें और हरे रंग का "डेमो दान करें" बटन दबाएँ।',
          en: 'Click "Donations" (#member/donations) in the sidebar and press "Make a demo donation".',
        },
        hint: { hi: 'इसी टैब पर आपके पिछले सभी दान का रिकॉर्ड भी दिखता है।', en: 'Your previous donations are also listed right below.' },
        mockupType: 'marriage',
        actionRoute: 'member/donations',
        actionLabel: { hi: 'दान टैब खोलें', en: 'Open Donations' },
      },
      {
        title: { hi: 'चरण 3: राशि और "विवाह सहायता" चुनें', en: 'Step 3: Enter Amount & Choose Scheme' },
        instruction: {
          hi: 'दान की राशि (जैसे ₹500) लिखें और "दान का उद्देश्य" में "विवाह सहायता" (या मृत्यु सहायता / सामान्य सहायता) चुनें।',
          en: 'Enter amount (e.g., ₹500) and select "Marriage assistance" (or Bereavement / General support) under Donation category.',
        },
        hint: { hi: 'आप ₹1 से ₹1,00,000 तक कोई भी राशि चुन सकते हैं।', en: 'Any amount between ₹1 and ₹1,00,000 is accepted.' },
        mockupType: 'donation',
      },
      {
        title: { hi: 'चरण 4: भुगतान पूरा करें', en: 'Step 4: Complete Payment' },
        instruction: {
          hi: 'UPI, Google Pay, PhonePe या कार्ड चुनकर "डेमो भुगतान करें" दबाएँ। सफलता का संदेश स्क्रीन पर आ जाएगा।',
          en: 'Select UPI, Google Pay, PhonePe, or Card and click "Simulate payment" until the success banner appears.',
        },
        hint: { hi: 'भुगतान असफल होने पर तुरंत दोबारा प्रयास करें।', en: 'If payment fails, simply retry.' },
        mockupType: 'payment',
      },
      {
        title: { hi: 'चरण 5: रसीद डाउनलोड करें', en: 'Step 5: Download Receipt' },
        instruction: {
          hi: 'दान तालिका (या #member/payments) में सबसे ऊपर अपनी नई ट्रांज़ैक्शन ID के सामने "रसीद" बटन दबाएँ।',
          en: 'Click "Receipt" next to your new Transaction ID in the Donations or Payment history table.',
        },
        hint: { hi: 'रसीद में ट्रांज़ैक्शन ID, राशि, तारीख और माध्यम लिखा होता है।', en: 'The downloaded receipt includes Transaction ID, amount, date, and method.' },
        mockupType: 'receipt',
        actionRoute: 'member/payments',
        actionLabel: { hi: 'भुगतान रिकॉर्ड देखें', en: 'View Payment History' },
      },
    ],
  },
  {
    id: 'tut-death-apply',
    title: { hi: 'ट्यूटोरियल 3: मृत्यु सहायता आवेदन जमा करें', en: 'Tutorial 3: Submit Bereavement (Death) Assistance Application' },
    description: {
      hi: 'मृत्यु सहायता (अधिकतम ₹25,000) के लिए आवेदन भरने, दस्तावेज़ अपलोड करने और स्थिति ट्रैक करने के 7 चरण।',
      en: '7 steps to apply for Bereavement Assistance (up to ₹25,000), upload documents, and track status.',
    },
    duration: { hi: '3 मिनट', en: '3 mins' },
    steps: [
      {
        title: { hi: 'चरण 1: लॉगिन करें', en: 'Step 1: Log In' },
        instruction: {
          hi: 'सदस्य लॉगिन (#login) से अपने डैशबोर्ड में प्रवेश करें।',
          en: 'Sign in via Member Login (#login) to load your active member profile.',
        },
        hint: { hi: 'आपका नाम, सदस्य ID और गाँव आवेदन में अपने-आप जुड़ जाते हैं।', en: 'Your name, Member ID, and village auto-fill on the form.' },
        mockupType: 'login',
      },
      {
        title: { hi: 'चरण 2: सहायता आवेदन खोलें', en: 'Step 2: Open Assistance Application' },
        instruction: {
          hi: 'डैशबोर्ड में "सहायता के लिए आवेदन" या "सहायता आवेदन" → "नया आवेदन" (#apply) पर क्लिक करें।',
          en: 'Click "Apply for assistance" on Overview or "New application" inside Assistance applications (#apply).',
        },
        hint: { hi: 'आप पब्लिक वेबसाइट के "सहायता योजनाएँ" (#schemes) पेज से भी सीधे खोल सकते हैं।', en: 'You can also launch directly from #schemes.' },
        mockupType: 'apply',
        actionRoute: 'apply/death',
        actionLabel: { hi: 'मृत्यु सहायता फ़ॉर्म खोलें', en: 'Open Bereavement Form' },
      },
      {
        title: { hi: 'चरण 3: "मृत्यु सहायता" चुनें', en: 'Step 3: Choose Bereavement Assistance' },
        instruction: {
          hi: 'योजनाओं की सूची में "मृत्यु सहायता" (Bereavement assistance) कार्ड पर क्लिक करें।',
          en: 'Select "Bereavement assistance" from the 5 available scheme buttons.',
        },
        hint: { hi: 'इस योजना की अधिकतम सहायता सीमा ₹25,000 है।', en: 'Maximum assistance limit for this scheme is ₹25,000.' },
        mockupType: 'death',
      },
      {
        title: { hi: 'चरण 4: राशि और विवरण भरें', en: 'Step 4: Fill Amount & Details' },
        instruction: {
          hi: 'अपनी प्री-फ़िल्ड जानकारी जाँचें, माँगी गई राशि (1 से ₹25,000) और "आवेदन का कारण और विवरण" स्पष्ट लिखें।',
          en: 'Verify pre-filled member details, enter Requested amount (up to ₹25,000), and explain the reason clearly.',
        },
        hint: { hi: 'चाहें तो "मसौदा सहेजें" दबाकर आधा भरा फ़ॉर्म सहेज सकते हैं।', en: 'You can click "Save as draft" anytime to finish later.' },
        mockupType: 'apply',
      },
      {
        title: { hi: 'चरण 5: ज़रूरी दस्तावेज़ अपलोड करें', en: 'Step 5: Upload Supporting Documents' },
        instruction: {
          hi: 'मृत्यु प्रमाण पत्र और संबंध के प्रमाण की नमूना फ़ाइल (PDF/JPG/PNG/WEBP, अधिकतम 5 MB) अपलोड करें।',
          en: 'Upload sample Death certificate / Proof of relationship file (PDF/JPG/PNG/WEBP up to 5 MB).',
        },
        hint: { hi: 'फ़ाइल 5 MB से बड़ी होने पर त्रुटि दिखेगी।', en: 'Files larger than 5 MB will show a validation error.' },
        mockupType: 'apply',
      },
      {
        title: { hi: 'चरण 6: समीक्षा करें और जमा करें', en: 'Step 6: Preview & Submit Application' },
        instruction: {
          hi: '"आवेदन देखें" दबाकर सारांश जाँचें, फिर हरे "आवेदन जमा करें" बटन पर क्लिक करें। आपको SA-XXXX नंबर मिलेगा।',
          en: 'Click "Preview application" to review, then click "Submit application". Note your SA-XXXX Application ID.',
        },
        hint: { hi: 'जरूरत हो तो "बदलें" दबाकर वापस फ़ॉर्म सुधार सकते हैं।', en: 'Click "Edit" if you need to change anything before submitting.' },
        mockupType: 'applications',
      },
      {
        title: { hi: 'चरण 7: आवेदन की स्थिति ट्रैक करें', en: 'Step 7: Track Application Status' },
        instruction: {
          hi: '"आवेदन की स्थिति" (#member/applications) पर जाकर "विवरण देखें" दबाएँ और 5-चरणीय टाइमलाइन देखें।',
          en: 'Open Application status (#member/applications) and click "View details" to monitor the 5-step progress timeline.',
        },
        hint: { hi: 'समिति की जाँच के बाद स्थिति "मंज़ूर" और फिर "भुगतान जारी" हो जाएगी।', en: 'As Admin reviews your request, status moves to Approved and Payment released.' },
        mockupType: 'applications',
        actionRoute: 'member/applications',
        actionLabel: { hi: 'मेरे आवेदन देखें', en: 'View My Applications' },
      },
    ],
  },
]

export const initialHelpFaqs: HelpFaq[] = [
  {
    id: 'faq-1',
    order: 1,
    published: true,
    category: 'membership',
    question: { hi: 'FRCT में नया सदस्य कैसे बनें?', en: 'How do I become a member of FRCT?' },
    answer: {
      hi: 'होमपेज पर "सदस्य बनें" (#register) बटन दबाएँ। 7 आसान चरणों में अपनी व्यक्तिगत जानकारी, पता, नामांकित व्यक्ति, पहचान दस्तावेज़ (Voter ID / Driving licence / Other approved ID) और योजना (वार्षिक ₹350 या आजीवन ₹3,100) चुनकर भुगतान पूरा करें।',
      en: 'Click "Join now" (#register) on the homepage. Complete the 7 steps—personal details, address, nominee, ID document (Voter ID / Driving licence / Other approved ID), plan (Annual ₹350 or Lifetime ₹3,100)—and complete payment.',
    },
    relatedRoute: 'register',
    relatedLabel: { hi: 'रजिस्ट्रेशन शुरू करें', en: 'Start Registration' },
  },
  {
    id: 'faq-2',
    order: 2,
    published: true,
    category: 'membership',
    question: { hi: 'सदस्यता शुल्क कितना है? (वार्षिक व आजीवन)', en: 'What is the membership fee for Annual and Lifetime plans?' },
    answer: {
      hi: 'रजिस्ट्रेशन शुल्क ₹100 है। वार्षिक योजना में ₹100 + ₹250 = ₹350 कुल शुल्क लगता है (नवीनीकरण ₹250/वर्ष)। आजीवन योजना में ₹100 + ₹3,000 = ₹3,100 एकमुश्त शुल्क लगता है।',
      en: 'Registration fee is ₹100. Annual plan costs ₹100 + ₹250 = ₹350 total (₹250/year renewal). Lifetime plan is ₹100 + ₹3,000 = ₹3,100 one-time.',
    },
    relatedRoute: 'membership',
    relatedLabel: { hi: 'सदस्यता पेज देखें', en: 'View Membership Info' },
  },
  {
    id: 'faq-3',
    order: 3,
    published: true,
    category: 'membership',
    question: { hi: 'मेरा Member ID कहाँ मिलेगा?', en: 'Where can I find my Member ID?' },
    answer: {
      hi: 'रजिस्ट्रेशन के बाद सदस्य डैशबोर्ड (#member/overview), "मेरी प्रोफ़ाइल" (#member/profile) और "मेरी सदस्यता" (#member/membership) में डिजिटल कार्ड पर आपका FRCT-XXXX सदस्य ID लिखा होता है।',
      en: 'After registering, your FRCT-XXXX Member ID is displayed on Member Overview (#member/overview), My Profile (#member/profile), and on your digital card under My Membership (#member/membership).',
    },
    relatedRoute: 'member/membership',
    relatedLabel: { hi: 'मेरी सदस्यता देखें', en: 'Open My Membership' },
  },
  {
    id: 'faq-4',
    order: 4,
    published: true,
    category: 'payment',
    question: { hi: 'Payment successful होने के बाद भी रसीद न दिखे तो क्या करें?', en: 'What if I cannot find my receipt after a successful payment?' },
    answer: {
      hi: 'सदस्य डैशबोर्ड में "भुगतान का रिकॉर्ड" (#member/payments) खोलें और अपनी ट्रांज़ैक्शन ID खोजें। यदि स्थिति "सफल" (Successful) है, तो दाईं ओर "रसीद" बटन सक्रिय मिलेगा। यदि स्थिति Pending या Failed दिख रही है, तो सहायता टिकट दर्ज करें।',
      en: 'Open "Payment history" (#member/payments) and find your Transaction ID. For any "Successful" payment, the "Receipt" button is enabled. If it shows Pending or Failed, submit a support query.',
    },
    relatedRoute: 'member/payments',
    relatedLabel: { hi: 'भुगतान का रिकॉर्ड खोलें', en: 'Open Payment History' },
  },
  {
    id: 'faq-5',
    order: 5,
    published: true,
    category: 'payment',
    question: { hi: 'क्या मैं अपनी पुरानी payment receipt दुबारा डाउनलोड कर सकता हूँ?', en: 'Can I re-download my old payment receipts?' },
    answer: {
      hi: 'हाँ! "भुगतान का रिकॉर्ड" (#member/payments) में आपके सभी पुराने सफल भुगतान सुरक्षित रहते हैं। आप कभी भी तारीख से खोजकर "रसीद" बटन से डाउनलोड कर सकते हैं।',
      en: 'Yes! All past successful payments remain in "Payment history" (#member/payments). Filter by date or search and click "Receipt" anytime.',
    },
    relatedRoute: 'member/payments',
    relatedLabel: { hi: 'भुगतान का रिकॉर्ड', en: 'Payment History' },
  },
  {
    id: 'faq-6',
    order: 6,
    published: true,
    category: 'sahyog',
    question: { hi: 'विवाह सहायता (बेटी विवाह सहयोग) कैसे करें?', en: 'How do I contribute or apply for Marriage Assistance?' },
    answer: {
      hi: 'सहयोग (दान) करने के लिए #member/donations में "डेमो दान करें" दबाकर उद्देश्य में "विवाह सहायता" चुनें। यदि आप सहायता के लिए आवेदन करना चाहते हैं, तो #apply/marriage पर जाकर विवाह प्रमाण व आय प्रमाण पत्र के साथ आवेदन करें (अधिकतम ₹25,000)।',
      en: 'To contribute, open #member/donations → "Make a demo donation" and select "Marriage assistance". To apply for assistance (up to ₹25,000), go to #apply/marriage with wedding proof and income certificate.',
    },
    relatedRoute: 'member/donations',
    relatedLabel: { hi: 'दान टैब खोलें', en: 'Open Donations' },
  },
  {
    id: 'faq-7',
    order: 7,
    published: true,
    category: 'sahyog',
    question: { hi: 'मृत्यु सहायता के लिए कौन और कैसे आवेदन कर सकता है?', en: 'Who can apply for Bereavement (Death) Assistance and how?' },
    answer: {
      hi: 'सक्रिय सदस्य परिवार में मृत्यु के बाद समिति की जाँच के अधीन #apply/death से आवेदन कर सकते हैं। इसके लिए मृत्यु प्रमाण पत्र और संबंध का प्रमाण अपलोड करना होता है (अधिकतम सहायता ₹25,000)।',
      en: 'Active members can apply at #apply/death (subject to committee review) by uploading a death certificate and proof of relationship (maximum ₹25,000).',
    },
    relatedRoute: 'apply/death',
    relatedLabel: { hi: 'मृत्यु सहायता आवेदन', en: 'Bereavement Application' },
  },
  {
    id: 'faq-8',
    order: 8,
    published: true,
    category: 'payment',
    question: { hi: 'वार्षिक शुल्क (नवीनीकरण) या दान कैसे जमा करें?', en: 'How do I pay my Annual Renewal or Donation?' },
    answer: {
      hi: 'सदस्यता नवीनीकरण के लिए #member/renewal में "डेमो शुल्क भरें" (₹250) दबाएँ। अलग से दान देने के लिए #member/donations में "डेमो दान करें" बटन दबाएँ।',
      en: 'For annual renewal (₹250), click "Pay demo fee" in #member/renewal. For voluntary donations, click "Make a demo donation" in #member/donations.',
    },
    relatedRoute: 'member/renewal',
    relatedLabel: { hi: 'नवीनीकरण खोलें', en: 'Open Renewal' },
  },
  {
    id: 'faq-9',
    order: 9,
    published: true,
    category: 'applications',
    question: { hi: 'मेरा आवेदन Pending / जाँच जारी क्यों दिखा रहा है?', en: 'Why is my application showing Submitted / Under review?' },
    answer: {
      hi: 'हर नए सहायता आवेदन की पहले दस्तावेज़ जाँच और फिर समिति द्वारा समीक्षा की जाती है। आप #member/applications में "विवरण देखें" दबाकर 5-चरणीय प्रगति देख सकते हैं।',
      en: 'Every submitted application undergoes document verification and committee review. Click "View details" in #member/applications to view the 5-step timeline.',
    },
    relatedRoute: 'member/applications',
    relatedLabel: { hi: 'आवेदन स्थिति देखें', en: 'Track Applications' },
  },
  {
    id: 'faq-10',
    order: 10,
    published: true,
    category: 'membership',
    question: { hi: 'एडमिन मंज़ूरी (Approval) में कितना समय लगता है?', en: 'How long does Admin membership approval take?' },
    answer: {
      hi: 'रजिस्ट्रेशन के बाद आपकी सदस्यता "मंज़ूरी बाकी" दिखती है और समिति की जाँच के बाद सक्रिय होती है। इस डेमो पोर्टल में आप एडमिन डेमो (#admin/approvals) खोलकर तुरंत मंज़ूरी की जाँच कर सकते हैं।',
      en: 'After registration, membership shows "Pending" until reviewed by the committee. In this demo, you can open Admin Demo (#admin/approvals) to approve immediately.',
    },
    relatedRoute: 'admin/approvals',
    relatedLabel: { hi: 'एडमिन मंज़ूरी देखें', en: 'Open Admin Approvals' },
  },
  {
    id: 'faq-11',
    order: 11,
    published: true,
    category: 'login',
    question: { hi: 'अपना मोबाइल नंबर या गाँव कैसे अपडेट करें?', en: 'How do I update my mobile number or village?' },
    answer: {
      hi: 'सदस्य डैशबोर्ड में "मेरी प्रोफ़ाइल" (#member/profile) खोलें और "प्रोफ़ाइल बदलें" बटन दबाकर अपना नाम, मोबाइल, गाँव, ज़िला या ब्लॉक बदलकर "सहेजें" पर क्लिक करें।',
      en: 'Open "My profile" (#member/profile), click "Edit profile", update your Name, Mobile, Village, District, or Block, and click "Save".',
    },
    relatedRoute: 'member/profile',
    relatedLabel: { hi: 'प्रोफ़ाइल खोलें', en: 'Open Profile' },
  },
  {
    id: 'faq-12',
    order: 12,
    published: true,
    category: 'login',
    question: { hi: 'पासवर्ड भूल जाने पर क्या करें?', en: 'What should I do if I forget my password?' },
    answer: {
      hi: 'लॉगिन पेज (#login) पर "OTP से लॉगिन" चुनें और "डेमो OTP देखें" बटन से 000000 OTP प्राप्त कर लॉगिन करें। इस डेमो में असली SMS/ईमेल पासवर्ड रीसेट नहीं भेजा जाता।',
      en: 'On the Login page (#login), click "Use OTP" and press "Show demo OTP" (000000) to log in. Real SMS/email password resets are disabled in this demo.',
    },
    relatedRoute: 'login',
    relatedLabel: { hi: 'लॉगिन पेज', en: 'Login Page' },
  },
  {
    id: 'faq-13',
    order: 13,
    published: true,
    category: 'payment',
    question: { hi: 'Payment failed होने पर क्या करें और पैसा वापस कैसे मिलेगा?', en: 'What if a payment fails or needs a refund?' },
    answer: {
      hi: 'इस पोर्टल में भुगतान केवल डेमो सिमुलेशन है—कोई असली पैसा नहीं कटता। यदि "डेमो भुगतान असफल" दिखे, तो तुरंत दोबारा "डेमो भुगतान करें" दबाएँ। वास्तविक ट्रस्ट पोर्टल पर असफल राशि 5–7 कार्यदिवसों में बैंक खाते में वापस आती है या आप टिकट संख्या के साथ सहायता केंद्र में संपर्क कर सकते हैं।',
      en: 'Payments in this demo are simulated and no real money is charged. If a demo payment fails, simply click "Simulate payment" again. On a live portal, failed amounts auto-refund or can be raised via a Support Ticket.',
    },
    relatedRoute: 'help/support',
    relatedLabel: { hi: 'सहायता टिकट खोलें', en: 'Open Support Tickets' },
  },
]

export const initialSupportTickets: SupportTicket[] = [
  {
    id: 'TKT-101',
    name: 'Anjali Verma',
    mobile: '9800000142',
    subject: 'सदस्यता कार्ड डाउनलोड / Membership card download',
    message: 'मेरी सदस्यता सक्रिय हो गई है, कार्ड कहाँ से डाउनलोड होगा?',
    date: day(-3),
    status: 'Resolved',
    adminReply: 'सदस्य डैशबोर्ड में "मेरी सदस्यता" (#member/membership) खोलें और "कार्ड डाउनलोड करें" बटन दबाएँ।',
  },
  {
    id: 'TKT-102',
    name: 'Ravi Kumar',
    mobile: '9700000143',
    subject: 'मंज़ूरी स्थिति / Approval status',
    message: 'मैंने 14 दिन पहले रजिस्ट्रेशन किया था, स्थिति अभी Pending दिख रही है।',
    date: day(-1),
    status: 'In Progress',
    adminReply: 'आपका आवेदन समिति की समीक्षा में है। जल्द ही #member/overview पर स्थिति अपडेट होगी।',
  },
]

export const contextualHelpMap: Record<string, ContextualHelpEntry> = {
  home: {
    title: { hi: 'FRCT होमपेज सहायता', en: 'FRCT Homepage Help' },
    summary: { hi: 'यहाँ से आप सदस्यता के बारे में जान सकते हैं, सहायता योजनाएँ देख सकते हैं, या नया रजिस्ट्रेशन व लॉगिन कर सकते हैं।', en: 'Explore membership benefits, assistance schemes, notices, or start registration and login.' },
    guideId: 'register',
    quickSteps: [
      { hi: 'नया सदस्य बनने के लिए ऊपर "सदस्य बनें" दबाएँ।', en: 'Click "Join now" at the top to register as a new member.' },
      { hi: 'पहले से सदस्य हैं तो "लॉगिन" दबाएँ।', en: 'Existing members can click "Log in".' },
      { hi: 'पूरी जानकारी के लिए "सहायता केंद्र" खोलें।', en: 'Open "Help Center" anytime for step-by-step guides.' },
    ],
  },
  about: {
    title: { hi: 'हमारे बारे में — सहायता', en: 'About the Trust — Help' },
    summary: { hi: 'ट्रस्ट का उद्देश्य, इतिहास और समिति की जानकारी यहाँ पढ़ें।', en: 'Read the trust’s mission, history, and committee members.' },
    guideId: 'rules',
    quickSteps: [
      { hi: 'गाँव की प्रगति और सहायता उद्देश्यों को पढ़ें।', en: 'Read about community goals and rural support.' },
      { hi: 'नीचे समिति के सदस्यों की सूची देखें।', en: 'Scroll down to meet the committee team.' },
    ],
  },
  membership: {
    title: { hi: 'सदस्यता पेज सहायता', en: 'Membership Page Help' },
    summary: { hi: 'यहाँ पात्रता, नियम, ₹350 वार्षिक / ₹3,100 आजीवन शुल्क और अक्सर पूछे जाने वाले सवाल देखें।', en: 'Check eligibility, rules, Annual ₹350 / Lifetime ₹3,100 fees, and FAQs.' },
    guideId: 'register',
    quickSteps: [
      { hi: 'पात्रता पढ़ें: 18+ वर्ष के गाँव निवासी आवेदन कर सकते हैं।', en: 'Residents aged 18+ are eligible to apply.' },
      { hi: '"नया सदस्य रजिस्ट्रेशन" दबाकर 7-चरणीय फ़ॉर्म शुरू करें।', en: 'Click "Register now" to start the 7-step form.' },
    ],
  },
  schemes: {
    title: { hi: 'सहायता योजनाएँ — गाइड', en: 'Assistance Schemes — Help' },
    summary: { hi: 'यहाँ सभी 5 सहायता योजनाएँ (विवाह, चिकित्सा, शिक्षा, मृत्यु, आर्थिक) और उनके ज़रूरी दस्तावेज़ दिए हैं।', en: 'Review all 5 schemes (Marriage, Medical, Education, Bereavement, Financial) and required documents.' },
    guideId: 'apply-assistance',
    quickSteps: [
      { hi: 'अपनी ज़रूरत वाली योजना की अधिकतम राशि और दस्तावेज़ पढ़ें।', en: 'Check maximum assistance amount and required documents.' },
      { hi: 'सीधे फ़ॉर्म खोलने के लिए कार्ड के नीचे "आवेदन करें" दबाएँ।', en: 'Click "Apply now" under any scheme to open its form.' },
    ],
  },
  committee: {
    title: { hi: 'समिति पेज सहायता', en: 'Committee Page Help' },
    summary: { hi: 'ट्रस्ट समिति के सदस्यों और उनकी भूमिकाओं की सूची।', en: 'View committee members and their community roles.' },
    guideId: 'contact-support',
    quickSteps: [
      { hi: 'एडमिन #admin/committee से समिति के नाम अपडेट कर सकते हैं।', en: 'Admins can update committee names from #admin/committee.' },
    ],
  },
  contact: {
    title: { hi: 'संपर्क पेज सहायता', en: 'Contact Page Help' },
    summary: { hi: 'कार्यालय का पता, समय देखें या अपना संदेश दर्ज करें।', en: 'View office address/hours or record a message.' },
    guideId: 'contact-support',
    quickSteps: [
      { hi: 'अपना पूरा नाम, 10 अंकों का मोबाइल नंबर और संदेश भरकर जमा करें।', en: 'Enter your name, 10-digit mobile number, and message.' },
      { hi: 'टिकट नंबर के साथ जवाब पाने के लिए सहायता केंद्र के टिकट फ़ॉर्म का उपयोग करें।', en: 'Use the Help Center Support Ticket form to get a trackable Ticket ID.' },
    ],
  },
  login: {
    title: { hi: 'लॉगिन पेज सहायता', en: 'Login Page Help' },
    summary: { hi: 'पासवर्ड या डेमो OTP (000000) से सदस्य या एडमिन डैशबोर्ड खोलें।', en: 'Access Member or Admin dashboard with password or demo OTP (000000).' },
    guideId: 'login',
    quickSteps: [
      { hi: '10 अंकों का मोबाइल नंबर डालें।', en: 'Enter your 10-digit mobile number.' },
      { hi: 'पासवर्ड भूल गए? "OTP से लॉगिन" दबाकर "डेमो OTP देखें" (000000) चुनें।', en: 'Forgot password? Switch to "Use OTP" and click "Show demo OTP" (000000).' },
      { hi: 'डैशबोर्ड में जाने के लिए "डेमो खोलें" दबाएँ।', en: 'Click "Open demo" to enter the dashboard.' },
    ],
  },
  register: {
    title: { hi: 'नया सदस्य रजिस्ट्रेशन सहायता', en: 'Registration Guide' },
    summary: { hi: '7 आसान चरणों में रजिस्ट्रेशन पूरा करें। असली आधार या निजी दस्तावेज़ न डालें।', en: 'Complete registration in 7 steps. Do not upload real Aadhaar or sensitive files.' },
    guideId: 'register',
    quickSteps: [
      { hi: 'चरण 1–3: व्यक्तिगत, पता और नामांकित व्यक्ति की जानकारी भरें।', en: 'Steps 1–3: Fill personal, address, and nominee details.' },
      { hi: 'चरण 4: Voter ID / Driving licence चुनकर नमूना फ़ाइल (5 MB तक) अपलोड करें।', en: 'Step 4: Select ID type and upload a sample file (up to 5 MB).' },
      { hi: 'चरण 5–7: वार्षिक (₹350) या आजीवन (₹3,100) योजना चुनें, समीक्षा करें और भुगतान पूरा करें।', en: 'Steps 5–7: Pick Annual (₹350) or Lifetime (₹3,100), review, and simulate payment.' },
    ],
  },
  apply: {
    title: { hi: 'सहायता आवेदन फ़ॉर्म गाइड', en: 'Assistance Application Help' },
    summary: { hi: 'योजना चुनें, राशि व दस्तावेज़ जोड़ें, और मसौदा सहेजें या जमा करें।', en: 'Choose a scheme, enter amount & supporting document, then save draft or submit.' },
    guideId: 'apply-assistance',
    quickSteps: [
      { hi: '5 योजनाओं में से अपनी ज़रूरत की योजना चुनें (जैसे विवाह या मृत्यु सहायता)।', en: 'Pick one of the 5 schemes (e.g., Marriage or Bereavement).' },
      { hi: 'अधिकतम सीमा के अंदर राशि लिखें और आवश्यक दस्तावेज़ की नमूना फ़ाइल अपलोड करें।', en: 'Enter amount within the scheme cap and upload a sample document.' },
      { hi: '"आवेदन देखें" दबाकर जानकारी जाँचें और "आवेदन जमा करें" दबाएँ।', en: 'Click "Preview application" and then "Submit application".' },
    ],
  },
  'member/overview': {
    title: { hi: 'सदस्य डैशबोर्ड — सहायता', en: 'Member Overview — Help' },
    summary: { hi: 'यहाँ आपकी सदस्यता स्थिति, ID, वैधता, कुल भुगतान और 4 त्वरित बटन दिखते हैं।', en: 'View membership status, ID, validity, payment totals, and 4 quick actions.' },
    guideId: 'membership',
    quickSteps: [
      { hi: 'सक्रिय होने पर "सदस्यता कार्ड डाउनलोड" दबाएँ।', en: 'Click "Download membership card" once status is Active.' },
      { hi: '"सहायता के लिए आवेदन" या "प्रोफ़ाइल अपडेट करें" का तुरंत उपयोग करें।', en: 'Use quick action buttons to apply for assistance or edit your profile.' },
    ],
  },
  'member/profile': {
    title: { hi: 'मेरी प्रोफ़ाइल — सहायता', en: 'My Profile — Help' },
    summary: { hi: 'अपना नाम, मोबाइल नंबर, गाँव, ज़िला और ब्लॉक अपडेट करें।', en: 'Update your name, mobile number, village, district, and block.' },
    guideId: 'profile',
    quickSteps: [
      { hi: 'नीचे "प्रोफ़ाइल बदलें" बटन दबाएँ।', en: 'Click "Edit profile" below your details.' },
      { hi: 'बदलाव लिखकर "सहेजें" दबाएँ।', en: 'Edit fields and click "Save".' },
    ],
  },
  'member/membership': {
    title: { hi: 'मेरी सदस्यता और डिजिटल कार्ड', en: 'My Membership & Card Help' },
    summary: { hi: 'यहाँ आपका QR डिजिटल कार्ड और डाउनलोड बटन मिलता है।', en: 'View your digital membership card with QR demo and download button.' },
    guideId: 'membership',
    quickSteps: [
      { hi: 'कार्ड तभी डाउनलोड होगा जब स्थिति "सक्रिय" हो।', en: 'Card download unlocks once status is "Active".' },
      { hi: 'यदि स्थिति "मंज़ूरी बाकी" है, तो समिति/एडमिन मंज़ूरी की प्रतीक्षा करें।', en: 'If "Pending", wait for committee/admin approval.' },
    ],
  },
  'member/payments': {
    title: { hi: 'भुगतान रिकॉर्ड और रसीद डाउनलोड गाइड', en: 'Payment History & Receipt Help' },
    summary: { hi: 'अपने सभी भुगतान खोजें और "सफल" भुगतानों की रसीद डाउनलोड करें।', en: 'Search past payments and download receipts for Successful transactions.' },
    guideId: 'receipt',
    quickSteps: [
      { hi: 'स्थिति, ट्रांज़ैक्शन ID या तारीख से फ़िल्टर करें।', en: 'Filter by status, Transaction ID, or date range.' },
      { hi: 'रसीद (.txt) डाउनलोड करने के लिए पंक्ति के अंत में "रसीद" बटन दबाएँ।', en: 'Click "Receipt" at the right end of any Successful row.' },
    ],
  },
  'member/donations': {
    title: { hi: 'दान और सहयोग (विवाह / मृत्यु / सामान्य) गाइड', en: 'Donations & Sahyog Contribution Help' },
    summary: { hi: 'किसी भी योजना (विवाह, मृत्यु, चिकित्सा, शिक्षा, आर्थिक) के लिए दान करें और रसीद पाएँ।', en: 'Contribute to any scheme (Marriage, Bereavement, Medical, Education, Financial) and download receipts.' },
    guideId: 'marriage-sahyog',
    quickSteps: [
      { hi: '"डेमो दान करें" बटन दबाएँ।', en: 'Click "Make a demo donation".' },
      { hi: 'राशि (₹1–₹1,00,000) और "दान का उद्देश्य" चुनकर भुगतान पूरा करें।', en: 'Enter amount (₹1–₹1,00,000), choose category, and simulate payment.' },
      { hi: 'नीचे की तालिका से "रसीद" डाउनलोड करें।', en: 'Download your receipt from the table below.' },
    ],
  },
  'member/applications': {
    title: { hi: 'सहायता आवेदन ट्रैकिंग गाइड', en: 'Application Tracking Help' },
    summary: { hi: 'अपने सभी आवेदनों की स्थिति, मसौदे और 5-चरणीय टाइमलाइन देखें।', en: 'Track your applications, resume drafts, and view the 5-step progress timeline.' },
    guideId: 'application-status',
    quickSteps: [
      { hi: 'नए आवेदन के लिए "नया आवेदन" बटन दबाएँ।', en: 'Click "New application" to apply for a scheme.' },
      { hi: 'किसी आवेदन का "विवरण देखें" दबाकर 5-चरणीय टाइमलाइन देखें।', en: 'Click "View details" to open the 5-step timeline.' },
    ],
  },
  'member/renewal': {
    title: { hi: 'वार्षिक सदस्यता नवीनीकरण गाइड', en: 'Membership Renewal Help' },
    summary: { hi: 'वार्षिक सदस्य ₹250 का नवीनीकरण शुल्क भरकर अपनी वैधता 1 वर्ष बढ़ा सकते हैं।', en: 'Annual members can pay ₹250 to extend validity by 1 year.' },
    guideId: 'annual-donation',
    quickSteps: [
      { hi: 'अपनी समाप्ति तारीख जाँचें और "डेमो शुल्क भरें" दबाएँ।', en: 'Verify expiry date and click "Pay demo fee".' },
      { hi: 'आजीवन सदस्यों को नवीनीकरण की आवश्यकता नहीं होती।', en: 'Lifetime members do not need renewal.' },
    ],
  },
  'member/notifications': {
    title: { hi: 'सूचनाएँ — सहायता', en: 'Notifications — Help' },
    summary: { hi: 'आपके भुगतान, आवेदन स्थिति में बदलाव और ट्रस्ट की घोषणाएँ यहाँ दिखती हैं।', en: 'See your payment confirmations, application updates, and trust notices.' },
    guideId: 'rules',
    quickSteps: [
      { hi: 'ताज़ा अपडेट सबसे ऊपर दिखाए जाते हैं।', en: 'Latest updates appear at the top.' },
    ],
  },
  'member/support': {
    title: { hi: 'मदद और सहयोग — सहायता', en: 'Member Support — Help' },
    summary: { hi: 'यहाँ से सहायता टिकट दर्ज करें और एडमिन का जवाब ट्रैक करें।', en: 'Submit a support ticket and track admin replies.' },
    guideId: 'contact-support',
    quickSteps: [
      { hi: 'अपना विषय और सवाल लिखकर जमा करें—आपको TKT-XXX नंबर मिलेगा।', en: 'Submit your subject and question to receive a TKT-XXX ticket ID.' },
    ],
  },
}

export function getContextualHelp(
  pageKey: string,
  admin: boolean,
  section: string,
): ContextualHelpEntry {
  if (admin) {
    const mod = adminModuleGuides.find((m) => m.id === section) || adminModuleGuides[0]
    return {
      title: mod.title,
      summary: mod.infoAvailable,
      adminTabId: mod.id,
      quickSteps: [mod.whereToFind, mod.howToEdit, mod.exportReports],
    }
  }
  return (
    contextualHelpMap[pageKey] || {
      title: { hi: 'सहायता केंद्र एवं उपयोगकर्ता गाइड', en: 'Help Center & User Guide' },
      summary: {
        hi: 'FRCT पोर्टल की सभी सुविधाओं की चरण-दर-चरण जानकारी सहायता केंद्र में उपलब्ध है।',
        en: 'Step-by-step instructions for every FRCT feature are available in the Help Center.',
      },
      guideId: 'register',
      quickSteps: [
        { hi: 'सहायता केंद्र में खोजें: "आप क्या जानना चाहते हैं?"', en: 'Search in the Help Center for any topic.' },
      ],
    }
  )
}

export const textOf = (bi: Bi, t: T) => t(bi.hi, bi.en)
