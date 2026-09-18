/**
 * Every piece of copy on the /kahani story-submission page, in all three
 * languages it ships with. Nothing on that page hardcodes a string — the page
 * reads whichever entry of `copy` matches the language the visitor picked.
 *
 * To add a fourth language: add its code to LANGS, its native name to
 * `languageNames`, and a fourth entry to `copy`. TypeScript then points at
 * every string still missing.
 */

import { profile } from "./content";

/** Order here is the order the entry screen offers them in. */
export const LANGS = ["hi", "en", "gu"] as const;
export type Lang = (typeof LANGS)[number];

/** Each language is offered in its own script — never "Hindi", always "हिंदी". */
export const languageNames: Record<Lang, string> = {
  hi: "हिंदी",
  en: "English",
  gu: "ગુજરાતી",
};

/**
 * Channel contact details.
 *
 * TODO(owner): replace `email` with the channel's own inbox and fill in
 * `whatsapp` (digits only, with country code — e.g. "919876543210") and
 * `youtube` once the channel exists. Both render only when non-empty, so the
 * page never ships a dead link.
 */
export const channel = {
  name: "Narrator Wali Kahani",
  email: profile.email,
  whatsapp: "",
  youtube: "",
};

/** Value stored with each submission; never shown to the visitor. */
export const CATEGORIES = ["relationship", "family", "betrayal", "workplace", "other"] as const;
export type Category = (typeof CATEGORIES)[number];

export const HANDLING = ["exact", "adapt"] as const;
export type Handling = (typeof HANDLING)[number];

export const FORMATS = ["write", "voice"] as const;
export type StoryFormat = (typeof FORMATS)[number];

