import type { Article } from '@/lib/types'

export const defaultArticles: Article[] = [
  {
    id: 1,
    title: 'Understanding Migraine: Triggers, Symptoms & Treatment',
    category: 'Neurology',
    emoji: '🧠',
    gradient: 'from-blue-600 to-indigo-700',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=700&h=380&auto=format&fit=crop&q=80',
    summary:
      'Migraines are more than just headaches. Learn about the types, warning signs, common triggers, and effective management strategies.',
    content: `<h2>What Is a Migraine?</h2><p>A migraine is a neurological condition characterised by intense, debilitating headaches — often accompanied by nausea, vomiting, and extreme sensitivity to light and sound. Unlike a regular tension headache, migraines can last anywhere from 4 to 72 hours and may be preceded by visual disturbances called an "aura."</p><h2>Common Triggers</h2><ul><li>Hormonal changes (especially in women)</li><li>Stress and anxiety</li><li>Certain foods and additives (chocolate, aged cheese, MSG)</li><li>Disrupted sleep patterns</li><li>Bright lights or loud sounds</li><li>Weather or barometric pressure changes</li></ul><h2>Types of Migraine</h2><h3>Migraine Without Aura</h3><p>The most common form — a pulsating headache usually on one side of the head, aggravated by physical activity.</p><h3>Migraine With Aura</h3><p>Preceded by sensory disturbances: visual zig-zag patterns, blind spots, tingling in the hands or face, or temporary speech difficulty.</p><h2>When to See a Doctor</h2><p>See a healthcare provider if your headaches are frequent, very severe, or worsening over time. A sudden "thunderclap" headache — the worst headache of your life — requires immediate emergency evaluation.</p>`,
    author: 'HakeemX Editorial Team',
    readTime: '6 min',
    date: 'December 2024',
  },
  
  {
    id: 2,
    title: 'COVID-19: What You Still Need to Know in 2025',
    category: 'Infectious Disease',
    emoji: '🦠',
    gradient: 'from-emerald-600 to-teal-700',
    image: 'https://images.unsplash.com/photo-1584820927498-cad076eace54?w=700&h=380&auto=format&fit=crop&q=80',
    summary:
      'COVID-19 continues to evolve. This article covers current variants, long COVID symptoms, vaccine guidance, and prevention strategies.',
    content: `<h2>COVID-19 in 2025</h2><p>While COVID-19 is no longer a global emergency, the SARS-CoV-2 virus continues to circulate and evolve. Staying informed about new variants, vaccines, and symptoms remains important for protecting your health and the health of those around you.</p><h2>Current Symptoms to Watch</h2><ul><li>Fever or chills</li><li>Cough and sore throat</li><li>Fatigue and body aches</li><li>Loss of taste or smell (less common with newer variants)</li><li>Shortness of breath</li><li>Headache and runny nose</li></ul><h2>Long COVID</h2><p>Some people continue to experience symptoms weeks or months after the initial infection — a condition known as Long COVID or Post-COVID Syndrome. Common complaints include persistent fatigue, brain fog, breathlessness, and joint pain.</p><h2>Vaccination</h2><p>Updated COVID-19 vaccines are regularly released to match circulating strains. Staying up to date with boosters — especially for older adults and the immunocompromised — remains a key prevention strategy.</p><h2>Prevention Tips</h2><ul><li>Wash hands frequently for at least 20 seconds</li><li>Improve indoor ventilation</li><li>Wear a mask in crowded enclosed spaces during high-transmission periods</li><li>Stay home when unwell</li><li>Get vaccinated and boosted</li></ul>`,
    author: 'HakeemX Editorial Team',
    readTime: '5 min',
    date: 'January 2025',
  },
  {
    id: 3,
    title: 'Breast Cancer Awareness: Early Detection Saves Lives',
    category: 'Oncology',
    emoji: '🎗️',
    gradient: 'from-pink-600 to-rose-700',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&h=380&auto=format&fit=crop&q=80',
    summary:
      'Breast cancer is one of the most common cancers worldwide. Early detection through self-exams and mammograms dramatically improves survival rates.',
    content: `<h2>Why Awareness Matters</h2><p>Breast cancer is the most commonly diagnosed cancer in women worldwide. When detected early — before it spreads — the 5-year survival rate exceeds 99%. Education, regular screening, and self-awareness are the most powerful tools in the fight against this disease.</p><h2>Warning Signs</h2><ul><li>A new lump or mass in the breast or underarm</li><li>Changes in breast size, shape, or appearance</li><li>Skin dimpling or puckering (resembling an orange peel)</li><li>Nipple discharge (other than breast milk)</li><li>Nipple turning inward</li><li>Redness or flaking of the nipple or breast skin</li></ul><h2>Risk Factors</h2><p>Risk factors include being female, increasing age, family history of breast cancer, certain genetic mutations (BRCA1/BRCA2), dense breast tissue, obesity, alcohol use, and not being physically active.</p><h2>Screening Recommendations</h2><h3>Self-Examination</h3><p>Perform monthly breast self-exams. Familiarity with your normal breast tissue makes it easier to notice changes early.</p><h3>Mammograms</h3><p>Women aged 40–74 at average risk should discuss mammogram screening with their doctor.</p><h2>Treatment Overview</h2><p>Treatment depends on cancer type and stage and may include surgery, radiation, chemotherapy, hormone therapy, or targeted therapy.</p>`,
    author: 'HakeemX Editorial Team',
    readTime: '7 min',
    date: 'October 2024',
  },
  {
    id: 4,
    title: 'Heart Disease: The Silent Killer You Can Prevent',
    category: 'Cardiology',
    emoji: '❤️',
    gradient: 'from-red-600 to-rose-800',
    image: 'https://images.unsplash.com/photo-1628348068343-c6a4c23a3e3e?w=700&h=380&auto=format&fit=crop&q=80',
    summary:
      'Cardiovascular disease is the leading cause of death globally. Understand your risk and take steps to protect your heart starting today.',
    content: `<h2>The Global Burden of Heart Disease</h2><p>Cardiovascular disease (CVD) is responsible for approximately 17.9 million deaths per year globally, making it the world's number one killer. The good news: up to 80% of premature heart attacks and strokes are preventable through lifestyle changes and medical management.</p><h2>Key Risk Factors</h2><ul><li>High blood pressure (hypertension)</li><li>High cholesterol levels</li><li>Diabetes</li><li>Smoking and tobacco use</li><li>Obesity and physical inactivity</li><li>Unhealthy diet high in saturated fats and sodium</li><li>Family history of heart disease</li></ul><h2>Warning Signs of a Heart Attack</h2><ul><li>Chest pain, pressure, or tightness</li><li>Pain radiating to the arm, jaw, neck, or back</li><li>Shortness of breath</li><li>Nausea, sweating, or dizziness</li><li>Sudden fatigue (especially in women)</li></ul><p><strong>If you suspect a heart attack, call emergency services immediately.</strong></p><h2>Prevention Steps</h2><ul><li>Eat a heart-healthy diet rich in fruits, vegetables, and whole grains</li><li>Exercise for at least 150 minutes per week</li><li>Quit smoking</li><li>Limit alcohol</li><li>Control blood pressure, cholesterol, and blood sugar</li></ul>`,
    author: 'HakeemX Editorial Team',
    readTime: '6 min',
    date: 'November 2024',
  },
  {
    id: 5,
    title: 'Type 2 Diabetes: Prevention, Management & Living Well',
    category: 'Endocrinology',
    emoji: '💉',
    gradient: 'from-orange-500 to-amber-700',
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=700&h=380&auto=format&fit=crop&q=80',
    summary:
      'Type 2 diabetes affects hundreds of millions globally. Learn how lifestyle choices can prevent or delay the disease — and how to manage it effectively.',
    content: `<h2>What Is Type 2 Diabetes?</h2><p>Type 2 diabetes is a chronic condition in which the body either doesn't produce enough insulin or doesn't use insulin effectively, leading to elevated blood sugar (glucose) levels.</p><h2>Risk Factors</h2><ul><li>Being overweight or obese</li><li>Physical inactivity</li><li>Family history of diabetes</li><li>Age over 45</li><li>Prediabetes or gestational diabetes</li><li>Polycystic ovary syndrome (PCOS)</li></ul><h2>Symptoms</h2><ul><li>Frequent urination</li><li>Excessive thirst</li><li>Blurred vision</li><li>Slow-healing wounds</li><li>Fatigue and irritability</li><li>Numbness or tingling in hands and feet</li></ul><h2>Prevention</h2><p>Studies show that losing even 5–7% of body weight and engaging in moderate exercise for 150 minutes per week can reduce the risk of developing Type 2 diabetes by up to 58% in high-risk individuals.</p><h2>Management</h2><p>Management typically includes blood sugar monitoring, dietary changes, physical activity, and medications such as metformin. In some cases, insulin therapy may be required.</p>`,
    author: 'HakeemX Editorial Team',
    readTime: '7 min',
    date: 'September 2024',
  },
  {
    id: 6,
    title: 'Mental Health Matters: Recognising Anxiety & Depression',
    category: 'Mental Health',
    emoji: '🧘',
    gradient: 'from-violet-600 to-purple-800',
    image: 'https://images.unsplash.com/photo-1547347298-4074ad3086f0?w=700&h=380&auto=format&fit=crop&q=80',
    summary:
      'Anxiety and depression are among the most prevalent mental health conditions worldwide. Recognising the signs early leads to better outcomes.',
    content: `<h2>Breaking the Stigma</h2><p>Mental health conditions are as real as physical illnesses. Anxiety and depression together affect more than 615 million people worldwide, yet stigma, lack of awareness, and limited access to care prevent millions from seeking help.</p><h2>Anxiety Disorders</h2><p>Anxiety is more than feeling nervous. Anxiety disorders involve persistent, excessive worry that interferes with daily activities. Symptoms include restlessness, a racing heart, difficulty concentrating, irritability, muscle tension, and sleep disturbance.</p><h2>Depression</h2><p>Depression is characterised by persistent sadness, loss of interest in activities once enjoyed, changes in appetite or sleep, fatigue, feelings of worthlessness, and in severe cases, thoughts of self-harm. It is not a sign of weakness — it is a medical condition.</p><h2>When to Seek Help</h2><ul><li>When symptoms last more than two weeks</li><li>When daily functioning is affected</li><li>When you experience thoughts of harm</li></ul><h2>Treatment Options</h2><ul><li>Talking therapies (CBT, counselling)</li><li>Medication (antidepressants, anti-anxiety medications)</li><li>Lifestyle approaches (exercise, sleep hygiene, social connection)</li><li>Mindfulness and stress reduction techniques</li></ul><p>If you or someone you know is in crisis, reach out to a mental health helpline or emergency services immediately.</p>`,
    author: 'HakeemX Editorial Team',
    readTime: '5 min',
    date: 'August 2024',
  },
]
