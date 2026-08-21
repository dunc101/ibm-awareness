import { usePageTitle } from '../hooks/usePageTitle'

const symptomsFaq = [
  {
    q: 'What are the first symptoms of inclusion body myositis?',
    a: 'The most common first signs are tripping or falling due to thigh muscle weakness, difficulty standing up from low chairs or toilets, trouble climbing stairs, and slowly weakening grip — dropping keys, struggling with jars, or fumbling with buttons and zippers. Symptoms usually begin after age 50 and worsen gradually over months to years.',
  },
  {
    q: 'Why does IBM weaken the thighs and fingers specifically?',
    a: 'IBM has a characteristic pattern that sets it apart from other myositis types: it attacks the quadriceps (knee-extending muscles) and the deep finger flexors (gripping muscles). Most other inflammatory myopathies spare the fingers. This quadriceps-plus-finger-flexor combination is so distinctive that doctors consider it a hallmark of IBM.',
  },
  {
    q: 'Is inclusion body myositis hereditary?',
    a: 'No — the vast majority of IBM cases are sporadic, meaning they occur randomly and are not passed from parent to child. About two-thirds of patients carry an HLA gene variant that creates susceptibility, but this is not direct inheritance. Rare hereditary conditions that resemble IBM exist (such as GNE myopathy) but are classified separately.',
  },
  {
    q: 'Does IBM affect the brain, memory, or thinking?',
    a: 'IBM primarily affects skeletal muscle. Thinking and memory are typically unaffected. It also does not cause numbness or tingling (sensation is preserved), does not affect the eyes, and rarely involves the heart. The most serious non-muscle complication is swallowing difficulty, which can lead to choking or aspiration pneumonia if untreated.',
  },
  {
    q: 'How quickly do IBM symptoms get worse?',
    a: 'IBM progresses slowly — noticeably over years rather than weeks. Many patients manage with a cane for several years before needing a walker, and a wheelchair typically becomes necessary 5-10 years after symptom onset. The decline is gradual enough that it is often mistaken for normal aging, which contributes to the average 5-10 year diagnostic delay.',
  },
]

const differentialRows = [
  { condition: 'Polymyositis', keyDiff: 'Affects shoulders and hips symmetrically, spares finger grip, responds to steroids, onset at any adult age' },
  { condition: 'ALS', keyDiff: 'Causes twitching, cramps, and bulbar (speech) symptoms early; weakness is not limited to thighs and fingers' },
  { condition: 'Sarcopenia (aging)', keyDiff: 'Generalized, symmetric loss of muscle mass without the selective quadriceps/finger-flexor pattern' },
  { condition: 'Cervical spinal stenosis', keyDiff: 'Causes hand clumsiness and leg stiffness with neck pain; EMG and MRI distinguish it from IBM' },
]