const en = {
  /** Entry screen. Shown before anything else, in no particular language. */
  entry: {
    prompt: "Choose your language",
    note: "The whole page — form included — loads in the language you pick.",
  },
  hero: {
    tagline: "Tell your story. Let the world hear it.",
    explainer:
      "Send us the story you have never told anyone. We narrate it, turn it into a video for our YouTube channel, and share that video's ad revenue with you.",
    trust: "100% anonymous — your name is never revealed unless you choose to share it.",
    cta: "Share your story",
  },
  how: {
    title: "How it works",
    steps: [
      { title: "Send your story", body: "Write it out, or record a voice note in your own voice." },
      { title: "We narrate it", body: "Your story becomes a narrated video, with visuals and music." },
      { title: "It goes live on YouTube", body: `Posted on the ${channel.name} channel.` },
      { title: "You get 25%", body: "A quarter of that video's ad revenue comes to you." },
    ],
  },
  money: {
    title: "The money, stated plainly",
    share: "You receive 25% of the ad revenue earned by the video made from your story.",
    floor:
      "If the video crosses 5,000 views, a minimum of ₹50 is guaranteed — even if the actual revenue is lower.",
    timeline:
      "Payments are calculated monthly, on the 1st, based on the previous month's performance.",
    noDetails:
      "You do NOT need to provide bank or UPI details when submitting. If your story is selected, we email you to collect payment details at that point.",
    honest:
      "Being honest: fewer views mean lower revenue. We don't promise a big payout for every story — but every accepted story is genuinely promoted.",
  },
  form: {
    title: "Send your story",
    lead: "It takes a few minutes. The only thing we need back from you is an email to reply to.",
    formatLabel: "How do you want to tell it?",
    formatWrite: "Write it",
    formatVoice: "Record a voice note",
    storyLabel: "Your story",
    storyPlaceholder: "Start wherever it feels right. There is no word limit.",
    nameLabel: "Your name",
    nameOptional: "optional",
    namePlaceholder: "The name you want on the video",
    anonymousToggle: "Keep me anonymous",
    handlingLabel: "How should we handle your story?",
    handlingExact: "Use it exactly as I told it",
    handlingAdapt: "You may adapt it — change names or places for privacy",
    categoryLabel: "What is it about?",
    categories: {
      relationship: "Relationship",
      family: "Family",
      betrayal: "Betrayal",
      workplace: "Workplace",
      other: "Other",
    },
    emailLabel: "Your email",
    emailHint: "Only so we can reply. No payment details are collected here.",
    consent: `I agree my story can be used anonymously on the ${channel.name} YouTube channel, with narration and visuals.`,
    promise: "Every submission gets a reply, whether it is used or not.",
    submit: "Send my story",
    sending: "Sending…",
    sent: "Received. We will reply to the email you gave us.",
    failed: "That did not go through. Try again in a moment, or email it to us directly.",
  },
  voice: {
    start: "Start recording",
    stop: "Stop recording",
    again: "Record again",
    download: "Download the recording",
    recording: "Recording",
    ready: "Listen back before you send it.",
    note: "The recording is not uploaded with this form. Download the file and send it to us — the rest of the form still comes through when you press send.",
    byEmail: "Email it to",
    byWhatsapp: "Or send it on WhatsApp",
    denied: "Your browser did not give us microphone access. Record a voice note in any app and send us the file instead.",
    unsupported: "This browser cannot record audio. Record a voice note in any app and send us the file instead.",
  },
  proof: {
    title: "Stories that made it",
    empty:
      "This space is for real numbers. As soon as the first stories are live, you will see here how many views each one got and what its contributor was paid. Nothing invented until then.",
  },
  faq: {
    title: "Questions people ask",
    items: [
      {
        q: "Will my name be revealed?",
        a: "No. Every story is posted anonymously by default. Your name appears only if you tell us to use it.",
      },
      {
        q: "When do I get paid?",
        a: "Payouts are calculated on the 1st of each month, for the month before. If your video crossed 5,000 views, at least ₹50 is guaranteed.",
      },
      {
        q: "What happens if my story isn't used?",
        a: "You still get a reply. Every single submission gets an answer, used or not — and nothing is ever published without your consent.",
      },
      {
        q: "Do I need to give UPI or bank details now?",
        a: "No. This form never asks for them. Payment details are collected by email, and only after your story has been selected.",
      },
      {
        q: "Can I tell my story exactly how I want?",
        a: "Yes. You choose whether we keep it word for word or change names and places for privacy. Ask us to change any identifying detail and we will.",
      },
    ],
  },
  footer: {
    email: "Write to us",
    whatsapp: "Voice notes on WhatsApp",
    youtube: "Watch the channel",
    language: "Change language",
  },
};

type Copy = typeof en;

