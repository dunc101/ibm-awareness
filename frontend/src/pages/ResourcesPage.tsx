import { usePageTitle } from '../hooks/usePageTitle'

export default function ResourcesPage() {
  usePageTitle('Resources', 'TMA, NINDS, MDA, MSU, clinical trials, support groups, and specialist directories for IBM.')
  return (
    <>
      <div className="page-header">
        <h1>Resources</h1>
        <p className="subtitle">Organizations, support groups, clinical trials, and essential tools for IBM patients and caregivers</p>
      </div>

      <div className="card">
        <h2>Key Organizations</h2>
        <div className="resource-grid">
          <a className="resource-link" href="https://myositis.org" target="_blank" rel="noopener noreferrer">
            <div className="resource-icon">◎</div>
            <div className="resource-info">
              <h4>The Myositis Association (TMA)</h4>
              <p>800-821-7356 — Primary patient resource: support groups, find-a-doctor, emergency resources</p>
            </div>
          </a>
          <a className="resource-link" href="https://understandingmyositis.org" target="_blank" rel="noopener noreferrer">
            <div className="resource-icon">◎</div>
            <div className="resource-info">
              <h4>Myositis Support and Understanding (MSU)</h4>
              <p>Patient-led nonprofit — IBM research grants since 2022, financial assistance for mobility devices and travel, support groups, monthly Zoom sessions, and patient-led research hub</p>
            </div>
          </a>
          <a className="resource-link" href="https://www.ninds.nih.gov/health-information/disorders/inclusion-body-myositis" target="_blank" rel="noopener noreferrer">
            <div className="resource-icon">◈</div>
            <div className="resource-info">
              <h4>NINDS / NIH</h4>
              <p>National Institute of Neurological Disorders and Stroke — IBM overview and research</p>
            </div>
          </a>
          <a className="resource-link" href="https://www.mda.org" target="_blank" rel="noopener noreferrer">
            <div className="resource-icon">◆</div>
            <div className="resource-info">
              <h4>Muscular Dystrophy Association</h4>
              <p>800-572-1717 — Care centers, research funding, clinical trial finder</p>
            </div>
          </a>
          <a className="resource-link" href="https://www.nichd.nih.gov" target="_blank" rel="noopener noreferrer">
            <div className="resource-icon">◇</div>
            <div className="resource-info">
              <h4>NICHD</h4>
              <p>National Institute of Child Health and Human Development — neuromuscular research</p>
            </div>
          </a>
        </div>
      </div>

      <div className="card">
        <h2>Essential Tools and Downloads</h2>
        <div className="resource-grid">
          <a className="resource-link" href="https://myositis.org/patient-support/patient-resources/" target="_blank" rel="noopener noreferrer">
            <div className="resource-icon">📄</div>
            <div className="resource-info">
              <h4>IBM Functional Rating Scale</h4>
              <p>PDF download from myositis.org — Quantify functional limitations for insurance claims</p>
            </div>
          </a>
          <a className="resource-link" href="https://myositis.org/patient-support/patient-resources/" target="_blank" rel="noopener noreferrer">
            <div className="resource-icon">🆘</div>
            <div className="resource-info">
              <h4>TMA Emergency Resources</h4>
              <p>Wallet card, ER guide, My MyoHistory form — Download from myositis.org</p>
            </div>
          </a>
          <a className="resource-link" href="https://myositis.org/patient-support/patient-resources/" target="_blank" rel="noopener noreferrer">
            <div className="resource-icon">💪</div>
            <div className="resource-info">
              <h4>IBM Home Exercise Program</h4>
              <p>PDF from myositis.org — Tailored exercises for IBM patients</p>
            </div>
          </a>
          <a className="resource-link" href="https://myositis.org/product/the-dysphagia-cookbook/" target="_blank" rel="noopener noreferrer">
            <div className="resource-icon">📖</div>
            <div className="resource-info">
              <h4>The Dysphagia Cookbook</h4>
              <p>By Elayne Achilles — Available through TMA for safe eating strategies</p>
            </div>
          </a>
        </div>
      </div>

      <div className="card">
        <h2>Clinical Trials and Research</h2>
        <p>
          Clinical trials are essential for advancing IBM treatment. Current areas of active
          research include:
        </p>
        <ul>
          <li><strong>Rapamycin (Sirolimus):</strong> mTOR inhibitor enhancing autophagy to clear protein aggregates</li>
          <li><strong>BCG Vaccine:</strong> Immunomodulatory effects being studied</li>
          <li><strong>Anti-amyloid therapies:</strong> Targeting the beta-amyloid hypothesis</li>
          <li><strong>Stem cell therapies:</strong> Mesenchymal stem cells for muscle regeneration</li>
          <li><strong>Gene therapy:</strong> Approaches targeting specific genetic variants</li>
        </ul>
        <div className="resource-grid" style={{ marginTop: 16 }}>
          <a className="resource-link" href="https://clinicaltrials.gov" target="_blank" rel="noopener noreferrer">
            <div className="resource-icon">🔬</div>
            <div className="resource-info">
              <h4>ClinicalTrials.gov</h4>
              <p>Search "Inclusion Body Myositis" for active trials</p>
            </div>
          </a>
          <a className="resource-link" href="https://www.mda.org/research/clinical-trials" target="_blank" rel="noopener noreferrer">
            <div className="resource-icon">🔍</div>
            <div className="resource-info">
              <h4>MDA Clinical Trials Finder</h4>
              <p>Search for neuromuscular disease clinical trials</p>
            </div>
          </a>
          <a className="resource-link" href="https://myositispatientresearch.org" target="_blank" rel="noopener noreferrer">
            <div className="resource-icon">🔬</div>
            <div className="resource-info">
              <h4>Patient Led Research Hub</h4>
              <p>IBM and caregiver research conducted by patients (myositispatientresearch.org)</p>
            </div>
          </a>
        </div>
        <div className="info-box info" style={{ marginTop: 16 }}>
          <strong>MSU-Funded IBM Research</strong>
          Myositis Support and Understanding (MSU) has been funding IBM-focused research grants since 2022, including biosensic wearables (KU/Dr. Dimachkie), falls and fractures (UT Tyler), mitochondria-myo transfer research, and a dysphagia awareness series.
        </div>
      </div>

      <div className="card">
        <h2>Support Groups</h2>
        <ul>
          <li><a href="https://myositis.org/patient-support/support-groups/find-support-group/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: 500 }}>TMA Support Groups</a> — In-person and virtual groups organized by region and interest</li>
          <li><a href="https://myositis.org/patient-support/support-groups/tmas-affinity-groups/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: 500 }}>TMA Affinity Groups</a> — Men Managing Myositis, Young Adults, Caregivers</li>
          <li><a href="https://myositis.org/patient-support/community-forum/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: 500 }}>TMA Community Forum</a> — Password-protected online discussion board</li>
          <li><a href="https://myositis.org/about-tma/myocon/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: 500 }}>MyoCon</a> — TMA's annual global myositis patient conference</li>
          <li><a href="https://www.facebook.com/groups/MyositisSupportandUnderstanding/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: 500 }}>MSU IBM Support Group</a> — One of the oldest Facebook groups for IBM patients and caregivers</li>
          <li><a href="https://understandingmyositis.org/support-groups/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: 500 }}>MSU Monthly Zoom Support</a> — Monthly virtual support sessions for myositis patients</li>
          <li><a href="https://www.facebook.com/groups/myositiswarrior/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: 500 }}>Myositis Warriors Facebook Group</a> — Community support for myositis patients</li>
          <li><strong>International:</strong> Groups in Canada, Australia, New Zealand, Europe, and Asia</li>
        </ul>
      </div>

      <div className="card">
        <h2>Finding Specialists</h2>
        <ul>
          <li><a href="https://myositis.org/patient-support/find-doctor/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: 500 }}>TMA Find a Doctor</a> — Searchable directory of myositis specialists</li>
          <li><strong>Major centers:</strong> Mayo Clinic, Cleveland Clinic, Johns Hopkins, Massachusetts General, UCSF</li>
          <li><strong>Telemedicine:</strong> Many specialists now offer virtual consultations</li>
        </ul>
        <div className="info-box info">
          <strong>Travel for expertise</strong>
          IBM is rare enough that most general neurologists see very few cases. It's worth
          traveling to see a specialist experienced with IBM. TMA and MSU can help identify them.
        </div>
      </div>

      <div className="card">
        <h2>Patient Voices and Personal Stories</h2>
        <div className="resource-grid">
          <a className="resource-link" href="https://www.youtube.com/@IBMyositis/videos" target="_blank" rel="noopener noreferrer">
            <div className="resource-icon">🎥</div>
            <div className="resource-info">
              <h4>Jerry King — Living with IBM Video Series</h4>
              <p>Personal video series documenting life with inclusion body myositis</p>
            </div>
          </a>
          <a className="resource-link" href="https://ibmmyositis.com" target="_blank" rel="noopener noreferrer">
            <div className="resource-icon">📖</div>
            <div className="resource-info">
              <h4>Bill Tillier — IBM Myositis</h4>
              <p>Well-respected resource for exacting research references and detailed IBM information (ibmmyositis.com)</p>
            </div>
          </a>
        </div>
        <div className="info-box info" style={{ marginTop: 16 }}>
          <strong>Recommended Reading</strong>
          <ul style={{ marginTop: 8, marginBottom: 0 }}>
            <li><a href="https://www.amazon.com/Inclusion-Body-Myositis-Guide-Patients/dp/1778113818" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: 500 }}>"Inclusion Body Myositis: A Guide for Patients"</a> by William Tillier, M.Sc. — Foreword by Dr. Steven A. Greenberg. A comprehensive patient guide covering diagnosis, management, and living with IBM.</li>
            <li><a href="https://www.amazon.com/Rolling-Back-Through-Life-Disabled/dp/1495389820" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: 500 }}>"Rolling Back: Through a Life Disabled"</a> by Mike Shirk (2014) — A personal account of living with IBM. Mike has since passed away, but his words continue to educate and inspire the IBM community.</li>
          </ul>
        </div>
      </div>

      <div className="card">
        <h2>IBM Awareness Guides</h2>
        <div className="resource-grid">
          <a className="resource-link" href="/just-diagnosed">
            <div className="resource-icon">🎯</div>
            <div className="resource-info">
              <h4>Just Diagnosed</h4>
              <p>Step-by-step guidance for the first days and weeks after an IBM diagnosis</p>
            </div>
          </a>
          <a className="resource-link" href="/tips/early">
            <div className="resource-icon">🌱</div>
            <div className="resource-info">
              <h4>Early Stage Tips</h4>
              <p>Exercise, energy conservation, workplace accommodations, and finding specialists</p>
            </div>
          </a>
          <a className="resource-link" href="/tips/middle">
            <div className="resource-icon">🔄</div>
            <div className="resource-info">
              <h4>Middle Stage Tips</h4>
              <p>Adaptive strategies, fall prevention, and maintaining independence</p>
            </div>
          </a>
          <a className="resource-link" href="/tips/advanced">
            <div className="resource-icon">🏥</div>
            <div className="resource-info">
              <h4>Advanced Stage Tips</h4>
              <p>Wheelchair use, communication tools, and comfort-focused care</p>
            </div>
          </a>
          <a className="resource-link" href="/tips/general">
            <div className="resource-icon">💡</div>
            <div className="resource-info">
              <h4>General Tips</h4>
              <p>Nutrition, pain management, sleep, and mental health support</p>
            </div>
          </a>
          <a className="resource-link" href="/adaptive-clothing">
            <div className="resource-icon">👗</div>
            <div className="resource-info">
              <h4>Adaptive Clothing</h4>
              <p>Easy-dress options, magnetic closures, and dressing strategies</p>
            </div>
          </a>
          <a className="resource-link" href="/home-modifications">
            <div className="resource-icon">🏠</div>
            <div className="resource-info">
              <h4>Home Modifications</h4>
              <p>Ramps, grab bars, stairlifts, and kitchen/bathroom adaptations</p>
            </div>
          </a>
          <a className="resource-link" href="/advanced/caregiving">
            <div className="resource-icon">🤝</div>
            <div className="resource-info">
              <h4>Caregiving Guide</h4>
              <p>Support for caregivers — assistance techniques, self-care, and resources</p>
            </div>
          </a>
        </div>
      </div>

      <div className="card">
        <h2>Additional Resources</h2>
        <div className="resource-grid">
          <a className="resource-link" href="https://www.oley.org" target="_blank" rel="noopener noreferrer">
            <div className="resource-icon">◎</div>
            <div className="resource-info">
              <h4>The Oley Foundation</h4>
              <p>Support for tube feeding and home IV nutrition (oley.org)</p>
            </div>
          </a>
          <a className="resource-link" href="https://www.iddsi.org" target="_blank" rel="noopener noreferrer">
            <div className="resource-icon">◈</div>
            <div className="resource-info">
              <h4>IDDSI</h4>
              <p>International Dysphagia Diet Standardisation Initiative (iddsi.org)</p>
            </div>
          </a>
          <a className="resource-link" href="https://www.caregiveraction.org" target="_blank" rel="noopener noreferrer">
            <div className="resource-icon">◆</div>
            <div className="resource-info">
              <h4>Caregiver Action Network</h4>
              <p>Resources and support for caregivers (caregiveraction.org)</p>
            </div>
          </a>
          <a className="resource-link" href="https://www.acl.gov" target="_blank" rel="noopener noreferrer">
            <div className="resource-icon">◇</div>
            <div className="resource-info">
              <h4>Administration on Aging</h4>
              <p>Federal aging and disability resources (acl.gov)</p>
            </div>
          </a>
        </div>
        <div className="info-box info" style={{ marginTop: 16 }}>
          <strong>MSU Financial Assistance Program</strong>
          MSU provides financial assistance for IBM patients including travel expenses for transfer surgery and expense deferment for mobility devices. They also produce a Burden of Care Study with a Resource Toolkit for patients and care partners on emotional coping.
        </div>
      </div>

      <div className="card">
        <h2>Key Researchers and Institutions</h2>
        <ul>
          <li><strong>Dr. Marinos Dalakas</strong> (Thomas Jefferson University) — Pioneer in IBM research; established IVIg efficacy</li>
          <li><strong>Dr. Steven Greenberg</strong> (Brigham and Women's Hospital/Harvard) — Leading researcher on IBM pathogenesis</li>
          <li><strong>Dr. Conrad Weihl</strong> (Washington University) — Clinical features research</li>
          <li><strong>Dr. Julie Paik</strong> (Johns Hopkins University) — Clinical management</li>
          <li><strong>Dr. Pedro Machado</strong> (University College London) — Sporadic IBM research</li>
          <li><strong>Dr. Vanda Askanas and Dr. Walter Engel</strong> (USC) — Pioneered the degenerative/amyloid hypothesis</li>
          <li><strong>Mayo Clinic</strong> — Major center for IBM diagnosis and research</li>
          <li><strong>Johns Hopkins Myositis Center</strong> — Clinical care and research</li>
        </ul>
      </div>
    </>
  )
}
