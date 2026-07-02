export const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://hakeemx.com'

export const CATEGORY_KEYWORDS: Record<string, string[]> = {
  Neurology: ['migraine treatment', 'migraine triggers', 'migraine symptoms', 'severe headache', 'neurological condition', 'brain health'],
  'Infectious Disease': ['COVID-19 symptoms 2025', 'long COVID', 'coronavirus prevention', 'virus infection', 'COVID vaccination'],
  Oncology: ['breast cancer symptoms', 'mammogram screening', 'breast cancer early detection', 'cancer awareness', 'breast self-exam'],
  Cardiology: ['heart disease prevention', 'heart attack symptoms', 'cardiovascular disease', 'high blood pressure', 'cholesterol management'],
  Endocrinology: ['type 2 diabetes symptoms', 'diabetes prevention', 'blood sugar management', 'insulin resistance', 'prediabetes'],
  'Mental Health': ['anxiety symptoms', 'depression treatment', 'mental health awareness', 'CBT therapy', 'mindfulness'],
}

export const SITE_META = {
  name: 'HakeemX',
  tagline: 'AI Symptom Checker & Health Awareness',
  description:
    'HakeemX helps you check symptoms with AI and read trusted health awareness articles on migraine, COVID-19, heart disease, cancer, diabetes, and mental health. Free, educational, always reliable.',
  keywords: [
    'symptom checker',
    'health awareness',
    'medical articles',
    'AI health guidance',
    'migraine symptoms',
    'COVID-19 prevention',
    'heart disease',
    'diabetes management',
    'mental health',
    'health education Pakistan',
    'HakeemX',
  ],
}