const hi: Copy = {
  entry: {
    prompt: "अपनी भाषा चुनें",
    note: "आप जो भाषा चुनेंगे, पूरा पेज — फ़ॉर्म समेत — उसी में खुलेगा।",
  },
  hero: {
    tagline: "अपनी कहानी सुनाओ, दुनिया तक पहुँचाओ",
    explainer:
      "वह कहानी हमें भेजिए जो आपने आज तक किसी को नहीं बताई। हम उसे आवाज़ देते हैं, अपने YouTube चैनल के लिए वीडियो बनाते हैं, और उस वीडियो की विज्ञापन कमाई का हिस्सा आपको देते हैं।",
    trust: "100% गुमनाम — आपका नाम तब तक कहीं नहीं आता, जब तक आप खुद न चाहें।",
    cta: "अपनी कहानी भेजें",
  },
  how: {
    title: "यह कैसे काम करता है",
    steps: [
      { title: "अपनी कहानी भेजें", body: "लिखकर भेजिए, या अपनी ही आवाज़ में वॉइस नोट रिकॉर्ड कीजिए।" },
      { title: "हम उसे आवाज़ देते हैं", body: "आपकी कहानी एक नैरेटेड वीडियो बनती है — दृश्यों और संगीत के साथ।" },
      { title: "वह YouTube पर आती है", body: `${channel.name} चैनल पर पोस्ट की जाती है।` },
      { title: "आपको 25% मिलता है", body: "उस वीडियो की विज्ञापन कमाई का एक चौथाई हिस्सा आपका।" },
    ],
  },
  money: {
    title: "पैसे की बात, बिल्कुल साफ़",
    share: "आपकी कहानी से बने वीडियो की विज्ञापन कमाई का 25% आपको मिलता है।",
    floor:
      "अगर वीडियो 5,000 व्यूज़ पार कर जाता है, तो कम से कम ₹50 पक्के — भले ही असली कमाई उससे कम हो।",
    timeline: "भुगतान हर महीने की 1 तारीख़ को, पिछले महीने के प्रदर्शन के आधार पर जोड़ा जाता है।",
    noDetails:
      "कहानी भेजते समय बैंक या UPI डिटेल देने की ज़रूरत नहीं है। अगर आपकी कहानी चुनी जाती है, तभी हम ईमेल करके भुगतान की जानकारी माँगेंगे।",
    honest:
      "सच बात यह है: कम व्यूज़ का मतलब कम कमाई। हम हर कहानी पर बड़ी रकम का वादा नहीं करते — लेकिन हर स्वीकार की गई कहानी को सच में प्रमोट किया जाता है।",
  },
  form: {
    title: "अपनी कहानी भेजें",
    lead: "बस कुछ मिनट लगते हैं। हमें आपसे सिर्फ़ एक ईमेल चाहिए, जवाब देने के लिए।",
    formatLabel: "आप इसे कैसे बताना चाहेंगे?",
    formatWrite: "लिखकर",
    formatVoice: "वॉइस नोट रिकॉर्ड करके",
    storyLabel: "आपकी कहानी",
    storyPlaceholder: "जहाँ से ठीक लगे, वहीं से शुरू कीजिए। शब्दों की कोई सीमा नहीं।",
    nameLabel: "आपका नाम",
    nameOptional: "वैकल्पिक",
    namePlaceholder: "जो नाम वीडियो पर आए",
    anonymousToggle: "मुझे गुमनाम रखें",
    handlingLabel: "आपकी कहानी के साथ हम क्या करें?",
    handlingExact: "जैसी बताई है, बिल्कुल वैसी ही रखें",
    handlingAdapt: "आप इसे ढाल सकते हैं — निजता के लिए नाम या जगह बदल दें",
    categoryLabel: "यह किस बारे में है?",
    categories: {
      relationship: "रिश्ते",
      family: "परिवार",
      betrayal: "विश्वासघात",
      workplace: "कार्यस्थल",
      other: "अन्य",
    },
    emailLabel: "आपका ईमेल",
    emailHint: "सिर्फ़ जवाब देने के लिए। यहाँ भुगतान की कोई जानकारी नहीं ली जाती।",
    consent: `मैं सहमत हूँ कि मेरी कहानी ${channel.name} YouTube चैनल पर गुमनाम रूप से, नैरेशन और दृश्यों के साथ इस्तेमाल की जा सकती है।`,
    promise: "हर कहानी का जवाब आता है — चाहे वह इस्तेमाल हो या न हो।",
    submit: "कहानी भेजें",
    sending: "भेजी जा रही है…",
    sent: "मिल गई। आपने जो ईमेल दिया है, हम उसी पर जवाब देंगे।",
    failed: "यह भेजी नहीं जा सकी। थोड़ी देर बाद कोशिश कीजिए, या सीधे हमें ईमेल कर दीजिए।",
  },
  voice: {
    start: "रिकॉर्डिंग शुरू करें",
    stop: "रिकॉर्डिंग रोकें",
    again: "दोबारा रिकॉर्ड करें",
    download: "रिकॉर्डिंग डाउनलोड करें",
    recording: "रिकॉर्ड हो रही है",
    ready: "भेजने से पहले एक बार सुन लीजिए।",
    note: "रिकॉर्डिंग इस फ़ॉर्म के साथ अपलोड नहीं होती। फ़ाइल डाउनलोड करके हमें भेज दीजिए — बाकी फ़ॉर्म भेजने पर हम तक पहुँच जाता है।",
    byEmail: "ईमेल कीजिए",
    byWhatsapp: "या WhatsApp पर भेज दीजिए",
    denied: "आपके ब्राउज़र ने माइक्रोफ़ोन की अनुमति नहीं दी। किसी भी ऐप में वॉइस नोट रिकॉर्ड करके फ़ाइल हमें भेज दीजिए।",
    unsupported: "यह ब्राउज़र ऑडियो रिकॉर्ड नहीं कर सकता। किसी भी ऐप में वॉइस नोट रिकॉर्ड करके फ़ाइल हमें भेज दीजिए।",
  },
  proof: {
    title: "जो कहानियाँ पहुँचीं",
    empty:
      "यह जगह असली आँकड़ों के लिए है। जैसे ही पहली कहानियाँ लाइव होंगी, यहाँ दिखेगा कि उन्हें कितने व्यूज़ मिले और भेजने वाले को कितना मिला। तब तक यहाँ कुछ भी बनाया हुआ नहीं लिखा जाएगा।",
  },
  faq: {
    title: "जो सवाल लोग पूछते हैं",
    items: [
      {
        q: "क्या मेरा नाम सामने आएगा?",
        a: "नहीं। हर कहानी डिफ़ॉल्ट रूप से गुमनाम पोस्ट होती है। आपका नाम सिर्फ़ तभी आता है जब आप खुद कहें।",
      },
      {
        q: "पैसे कब मिलते हैं?",
        a: "हर महीने की 1 तारीख़ को पिछले महीने का हिसाब बनता है। अगर आपका वीडियो 5,000 व्यूज़ पार कर गया, तो कम से कम ₹50 पक्के।",
      },
      {
        q: "अगर मेरी कहानी इस्तेमाल न हुई तो?",
        a: "तब भी जवाब मिलेगा। हर एक कहानी का जवाब आता है — और आपकी सहमति के बिना कुछ भी पोस्ट नहीं होता।",
      },
      {
        q: "क्या अभी UPI या बैंक डिटेल देनी होगी?",
        a: "नहीं। यह फ़ॉर्म कभी नहीं माँगता। भुगतान की जानकारी ईमेल पर ली जाती है, वह भी कहानी चुने जाने के बाद।",
      },
      {
        q: "क्या मैं अपनी कहानी बिल्कुल अपने तरीके से बता सकता/सकती हूँ?",
        a: "हाँ। आप तय करते हैं कि हम इसे हूबहू रखें या निजता के लिए नाम और जगह बदल दें। कोई भी पहचान बताने वाली बात बदलवानी हो, बस कह दीजिए।",
      },
    ],
  },
  footer: {
    email: "हमें लिखिए",
    whatsapp: "WhatsApp पर वॉइस नोट",
    youtube: "चैनल देखिए",
    language: "भाषा बदलें",
  },
};

