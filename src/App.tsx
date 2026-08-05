import { useMemo, useState, type ReactNode } from 'react'
import {
  AlertTriangle,
  BarChart3,
  Beaker,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  FlaskConical,
  Gauge,
  GraduationCap,
  Home,
  LayoutDashboard,
  LineChart,
  Microscope,
  RotateCcw,
  Save,
  Search,
  Send,
  Settings,
  Sparkles,
  Timer,
  TrendingUp,
  Users,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart as ReLineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import './App.css'

type Screen = 'landing' | 'student' | 'lab' | 'ph' | 'colorimeter' | 'uv' | 'analytics'

type NavItem = {
  id: Screen
  label: string
  icon: typeof Home
}

const navItems: NavItem[] = [
  { id: 'landing', label: 'Home', icon: Home },
  { id: 'student', label: 'Student', icon: LayoutDashboard },
  { id: 'lab', label: 'Virtual Lab', icon: FlaskConical },
  { id: 'ph', label: 'pH Meter', icon: Gauge },
  { id: 'colorimeter', label: 'Colorimeter', icon: Beaker },
  { id: 'uv', label: 'UV-Vis', icon: LineChart },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
]

const progressData = [
  { day: 'Mon', score: 62, submissions: 8 },
  { day: 'Tue', score: 68, submissions: 12 },
  { day: 'Wed', score: 73, submissions: 14 },
  { day: 'Thu', score: 78, submissions: 11 },
  { day: 'Fri', score: 84, submissions: 18 },
  { day: 'Sat', score: 88, submissions: 16 },
  { day: 'Sun', score: 91, submissions: 21 },
]

const completionData = [
  { name: 'Acid Base', complete: 84, assigned: 92 },
  { name: 'Optics', complete: 72, assigned: 86 },
  { name: 'Kinetics', complete: 61, assigned: 74 },
  { name: 'Organic', complete: 54, assigned: 66 },
]

const experimentRows = [
  ['pH calibration', 'Assigned', 'Due today', '72%'],
  ['Colorimetric assay', 'In review', 'Yesterday', '100%'],
  ['UV absorbance scan', 'Draft', 'Friday', '48%'],
]

const categories = ['Analytical Chemistry', 'Physical Chemistry', 'Biochemistry', 'Instrumental Analysis']

function App() {
  const [screen, setScreen] = useState<Screen>('landing')

  const title = useMemo(() => navItems.find((item) => item.id === screen)?.label ?? 'Lab', [screen])

  return (
    <div className="app-shell">
      <Sidebar active={screen} onNavigate={setScreen} />
      <main className="main-panel">
        <Topbar title={title} />
        {screen === 'landing' && <LandingPage onNavigate={setScreen} />}
        {screen === 'student' && <StudentDashboard onNavigate={setScreen} />}
        {screen === 'lab' && <VirtualLab />}
        {screen === 'ph' && <ExperimentPage kind="pH Meter" accent="emerald" />}
        {screen === 'colorimeter' && <ExperimentPage kind="Colorimeter" accent="amber" />}
        {screen === 'uv' && <ExperimentPage kind="UV-Visible Spectroscopy" accent="blue" />}
        {screen === 'analytics' && <AnalyticsDashboard />}
      </main>
    </div>
  )
}

function Sidebar({ active, onNavigate }: { active: Screen; onNavigate: (screen: Screen) => void }) {
  return (
    <aside className="sidebar" aria-label="Primary">
      <button className="brand" type="button" onClick={() => onNavigate('landing')}>
        <span className="brand-mark"><FlaskConical size={20} /></span>
        <span>
          <strong>ChemLab</strong>
          <small>Virtual Academy</small>
        </span>
      </button>
      <nav className="nav-list">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              className={active === item.id ? 'nav-item active' : 'nav-item'}
              key={item.id}
              onClick={() => onNavigate(item.id)}
              type="button"
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>
      <div className="sidebar-card">
        <Sparkles size={18} />
        <strong>Lab readiness</strong>
        <p>All simulations calibrated and classroom safe.</p>
      </div>
    </aside>
  )
}

function Topbar({ title }: { title: string }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Virtual Chemistry Laboratory</p>
        <h1>{title}</h1>
      </div>
      <div className="topbar-actions">
        <label className="search">
          <Search size={16} />
          <input placeholder="Search experiments" />
        </label>
        <IconButton label="Notifications"><Bell size={18} /></IconButton>
        <IconButton label="Settings"><Settings size={18} /></IconButton>
      </div>
    </header>
  )
}

