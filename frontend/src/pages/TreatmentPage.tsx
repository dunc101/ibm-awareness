import { usePageTitle } from '../hooks/usePageTitle'
import Breadcrumb from '../components/Breadcrumb'

const treatmentFaq = [
  {
    q: 'What is the treatment for inclusion body myositis?',
    a: 'There is no FDA-approved treatment that stops or reverses IBM. Current management focuses on maintaining function through physical therapy and exercise, managing symptoms like dysphagia (difficulty swallowing), and using adaptive equipment. Some patients receive IVIg (intravenous immunoglobulin) which may provide modest, temporary benefit in a subset of patients.',
  },
  {
    q: 'Does IBM respond to steroids?',
    a: 'No. Unlike polymyositis and dermatomyositis, IBM is notoriously resistant to corticosteroids and immunosuppressive drugs. This is because IBM has a dual pathology — autoimmune inflammation combined with degenerative protein aggregation — and immunotherapy only addresses the inflammatory component.',
  },
  {
    q: 'Are there clinical trials for IBM?',
    a: 'Yes. Active clinical trials are investigating rapamycin (sirolimus), BCG vaccine, anti-amyloid therapies, and CAR T-cell approaches. Visit ClinicalTrials.gov and search for "inclusion body myositis" to find current recruiting studies.',
  },
  {
    q: 'What is IVIg and does it help IBM?',
    a: 'IVIg (intravenous immunoglobulin) is a treatment derived from donated blood plasma that modulates the immune system. Some studies suggest modest benefit in a small number of IBM patients, particularly for improving strength temporarily. However, benefits are generally short-lived and the treatment is expensive.',
  },
]