const gu: Copy = {
  entry: {
    prompt: "તમારી ભાષા પસંદ કરો",
    note: "તમે જે ભાષા પસંદ કરશો, આખું પેજ — ફોર્મ સહિત — એમાં જ ખૂલશે.",
  },
  hero: {
    tagline: "તમારી વાર્તા કહો, દુનિયા સુધી પહોંચાડો",
    explainer:
      "જે વાર્તા તમે આજ સુધી કોઈને કહી નથી, તે અમને મોકલો. અમે તેને અવાજ આપીએ છીએ, અમારી YouTube ચેનલ માટે વીડિયો બનાવીએ છીએ, અને તે વીડિયોની જાહેરાત કમાણીનો હિસ્સો તમને આપીએ છીએ.",
    trust: "100% અનામી — જ્યાં સુધી તમે પોતે ન ઇચ્છો, ત્યાં સુધી તમારું નામ ક્યાંય નહીં આવે.",
    cta: "તમારી વાર્તા મોકલો",
  },
  how: {
    title: "આ કેવી રીતે કામ કરે છે",
    steps: [
      { title: "તમારી વાર્તા મોકલો", body: "લખીને મોકલો, અથવા તમારા જ અવાજમાં વૉઇસ નોટ રેકોર્ડ કરો." },
      { title: "અમે તેને અવાજ આપીએ છીએ", body: "તમારી વાર્તા એક નેરેટેડ વીડિયો બને છે — દૃશ્યો અને સંગીત સાથે." },
      { title: "તે YouTube પર આવે છે", body: `${channel.name} ચેનલ પર પોસ્ટ થાય છે.` },
      { title: "તમને 25% મળે છે", body: "તે વીડિયોની જાહેરાત કમાણીનો ચોથો ભાગ તમારો." },
    ],
  },
  money: {
    title: "પૈસાની વાત, એકદમ ચોખ્ખી",
    share: "તમારી વાર્તા પરથી બનેલા વીડિયોની જાહેરાત કમાણીનો 25% તમને મળે છે.",
    floor:
      "જો વીડિયો 5,000 વ્યૂઝ વટાવે, તો ઓછામાં ઓછા ₹50 નક્કી — ભલે ખરી કમાણી એનાથી ઓછી હોય.",
    timeline: "ચુકવણી દર મહિનાની 1લી તારીખે, ગયા મહિનાના દેખાવના આધારે ગણાય છે.",
    noDetails:
      "વાર્તા મોકલતી વખતે બેંક કે UPI વિગતો આપવાની જરૂર નથી. જો તમારી વાર્તા પસંદ થાય, ત્યારે જ અમે ઇમેઇલ કરીને ચુકવણીની વિગતો માંગીશું.",
    honest:
      "સાચી વાત એ છે: ઓછા વ્યૂઝ એટલે ઓછી કમાણી. અમે દરેક વાર્તા માટે મોટી રકમનું વચન આપતા નથી — પણ સ્વીકારાયેલી દરેક વાર્તાને ખરેખર પ્રમોટ કરીએ છીએ.",
  },
  form: {
    title: "તમારી વાર્તા મોકલો",
    lead: "બસ થોડી મિનિટો લાગે છે. અમને તમારી પાસેથી ફક્ત એક ઇમેઇલ જોઈએ, જવાબ આપવા માટે.",
    formatLabel: "તમે તેને કેવી રીતે કહેવા માંગો છો?",
    formatWrite: "લખીને",
    formatVoice: "વૉઇસ નોટ રેકોર્ડ કરીને",
    storyLabel: "તમારી વાર્તા",
    storyPlaceholder: "જ્યાંથી યોગ્ય લાગે ત્યાંથી શરૂ કરો. શબ્દોની કોઈ મર્યાદા નથી.",
    nameLabel: "તમારું નામ",
    nameOptional: "વૈકલ્પિક",
    namePlaceholder: "જે નામ વીડિયો પર આવે",
    anonymousToggle: "મને અનામી રાખો",
    handlingLabel: "તમારી વાર્તા સાથે અમે શું કરીએ?",
    handlingExact: "જેવી કહી છે, બરાબર એવી જ રાખો",
    handlingAdapt: "તમે તેને ઢાળી શકો છો — ગોપનીયતા માટે નામ કે સ્થળ બદલો",
    categoryLabel: "આ શેના વિશે છે?",
    categories: {
      relationship: "સંબંધ",
      family: "પરિવાર",
      betrayal: "વિશ્વાસઘાત",
      workplace: "કાર્યસ્થળ",
      other: "અન્ય",
    },
    emailLabel: "તમારું ઇમેઇલ",
    emailHint: "ફક્ત જવાબ આપવા માટે. અહીં ચુકવણીની કોઈ વિગત લેવાતી નથી.",
    consent: `હું સંમત છું કે મારી વાર્તા ${channel.name} YouTube ચેનલ પર અનામી રૂપે, નેરેશન અને દૃશ્યો સાથે વાપરી શકાય.`,
    promise: "દરેક વાર્તાનો જવાબ મળે છે — વપરાય કે ન વપરાય.",
    submit: "વાર્તા મોકલો",
    sending: "મોકલાઈ રહી છે…",
    sent: "મળી ગઈ. તમે આપેલા ઇમેઇલ પર જ અમે જવાબ આપીશું.",
    failed: "આ મોકલી શકાઈ નથી. થોડી વાર પછી પ્રયાસ કરો, અથવા સીધા અમને ઇમેઇલ કરો.",
  },
  voice: {
    start: "રેકોર્ડિંગ શરૂ કરો",
    stop: "રેકોર્ડિંગ બંધ કરો",
    again: "ફરીથી રેકોર્ડ કરો",
    download: "રેકોર્ડિંગ ડાઉનલોડ કરો",
    recording: "રેકોર્ડ થઈ રહી છે",
    ready: "મોકલતા પહેલાં એક વાર સાંભળી લો.",
    note: "રેકોર્ડિંગ આ ફોર્મ સાથે અપલોડ થતી નથી. ફાઇલ ડાઉનલોડ કરીને અમને મોકલો — બાકીનું ફોર્મ મોકલતાં અમારા સુધી પહોંચી જાય છે.",
    byEmail: "ઇમેઇલ કરો",
    byWhatsapp: "અથવા WhatsApp પર મોકલો",
    denied: "તમારા બ્રાઉઝરે માઇક્રોફોનની પરવાનગી આપી નથી. કોઈ પણ એપમાં વૉઇસ નોટ રેકોર્ડ કરીને ફાઇલ અમને મોકલો.",
    unsupported: "આ બ્રાઉઝર ઓડિયો રેકોર્ડ કરી શકતું નથી. કોઈ પણ એપમાં વૉઇસ નોટ રેકોર્ડ કરીને ફાઇલ અમને મોકલો.",
  },
  proof: {
    title: "જે વાર્તાઓ પહોંચી",
    empty:
      "આ જગ્યા સાચા આંકડા માટે છે. પહેલી વાર્તાઓ લાઇવ થતાંની સાથે જ અહીં દેખાશે કે તેમને કેટલા વ્યૂઝ મળ્યા અને મોકલનારને કેટલું મળ્યું. ત્યાં સુધી અહીં કશું બનાવટી લખાશે નહીં.",
  },
  faq: {
    title: "લોકો જે સવાલ પૂછે છે",
    items: [
      {
        q: "શું મારું નામ જાહેર થશે?",
        a: "ના. દરેક વાર્તા મૂળભૂત રીતે અનામી પોસ્ટ થાય છે. તમારું નામ ત્યારે જ આવે જ્યારે તમે પોતે કહો.",
      },
      {
        q: "પૈસા ક્યારે મળે છે?",
        a: "દર મહિનાની 1લી તારીખે ગયા મહિનાનો હિસાબ થાય છે. જો તમારો વીડિયો 5,000 વ્યૂઝ વટાવે, તો ઓછામાં ઓછા ₹50 નક્કી.",
      },
      {
        q: "જો મારી વાર્તા ન વપરાય તો?",
        a: "તો પણ જવાબ મળશે. દરેક વાર્તાનો જવાબ આવે છે — અને તમારી સંમતિ વગર કશું પોસ્ટ થતું નથી.",
      },
      {
        q: "શું અત્યારે UPI કે બેંક વિગતો આપવી પડશે?",
        a: "ના. આ ફોર્મ ક્યારેય માંગતું નથી. ચુકવણીની વિગતો ઇમેઇલ પર લેવાય છે, તે પણ વાર્તા પસંદ થયા પછી.",
      },
      {
        q: "શું હું મારી વાર્તા બિલકુલ મારી રીતે કહી શકું?",
        a: "હા. તમે નક્કી કરો કે અમે તેને જેમની તેમ રાખીએ કે ગોપનીયતા માટે નામ અને સ્થળ બદલીએ. કોઈ પણ ઓળખ આપતી વિગત બદલવી હોય તો બસ કહી દો.",
      },
    ],
  },
  footer: {
    email: "અમને લખો",
    whatsapp: "WhatsApp પર વૉઇસ નોટ",
    youtube: "ચેનલ જુઓ",
    language: "ભાષા બદલો",
  },
};

export const copy: Record<Lang, Copy> = { hi, en, gu };