function IconButton({ label, children }: { label: string; children: ReactNode }) {
  return (
    <button className="icon-button" type="button" aria-label={label} title={label}>
      {children}
    </button>
  )
}

function LandingPage({ onNavigate }: { onNavigate: (screen: Screen) => void }) {
  return (
    <div className="page-stack">
      <section className="hero-section">
        <div className="hero-copy">
          <span className="pill"><Microscope size={16} /> Enterprise virtual science studio</span>
          <h2>Run chemistry experiments with precision, feedback, and zero setup friction.</h2>
          <p>
            A polished lab environment for students and instructors to simulate apparatus,
            capture observations, and review performance from one focused workspace.
          </p>
          <div className="button-row">
            <button className="primary-button" type="button" onClick={() => onNavigate('lab')}>
              Open virtual lab <ChevronRight size={16} />
            </button>
            <button className="secondary-button" type="button" onClick={() => onNavigate('student')}>
              View dashboard
            </button>
          </div>
        </div>
        <ChemistryIllustration />
      </section>

      <section className="feature-grid">
        {[
          ['Guided simulation', 'Step-aware workflows keep students moving without hiding the science.'],
          ['Live instruments', 'Digital displays, calibration states, progress meters, and warnings.'],
          ['Assessment ready', 'Observation tables and calculation blocks support structured submissions.'],
        ].map(([title, copy]) => (
          <article className="feature-card" key={title}>
            <Check size={18} />
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </section>

      <section className="split-section">
        <VirtualPreview />
        <div className="content-card">
          <p className="eyebrow">Experiment categories</p>
          <h3>Designed for repeatable laboratory learning.</h3>
          <div className="tag-cloud">
            {categories.map((category) => <span key={category}>{category}</span>)}
          </div>
          <div className="stats-grid">
            <Metric value="42" label="Experiments" />
            <Metric value="98%" label="Uptime" />
            <Metric value="12k" label="Runs tracked" />
          </div>
        </div>
      </section>

      <section className="quote-grid">
        <blockquote>“Students arrive prepared because the interface makes each step visible.”<span>Dr. Mehta, Chemistry Faculty</span></blockquote>
        <blockquote>“The lab feels serious, calm, and easy to trust.”<span>Program Coordinator</span></blockquote>
      </section>

      <section className="faq-section">
        <h3>FAQ</h3>
        {['Can students save drafts?', 'Does it support mobile?', 'Are analytics included?'].map((q, index) => (
          <details key={q} open={index === 0}>
            <summary>{q}</summary>
            <p>Yes. The UI includes draft states, responsive layouts, and reusable analytics patterns.</p>
          </details>
        ))}
      </section>

      <footer className="footer">ChemLab Virtual Academy · Modern UI prototype · Built for classroom scale</footer>
    </div>
  )
}

function ChemistryIllustration() {
  return (
    <div className="lab-illustration" aria-label="Virtual chemistry illustration">
      <div className="orbital-ring ring-one" />
      <div className="orbital-ring ring-two" />
      <div className="flask-body">
        <div className="liquid" />
        <span className="bubble one" />
        <span className="bubble two" />
        <span className="bubble three" />
      </div>
      <div className="display-chip">pH 7.02</div>
    </div>
  )
}

function VirtualPreview() {
  return (
    <div className="preview-card">
      <div className="preview-toolbar"><span /><span /><span /></div>
      <div className="preview-lab">
        <div className="beaker-shape"><span /></div>
        <div className="sensor-line" />
        <div className="meter-readout">Abs 0.842</div>
      </div>
    </div>
  )
}

function StudentDashboard({ onNavigate }: { onNavigate: (screen: Screen) => void }) {
  return (
    <div className="dashboard-grid">
      <section className="welcome-card wide">
        <div>
          <p className="eyebrow">Good evening, Sameer</p>
          <h2>Continue your analytical chemistry module.</h2>
          <p>Three experiments are active. Your weekly consistency is up 18%.</p>
        </div>
        <button className="primary-button" type="button" onClick={() => onNavigate('lab')}>
          Resume lab <ChevronRight size={16} />
        </button>
      </section>
      <Panel title="Continue learning" icon={BookOpen}>
        <ProgressRow title="pH meter calibration" value={72} />
        <ProgressRow title="Beer-Lambert law" value={58} />
        <ProgressRow title="Absorbance spectrum" value={46} />
      </Panel>
      <Panel title="Weekly progress" icon={TrendingUp} className="chart-panel">
        <MiniAreaChart />
      </Panel>
      <Panel title="Assigned experiments" icon={FlaskConical} className="wide">
        <DataTable rows={experimentRows} headers={['Experiment', 'Status', 'Due', 'Progress']} />
      </Panel>
      <Panel title="Recent activity" icon={Clock3}>
        {['Submitted colorimeter observations', 'Saved pH draft', 'Viewed UV-Vis theory'].map((item) => <ActivityItem key={item} text={item} />)}
      </Panel>
      <Panel title="Notifications" icon={Bell}>
        <AlertCard tone="success" text="Instructor approved your titration result." />
        <AlertCard tone="warning" text="UV-Vis submission closes tomorrow." />
      </Panel>
      <Panel title="Calendar" icon={CalendarDays}>
        <div className="calendar-grid">
          {Array.from({ length: 14 }, (_, index) => <span className={index === 4 || index === 10 ? 'busy' : ''} key={index}>{index + 1}</span>)}
        </div>
      </Panel>
      <Panel title="Quick actions" icon={Sparkles}>
        <div className="quick-actions">
          <button type="button" onClick={() => onNavigate('ph')}>Open pH Meter</button>
          <button type="button" onClick={() => onNavigate('colorimeter')}>Start Colorimeter</button>
          <button type="button" onClick={() => onNavigate('analytics')}>View Analytics</button>
        </div>
      </Panel>
    </div>
  )
}

function VirtualLab() {
  const [calibrated, setCalibrated] = useState(false)

  return (
    <div className="lab-page">
      <section className="lab-toolbar">
        <div>
          <p className="eyebrow">Experiment</p>
          <h2>Buffer pH Analysis</h2>
        </div>
        <ProgressPill value={68} />
        <span className="timer"><Timer size={16} /> 24:18</span>
        <button className="secondary-button" type="button"><Save size={16} /> Save draft</button>
        <button className="secondary-button" type="button"><RotateCcw size={16} /> Reset</button>
        <button className="primary-button" type="button"><Send size={16} /> Submit</button>
      </section>
      <div className="lab-grid">
        <LabPanel title="Instruments" items={['pH meter', 'Colorimeter', 'UV-Vis spectrometer']} />
        <section className="workspace">
          <div className="workspace-stage">
            <div className="instrument-card draggable">
              <Gauge size={28} />
              <strong>{calibrated ? 'Calibrated' : 'pH Meter'}</strong>
              <span className="digital-display">{calibrated ? '7.00' : '6.84'}</span>
            </div>
            <div className="beaker-large">
              <div className="solution-wave" />
            </div>
            <div className="measurement-card">
              <span>Temperature</span>
              <strong>24.6 C</strong>
              <span>Stability: excellent</span>
            </div>
          </div>
          <button className={calibrated ? 'success-button' : 'primary-button'} type="button" onClick={() => setCalibrated(true)}>
            {calibrated ? <Check size={16} /> : <Gauge size={16} />} {calibrated ? 'Calibration complete' : 'Calibrate instrument'}
          </button>
        </section>
        <aside className="right-panel">
          <TabBlock tabs={['Theory', 'Procedure', 'Notes']} />
          <AlertCard tone="warning" text="Rinse electrode with distilled water between samples." />
          <textarea placeholder="Observation notes..." aria-label="Observation notes" />
        </aside>
      </div>
    </div>
  )
}

function LabPanel({ title, items }: { title: string; items: string[] }) {
  return (
    <aside className="left-panel">
      <h3>{title}</h3>
      {['Glassware', 'Chemicals', 'Equipment'].map((group, index) => (
        <div className="tool-group" key={group}>
          <span>{group}</span>
          {(index === 0 ? ['Beaker', 'Pipette'] : index === 1 ? ['Buffer 4', 'Buffer 7'] : items).map((item) => (
            <button className="tool-item" type="button" key={item}><Beaker size={16} /> {item}</button>
          ))}
        </div>
      ))}
    </aside>
  )
}

function ExperimentPage({ kind, accent }: { kind: string; accent: 'emerald' | 'amber' | 'blue' }) {
  const isUv = kind.includes('UV')
  return (
    <div className={`experiment-page ${accent}`}>
      <section className="experiment-hero">
        <div>
          <p className="eyebrow">Experiment workspace</p>
          <h2>{kind}</h2>
          <p>Move through theory, apparatus setup, measurements, calculations, and final result review.</p>
        </div>
        <ProgressPill value={isUv ? 42 : accent === 'amber' ? 64 : 76} />
      </section>
      <div className="experiment-layout">
        <Panel title="Theory" icon={BookOpen}>
          <p className="body-copy">{isUv ? 'Absorbance varies with wavelength and concentration according to Beer-Lambert behavior.' : 'Accurate calibration connects instrument response to known standards before sample analysis.'}</p>
        </Panel>
        <Panel title="Apparatus" icon={Microscope}>
          <div className="apparatus-list">
            {['Instrument console', 'Standard solution', 'Sample cell', 'Observation sheet'].map((item) => <span key={item}>{item}</span>)}
          </div>
        </Panel>
        <Panel title="Procedure" icon={ChevronRight}>
          <ol className="procedure-list">
            <li>Prepare standards and blank sample.</li>
            <li>Calibrate the instrument.</li>
            <li>Record readings in triplicate.</li>
            <li>Calculate final concentration.</li>
          </ol>
        </Panel>
        <section className="interactive-workspace">
          <div className="instrument-console">
            <div className="console-screen">{isUv ? 'λ 540 nm' : accent === 'amber' ? 'Abs 0.618' : 'pH 7.02'}</div>
            <div className="knob-row"><span /><span /><span /></div>
          </div>
          <MiniLineChart />
        </section>
        <Panel title="Observation table" icon={BarChart3} className="wide">
          <DataTable rows={[['Trial 1', '0.612', 'Stable', 'Accepted'], ['Trial 2', '0.618', 'Stable', 'Accepted'], ['Trial 3', '0.621', 'Stable', 'Accepted']]} headers={['Trial', 'Reading', 'State', 'Result']} />
        </Panel>
        <Panel title="Calculation" icon={LineChart}>
          <div className="formula-card">C = A / εl</div>
          <p className="body-copy">Mean reading is applied to the calibration curve for final result estimation.</p>
        </Panel>
        <Panel title="Result" icon={Check}>
          <AlertCard tone="success" text="Result confidence: 94%. Ready for instructor review." />
        </Panel>
      </div>
    </div>
  )
}

function AnalyticsDashboard() {
  return (
    <div className="analytics-grid">
      <MetricCard icon={FlaskConical} label="Completion" value="78%" delta="+12%" />
      <MetricCard icon={Users} label="Active students" value="214" delta="+18" />
      <MetricCard icon={TrendingUp} label="Avg. score" value="86.4" delta="+4.2" />
      <MetricCard icon={Send} label="Submissions" value="1,248" delta="+9%" />
      <Panel title="Experiment completion" icon={BarChart3} className="wide chart-panel">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={completionData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} />
            <Tooltip />
            <Bar dataKey="assigned" fill="#d8e1ff" radius={[6, 6, 0, 0]} />
            <Bar dataKey="complete" fill="#2f6fed" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Panel>
      <Panel title="Weekly progress" icon={LineChart} className="chart-panel">
        <MiniAreaChart />
      </Panel>
      <Panel title="Submission trends" icon={Send} className="chart-panel">
        <MiniLineChart />
      </Panel>
      <Panel title="Student performance" icon={GraduationCap} className="wide">
        <DataTable rows={[['Aarav K.', 'pH Meter', '92', 'Submitted'], ['Nisha R.', 'UV-Vis', '88', 'Reviewed'], ['Kabir S.', 'Colorimeter', '81', 'In review']]} headers={['Student', 'Experiment', 'Score', 'Status']} />
      </Panel>
    </div>
  )
}

function Panel({ title, icon: Icon, children, className = '' }: { title: string; icon: typeof Home; children: ReactNode; className?: string }) {
  return (
    <section className={`panel ${className}`}>
      <div className="panel-title"><Icon size={18} /><h3>{title}</h3></div>
      {children}
    </section>
  )
}

function ProgressRow({ title, value }: { title: string; value: number }) {
  return (
    <div className="progress-row">
      <div><strong>{title}</strong><span>{value}% complete</span></div>
      <div className="progress-track"><span style={{ width: `${value}%` }} /></div>
    </div>
  )
}

function ProgressPill({ value }: { value: number }) {
  return <span className="progress-pill"><span style={{ width: `${value}%` }} />{value}%</span>
}

function Metric({ value, label }: { value: string; label: string }) {
  return <div className="metric"><strong>{value}</strong><span>{label}</span></div>
}

function MetricCard({ icon: Icon, label, value, delta }: { icon: typeof Home; label: string; value: string; delta: string }) {
  return (
    <section className="metric-card">
      <Icon size={18} />
      <span>{label}</span>
      <strong>{value}</strong>
      <em>{delta}</em>
    </section>
  )
}

function DataTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr></thead>
        <tbody>{rows.map((row) => <tr key={row.join('-')}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

function MiniAreaChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={progressData}>
        <defs>
          <linearGradient id="scoreFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="5%" stopColor="#2f6fed" stopOpacity={0.28} />
            <stop offset="95%" stopColor="#2f6fed" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} />
        <YAxis tickLine={false} axisLine={false} />
        <Tooltip />
        <Area type="monotone" dataKey="score" stroke="#2f6fed" fill="url(#scoreFill)" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  )
}

function MiniLineChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <ReLineChart data={progressData}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} />
        <YAxis tickLine={false} axisLine={false} />
        <Tooltip />
        <Line type="monotone" dataKey="submissions" stroke="#10a37f" strokeWidth={2} dot={{ r: 3 }} />
      </ReLineChart>
    </ResponsiveContainer>
  )
}

function ActivityItem({ text }: { text: string }) {
  return <div className="activity-item"><span /><p>{text}</p></div>
}

function AlertCard({ text, tone }: { text: string; tone: 'success' | 'warning' }) {
  return <div className={`alert-card ${tone}`}>{tone === 'success' ? <Check size={16} /> : <AlertTriangle size={16} />}<span>{text}</span></div>
}

function TabBlock({ tabs }: { tabs: string[] }) {
  return <div className="tab-block">{tabs.map((tab, index) => <button className={index === 0 ? 'active' : ''} type="button" key={tab}>{tab}</button>)}</div>
}

export default App
