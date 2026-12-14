import type { LocalizedText } from '../types';

export interface DemoTestimonial {
  id: string;
  author: string;
  roleLabel: LocalizedText;
  originalLanguage: 'en' | 'my';
  quote: string; // Preserved in original submission language!
  rating: number;
  productSlug: string;
  productName: string;
  avatarColor: string;
  avatarInitials: string;
}

export const DEMO_TESTIMONIALS: DemoTestimonial[] = [
  {
    id: 'rev-1',
    author: 'Daw Aye Myat Thu (Demo Profile)',
    roleLabel: { en: 'Illustrative Client Review', my: 'နမူနာ ဝယ်ယူသူ သုံးသပ်ချက်' },
    originalLanguage: 'en',
    quote:
      'The Camille Linen Shirt holds its collar shape even through humid Yangon afternoons, and the ivory tone never feels sheer.',
    rating: 5,
    productSlug: 'the-camille-linen-shirt',
    productName: 'The Camille Linen Shirt',
    avatarColor: '#E9DFCE',
    avatarInitials: 'AM',
  },
  {
    id: 'rev-2',
    author: 'Ma Khin Su Hlaing (Demo Profile)',
    roleLabel: { en: 'Illustrative Client Review', my: 'နမူနာ ဝယ်ယူသူ သုံးသပ်ချက်' },
    originalLanguage: 'my',
    quote:
      'Sculpted Straight Pants က ခါးပိုင်းအချိုးအစား အရမ်းကျပြီး တစ်နေကုန် ရုံးတက်ဝတ်ထားတာတောင် မတွန့်ဘူး။ ဖိနပ်အပါးနဲ့ရော ဒေါက်ဖိနပ်နဲ့ပါ လိုက်ဖက်ပါတယ်။',
    rating: 5,
    productSlug: 'sculpted-straight-pants',
    productName: 'Sculpted Straight Pants',
    avatarColor: '#D8CBB8',
    avatarInitials: 'KH',
  },
  {
    id: 'rev-3',
    author: 'Nadia Tan (Demo Profile)',
    roleLabel: { en: 'Illustrative Client Review', my: 'နမူနာ ဝယ်ယူသူ သုံးသပ်ချက်' },
    originalLanguage: 'en',
    quote:
      'Everyday Tote easily carries my 14-inch laptop and notebook without losing its structured profile. Quietly polished.',
    rating: 5,
    productSlug: 'everyday-tote',
    productName: 'Everyday Tote',
    avatarColor: '#E5C9C9',
    avatarInitials: 'NT',
  },
  {
    id: 'rev-4',
    author: 'Daw Thuzar Win (Demo Profile)',
    roleLabel: { en: 'Illustrative Client Review', my: 'နမူနာ ဝယ်ယူသူ သုံးသပ်ချက်' },
    originalLanguage: 'my',
    quote:
      'Serene Wrap Midi Dress ရဲ့ အထည်သားက ပေါ့ပါးပြီး ခါးစည်းကြိုးနဲ့ ချိန်ညှိလို့ရတော့ ဝတ်ရတာ ယုံကြည်မှုရှိပြီး သက်သောင့်သက်သာ ဖြစ်စေတယ်။',
    rating: 5,
    productSlug: 'serene-wrap-midi-dress',
    productName: 'Serene Wrap Midi Dress',
    avatarColor: '#C5C3C0',
    avatarInitials: 'TW',
  },
];