export default function SymptomsPage() {
  usePageTitle('Symptoms & Causes of Inclusion Body Myositis', 'IBM symptoms start with thigh weakness (falls, trouble rising) and weakening grip. Learn the first signs, swallowing problems, and what causes IBM.')

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: symptomsFaq.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  }

  const medicalSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: 'Symptoms & Causes of Inclusion Body Myositis',
    description: 'The typical first symptoms of inclusion body myositis, its characteristic weakness pattern, swallowing difficulties, and current understanding of what causes the disease.',
    about: {
      '@type': 'MedicalCondition',
      name: 'Inclusion Body Myositis',
    },
    audience: 'Patient',
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalSchema) }} />

      <div className="page-header">
        <h1>Symptoms &amp; Causes of Inclusion Body Myositis</h1>
        <p className="subtitle">What IBM feels like in its early stages, why it weakens specific muscles, and what research says about the cause</p>
      </div>

      <div className="card" style={{ background: 'var(--accent-soft)', borderLeft: '4px solid var(--accent)' }}>
        <h2>The Short Answer</h2>
        <p>
          Inclusion body myositis (IBM) almost always begins <strong>after age 50</strong> with two signature problems:
          <strong> thigh weakness</strong> (tripping, falls, trouble rising from chairs) and <strong>weakening grip</strong>
          {' '}(dropping objects, struggling with jars and buttons). Symptoms creep in over months to years and are often
          mistaken for normal aging — which is why the average diagnosis is delayed by 5-10 years.
        </p>
      </div>

      <div className="card">
        <h2>Early Signs: What IBM Looks Like at First</h2>
        <p>
          IBM rarely announces itself dramatically. The earliest complaints patients bring to their doctor are
          everyday failures that seem minor at first:
        </p>
        <ul>
          <li><strong>Falls and near-falls</strong> — the knee "gives way" on stairs or curbs because the quadriceps can no longer lock the leg straight</li>
          <li><strong>Trouble rising</strong> — pushing off armrests to stand from low chairs, sofas, or the toilet</li>
          <li><strong>Losing grip</strong> — dropping coffee mugs and car keys, unable to open jars, bottles, or door handles</li>
          <li><strong>Fumbling with fasteners</strong> — buttons, zippers, and coins become slow and frustrating</li>
          <li><strong>Weakening legs on stairs</strong> — going down stairs feels unsafe before going up becomes hard</li>
          <li><strong>Difficulty getting off the floor</strong> — often one of the earliest and clearest warning signs</li>
        </ul>
        <p>
          These symptoms usually start on <strong>one side more than the other</strong>, another clue that separates IBM
          from most aging-related muscle loss, which is symmetrical.
        </p>
      </div>

      <div className="card">
        <h2>The Characteristic Weakness Pattern</h2>
        <p>
          Doctors look for a specific combination when they suspect IBM, because it differs from every other
          inflammatory muscle disease:
        </p>
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Muscle group</th>
              <th>Affected?</th>
              <th>What it causes</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Quadriceps (front of thighs)</strong></td><td>Yes — hallmark</td><td>Knee buckling, falls, trouble rising and climbing</td></tr>
            <tr><td><strong>Finger flexors (grip)</strong></td><td>Yes — hallmark</td><td>Dropping objects, weak pinch, jar-opening failure</td></tr>
            <tr><td><strong>Hip flexors</strong></td><td>Often, later</td><td>High-stepping walk, difficulty lifting knee</td></tr>
            <tr><td><strong>Swallowing muscles</strong></td><td>In up to two-thirds over time</td><td>Coughing while eating, food sticking</td></tr>
            <tr><td><strong>Shoulders</strong></td><td>Mildly, late</td><td>Rarely the main problem (unlike polymyositis)</td></tr>
            <tr><td><strong>Eyes, face, sensation</strong></td><td>No</td><td>Vision, facial expression, and feeling stay normal</td></tr>
          </tbody>
        </table>
        <div className="info-box info">
          <strong>Why this pattern matters</strong>
          Most myositis types spare the hands entirely. When a person over 50 loses both knee-extension strength AND
          finger-grip strength — especially asymmetrically — IBM moves to the top of the differential diagnosis.
        </div>
      </div>

      <div className="card">
        <h2>Swallowing Difficulties (Dysphagia)</h2>
        <p>
          Between roughly one-third and two-thirds of people with IBM develop swallowing problems at some point,
          and dysphagia is occasionally the <em>first</em> symptom. Warning signs include:
        </p>
        <ul>
          <li>Coughing or throat-clearing during or after meals</li>
          <li>Food or pills feeling stuck in the throat</li>
          <li>Needing multiple swallows or water to clear the throat</li>
          <li>Unexplained weight loss or recurrent chest infections</li>
        </ul>
        <div className="info-box warning">
          <strong>Serious but manageable</strong>
          Swallowing weakness can let food or liquid enter the airway (aspiration), leading to pneumonia — one of the
          most serious complications of IBM. A speech-language pathologist can assess swallowing and teach safer
          techniques; diet changes and, in persistent cases, minor procedures can help. Report swallowing changes to
          your neurologist promptly rather than waiting for the next scheduled visit.
        </div>
      </div>

      <div className="card">
        <h2>What Causes Inclusion Body Myositis?</h2>
        <p>
          No single cause has been proven, but research points to a <strong>dual process</strong> that makes IBM unique
          among muscle diseases:
        </p>
        <h3>1. Autoimmune attack</h3>
        <p>
          The immune system's CD8+ T cells invade and destroy otherwise healthy muscle fibers. About two-thirds of
          patients carry the <strong>HLA 8.1 ancestral haplotype</strong>, a gene variant linked to autoimmune
          susceptibility, and 70-80% test positive for the <strong>anti-cN1A (anti-NT5C1A) antibody</strong> — a blood
          marker strongly associated with IBM. Many patients also have or develop a second autoimmune condition such
          as thyroid disease, Sjögren's syndrome, or rheumatoid arthritis.
        </p>
        <h3>2. Degenerative protein buildup</h3>
        <p>
          Inside damaged fibers, abnormal proteins accumulate — including amyloid-beta and TDP-43, the same proteins
          implicated in Alzheimer's and ALS — forming the "rimmed vacuoles" and inclusion bodies that give the disease
          its name. Mitochondrial abnormalities are common as well.
        </p>
        <p>
          This dual nature explains IBM's frustrating treatment resistance: suppressing the immune system addresses
          only half the problem, which is why steroids and standard immunotherapy fail to stop progression.
        </p>
        <div className="info-box info">
          <strong>What IBM is NOT caused by</strong>
          IBM is not contagious, is not caused by injury or overuse, and is not directly inherited in the overwhelming
          majority of cases. Nothing you did caused it. Rare genetic conditions that resemble IBM (GNE myopathy and
          related disorders) are separate diseases — see <a href="/types">Types of IBM</a>.
        </div>
      </div>

      <div className="card">
        <h2>Risk Factors</h2>
        <ul>
          <li><strong>Age over 50</strong> — by far the strongest risk factor; IBM is rare below 40</li>
          <li><strong>Male sex</strong> — men are affected about twice as often as women</li>
          <li><strong>Ethnicity</strong> — reported more frequently in white populations, though this may partly reflect access to diagnosis</li>
          <li><strong>Other autoimmune disease</strong> — present in roughly one in five patients</li>
        </ul>
      </div>

      <div className="card">
        <h2>How IBM Differs From Conditions It Mimics</h2>
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Condition</th>
              <th>Key difference from IBM</th>
            </tr>
          </thead>
          <tbody>
            {differentialRows.map(row => (
              <tr key={row.condition}>
                <td><strong>{row.condition}</strong></td>
                <td>{row.keyDiff}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p style={{ marginTop: 12 }}>
          Diagnosis typically combines clinical exam, CK blood tests (mildly elevated in IBM), EMG, the anti-cN1A
          antibody test, MRI, and often muscle biopsy. See <a href="/types">Types of IBM</a> for the full diagnostic
          workup.
        </p>
      </div>

      <div className="card">
        <h2>When to See a Doctor</h2>
        <p>Contact a neurologist promptly if you notice:</p>
        <ul>
          <li>New falls, knee buckling, or trouble rising from chairs after age 50</li>
          <li>Progressive loss of grip strength or frequent dropping of objects</li>
          <li>Coughing or choking when eating or drinking</li>
          <li>Muscle weakness that is clearly worse on one side</li>
        </ul>
        <p>
          If told "it's just aging" but weakness keeps progressing, ask for a neuromuscular specialist referral —
          early diagnosis preserves options for exercise programs, swallowing therapy, and clinical trials. Start with
          our <a href="/just-diagnosed">Just Diagnosed guide</a>.
        </p>
      </div>

      <div className="card">
        <h2>Frequently Asked Questions</h2>
        {symptomsFaq.map((item, i) => (
          <details key={i} style={{ marginBottom: 12, borderBottom: '1px solid var(--border-light)', paddingBottom: 12 }}>
            <summary style={{ cursor: 'pointer', fontWeight: 600, color: 'var(--text)', fontSize: '0.95rem', padding: '4px 0' }}>
              {item.q}
            </summary>
            <p style={{ marginTop: 8, fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {item.a}
            </p>
          </details>
        ))}
      </div>

      <div className="info-box info">
        <strong>Related pages</strong>
        <a href="/stages">Disease stages</a> · <a href="/treatment">Treatment options</a> ·{' '}
        <a href="/exercises">Safe exercises</a> · <a href="/tips/early">Early stage tips</a>
      </div>
    </>
  )
}
