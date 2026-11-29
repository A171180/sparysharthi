/* Languages (Punjabi, Hindi, English), UI strings and crop list */

const LOC={pa:'pa-IN',hi:'hi-IN',en:'en-IN'},DEMO_TAG='DEMO DATA – NOT FOR REAL FARMING ADVICE';
const T={pa:{
app:'ਕਿਸਾਨ ਸੁਰੱਖਿਆ AI',sub:'ਸਪਰੇਅ ਡਾਇਰੀ ਅਤੇ ਕਟਾਈ ਸੁਰੱਖਿਆ',demo:'ਡੈਮੋ ਡਾਟਾ: ਦਵਾਈਆਂ ਦੇ ਨਾਂ ਅਤੇ ਉਡੀਕ ਦਿਨ ਸਿਰਫ਼ ਨਮੂਨੇ ਹਨ, ਅਸਲੀ ਲੇਬਲ ਨਹੀਂ।',
n_home:'ਘਰ',n_voice:'ਬੋਲੋ',n_check:'ਦਵਾਈ ਜਾਂਚ',n_diary:'ਡਾਇਰੀ',
q_crop:'ਤੁਸੀਂ ਕਿਹੜੀ ਫ਼ਸਲ ਉੱਤੇ ਸਪਰੇਅ ਕੀਤੀ?',q_symptoms:'ਫ਼ਸਲ ਵਿੱਚ ਕੀ ਸਮੱਸਿਆ ਜਾਂ ਲੱਛਣ ਹਨ?',q_pest:'ਕਿਹੜੀ ਦਵਾਈ ਵਰਤੀ? ਡੱਬੇ ਉੱਤੇ ਲਿਖਿਆ ਪੂਰਾ ਨਾਂ ਦੱਸੋ।',q_area:'ਖੇਤ ਦਾ ਰਕਬਾ ਕਿੰਨਾ ਹੈ? (ਜਿਵੇਂ 2 ਏਕੜ)',q_qty:'ਕਿੰਨੀ ਦਵਾਈ ਪਾਈ? (ਜਿਵੇਂ 200 ml)',q_date:'ਸਪਰੇਅ ਕਦੋਂ ਕੀਤੀ? ਤਾਰੀਖ਼ ਚੁਣੋ।',
step:'ਸਵਾਲ',skip:'ਪਤਾ ਨਹੀਂ',demoBtn:'ਡੈਮੋ ਚਲਾਓ',today:'ਅੱਜ',yest:'ਬੀਤਿਆ ਦਿਨ',send:'ਭੇਜੋ',type:'ਇੱਥੇ ਲਿਖੋ…',tapMic:'ਬੋਲਣ ਲਈ ਮਾਈਕ ਦਬਾਓ',listening:'ਸੁਣ ਰਿਹਾ ਹਾਂ…',nosr:'ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਆਵਾਜ਼ ਪਛਾਣ ਨਹੀਂ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਲਿਖੋ।',badDate:'ਤਾਰੀਖ਼ ਸਮਝ ਨਹੀਂ ਆਈ। ਹੇਠਾਂ ਬਟਨ ਜਾਂ ਕੈਲੰਡਰ ਵਰਤੋ।',
notfound:'ਇਹ ਪੂਰਾ ਨਾਂ ਸਾਡੇ ਪੁਸ਼ਟੀ ਕੀਤੇ ਡਾਟੇ ਵਿੱਚ ਨਹੀਂ ਮਿਲਿਆ। ਦਵਾਈ ਦੀ ਪਛਾਣ ਅਣ-ਪੁਸ਼ਟ ਹੈ।',
prod:'ਉਤਪਾਦ',ai:'ਸਰਗਰਮ ਤੱਤ',form:'ਫਾਰਮੂਲੇਸ਼ਨ',idQ:'ਕੀ ਤੁਹਾਡੇ ਡੱਬੇ ਉੱਤੇ ਇਹੀ ਨਾਂ, ਸਰਗਰਮ ਤੱਤ ਅਤੇ ਫਾਰਮੂਲੇਸ਼ਨ ਲਿਖੇ ਹਨ?',yes:'ਹਾਂ, ਮੇਲ ਖਾਂਦਾ ਹੈ',no:'ਨਹੀਂ / ਪਤਾ ਨਹੀਂ',idOk:'ਪਛਾਣ ਪੁਸ਼ਟ ✔',
saved:'ਰਿਕਾਰਡ ਬਣ ਗਿਆ ✔',newChat:'ਨਵੀਂ ਸਪਰੇਅ ਦਰਜ ਕਰੋ',rec:'ਸਪਰੇਅ ਦਰਜ ਕਰੋ',
unkT:'ਪੁਸ਼ਟੀ ਕੀਤੀ ਜਾਣਕਾਰੀ ਉਪਲਬਧ ਨਹੀਂ',unkM:'ਇਸ ਸਪਰੇਅ ਦੀ ਪੁਸ਼ਟੀ ਕੀਤੀ ਜਾਣਕਾਰੀ (ਫ਼ਸਲ, ਤਾਰੀਖ਼ ਜਾਂ ਉਡੀਕ ਸਮਾਂ) ਪੂਰੀ ਨਹੀਂ। ਕਟਾਈ ਤੋਂ ਪਹਿਲਾਂ ਡੱਬੇ ਦਾ ਲੇਬਲ ਪੜ੍ਹੋ ਜਾਂ ਖੇਤੀਬਾੜੀ ਦਫ਼ਤਰ / KVK ਨਾਲ ਗੱਲ ਕਰੋ।',
idUnk:'ਦਵਾਈ ਦੀ ਪਛਾਣ ਅਣ-ਪੁਸ਼ਟ ਹੈ, ਇਸ ਲਈ ਸੁਰੱਖਿਆ ਜਾਣਕਾਰੀ ਨਹੀਂ ਦਿੱਤੀ ਜਾ ਸਕਦੀ। ਡੱਬੇ ਦਾ ਲੇਬਲ ਪੜ੍ਹੋ।',
waitT:'ਹਾਲੇ ਕਟਾਈ ਨਾ ਕਰੋ',waitM:(d,n)=>`${d} ਤੋਂ ਬਾਅਦ ਹੀ ਕਟਾਈ ਕਰੋ (${n} ਦਿਨ ਬਾਕੀ)।`,safeT:'ਉਡੀਕ ਸਮਾਂ ਪੂਰਾ',safeM:'ਲੇਬਲ ਅਨੁਸਾਰ ਉਡੀਕ ਸਮਾਂ ਲੰਘ ਚੁੱਕਾ ਹੈ। ਫਿਰ ਵੀ ਡੱਬੇ ਦਾ ਲੇਬਲ ਜ਼ਰੂਰ ਵੇਖੋ।',basis:n=>`ਆਧਾਰ: ਡੈਮੋ ਡਾਟੇ ਵਿੱਚ ${n} ਦਿਨ (ਅਸਲੀ ਨਹੀਂ)`,
sprays:'ਸਪਰੇਅ',active:'ਕਟਾਈ ਰੋਕੋ',unver:'ਅਣ-ਪੁਸ਼ਟ',history:'ਸਪਰੇਅ ਇਤਿਹਾਸ',empty:'ਹਾਲੇ ਕੋਈ ਸਪਰੇਅ ਦਰਜ ਨਹੀਂ।',
chkT:'ਦਵਾਈ ਦੀ ਜਾਂਚ',pestName:'ਦਵਾਈ ਦਾ ਪੂਰਾ ਨਾਂ',crop:'ਫ਼ਸਲ',check:'ਜਾਂਚ ਕਰੋ',demoList:'ਡੈਮੋ ਦਵਾਈਆਂ (ਦਬਾਓ):',dose:'ਮਾਤਰਾ (ਡੋਜ਼): ਇਹ ਐਪ ਨਹੀਂ ਦੱਸਦੀ। ਡੱਬੇ ਦਾ ਲੇਬਲ ਵੇਖੋ।',wd:n=>`ਲੇਬਲ ਅਨੁਸਾਰ ਉਡੀਕ ਸਮਾਂ: ${n} ਦਿਨ (ਡੈਮੋ ਡਾਟਾ)`,
area:'ਰਕਬਾ',qty:'ਮਾਤਰਾ (ਕਿਸਾਨ ਨੇ ਦੱਸੀ)',date:'ਸਪਰੇਅ ਦੀ ਤਾਰੀਖ਼',sym:'ਲੱਛਣ',pestL:'ਦਵਾਈ',uncf:'ਅਣ-ਪੁਸ਼ਟ',del:'ਮਿਟਾਓ',sure:'ਪੱਕਾ ਮਿਟਾਓ?',other:'ਹੋਰ',all:'ਸਾਰੀਆਂ ਸਪਰੇਅ',foot:'ਇਹ ਐਪ ਸਿਰਫ਼ ਸਹਾਇਕ ਹੈ। ਅੰਤਿਮ ਫ਼ੈਸਲਾ ਹਮੇਸ਼ਾ ਦਵਾਈ ਦੇ ਲੇਬਲ ਅਤੇ ਖੇਤੀਬਾੜੀ ਮਾਹਿਰ ਅਨੁਸਾਰ ਕਰੋ।'},
hi:{
app:'किसान सुरक्षा AI',sub:'स्प्रे डायरी और कटाई सुरक्षा',demo:'डेमो डेटा: दवाओं के नाम और प्रतीक्षा-दिन केवल नमूने हैं, असली लेबल नहीं।',
n_home:'घर',n_voice:'बोलें',n_check:'दवा जांच',n_diary:'डायरी',
q_crop:'आपने किस फसल पर स्प्रे किया?',q_symptoms:'फसल में क्या समस्या या लक्षण हैं?',q_pest:'कौन सी दवा इस्तेमाल की? डिब्बे पर लिखा पूरा नाम बताएं।',q_area:'खेत का रकबा कितना है? (जैसे 2 एकड़)',q_qty:'कितनी दवा डाली? (जैसे 200 ml)',q_date:'स्प्रे कब किया? तारीख चुनें।',
step:'सवाल',skip:'पता नहीं',demoBtn:'डेमो चलाएं',today:'आज',yest:'बीता दिन',send:'भेजें',type:'यहां लिखें…',tapMic:'बोलने के लिए माइक दबाएं',listening:'सुन रहा हूं…',nosr:'इस ब्राउज़र में आवाज़ पहचान नहीं है। कृपया लिखें।',badDate:'तारीख समझ नहीं आई। नीचे बटन या कैलेंडर इस्तेमाल करें।',
notfound:'यह पूरा नाम हमारे सत्यापित डेटा में नहीं मिला। दवा की पहचान अपुष्ट है।',
prod:'उत्पाद',ai:'सक्रिय तत्व',form:'फॉर्मूलेशन',idQ:'क्या आपके डिब्बे पर यही नाम, सक्रिय तत्व और फॉर्मूलेशन लिखा है?',yes:'हां, मेल खाता है',no:'नहीं / पता नहीं',idOk:'पहचान पुष्ट ✔',
saved:'रिकॉर्ड बन गया ✔',newChat:'नया स्प्रे दर्ज करें',rec:'स्प्रे दर्ज करें',
unkT:'सत्यापित जानकारी उपलब्ध नहीं',unkM:'इस स्प्रे की सत्यापित जानकारी (फसल, तारीख या प्रतीक्षा अवधि) पूरी नहीं है। कटाई से पहले डिब्बे का लेबल पढ़ें या कृषि कार्यालय / KVK से पूछें।',
idUnk:'दवा की पहचान अपुष्ट है, इसलिए सुरक्षा जानकारी नहीं दी जा सकती। डिब्बे का लेबल पढ़ें।',
waitT:'अभी कटाई न करें',waitM:(d,n)=>`${d} के बाद ही कटाई करें (${n} दिन बाकी)।`,safeT:'प्रतीक्षा अवधि पूरी',safeM:'लेबल के अनुसार प्रतीक्षा अवधि बीत चुकी है। फिर भी डिब्बे का लेबल जरूर देखें।',basis:n=>`आधार: डेमो डेटा में ${n} दिन (असली नहीं)`,
sprays:'स्प्रे',active:'कटाई रोकें',unver:'अपुष्ट',history:'स्प्रे इतिहास',empty:'अभी कोई स्प्रे दर्ज नहीं।',
chkT:'दवा की जांच',pestName:'दवा का पूरा नाम',crop:'फसल',check:'जांच करें',demoList:'डेमो दवाएं (दबाएं):',dose:'मात्रा (डोज़): यह ऐप नहीं बताता। डिब्बे का लेबल देखें।',wd:n=>`लेबल के अनुसार प्रतीक्षा अवधि: ${n} दिन (डेमो डेटा)`,
area:'रकबा',qty:'मात्रा (किसान ने बताई)',date:'स्प्रे की तारीख',sym:'लक्षण',pestL:'दवा',uncf:'अपुष्ट',del:'मिटाएं',sure:'पक्का मिटाएं?',other:'अन्य',all:'सभी स्प्रे',foot:'यह ऐप केवल सहायक है। अंतिम फैसला हमेशा दवा के लेबल और कृषि विशेषज्ञ के अनुसार करें।'},
en:{
app:'Kisan Suraksha AI',sub:'Spray diary and harvest safety',demo:'DEMO: pesticide names and waiting days are samples, not real labels.',
n_home:'Home',n_voice:'Speak',n_check:'Check',n_diary:'Diary',
q_crop:'Which crop did you spray?',q_symptoms:'What problem or symptoms do you see in the crop?',q_pest:'Which pesticide did you use? Say the full name on the pack.',q_area:'How big is the field? (for example 2 acre)',q_qty:'How much pesticide did you use? (for example 200 ml)',q_date:'When did you spray? Pick the date.',
step:'Question',skip:'Not sure',demoBtn:'Play demo',today:'Today',yest:'Yesterday',send:'Send',type:'Type here…',tapMic:'Tap the mic and speak',listening:'Listening…',nosr:'Voice recognition is not available in this browser. Please type.',badDate:'Could not understand the date. Use the buttons or calendar below.',
notfound:'This full name was not found in our verified dataset. Pesticide identity is unconfirmed.',
prod:'Product',ai:'Active ingredient',form:'Formulation',idQ:'Does your pack show this same name, active ingredient and formulation?',yes:'Yes, it matches',no:'No / not sure',idOk:'Identity confirmed ✔',
saved:'Record created ✔',newChat:'Record a new spray',rec:'Record a spray',
unkT:'Verified information not available',unkM:'Verified details for this spray (crop, date or waiting period) are incomplete. Read the pack label or ask the agriculture office / KVK before harvesting.',
idUnk:'Pesticide identity is unconfirmed, so no safety information can be given. Read the pack label.',
waitT:'Do not harvest yet',waitM:(d,n)=>`Harvest only on or after ${d} (${n} days left).`,safeT:'Waiting period over',safeM:'The label waiting period has passed. Still read the pack label before harvest.',basis:n=>`Basis: ${n} days in demo data (not real)`,
sprays:'Sprays',active:'Hold harvest',unver:'Unconfirmed',history:'Spray history',empty:'No sprays recorded yet.',
chkT:'Pesticide check',pestName:'Full pesticide name',crop:'Crop',check:'Check',demoList:'Demo pesticides (tap):',dose:'Dosage: this app does not give it. Read the pack label.',wd:n=>`Label waiting period: ${n} days (demo data)`,
area:'Field area',qty:'Quantity (as told by farmer)',date:'Spray date',sym:'Symptoms',pestL:'Pesticide',uncf:'Unconfirmed',del:'Delete',sure:'Tap again to delete',other:'Other',all:'All sprays',foot:'This app is only a helper. Always follow the pack label and agriculture experts for the final decision.'}};
const t=k=>T[lang][k];
const CROPS=[{id:'wheat',pa:'ਕਣਕ',hi:'गेहूं',en:'Wheat',k:['wheat','kanak','ਕਣਕ','गेहूं','गेहूँ']},{id:'rice',pa:'ਝੋਨਾ',hi:'धान',en:'Rice',k:['rice','paddy','jhona','ਝੋਨਾ','ਧਾਨ','ਚੌਲ','धान','चावल']},{id:'cotton',pa:'ਨਰਮਾ / ਕਪਾਹ',hi:'कपास',en:'Cotton',k:['cotton','narma','ਨਰਮਾ','ਕਪਾਹ','कपास','नरमा']},{id:'maize',pa:'ਮੱਕੀ',hi:'मक्का',en:'Maize',k:['maize','corn','makki','ਮੱਕੀ','मक्का','मक्की']},{id:'mustard',pa:'ਸਰ੍ਹੋਂ',hi:'सरसों',en:'Mustard',k:['mustard','sarson','ਸਰ੍ਹੋਂ','ਸਰੋਂ','सरसों']}];

/* Extra strings for the illustrated screens */
Object.assign(T.pa, {greet: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ!', heroSub: 'ਆਓ, ਆਪਣੀ ਫ਼ਸਲ ਦੀ ਸੁਰੱਖਿਆ ਵੇਖੀਏ।', f1: 'ਫ਼ਸਲ', f2: 'ਸਪਰੇਅ', f3: 'ਉਡੀਕ', f4: 'ਕਟਾਈ', myCrops: 'ਮੇਰੀਆਂ ਫ਼ਸਲਾਂ', daysLeft: 'ਦਿਨ ਬਾਕੀ'});
Object.assign(T.hi, {greet: 'नमस्ते!', heroSub: 'आइए, अपनी फसल की सुरक्षा देखें।', f1: 'फसल', f2: 'स्प्रे', f3: 'प्रतीक्षा', f4: 'कटाई', myCrops: 'मेरी फसलें', daysLeft: 'दिन बाकी'});
Object.assign(T.en, {greet: 'Sat Sri Akal!', heroSub: 'Let’s keep your crop safe.', f1: 'Crop', f2: 'Spray', f3: 'Wait', f4: 'Harvest', myCrops: 'My crops', daysLeft: 'days left'});
