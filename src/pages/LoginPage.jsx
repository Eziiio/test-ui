import { useEffect, useMemo, useState } from 'react';
import LoginShell from '../components/LoginShell';
import { ArrowIcon, BackIcon, CheckIcon, ErrorIcon, EyeOffIcon, LockIcon, MailIcon } from '../components/icons';
import { Button, Checkbox, Field, FormError, PasswordField } from '../components/ui';

const LANG = {
  en: {
    'brand.sub':'Platform Control','art.badge':'Platform administration','art.h':'The whole ecosystem, at a glance.','art.p':'Users, fleets, shippers, trips, payments and disputes — one control center to keep the entire network healthy and compliant.','art.m1':'Active users','art.m2':'Fleets','art.m3':'Uptime','foot.portal':'© 2026 Sahra · Platform Admin portal · Restricted access',
    'login.title':'Login','login.sub':'Secure access to the Sahra platform control center.','login.email':'Work email','login.pw':'Password','login.role':'Admin profile','login.demo':'Demo build — enter any password to continue. Type "wrong" to preview the invalid-credentials and account-locked states.','login.err':'Enter your password to continue.','login.cta':'Sign in securely','login.forgotq':'Lost access?','login.reset':'Reset your password','login.help':'For access issues contact security@sahra.app','login.remember':'Remember this device','login.tempcheck':'Using a temporary password','login.err.invalid':'Incorrect email or password. 2 attempts remaining.',
    'role.super':'Super Admin','role.ops':'Ops Admin','role.finance':'Finance','role.support':'Support','role.legal':'Legal & Compliance',
    'locked.title':'Account temporarily locked','locked.sub':'Too many incorrect attempts. For your security this admin profile is locked for 10 minutes.','locked.banner':"5 failed sign-in attempts detected on sara.admin@sahra.app. If this wasn't you, reset your password now.",'locked.cta':'Reset password','locked.back':'Back to sign in',
    'otp.title':"Verify it's you",'otp.sub':'Enter the 6-digit code sent to','otp.err':"That code isn't right. Check the message and try again.",'otp.verify':'Verify & continue','otp.noreceive':"Didn't get a code?",'otp.resend':'Resend code','otp.resendin':'Resend in 0:','otp.change':'← Use a different account','otp.verifying':'Verifying code…','otp.verifyingsub':"One moment while we confirm it's you.",
    'temppw.title':'Set a permanent password','temppw.sub':'You signed in with a temporary password. Choose a new one to secure this admin account.',
    'forgot.title':'Reset your password','forgot.sub':"Enter your work email and we'll send you a secure link to reset it.",'forgot.cta':'Send reset link','forgot.back':'Back to sign in','forgot.err':'Enter a valid work email address.',
    'forgotsent.title':'Check your inbox','forgotsent.sub':"We've sent a password reset link to",'forgotsent.expiry':'The link expires in 15 minutes.','forgotsent.demo':'Demo build — no email is actually sent. Use the button below to simulate opening the link.','forgotsent.opendemo':'Simulate: open reset link','forgotsent.noreceive':"Didn't get the email?",'forgotsent.resent':'Reset link sent again',
    'reset.title':'Create a new password','reset.sub':"Choose a strong password you haven't used before on this account.",'reset.new':'New password','reset.confirm':'Confirm new password','reset.cta':'Set password & continue','reset.err.match':"Passwords don't match.",'reset.err.weak':"Password doesn't meet the requirements below.",
    'pwrule.len':'At least 8 characters','pwrule.upper':'One uppercase letter','pwrule.num':'One number or symbol','resetdone.title':'Password updated','resetdone.sub':'Your password has been changed. Use it the next time you sign in.','resetdone.cta':'Back to sign in','success.title':"You're signed in",'success.sub':'Identity verified. This click-through prototype ends here — the full console lives in the platform admin build.','success.cta':'Open full console prototype','success.signout':'Sign out and start over','lock.verifying':'Signing you in…','lock.verifyingsub':'Preparing the platform control center.','toast.resent':'Code sent again'
  },
  hi: {
    'brand.sub':'प्लेटफ़ॉर्म कंट्रोल','art.badge':'प्लेटफ़ॉर्म प्रशासन','art.h':'पूरा तंत्र, एक नज़र में।','art.p':'उपयोगकर्ता, फ़्लीट, शिपर, ट्रिप, भुगतान और विवाद — पूरे नेटवर्क को स्वस्थ और अनुपालित रखने के लिए एक नियंत्रण केंद्र।','art.m1':'सक्रिय उपयोगकर्ता','art.m2':'फ़्लीट','art.m3':'अपटाइम','foot.portal':'© 2026 सहारा · प्लेटफ़ॉर्म एडमिन पोर्टल · प्रतिबंधित पहुँच',
    'login.title':'एडमिन साइन इन','login.sub':'सहारा प्लेटफ़ॉर्म कंट्रोल सेंटर तक सुरक्षित पहुँच।','login.email':'कार्य ईमेल','login.pw':'पासवर्ड','login.role':'एडमिन प्रोफ़ाइल','login.demo':'डेमो बिल्ड — जारी रखने के लिए कोई भी पासवर्ड दर्ज करें। गलत क्रेडेंशियल और लॉक स्थिति देखने के लिए "wrong" टाइप करें।','login.err':'जारी रखने के लिए अपना पासवर्ड दर्ज करें।','login.cta':'सुरक्षित साइन इन','login.forgotq':'पहुँच खो गई?','login.reset':'पासवर्ड रीसेट करें','login.help':'पहुँच संबंधी समस्याओं के लिए security@sahra.app पर संपर्क करें','login.remember':'इस डिवाइस को याद रखें','login.tempcheck':'अस्थायी पासवर्ड का उपयोग कर रहे हैं','login.err.invalid':'गलत ईमेल या पासवर्ड। 2 प्रयास शेष।',
    'role.super':'सुपर एडमिन','role.ops':'ऑप्स एडमिन','role.finance':'वित्त','role.support':'सपोर्ट','role.legal':'विधिक व अनुपालन','locked.title':'खाता अस्थायी रूप से लॉक','locked.sub':'बहुत सारे गलत प्रयास। सुरक्षा हेतु यह प्रोफ़ाइल 10 मिनट के लिए लॉक है।','locked.banner':'sara.admin@sahra.app पर 5 असफल प्रयास मिले। यदि यह आप नहीं थे, तो अभी पासवर्ड रीसेट करें।','locked.cta':'पासवर्ड रीसेट करें','locked.back':'साइन इन पर वापस जाएँ',
    'otp.title':'पुष्टि करें कि यह आप हैं','otp.sub':'भेजा गया 6-अंकीय कोड दर्ज करें','otp.err':'कोड सही नहीं है। संदेश जाँचें और फिर से प्रयास करें।','otp.verify':'सत्यापित करें व जारी रखें','otp.noreceive':'कोड नहीं मिला?','otp.resend':'कोड फिर भेजें','otp.resendin':'पुनः भेजें 0:','otp.change':'← दूसरा खाता उपयोग करें','otp.verifying':'कोड सत्यापित हो रहा है…','otp.verifyingsub':'कृपया प्रतीक्षा करें।',
    'temppw.title':'स्थायी पासवर्ड सेट करें','temppw.sub':'आपने अस्थायी पासवर्ड से साइन इन किया। इस खाते को सुरक्षित करने के लिए नया पासवर्ड चुनें।','forgot.title':'पासवर्ड रीसेट करें','forgot.sub':'अपना कार्य ईमेल दर्ज करें, हम आपको एक सुरक्षित लिंक भेजेंगे।','forgot.cta':'रीसेट लिंक भेजें','forgot.back':'साइन इन पर वापस जाएँ','forgot.err':'मान्य कार्य ईमेल पता दर्ज करें।','forgotsent.title':'अपना इनबॉक्स जाँचें','forgotsent.sub':'हमने पासवर्ड रीसेट लिंक भेज दिया है','forgotsent.expiry':'लिंक 15 मिनट में समाप्त हो जाएगा।','forgotsent.demo':'डेमो बिल्ड — कोई ईमेल वास्तव में नहीं भेजा जाता। लिंक खोलने का अनुकरण करने हेतु नीचे बटन दबाएँ।','forgotsent.opendemo':'अनुकरण करें: रीसेट लिंक खोलें','forgotsent.noreceive':'ईमेल नहीं मिला?','forgotsent.resent':'रीसेट लिंक फिर भेजा गया','reset.title':'नया पासवर्ड बनाएँ','reset.sub':'एक मज़बूत पासवर्ड चुनें जो पहले उपयोग न किया हो।','reset.new':'नया पासवर्ड','reset.confirm':'नए पासवर्ड की पुष्टि करें','reset.cta':'पासवर्ड सेट करें व जारी रखें','reset.err.match':'पासवर्ड मेल नहीं खाते।','reset.err.weak':'पासवर्ड नीचे दी शर्तें पूरी नहीं करता।','pwrule.len':'कम से कम 8 अक्षर','pwrule.upper':'एक बड़ा अक्षर','pwrule.num':'एक अंक या प्रतीक','resetdone.title':'पासवर्ड अपडेट हो गया','resetdone.sub':'आपका पासवर्ड बदल दिया गया है। अगली बार साइन इन करते समय इसका उपयोग करें।','resetdone.cta':'साइन इन पर वापस जाएँ','success.title':'आप साइन इन हैं','success.sub':'पहचान सत्यापित। यह क्लिक-थ्रू प्रोटोटाइप यहीं समाप्त होता है — पूरा कंसोल प्लेटफ़ॉर्म एडमिन बिल्ड में है।','success.cta':'पूरा कंसोल प्रोटोटाइप खोलें','success.signout':'साइन आउट करें व फिर से शुरू करें','lock.verifying':'साइन इन हो रहा है…','lock.verifyingsub':'प्लेटफ़ॉर्म कंट्रोल सेंटर तैयार हो रहा है।','toast.resent':'कोड फिर भेजा गया'
  },
  ar: {
    'brand.sub':'مركز التحكم بالمنصة','art.badge':'إدارة المنصة','art.h':'النظام بأكمله في نظرة واحدة.','art.p':'المستخدمون والأساطيل والشاحنون والرحلات والمدفوعات والنزاعات — مركز تحكم واحد للحفاظ على صحة الشبكة بأكملها وامتثالها.','art.m1':'المستخدمون النشطون','art.m2':'الأساطيل','art.m3':'وقت التشغيل','foot.portal':'© 2026 سهرا · بوابة إدارة المنصة · وصول مقيّد',
    'login.title':'دخول المشرف','login.sub':'وصول آمن إلى مركز تحكم منصة سهرا.','login.email':'البريد الإلكتروني للعمل','login.pw':'كلمة المرور','login.role':'ملف المشرف','login.demo':'نسخة تجريبية — أدخل أي كلمة مرور للمتابعة. اكتب "wrong" لمعاينة حالات بيانات الاعتماد غير الصحيحة والحساب المقفل.','login.err':'أدخل كلمة المرور للمتابعة.','login.cta':'تسجيل الدخول بأمان','login.forgotq':'فقدت الوصول؟','login.reset':'إعادة تعيين كلمة المرور','login.help':'لمشاكل الوصول تواصل مع security@sahra.app','login.remember':'تذكّر هذا الجهاز','login.tempcheck':'أستخدم كلمة مرور مؤقتة','login.err.invalid':'البريد الإلكتروني أو كلمة المرور غير صحيحة. تبقّت محاولتان.','role.super':'مشرف عام','role.ops':'مشرف عمليات','role.finance':'مالية','role.support':'دعم','role.legal':'الشؤون القانونية والامتثال',
    'locked.title':'الحساب مقفل مؤقتًا','locked.sub':'عدد كبير من المحاولات غير الصحيحة. لأمانك تم قفل هذا الملف لمدة 10 دقائق.','locked.banner':'تم رصد 5 محاولات دخول فاشلة على sara.admin@sahra.app. إذا لم تكن أنت، أعد تعيين كلمة المرور الآن.','locked.cta':'إعادة تعيين كلمة المرور','locked.back':'العودة لتسجيل الدخول','otp.title':'تحقق من هويتك','otp.sub':'أدخل الرمز المكوّن من 6 أرقام المُرسَل إلى','otp.err':'الرمز غير صحيح. تحقق من الرسالة وحاول مجددًا.','otp.verify':'تحقق واستمر','otp.noreceive':'لم يصلك رمز؟','otp.resend':'إعادة إرسال الرمز','otp.resendin':'إعادة الإرسال خلال 0:','otp.change':'← استخدام حساب آخر','otp.verifying':'جارٍ التحقق من الرمز…','otp.verifyingsub':'لحظة من فضلك.',
    'temppw.title':'عيّن كلمة مرور دائمة','temppw.sub':'لقد سجّلت الدخول بكلمة مرور مؤقتة. اختر كلمة جديدة لتأمين هذا الحساب.','forgot.title':'إعادة تعيين كلمة المرور','forgot.sub':'أدخل بريدك الإلكتروني وسنرسل لك رابطًا آمنًا لإعادة التعيين.','forgot.cta':'إرسال رابط إعادة التعيين','forgot.back':'العودة لتسجيل الدخول','forgot.err':'أدخل بريدًا إلكترونيًا صالحًا.','forgotsent.title':'تحقق من بريدك الوارد','forgotsent.sub':'أرسلنا رابط إعادة تعيين كلمة المرور إلى','forgotsent.expiry':'ينتهي صلاحية الرابط خلال 15 دقيقة.','forgotsent.demo':'نسخة تجريبية — لا يُرسل بريد فعلي. استخدم الزر أدناه لمحاكاة فتح الرابط.','forgotsent.opendemo':'محاكاة: فتح رابط إعادة التعيين','forgotsent.noreceive':'لم يصلك البريد؟','forgotsent.resent':'تم إرسال الرابط مرة أخرى','reset.title':'إنشاء كلمة مرور جديدة','reset.sub':'اختر كلمة مرور قوية لم تستخدمها من قبل.','reset.new':'كلمة مرور جديدة','reset.confirm':'تأكيد كلمة المرور الجديدة','reset.cta':'تعيين كلمة المرور والمتابعة','reset.err.match':'كلمتا المرور غير متطابقتين.','reset.err.weak':'كلمة المرور لا تستوفي المتطلبات أدناه.','pwrule.len':'8 أحرف على الأقل','pwrule.upper':'حرف كبير واحد','pwrule.num':'رقم أو رمز واحد','resetdone.title':'تم تحديث كلمة المرور','resetdone.sub':'تم تغيير كلمة المرور. استخدمها في تسجيل الدخول التالي.','resetdone.cta':'العودة لتسجيل الدخول','success.title':'تم تسجيل دخولك','success.sub':'تم التحقق من الهوية. ينتهي هذا النموذج التجريبي هنا.','success.cta':'فتح نموذج وحدة التحكم','success.signout':'تسجيل الخروج والبدء من جديد','lock.verifying':'جارٍ تسجيل الدخول…','lock.verifyingsub':'جارٍ تجهيز مركز تحكم المنصة.','toast.resent':'تم إرسال الرمز مرة أخرى'
  },
  ur: {
    'brand.sub':'پلیٹ فارم کنٹرول','art.badge':'پلیٹ فارم انتظامیہ','art.h':'پورا نظام ایک نظر میں۔','art.p':'صارفین، فلیٹس، شپپرز، ٹرپس، ادائیگیاں اور تنازعات — پورے نیٹ ورک کو صحت مند اور مطابق رکھنے کے لیے ایک کنٹرول سینٹر۔','art.m1':'فعال صارفین','art.m2':'فلیٹس','art.m3':'اپ ٹائم','foot.portal':'© 2026 سہرا · پلیٹ فارم ایڈمن پورٹل · محدود رسائی',
    'login.title':'ایڈمن سائن اِن','login.sub':'سہرا پلیٹ فارم کنٹرول سینٹر تک محفوظ رسائی۔','login.email':'کام کا ای میل','login.pw':'پاس ورڈ','login.role':'ایڈمن پروفائل','login.demo':'ڈیمو بلڈ — جاری رکھنے کے لیے کوئی بھی پاس ورڈ درج کریں۔ غلط کریڈنشلز اور لاک حالت دیکھنے کے لیے "wrong" لکھیں۔','login.err':'جاری رکھنے کے لیے پاس ورڈ درج کریں۔','login.cta':'محفوظ سائن اِن','login.forgotq':'رسائی کھو گئی؟','login.reset':'پاس ورڈ ری سیٹ کریں','login.help':'رسائی کے مسائل کے لیے security@sahra.app سے رابطہ کریں','login.remember':'اس ڈیوائس کو یاد رکھیں','login.tempcheck':'عارضی پاس ورڈ استعمال کر رہے ہیں','login.err.invalid':'ای میل یا پاس ورڈ غلط ہے۔ 2 کوششیں باقی ہیں۔','role.super':'سپر ایڈمن','role.ops':'آپریشنز ایڈمن','role.finance':'فنانس','role.support':'سپورٹ','role.legal':'قانونی اور تعمیل',
    'locked.title':'اکاؤنٹ عارضی طور پر لاک ہے','locked.sub':'بہت سی غلط کوششیں ہوئیں۔ سکیورٹی کے لیے یہ پروفائل 10 منٹ کے لیے لاک ہے۔','locked.banner':'sara.admin@sahra.app پر 5 ناکام سائن اِن کوششیں ہوئیں۔ اگر یہ آپ نہیں تھے تو ابھی پاس ورڈ ری سیٹ کریں۔','locked.cta':'پاس ورڈ ری سیٹ کریں','locked.back':'سائن اِن پر واپس جائیں','otp.title':'اپنی شناخت کی تصدیق کریں','otp.sub':'بھیجا گیا 6 ہندسوں کا کوڈ درج کریں','otp.err':'کوڈ درست نہیں۔ پیغام چیک کریں اور دوبارہ کوشش کریں۔','otp.verify':'تصدیق کریں اور جاری رکھیں','otp.noreceive':'کوڈ نہیں ملا؟','otp.resend':'کوڈ دوبارہ بھیجیں','otp.resendin':'دوبارہ بھیجیں 0:','otp.change':'← دوسرا اکاؤنٹ استعمال کریں','otp.verifying':'کوڈ کی تصدیق ہو رہی ہے…','otp.verifyingsub':'ایک لمحہ، ہم تصدیق کر رہے ہیں۔',
    'temppw.title':'مستقل پاس ورڈ سیٹ کریں','temppw.sub':'آپ نے عارضی پاس ورڈ سے سائن اِن کیا۔ اس ایڈمن اکاؤنٹ کو محفوظ بنانے کے لیے نیا پاس ورڈ منتخب کریں۔','forgot.title':'پاس ورڈ ری سیٹ کریں','forgot.sub':'اپنا کام کا ای میل درج کریں، ہم آپ کو محفوظ ری سیٹ لنک بھیجیں گے۔','forgot.cta':'ری سیٹ لنک بھیجیں','forgot.back':'سائن اِن پر واپس جائیں','forgot.err':'درست کام کا ای میل درج کریں۔','forgotsent.title':'اپنا ان باکس چیک کریں','forgotsent.sub':'ہم نے پاس ورڈ ری سیٹ لنک بھیجا ہے','forgotsent.expiry':'لنک 15 منٹ میں ختم ہو جائے گا۔','forgotsent.demo':'ڈیمو بلڈ — کوئی ای میل حقیقت میں نہیں بھیجی جاتی۔ لنک کھولنے کی نقل کے لیے نیچے بٹن استعمال کریں۔','forgotsent.opendemo':'نقل کریں: ری سیٹ لنک کھولیں','forgotsent.noreceive':'ای میل نہیں ملی؟','forgotsent.resent':'ری سیٹ لنک دوبارہ بھیج دیا گیا','reset.title':'نیا پاس ورڈ بنائیں','reset.sub':'ایک مضبوط پاس ورڈ منتخب کریں جو پہلے استعمال نہ کیا ہو۔','reset.new':'نیا پاس ورڈ','reset.confirm':'نئے پاس ورڈ کی تصدیق','reset.cta':'پاس ورڈ سیٹ کریں اور جاری رکھیں','reset.err.match':'پاس ورڈ مماثل نہیں۔','reset.err.weak':'پاس ورڈ نیچے دی گئی شرائط پوری نہیں کرتا۔','pwrule.len':'کم از کم 8 حروف','pwrule.upper':'ایک بڑا حرف','pwrule.num':'ایک عدد یا علامت','resetdone.title':'پاس ورڈ اپ ڈیٹ ہو گیا','resetdone.sub':'آپ کا پاس ورڈ تبدیل ہو گیا ہے۔ اگلی بار سائن اِن کرتے وقت اسے استعمال کریں۔','resetdone.cta':'سائن اِن پر واپس جائیں','success.title':'آپ سائن اِن ہیں','success.sub':'شناخت کی تصدیق ہو گئی۔ یہ کلک تھرو پروٹوٹائپ یہاں ختم ہوتا ہے۔','success.cta':'مکمل کنسول پروٹوٹائپ کھولیں','success.signout':'سائن آؤٹ کریں اور دوبارہ شروع کریں','lock.verifying':'سائن اِن ہو رہا ہے…','lock.verifyingsub':'پلیٹ فارم کنٹرول سینٹر تیار ہو رہا ہے۔','toast.resent':'کوڈ دوبارہ بھیج دیا گیا'
  }
};

