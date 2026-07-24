import { usePageTitle } from '../hooks/usePageTitle'
import Breadcrumb from '../components/Breadcrumb'

const exerciseFaq = [
  {
    q: 'What exercises are safe for IBM patients?',
    a: 'Walking, aquatic therapy (water exercise), light resistance training with bands or light weights, balance training, and hand/finger exercises are all recommended for IBM patients. Start slowly and build gradually over 6-12 weeks.',
  },
  {
    q: 'Can exercise make IBM worse?',
    a: 'No. Research confirms exercise is safe for IBM patients and does not accelerate disease progression. The key is avoiding overexertion — if muscle soreness lasts more than 60 minutes after exercise, you did too much.',
  },
  {
    q: 'How often should I exercise with IBM?',
    a: 'Most physical therapists recommend exercising 3-5 times per week, with rest days between sessions. Muscles begin losing strength within 24-48 hours of inactivity, so regular movement is important.',
  },
  {
    q: 'Should I see a physical therapist for IBM?',
    a: 'Yes. A physical therapist experienced with myositis can design a safe, effective program tailored to your current abilities. The Myositis Association (myositis.org) has a Find a Doctor directory that includes myositis-experienced physical therapists.',
  },
]

export default function ExercisesPage() {
  usePageTitle('Safe Exercises for IBM — Walking, Aquatic Therapy, Strength', 'Safe and effective exercise programs for inclusion body myositis — walking, aquatic therapy, resistance training, balance, and hand exercises.', 'https://ibm-awareness.org/og-images/exercises.png')

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: exerciseFaq.map(f => ({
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
        { label: 'Exercises' },
      ]} />

      <div className="page-header">
        <h1>Exercise and IBM</h1>
        <p className="subtitle">The single most important thing you can do for yourself — safe, effective exercise guidelines for every stage of IBM</p>
      </div>

      <div className="card">
        <h2>Why Exercise Matters</h2>
        <p>
          Exercise is currently the only proven management strategy for IBM. This is not a
          recommendation to "stay active" — it is a medical necessity. Research confirms that
          exercise is safe for IBM patients and does not accelerate disease progression.
        </p>
        <div className="info-box warning">
          <strong>The inactivity penalty</strong>
          Muscles begin losing strength within 24-48 hours of inactivity. Maximum strength is
          lost within 6 weeks of inactivity. For someone with IBM, inactivity-related loss
          compounds the disease-related weakness — making it even harder to maintain function.
        </div>
        <p>
          The goal of exercise with IBM is not to build new muscle (the disease makes that
          extremely difficult). The goal is to maintain what you have for as long as possible,
          improve balance and coordination, and preserve your ability to perform daily activities.
        </p>
      </div>

      <div className="card">
        <h2>Safe Exercise Types</h2>

        <div className="tip-item">
          <div className="tip-icon">1</div>
          <div className="tip-content">
            <h4>Walking</h4>
            <p>
              The simplest, most accessible exercise. Walk at your own pace — there is no target
              speed or distance. Start with whatever you can do and gradually increase duration.
              Walking improves cardiovascular health, maintains leg strength, and helps with
              balance. Use a cane or walker if needed — the exercise benefit still counts.
            </p>
          </div>
        </div>

        <div className="tip-item">
          <div className="tip-icon">2</div>
          <div className="tip-content">
            <h4>Aquatic Therapy (Water Exercise)</h4>
            <p>
              Water supports your body weight, reducing strain on weak muscles while providing
              natural resistance. Pool temperatures of 83-88°F are ideal. Aquatic therapy can
              include walking in water, leg lifts, arm movements, and gentle swimming. Many
              patients find this the most enjoyable form of exercise.
            </p>
          </div>
        </div>

        <div className="tip-item">
          <div className="tip-icon">3</div>
          <div className="tip-content">
            <h4>Light Resistance Training</h4>
            <p>
              Resistance bands (Therabands) and very light weights (1-3 lbs) can help maintain
              muscle strength. Focus on slow, controlled movements. Avoid heavy weights or
              high-repetition sets that cause significant fatigue. The TMA's IBM Home Exercise
              Program includes specific resistance exercises.
            </p>
          </div>
        </div>

        <div className="tip-item">
          <div className="tip-icon">4</div>
          <div className="tip-content">
            <h4>Balance Training</h4>
            <p>
              IBM patients have 2.5x higher fall risk than other inflammatory myopathy patients.
              Balance training is critical for fall prevention. Practice standing on one foot
              (near a wall or counter for support), walking heel-to-toe, and shifting weight
              between legs. Tai Chi and gentle yoga can also improve balance.
            </p>
          </div>
        </div>

        <div className="tip-item">
          <div className="tip-icon">5</div>
          <div className="tip-content">
            <h4>Hand and Finger Exercises</h4>
            <p>
              Hand weakness affects everyday tasks like holding utensils, turning keys, and
              buttoning shirts. Squeeze a soft ball or putty (start with the lowest resistance),
              practice picking up small objects, and do finger extension exercises with a rubber
              band. The TheraPutty hand exercise program is a good starting point.
            </p>
          </div>
        </div>

        <div className="tip-item">
          <div className="tip-icon">6</div>
          <div className="tip-content">
            <h4>Stretching and Flexibility</h4>
            <p>
              Gentle stretching helps prevent contractures (permanent tightening of muscles and
              tendons). Focus on stretching the quadriceps, hip flexors, hamstrings, calves,
              and forearm muscles. Hold each stretch for 20-30 seconds without bouncing.
            </p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>The TMA IBM Home Exercise Program</h2>
        <p>
          The Myositis Association has developed a structured 16-week home exercise program
          specifically designed for IBM patients. The program is divided into phases:
        </p>
        <ul>
          <li><strong>Weeks 1-4:</strong> Foundation phase — gentle exercises to establish a routine</li>
          <li><strong>Weeks 5-8:</strong> Building phase — gradually increasing intensity and duration</li>
          <li><strong>Weeks 9-12:</strong> Strengthening phase — more challenging exercises for maintaining function</li>
          <li><strong>Weeks 13-16:</strong> Maintenance phase — sustaining gains with a regular routine</li>
        </ul>
        <p>
          The program includes both upper and lower body exercises, with modifications for
          different ability levels. Download the free program from myositis.org.
        </p>
        <div className="info-box info">
          <strong>How to get the program</strong>
          Visit myositis.org and search for "IBM Home Exercise Program." The program is available
          as a free PDF download. Consider working with a physical therapist to personalize
          the exercises for your specific abilities and limitations.
        </div>
      </div>

      <div className="card">
        <h2>How to Start Exercising</h2>
        <div className="tip-item">
          <div className="tip-icon">1</div>
          <div className="tip-content">
            <h4>Talk to Your Doctor First</h4>
            <p>
              Before starting any exercise program, discuss it with your neurologist or
              rheumatologist. Let them know about your exercise plans so CK elevations from
              exercise aren't mistaken for disease activity.
            </p>
          </div>
        </div>
        <div className="tip-item">
          <div className="tip-icon">2</div>
          <div className="tip-content">
            <h4>Start with One or Two Exercises</h4>
            <p>
              Don't try to do everything at once. Pick one or two exercises and do them daily
              for two weeks. Then add another exercise. This gradual approach prevents
              overexertion and builds a sustainable routine.
            </p>
          </div>
        </div>
        <div className="tip-item">
          <div className="tip-icon">3</div>
          <div className="tip-content">
            <h4>Set Realistic Goals</h4>
            <p>
              The goal is consistency, not intensity. Five minutes of exercise every day is
              better than one hour once a week. Track what you do — even a simple notebook
              helps you see progress and stay motivated.
            </p>
          </div>
        </div>
        <div className="tip-item">
          <div className="tip-icon">4</div>
          <div className="tip-content">
            <h4>Warm Up and Cool Down</h4>
            <p>
              Always warm up before exercise (5 minutes of gentle movement) and cool down
              after (5 minutes of stretching). This reduces the risk of muscle soreness
              and injury.
            </p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Warning Signs — When to Stop</h2>
        <div className="info-box danger">
          <strong>Stop exercising and consult your doctor if you experience:</strong>
        </div>
        <ul>
          <li>Muscle soreness that lasts more than 60 minutes after exercise</li>
          <li>New weakness in a muscle group that wasn't weak before</li>
          <li>Swelling, redness, or heat in a joint or muscle</li>
          <li>Chest pain, dizziness, or shortness of breath during exercise</li>
          <li>Pain that gets worse during exercise (mild discomfort is normal, sharp pain is not)</li>
        </ul>
        <p>
          During flares (periods of increased disease activity), limit exercise to gentle
          walking and range-of-motion exercises. Don't stop moving entirely — just reduce
          intensity until the flare subsides.
        </p>
      </div>

      <div className="card">
        <h2>Exercise at Every Stage</h2>
        <h3>Early Stage (Years 0-5)</h3>
        <p>
          Focus on maintaining strength and building good habits. Walking, aquatic therapy,
          and light resistance training are all appropriate. This is the best time to establish
          an exercise routine — it's easier to maintain than to rebuild.
        </p>
        <h3>Middle Stage (Years 5-10)</h3>
        <p>
          Adapt exercises to your current abilities. Use seated exercises if standing is
          difficult. Increase balance training as fall risk rises. Consider working with a
          physical therapist to modify the TMA program for your needs.
        </p>
        <h3>Advanced Stage (10+ Years)</h3>
        <p>
          Focus on range-of-motion exercises to prevent contractures. Seated and lying-down
          exercises are appropriate. Even small movements help maintain circulation and prevent
          complications of immobility.
        </p>
      </div>

      <div className="card">
        <h2>Resources</h2>
        <ul>
          <li><a href="https://www.myositis.org/wp-content/uploads/2026/04/IBM-home-exercise-program.pdf"><strong>TMA IBM Home Exercise Program</strong></a> — Free 16-week structured program (PDF download)</li>
          <li><a href="https://www.myositis.org/about-myositis/treatment-disease-management/exercise-physical-therapy/"><strong>TMA Exercise and Physical Therapy Guide</strong></a> — Complete exercise guidance with videos and presentations</li>
          <li><a href="https://www.myositis.org/patient-support/find-physical-therapist/"><strong>Find a Myositis Physical Therapist</strong></a> — TMA directory of PTs experienced with myositis</li>
          <li><a href="https://www.hopkinsmyositis.org/myositis/inclusion-body-myositis/"><strong>Johns Hopkins Myositis Center — IBM</strong></a> — Exercise guidance, specialist care, and education videos</li>
          <li><a href="https://cureibm.org/treatment/exercise/"><strong>Cure IBM — Exercise and Physical Therapy</strong></a> — Detailed exercise guide with obstacles, recommendations, and stretching</li>
          <li><a href="https://www.myositis.org/patient-support/find-doctor/"><strong>Find a Myositis Doctor</strong></a> — TMA directory of myositis specialists</li>
        </ul>
      </div>
    </>
  )
}