export interface FaqItem {
  id: string;
  category: 'orders' | 'payment' | 'shipping' | 'returns' | 'sizing' | 'account';
  question: LocalizedText;
  answer: LocalizedText;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'orders',
    question: {
      en: 'How does ordering work in this Sheila prototype?',
      my: 'ဤ Sheila စမ်းသပ်ပုံစံငယ်တွင် အော်ဒါတင်ခြင်း မည်သို့ အလုပ်လုပ်ပါသနည်း?',
    },
    answer: {
      en: 'Sample policy — confirm with Sheila: You can browse, select colors and sizes, and manage your cart as a guest. Proceeding to checkout prompts a simulated sign-in and records a local prototype confirmation without charging any payment.',
      my: 'နမူနာမူဝါဒ (Sheila နှင့် အတည်ပြုရန်) — ဧည့်သည်အနေဖြင့် ပစ္စည်းများကြည့်ရှု၍ ဈေးခြင်းတောင်းထဲ ထည့်နိုင်ပါသည်။ ငွေရှင်းခြင်းအဆင့်တွင် စမ်းသပ်အကောင့်ဝင်ရန် တောင်းဆိုပြီး တကယ့်ငွေကောက်ခံမှုမရှိဘဲ နမူနာအော်ဒါ မှတ်တမ်းတင်ပြသပေးပါသည်။',
    },
  },
  {
    id: 'faq-2',
    category: 'orders',
    question: {
      en: 'Can I modify or cancel an order after placing it?',
      my: 'အော်ဒါတင်ပြီးနောက် ပြင်ဆင်ခြင်း သို့မဟုတ် ပယ်ဖျက်ခြင်း ပြုလုပ်နိုင်ပါသလား?',
    },
    answer: {
      en: 'Sample policy — confirm with Sheila: In live operations, order edits are typically requested prior to courier dispatch via official concierge channels.',
      my: 'နမူနာမူဝါဒ (Sheila နှင့် အတည်ပြုရန်) — တကယ့်စနစ်တွင် ပစ္စည်းမပို့ဆောင်မီ တရားဝင် ဝန်ဆောင်မှုဌာနသို့ ဆက်သွယ်၍ ပြင်ဆင်ပယ်ဖျက်နိုင်မည် ဖြစ်ပါသည်။',
    },
  },
  {
    id: 'faq-3',
    category: 'payment',
    question: {
      en: 'Which payment methods will Sheila support?',
      my: 'Sheila တွင် မည်သည့် ငွေပေးချေမှုနည်းလမ်းများကို ပံ့ပိုးပေးမည်နည်း?',
    },
    answer: {
      en: 'Sample policy — confirm with Sheila: Payment methods, bank transfers, digital wallets, and Cash on Delivery eligibility are pending final merchant gateway configuration. MMK pricing shown here is a demo placeholder.',
      my: 'နမူနာမူဝါဒ (Sheila နှင့် အတည်ပြုရန်) — ဘဏ်လွှဲခြင်း၊ ဒစ်ဂျစ်တယ်ပိုက်ဆံအိတ်နှင့် အိမ်အရောက်ငွေချေစနစ်များကို လုပ်ငန်းချိတ်ဆက်မှုအပေါ်မူတည်၍ ထည့်သွင်းပါမည်။ ယခုဖော်ပြထားသော MMK ဈေးနှုန်းများမှာ စမ်းသပ်နမူနာများ ဖြစ်ပါသည်။',
    },
  },
  {
    id: 'faq-4',
    category: 'shipping',
    question: {
      en: 'How long does delivery take and how are fees calculated?',
      my: 'ပို့ဆောင်ချိန် မည်မျှကြာမြင့်ပြီး ပို့ဆောင်ခကို မည်သို့ တွက်ချက်ပါသနည်း?',
    },
    answer: {
      en: 'Sample policy — confirm with Sheila: Shipping rates and city-by-city delivery windows will be confirmed once Sheila finalizes logistics partners. Currently, cart and checkout display shipping as a non-binding estimate.',
      my: 'နမူနာမူဝါဒ (Sheila နှင့် အတည်ပြုရန်) — ပို့ဆောင်ခနှင့် ရောက်ရှိမည့်ရက်များကို Sheila ၏ ပို့ဆောင်ရေးမိတ်ဖက် အတည်ပြုပြီးမှ သတ်မှတ်ပါမည်။ လက်ရှိတွင် ခန့်မှန်းချက်အဖြစ်သာ ဖော်ပြထားပါသည်။',
    },
  },
  {
    id: 'faq-5',
    category: 'returns',
    question: {
      en: 'What is the illustrative return and exchange guideline?',
      my: 'ပစ္စည်းပြန်လည်ပေးပို့ခြင်းနှင့် လဲလှယ်ခြင်း လမ်းညွှန်ချက်က ဘာလဲ?',
    },
    answer: {
      en: 'Sample policy — confirm with Sheila: Unworn, unwashed garments with original tags attached are expected to qualify for size exchange or return review. Official return windows and conditions will be published prior to launch.',
      my: 'နမူနာမူဝါဒ (Sheila နှင့် အတည်ပြုရန်) — မဝတ်ဆင်ရသေးဘဲ မူရင်းတံဆိပ်ပါရှိသော ဝတ်စုံများကို ဆိုဒ်လဲလှယ်ခြင်း သို့မဟုတ် ပြန်လည်ပေးပို့ခြင်း စစ်ဆေးပေးနိုင်ရန် စီစဉ်ထားပါသည်။ တရားဝင်စည်းကမ်းချက်များကို ဆိုင်မဖွင့်မီ ထုတ်ပြန်ပါမည်။',
    },
  },
  {
    id: 'faq-6',
    category: 'sizing',
    question: {
      en: 'How should I choose between sizes across Sheila labels?',
      my: 'Sheila အမှတ်တံဆိပ်ခွဲများအကြား ဆိုဒ်ကို မည်သို့ ရွေးချယ်သင့်ပါသနည်း?',
    },
    answer: {
      en: 'Sample policy — confirm with Sheila: Each Product Detail page includes a Size Guide accordion with garment-specific fit notes (e.g., relaxed oversized vs. tailored waist).',
      my: 'နမူနာမူဝါဒ (Sheila နှင့် အတည်ပြုရန်) — ကုန်ပစ္စည်းအသေးစိတ် စာမျက်နှာတိုင်းတွင် ဆိုဒ်လမ်းညွှန်နှင့် အံဝင်ခွင်ကျ မှတ်ချက်များ (ဥပမာ - အပွပုံစံ သို့မဟုတ် ခါးသိမ်ပုံစံ) ကို ကြည့်ရှုနိုင်ပါသည်။',
    },
  },
  {
    id: 'faq-7',
    category: 'account',
    question: {
      en: 'How many shipping addresses can I save in my Profile?',
      my: 'ကိုယ်ရေးအချက်အလက်ထဲတွင် ပို့ဆောင်မည့် လိပ်စာ မည်မျှအထိ သိမ်းဆည်းနိုင်ပါသနည်း?',
    },
    answer: {
      en: 'You can save up to 3 delivery addresses with recipient name, detailed address, primary phone, and optional secondary phone. Whenever at least one address is saved, exactly one address is marked as your default.',
      my: 'လက်ခံသူအမည်၊ လိပ်စာအပြည့်အစုံ၊ ပင်မဖုန်းနှင့် ဒုတိယဖုန်း (မဖြစ်မနေ မဟုတ်) တို့ဖြင့် လိပ်စာ ၃ ခုအထိ သိမ်းဆည်းနိုင်ပါသည်။ လိပ်စာတစ်ခုနှင့်အထက် ရှိပါက တစ်ခုကို မူလလိပ်စာအဖြစ် အမြဲသတ်မှတ်ထားပါသည်။',
    },
  },
  {
    id: 'faq-8',
    category: 'account',
    question: {
      en: 'Do I need an account to browse or use the shopping cart?',
      my: 'ပစ္စည်းများကြည့်ရှုရန်နှင့် ဈေးခြင်းတောင်းသုံးရန် အကောင့်လိုအပ်ပါသလား?',
    },
    answer: {
      en: 'No. Guests can browse, search, filter, and manage their shopping cart freely. Sign-in is only requested when opening Wishlist, Profile, or proceeding from Cart to Checkout.',
      my: 'မလိုအပ်ပါ။ အကောင့်မဝင်ဘဲ ပစ္စည်းများ ရှာဖွေကြည့်ရှုခြင်းနှင့် ဈေးခြင်းတောင်းထဲ ထည့်ခြင်းများ ပြုလုပ်နိုင်ပါသည်။ စိတ်ကြိုက်စာရင်း၊ ကိုယ်ရေးအချက်အလက်နှင့် ငွေရှင်းခြင်းအဆင့်များတွင်သာ အကောင့်ဝင်ရန် လိုအပ်ပါသည်။',
    },
  },
];