const roles = ['super','ops','finance','support','legal'];
const rules = [
  ['len', (pw) => pw.length >= 8],
  ['upper', (pw) => /[A-Z]/.test(pw)],
  ['num', (pw) => /[0-9!@#$%^&*]/.test(pw)],
];

export default function LoginPage() {
  const [language, setLanguage] = useState('en');
  const [dark, setDark] = useState(false);
  const [view, setView] = useState('signin');
  const [email, setEmail] = useState('sara.admin@sahra.app');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('super');
  const [roleOpen, setRoleOpen] = useState(false);
  const [remember, setRemember] = useState(false);
  const [usingTemp, setUsingTemp] = useState(false);
  const [error, setError] = useState('');
  const [failCount, setFailCount] = useState(0);
  const [lock, setLock] = useState(false);
  const [toast, setToast] = useState('');
  const [otp, setOtp] = useState(['','','','','','']);
  const [otpError, setOtpError] = useState(false);
  const [otpSeconds, setOtpSeconds] = useState(30);
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [pwError, setPwError] = useState('');
  const [pwVisible, setPwVisible] = useState({ login:false, temppwNew:false, temppwConfirm:false, resetNew:false, resetConfirm:false });
  const [forgotEmail, setForgotEmail] = useState('sara.admin@sahra.app');
  const [forgotError, setForgotError] = useState(false);
  const [successRole, setSuccessRole] = useState('super');

  const t = (key) => LANG[language]?.[key] ?? LANG.en[key] ?? key;

  useEffect(() => {
    const handler = (event) => { setToast(event.detail); window.clearTimeout(window.__sahraToast); window.__sahraToast = window.setTimeout(() => setToast(''), 2400); };
    window.addEventListener('sahra:toast', handler);
    return () => window.removeEventListener('sahra:toast', handler);
  }, []);

  useEffect(() => {
    if (view !== 'otp') return undefined;
    setOtpSeconds(30);
    const id = window.setInterval(() => setOtpSeconds((s) => s <= 0 ? 0 : s - 1), 1000);
    return () => window.clearInterval(id);
  }, [view]);

  const pwStrength = (pw) => rules.reduce((n, [, fn]) => n + (fn(pw) ? 1 : 0), 0) + (pw.length >= 12 ? 1 : 0);
  const strength = pwStrength(newPw);

  const showLock = (next) => {
    setLock(true);
    window.setTimeout(() => { setLock(false); next(); }, 1200);
  };

  const signIn = (event) => {
    event.preventDefault();
    setError('');
    if (!password) { setError(t('login.err')); return; }
    if (password.trim().toLowerCase() === 'wrong') {
      const next = failCount + 1;
      if (next >= 3) { setFailCount(0); setView('locked'); return; }
      setFailCount(next); setError(t('login.err.invalid').replace('2', String(3 - next))); return;
    }
    setFailCount(0); setSuccessRole(role);
    showLock(() => usingTemp ? setView('temppw') : setView('otp'));
  };

  const updateOtp = (index, value) => {
    const digit = value.replace(/[^0-9]/g, '').slice(-1);
    setOtp((old) => old.map((v, i) => i === index ? digit : v));
    if (digit) document.getElementById(`otp-${index + 1}`)?.focus();
  };

  const verifyOtp = (event) => {
    event.preventDefault();
    const code = otp.join('');
    if (code.length < 6 || code === '000000') { setOtpError(true); return; }
    setOtpError(false); showLock(() => setView('success'));
  };

  const submitForgot = (event) => {
    event.preventDefault(); setForgotError(false);
    if (!forgotEmail || !forgotEmail.includes('@')) { setForgotError(true); return; }
    setView('forgot-sent');
  };

  const submitNewPassword = (scope) => {
    setPwError('');
    if (!rules.every(([, fn]) => fn(newPw))) { setPwError(t('reset.err.weak')); return; }
    if (newPw !== confirmPw) { setPwError(t('reset.err.match')); return; }
    showLock(() => scope === 'temppw' ? setView('otp') : setView('reset-done'));
  };

  const resetDemo = () => {
    setPassword(''); setUsingTemp(false); setRemember(false); setError(''); setView('signin'); setOtp(['','','','','','']);
  };

  const selectRole = (value) => { setRole(value); setRoleOpen(false); };
  const selectedRoleLabel = t(`role.${role}`);

  const renderPasswordView = (scope) => {
    const isTemp = scope === 'temppw';
    const prefix = isTemp ? 'temppw' : 'reset';
    const visibleNew = pwVisible[`${prefix}New`];
    const visibleConfirm = pwVisible[`${prefix}Confirm`];
    return (
      <div className="lview on">
        <div className="icontile amber"><LockIcon /></div>
        <h1>{t(isTemp ? 'temppw.title' : 'reset.title')}</h1>
        <p className="lead">{t(isTemp ? 'temppw.sub' : 'reset.sub')}</p>
        <form className="lform" onSubmit={(e) => { e.preventDefault(); submitNewPassword(scope); }}>
          <Field label={t('reset.new')} htmlFor={`${prefix}New`}>
            <PasswordField id={`${prefix}New`} value={newPw} visible={visibleNew} onChange={(e) => { setNewPw(e.target.value); setPwError(''); }} onToggle={() => setPwVisible((p) => ({ ...p, [`${prefix}New`]: !p[`${prefix}New`] }))} />
            <div className="pwmeter" data-strength={strength}><i /><i /><i /><i /></div>
          </Field>
          <Field label={t('reset.confirm')} htmlFor={`${prefix}Confirm`}>
            <PasswordField id={`${prefix}Confirm`} value={confirmPw} visible={visibleConfirm} onChange={(e) => { setConfirmPw(e.target.value); setPwError(''); }} onToggle={() => setPwVisible((p) => ({ ...p, [`${prefix}Confirm`]: !p[`${prefix}Confirm`] }))} />
          </Field>
          <ul className="pwrules">
            {rules.map(([key, fn]) => <li key={key} className={fn(newPw) ? 'met' : ''}><CheckIcon /><span>{t(`pwrule.${key}`)}</span></li>)}
          </ul>
          <FormError show={Boolean(pwError)}>{pwError}</FormError>
          <Button variant="primary" size="large" type="submit">{t('reset.cta')}</Button>
        </form>
      </div>
    );
  };

  const renderView = () => {
    switch (view) {
      case 'locked': return <div className="lview on"><div className="icontile error"><LockIcon /></div><h1>{t('locked.title')}</h1><p className="lead">{t('locked.sub')}</p><div className="lform"><div className="banner banner-error"><ErrorIcon /><div className="tt">{t('locked.banner')}</div></div><Button variant="primary" size="large" onClick={() => setView('forgot')}>{t('locked.cta')}</Button></div><div className="forgot"><button type="button" onClick={() => setView('signin')}>{t('locked.back')}</button></div></div>;
      case 'otp': return <div className="lview on"><div className="icontile"><LockIcon /></div><h1>{t('otp.title')}</h1><p className="lead">{t('otp.sub')} <b>+966 5• ••• ••42</b></p><form className="lform flex-col items-center" onSubmit={verifyOtp}><div className={`otp ${otpError ? 'has-error shake' : ''}`}>{otp.map((v, i) => <input key={i} id={`otp-${i}`} value={v} maxLength="1" inputMode="numeric" onChange={(e) => updateOtp(i, e.target.value)} onKeyDown={(e) => { if (e.key === 'Backspace' && !otp[i]) document.getElementById(`otp-${i - 1}`)?.focus(); }} />)}</div><FormError show={otpError}>{t('otp.err')}</FormError><Button variant="primary" size="large" type="submit">{t('otp.verify')}</Button></form><div className="otprow"><span>{t('otp.noreceive')}</span> <button type="button" disabled={otpSeconds > 0} onClick={() => { setToast(t('toast.resent')); setOtpSeconds(30); }}>{otpSeconds > 0 ? `${t('otp.resendin')}${String(otpSeconds).padStart(2,'0')}` : t('otp.resend')}</button></div><button type="button" className="demolink" onClick={() => setView('signin')}>{t('otp.change')}</button></div>;
      case 'temppw': return renderPasswordView('temppw');
      case 'forgot': return <div className="lview on"><button className="backlink" onClick={() => setView('signin')}><BackIcon className="flip" />{t('forgot.back')}</button><div className="icontile"><MailIcon /></div><h1>{t('forgot.title')}</h1><p className="lead">{t('forgot.sub')}</p><form className="lform" onSubmit={submitForgot}><Field label={t('login.email')} htmlFor="forgotEmail"><input id="forgotEmail" type="email" value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} /></Field><FormError show={forgotError}>{t('forgot.err')}</FormError><Button variant="primary" size="large" type="submit">{t('forgot.cta')}</Button></form></div>;
      case 'forgot-sent': return <div className="lview on"><div className="icontile"><MailIcon /></div><h1>{t('forgotsent.title')}</h1><p className="lead">{t('forgotsent.sub')} <b>{forgotEmail}</b>. {t('forgotsent.expiry')}</p><div className="lform"><div className="banner banner-info"><MailIcon /><div className="tt">{t('forgotsent.demo')}</div></div><Button variant="primary" size="large" onClick={() => setView('reset')}>{t('forgotsent.opendemo')}</Button></div><div className="otprow"><span>{t('forgotsent.noreceive')}</span> <button type="button" onClick={() => setToast(t('forgotsent.resent'))}>{t('otp.resend')}</button></div><button type="button" className="demolink" onClick={() => setView('signin')}>{t('forgot.back')}</button></div>;
      case 'reset': return renderPasswordView('reset');
      case 'reset-done': return <div className="lview on"><div className="successring"><CheckIcon /></div><h1>{t('resetdone.title')}</h1><p className="lead">{t('resetdone.sub')}</p><div className="lform"><Button variant="primary" size="large" onClick={() => setView('signin')}>{t('resetdone.cta')}</Button></div></div>;
      case 'success': return <div className="lview on"><div className="successring"><CheckIcon /></div><h1>{t('success.title')}</h1><p className="lead">{t('success.sub')}</p><div className="profcard"><div className="av">{successRole === 'super' ? 'SA' : successRole.slice(0,2).toUpperCase()}</div><div className="bx"><b>Sara Al-Rashid</b><span>{selectedRoleLabel}</span></div></div><div className="lform"><Button variant="primary" size="large" onClick={() => {}}>{t('success.cta')}</Button></div><button type="button" className="demolink" onClick={resetDemo}>{t('success.signout')}</button></div>;
      default: return <div className="lview on"><h1>{t('login.title')}</h1><p className="lead">{t('login.sub')}</p><form className="lform" onSubmit={signIn}>
        <Field label={t('login.email')} htmlFor="loginEmail"><input id="loginEmail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
        <Field label={t('login.pw')} htmlFor="loginPw"><PasswordField id="loginPw" value={password} visible={pwVisible.login} onChange={(e) => { setPassword(e.target.value); setError(''); }} onToggle={() => setPwVisible((p) => ({ ...p, login: !p.login }))} /></Field>
        <div className="selectfield"><label>{t('login.role')}</label><button type="button" className="sf-trigger" aria-expanded={roleOpen} onClick={() => setRoleOpen((v) => !v)}><span>{selectedRoleLabel}</span><svg viewBox="0 0 24 24" strokeWidth="2.4"><path d="M6 9l6 6 6-6" /></svg></button><div className={`sf-panel ${roleOpen ? '' : 'hide'}`}>{roles.map((r) => <button key={r} type="button" className="sf-opt" role="option" aria-selected={role === r} onClick={() => selectRole(r)}><span>{t(`role.${r}`)}</span>{role === r && <CheckIcon />}</button>)}</div></div>
        <div className="checkrow"><Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)}>{t('login.remember')}</Checkbox><Checkbox checked={usingTemp} onChange={(e) => setUsingTemp(e.target.checked)}>{t('login.tempcheck')}</Checkbox></div>
        <div className="tempnote"><LockIcon /><div className="tt">{t('login.demo')}</div></div>
        <FormError show={Boolean(error)}>{error}</FormError>
        <Button variant="primary" size="large" type="submit"><span>{t('login.cta')}</span><ArrowIcon className="flip" /></Button>
        <div className="forgot"><span>{t('login.forgotq')}</span> <button type="button" onClick={() => setView('forgot')}>{t('login.reset')}</button></div>
      </form></div>;
    }
  };

  return <LoginShell language={language} onLanguage={setLanguage} dark={dark} onTheme={() => setDark((v) => !v)} t={t}>
    <main className="login-card">{renderView()}</main>
    <div className={`toast ${toast ? 'show' : ''}`} role="status" aria-live="polite"><CheckIcon /><span>{toast}</span></div>
    <div className={`lockover ${lock ? 'show' : ''}`} aria-live="polite"><div className="lockover-icon"><div className="spinner" /></div><h2>{t('lock.verifying')}</h2><p>{t('lock.verifyingsub')}</p></div>
  </LoginShell>;
}
