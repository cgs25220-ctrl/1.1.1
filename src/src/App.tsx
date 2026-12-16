
import { useState } from 'react'
import {
  Activity,
  BarChart3,
  CircleUserRound,
  Dumbbell,
  Home,
  Settings,
  Video,
  ChevronRight,
  Zap,
  ShieldCheck,
  Target
} from 'lucide-react'

const sports = [
  { name: '배드민턴', icon: '🏸', category: '라켓 스포츠' },
  { name: '야구', icon: '⚾', category: '구기 스포츠' },
  { name: '축구', icon: '⚽', category: '구기 스포츠' },
  { name: '농구', icon: '🏀', category: '구기 스포츠' },
  { name: '테니스', icon: '🎾', category: '라켓 스포츠' },
  { name: '골프', icon: '⛳', category: '골프' },
  { name: '기타', icon: '＋', category: '직접 입력' }
]

function App() {
  const [activeMenu, setActiveMenu] = useState('대시보드')
  const [mode, setMode] = useState('일반 모드')
  const [selectedSport, setSelectedSport] = useState('배드민턴')
  const [customSport, setCustomSport] = useState('')

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h1>SPORTIQ</h1>
            <span>AI SPORTS INTELLIGENCE</span>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>

        {[
          { name: '대시보드', icon: Home },
          { name: '동작 분석', icon: Video },
          { name: '분석 기록', icon: BarChart3 },
          { name: '훈련 관리', icon: Dumbbell }
        ].map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.name}
              className={`nav-item ${activeMenu === item.name ? 'active' : ''}`}
              onClick={() => setActiveMenu(item.name)}
            >
              <Icon size={19} />
              {item.name}
            </button>
          )
        })}

        <div className="sidebar-bottom">
          <button
            className="nav-item"
            onClick={() => setActiveMenu('설정')}
          >
            <Settings size={19} />
            설정
          </button>
          <div className="profile">
            <CircleUserRound size={30} />
            <div>
              <strong>SPORTIQ 사용자</strong>
              <span>Free Plan</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="eyebrow">SPORTIQ WORKSPACE</span>
            <h2>{activeMenu}</h2>
          </div>
          <div className="top-status">
            <span className="status-dot" />
            SYSTEM READY
          </div>
        </header>

        <section className="welcome">
          <div>
            <span className="eyebrow">AI SPORTS ANALYSIS PLATFORM</span>
            <h2>움직임을 분석하고,<br />가능성을 높이다.</h2>
            <p>
              스포츠 동작을 데이터로 분석하고
              더 나은 움직임을 만들어 보세요.
            </p>
            <button
              className="primary-button"
              onClick={() => setActiveMenu('동작 분석')}
            >
              분석 시작하기 <ChevronRight size={18} />
            </button>
          </div>
          <div className="welcome-visual">
            <div className="visual-circle">
              <Activity size={76} strokeWidth={1.2} />
            </div>
            <span>INTELLIGENT MOTION ANALYSIS</span>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">GET STARTED</span>
              <h3>새로운 동작 분석</h3>
            </div>
            <span className="section-description">
              종목과 분석 모드를 선택하세요.
            </span>
          </div>

          <div className="mode-selector">
            {['일반 모드', '전문 모드'].map((item) => (
              <button
                key={item}
                className={mode === item ? 'mode active-mode' : 'mode'}
                onClick={() => setMode(item)}
              >
                {item === '일반 모드' ? <Zap size={18} /> : <Target size={18} />}
                <span>{item}</span>
                <small>
                  {item === '일반 모드'
                    ? '간편한 분석 시작'
                    : '세부 데이터 분석'}
                </small>
              </button>
            ))}
          </div>

          <div className="section-heading sport-heading">
            <div>
              <span className="eyebrow">SPORT SELECTION</span>
              <h3>어떤 운동을 분석할까요?</h3>
            </div>
          </div>

          <div className="sport-grid">
            {sports.map((sport) => (
              <button
                key={sport.name}
                className={`sport-card ${
                  selectedSport === sport.name ? 'selected' : ''
                }`}
                onClick={() => setSelectedSport(sport.name)}
              >
                <span className="sport-icon">{sport.icon}</span>
                <strong>{sport.name}</strong>
                <small>{sport.category}</small>
              </button>
            ))}
          </div>

          {selectedSport === '기타' && (
            <input
              className="custom-input"
              placeholder="분석할 스포츠 종목을 입력하세요."
              value={customSport}
              onChange={(e) => setCustomSport(e.target.value)}
            />
          )}

          <button
            className="analysis-button"
            onClick={() => {
              if (selectedSport === '기타' && !customSport.trim()) {
                alert('분석할 종목을 입력해 주세요.')
                return
              }
              alert(
                `${selectedSport === '기타' ? customSport : selectedSport} / ${mode} 선택 완료. 영상 분석 기능은 다음 개발 단계에서 연결됩니다.`
              )
            }}
          >
            영상 분석 준비하기 <ChevronRight size={19} />
          </button>
        </section>

        <section className="feature-grid">
          <div className="feature-card">
            <Activity size={23} />
            <strong>AI 자세 인식</strong>
            <p>인체 관절과 움직임을 분석하는 기능</p>
          </div>
          <div className="feature-card">
            <BarChart3 size={23} />
            <strong>데이터 기반 분석</strong>
            <p>동작을 측정값으로 확인하는 기능</p>
          </div>
          <div className="feature-card">
            <ShieldCheck size={23} />
            <strong>개인 기록 관리</strong>
            <p>분석 결과와 훈련 기록을 관리하는 기능</p>
          </div>
        </section>

        <footer>
          SPORTIQ © 2026 · AI SPORTS ANALYSIS PLATFORM
          <span>현재 프로토타입 · AI 분석 기능 개발 예정</span>
        </footer>
      </main>
    </div>
  )
}

export default App