export default function TreatmentPage() {
  usePageTitle('IBM Treatment Options 2026 — What Works, What Doesn\'t', 'Current treatment options, clinical trials, and what works for inclusion body myositis — including IVIg, exercise, and emerging therapies.', 'https://ibm-awareness.org/og-images/treatment.png')

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: treatmentFaq.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Breadcrumb items={[
        { label: 'Home', href: '/' },
        { label: 'Treatment' },
      ]} />

      <div className="page-header">
        <h1>Inclusion Body Myositis Treatment</h1>
        <p className="subtitle">What works, what doesn't, and what's being researched — a straightforward guide for patients and caregivers</p>
      </div>

      <div className="card">
        <h2>The Current Reality</h2>
        <p>
          As of 2026, there is no FDA-approved treatment that stops, slows, or reverses IBM.
          This is the single most important thing to understand about this disease. Unlike
          polymyositis and dermatomyositis, IBM does not respond to corticosteroids or
          immunosuppressive drugs. Management focuses on maintaining function, managing symptoms,
          and adapting to changing abilities.
        </p>
        <div className="info-box warning">
          <strong>Why IBM resists standard treatment</strong>
          IBM has a dual pathology: autoimmune inflammation AND degenerative protein aggregation
          (amyloid-beta, TDP-43). Standard immunotherapy only addresses the inflammation. The
          degenerative component continues regardless of immune suppression.
        </div>
      </div>

      <div className="card">
        <h2>What Currently Works</h2>
        <div className="tip-item">
          <div className="tip-icon">1</div>
          <div className="tip-content">
            <h4>Exercise and Physical Therapy</h4>
            <p>
              Exercise is the only proven intervention for IBM. Research confirms it is safe and
              can improve quality of life. Walking, aquatic therapy, light resistance training,
              and balance training are all recommended. The goal is to maintain what you have —
              muscles begin losing strength within 24-48 hours of inactivity. Start with TMA's
              IBM Home Exercise Program and work with a physical therapist who understands myositis.
            </p>
          </div>
        </div>
        <div className="tip-item">
          <div className="tip-icon">2</div>
          <div className="tip-content">
            <h4>IVIg (Intravenous Immunoglobulin)</h4>
            <p>
              IVIg is derived from donated blood plasma and modulates the immune system. Some
              studies suggest modest, temporary benefit in a subset of IBM patients. Benefits are
              generally short-lived and the treatment is expensive (typically $5,000-10,000 per
              infusion). Not all patients respond, and insurance coverage varies.
            </p>
          </div>
        </div>
        <div className="tip-item">
          <div className="tip-icon">3</div>
          <div className="tip-content">
            <h4>Dysphagia Management</h4>
            <p>
              Difficulty swallowing affects 40-85% of IBM patients and is a major cause of
              morbidity. A speech-language pathologist can evaluate swallowing function and
              recommend dietary modifications, swallowing exercises, or in severe cases, a
              feeding tube. Aspiration pneumonia is the leading cause of death in myositis patients.
            </p>
          </div>
        </div>
        <div className="tip-item">
          <div className="tip-icon">4</div>
          <div className="tip-content">
            <h4>Adaptive Equipment and Home Modifications</h4>
            <p>
              As weakness progresses, adaptive equipment maintains independence. Patient lifts,
              bidets, wheelchair modifications, and home modifications (grab bars, ramp access,
              stairlifts) allow continued living at home. Early planning prevents crisis situations.
            </p>
          </div>
        </div>
        <div className="tip-item">
          <div className="tip-icon">5</div>
          <div className="tip-content">
            <h4>Fall Prevention</h4>
            <p>
              IBM patients have 2.5x higher fall risk than other inflammatory myopathy patients.
              Falls can cause hip fractures, skull fractures, and other serious injuries. Grab
              bars, non-slip flooring, balance training, and bone density monitoring (with calcium
              and vitamin D supplementation) are essential.
            </p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>What Does NOT Work</h2>
        <div className="info-box danger">
          <strong>These treatments have been studied and shown to be ineffective for IBM:</strong>
        </div>
        <ul>
          <li><strong>Corticosteroids (prednisone):</strong> Effective for polymyositis and dermatomyositis but ineffective for IBM. Long-term use causes serious side effects including osteoporosis, diabetes, and weight gain.</li>
          <li><strong>Methotrexate:</strong> An immunosuppressive drug commonly used for other autoimmune conditions. Studies have not shown benefit for IBM.</li>
          <li><strong>Azathioprine:</strong> Another immunosuppressive drug. No demonstrated benefit for IBM.</li>
          <li><strong>Mycophenolate mofetil:</strong> Used for other inflammatory myopathies. Not effective for IBM.</li>
        </ul>
        <p>
          If you have been prescribed any of these medications for IBM, discuss with your doctor
          whether they are providing any benefit. Continuing ineffective treatment exposes you to
          side effects without addressing the disease.
        </p>
      </div>

      <div className="card">
        <h2>Active Clinical Trials and Emerging Treatments</h2>
        <p>
          The research pipeline for IBM is more active than it has ever been. Several approaches
          are being investigated:
        </p>
        <div className="tip-item">
          <div className="tip-icon">1</div>
          <div className="tip-content">
            <h4>Rapamycin (Sirolimus)</h4>
            <p>
              An mTOR inhibitor originally developed as an immunosuppressant, rapamycin is being
              studied for its potential to reduce protein aggregation and improve autophagy (the
              cell's cleanup system). Early results are mixed — some studies show potential benefit
              while others have been disappointing. Multiple clinical trials are ongoing.
            </p>
          </div>
        </div>
        <div className="tip-item">
          <div className="tip-icon">2</div>
          <div className="tip-content">
            <h4>BCG Vaccine</h4>
            <p>
              The BCG vaccine (used for tuberculosis) is being investigated for IBM based on its
              immune-modulating properties. A clinical trial at Yale is examining whether BCG
              can improve muscle function in IBM patients.
            </p>
          </div>
        </div>
        <div className="tip-item">
          <div className="tip-icon">3</div>
          <div className="tip-content">
            <h4>CAR T-Cell Therapy</h4>
            <p>
              Data from the EULAR 2026 Annual Meeting showed early results from the RESET-Myositis
              trial testing rese-cel (formerly CABA-201) in inflammatory myopathies. Results were
              mixed — 80% of dermatomyositis patients improved, but myositis patients had a 37.5%
              relapse rate. IBM-specific trials are needed.
            </p>
          </div>
        </div>
        <div className="tip-item">
          <div className="tip-icon">4</div>
          <div className="tip-content">
            <h4>Anti-Amyloid Therapies</h4>
            <p>
              Since IBM involves amyloid-beta protein aggregation (similar to Alzheimer's disease),
              some researchers are exploring whether anti-amyloid drugs used for Alzheimer's could
              help IBM. This is still in early investigation stages.
            </p>
          </div>
        </div>
        <div className="info-box info">
          <strong>Finding Clinical Trials</strong>
          Visit ClinicalTrials.gov and search for "inclusion body myositis" to find current
          recruiting studies. The Myositis Association (myositis.org) also maintains a list of
          active trials and can help connect you with research centers.
        </div>
      </div>

      <div className="card">
        <h2>Specialist Care</h2>
        <p>
          IBM is rare — most general neurologists and rheumatologists will see only a handful of
          cases in their career. Seeking care from a myositis specialist can make a significant
          difference in management and access to clinical trials.
        </p>
        <h3>Specialist Centers</h3>
        <ul>
          <li><strong>Johns Hopkins Myositis Center</strong> — hopkinsmyositis.org — One of the leading myositis research and treatment centers</li>
          <li><strong>Yale IBM Registry</strong> — ysph.yale.edu/ibmregistry — Contribute to research and access specialist care</li>
          <li><strong>Cleveland Clinic</strong> — my.clevelandclinic.org — Neurological Institute with myositis expertise</li>
          <li><strong>Mayo Clinic</strong> — mayoclinic.org — Neuromuscular disease center</li>
          <li><strong>The Myositis Association</strong> — myositis.org — Find a Doctor directory for myositis-experienced specialists</li>
        </ul>
      </div>

      <div className="card">
        <h2>What You Can Do Today</h2>
        <ol>
          <li><strong>Exercise:</strong> Start or continue a regular exercise program. Walking is always safe at your own pace.</li>
          <li><strong>Get a swallowing evaluation:</strong> Don't wait for symptoms. A speech-language pathologist can catch problems early.</li>
          <li><strong>Plan for equipment:</strong> Don't wait for a crisis. Research patient lifts, bidets, and home modifications before you need them urgently.</li>
          <li><strong>Find a specialist:</strong> Seek care from a neurologist or rheumatologist experienced with myositis.</li>
          <li><strong>Check clinical trials:</strong> Visit ClinicalTrials.gov and myositis.org for current recruiting studies.</li>
          <li><strong>Apply for disability early:</strong> If IBM is affecting your ability to work, apply for SSDI. The IBM Functional Rating Scale supports your application.</li>
        </ol>
      </div>

      <div className="card">
        <h2>Sources</h2>
        <ul>
          <li><a href="https://www.ninds.nih.gov/health-information/disorders/inclusion-body-myositis">NINDS — Inclusion Body Myositis</a></li>
          <li><a href="https://my.clevelandclinic.org/health/diseases/15700-inclusion-body-myositis">Cleveland Clinic — IBM Symptoms & Treatment</a></li>
          <li><a href="https://www.hopkinsmyositis.org/myositis/inclusion-body-myositis/">Johns Hopkins Myositis Center — IBM</a></li>
          <li><a href="https://www.myositis.org/about-myositis/treatment-disease-management/exercise-physical-therapy/">The Myositis Association — Exercise and Physical Therapy</a></li>
          <li><a href="https://www.myositis.org/research/clinical-trials/">The Myositis Association — Clinical Trials</a></li>
          <li><a href="https://clinicaltrials.gov/search?cond=Inclusion+Body+Myositis">ClinicalTrials.gov — IBM Clinical Trials</a></li>
        </ul>
      </div>
    </>
  )
}
