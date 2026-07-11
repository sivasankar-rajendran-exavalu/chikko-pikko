import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { BLOCK_INFO, BLOCK_SCHOOLS } from '../../data/mockData'
import IdleWarningOverlay from '../../components/IdleWarningOverlay'
import { useIdleAutoSignout } from '../../hooks/useIdleAutoSignout'

const NAV = [
  { label: 'Overview', icon: '📊' },
  { label: 'Schools',  icon: '🏫' },
  { label: 'Teachers', icon: '👩‍🏫' },
  { label: 'Reports',  icon: '📈' },
  { label: 'Settings', icon: '⚙️' },
]

function Ring({ value, color, size = 90, sw = 7 }) {
  const r = (size - sw) / 2
  const c = 2 * Math.PI * r
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#f3f4f6" strokeWidth={sw} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={sw}
        strokeDasharray={`${(value/100)*c} ${c-(value/100)*c}`} strokeLinecap="round" />
    </svg>
  )
}

function Sidebar({ tab, setTab, user, onLogout }) {
  return (
    <aside className="w-56 bg-white border-r border-gray-100 flex flex-col shadow-sm min-h-screen flex-shrink-0">
      <div className="px-4 py-5 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl gradient-blue flex items-center justify-center text-lg shadow-sm">🏢</div>
          <div>
            <div className="font-display text-base text-gray-800 leading-none">Chikko&Pikko</div>
            <div className="text-[10px] text-gray-400 font-semibold">Block Admin</div>
          </div>
        </div>
      </div>
      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
        {NAV.map(item => (
          <button key={item.label} onClick={() => setTab(item.label)}
            className={`flex items-center gap-2.5 w-full px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              tab === item.label ? 'bg-blue-50 text-brand-blue border border-blue-100' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
            }`}>
            <span className="text-base w-5 text-center">{item.icon}</span>
            <span className="text-xs">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="border-t border-gray-100 p-3 space-y-2">
        <div className="flex items-center gap-2 px-2">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-base">🏢</div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-gray-700 truncate">{user.name}</div>
            <div className="text-[10px] text-gray-400">BEO · {user.block}</div>
          </div>
        </div>
        <button onClick={onLogout} className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-xs font-semibold text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all">
          <span>🚪</span> Logout
        </button>
      </div>
    </aside>
  )
}

/* ── Overview Tab ────────────────────────────────────────────────────────── */
function OverviewTab() {
  const total    = BLOCK_SCHOOLS.reduce((a, s) => a + s.students, 0)
  const teachers = BLOCK_SCHOOLS.reduce((a, s) => a + s.teachers, 0)
  const avgAtt   = Math.round(BLOCK_SCHOOLS.reduce((a, s) => a + s.attendance, 0) / BLOCK_SCHOOLS.length)
  const avgMath  = Math.round(BLOCK_SCHOOLS.reduce((a, s) => a + s.mathAvg, 0) / BLOCK_SCHOOLS.length)
  const avgEng   = Math.round(BLOCK_SCHOOLS.reduce((a, s) => a + s.engAvg,  0) / BLOCK_SCHOOLS.length)
  const attention = BLOCK_SCHOOLS.filter(s => s.status === 'attention').length

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center justify-between">
        <div>
          <div className="text-sm font-bold text-gray-700">{BLOCK_INFO.name} Block</div>
          <div className="text-xs text-gray-400">{BLOCK_INFO.district} District · {BLOCK_INFO.state}</div>
        </div>
        <div className="text-xs text-gray-400 font-semibold">
          Showing {BLOCK_SCHOOLS.length} of ~{BLOCK_INFO.totalSchools} schools in this block (sample)
        </div>
      </div>

      {/* 4-stat row */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { icon: '🏫', value: BLOCK_SCHOOLS.length,    label: 'Schools (sample)', iconBg: 'bg-indigo-100', val: 'text-brand-blue'   },
          { icon: '👥', value: total.toLocaleString(),  label: 'Total Students',   iconBg: 'bg-blue-100',   val: 'text-brand-blue'   },
          { icon: '👩‍🏫', value: teachers,                label: 'Teachers',         iconBg: 'bg-green-100',  val: 'text-brand-green'  },
          { icon: '📊', value: `${avgAtt}%`,            label: 'Avg Attendance',   iconBg: 'bg-purple-100', val: 'text-brand-purple' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-3">
            <div className={`w-11 h-11 rounded-xl ${s.iconBg} flex items-center justify-center text-2xl flex-shrink-0`}>{s.icon}</div>
            <div>
              <div className={`font-display text-2xl leading-none ${s.val}`}>{s.value}</div>
              <div className="text-xs text-gray-400 font-semibold mt-0.5">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Learning Performance */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <h3 className="font-display text-sm text-gray-700 mb-4">Learning Performance</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Maths Average',   value: avgMath, color: '#FF8A00' },
              { label: 'English Average', value: avgEng,  color: '#1E88E5' },
            ].map((m, i) => (
              <div key={i} className="text-center">
                <div className="text-xs font-semibold text-gray-500 mb-1.5">{m.label}</div>
                <div className="relative inline-block">
                  <Ring value={m.value} color={m.color} size={76} sw={7} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-base" style={{ color: m.color }}>{m.value}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Schools needing attention */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <h3 className="font-display text-sm text-gray-700 mb-3">Needs Attention</h3>
          <div className="text-3xl font-display text-red-500">{attention}</div>
          <div className="text-xs text-gray-400 mt-0.5">school{attention === 1 ? '' : 's'} below target this month</div>
          <div className="mt-3 space-y-1.5">
            {BLOCK_SCHOOLS.filter(s => s.status === 'attention').slice(0, 3).map(s => (
              <div key={s.id} className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold bg-red-50 text-red-700">
                <span>⚠️</span><span className="flex-1 truncate">{s.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Best performing school */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <h3 className="font-display text-sm text-gray-700 mb-3">Top School This Block</h3>
          {(() => {
            const top = [...BLOCK_SCHOOLS].sort((a, b) => (b.mathAvg + b.engAvg) - (a.mathAvg + a.engAvg))[0]
            return top ? (
              <>
                <div className="text-lg font-bold text-gray-800">{top.name}</div>
                <div className="text-xs text-gray-400 mb-3">Code: {top.code}</div>
                <div className="flex gap-2">
                  <div className="flex-1 bg-gray-50 rounded-xl p-2 text-center">
                    <div className="font-display text-base text-brand-orange">{top.mathAvg}%</div>
                    <div className="text-[9px] text-gray-400">Maths</div>
                  </div>
                  <div className="flex-1 bg-gray-50 rounded-xl p-2 text-center">
                    <div className="font-display text-base text-brand-blue">{top.engAvg}%</div>
                    <div className="text-[9px] text-gray-400">English</div>
                  </div>
                </div>
              </>
            ) : null
          })()}
        </div>
      </div>
    </div>
  )
}

/* ── Schools Tab ─────────────────────────────────────────────────────────── */
function SchoolsTab() {
  const [search, setSearch] = useState('')
  const filtered = BLOCK_SCHOOLS.filter(s => s.name.toLowerCase().includes(search.toLowerCase()))
  const STATUS = {
    excellent: { badge: 'bg-green-100 text-green-700',  label: 'Excellent' },
    good:      { badge: 'bg-blue-100 text-blue-700',    label: 'Good'      },
    average:   { badge: 'bg-yellow-100 text-yellow-700',label: 'Average'   },
    attention: { badge: 'bg-red-100 text-red-700',      label: 'Attention' },
  }
  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <input type="text" placeholder="Search schools…" value={search} onChange={e => setSearch(e.target.value)}
          className="flex-1 px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-blue-400 text-sm font-semibold" />
        <button className="btn-primary gradient-blue px-5 text-sm">📥 Export</button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map(school => {
          const st = STATUS[school.status]
          return (
            <div key={school.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 hover:shadow-md hover:-translate-y-0.5 transition-all">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-bold text-sm text-gray-700">{school.name}</h3>
                  <div className="text-[10px] text-gray-400 mt-0.5">Code: {school.code}</div>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${st.badge}`}>{st.label}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {[
                  { label:'Students',   value: school.students.toLocaleString() },
                  { label:'Teachers',   value: school.teachers },
                  { label:'Attendance', value: `${school.attendance}%` },
                ].map((s, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-2 text-center">
                    <div className="font-display text-base text-brand-blue">{s.value}</div>
                    <div className="text-[9px] text-gray-400">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-1.5">
                {[
                  { label:'🐿️ Maths',   value: school.mathAvg, color:'#FF8A00' },
                  { label:'🐦 English', value: school.engAvg,  color:'#1E88E5' },
                ].map((m, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold text-gray-500 w-20">{m.label}</span>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-1.5 rounded-full" style={{ width: `${m.value}%`, background: m.color }} />
                    </div>
                    <span className="text-[10px] font-bold w-8 text-right" style={{ color: m.color }}>{m.value}%</span>
                    <span className={`text-[9px] font-bold ${school.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{school.trend}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function BlockDashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState('Overview')
  const handleLogout = () => { logout(); navigate('/') }
  const { idleWarning, countdown, keepAlive } = useIdleAutoSignout(handleLogout)

  const renderTab = () => {
    switch (tab) {
      case 'Overview': return <OverviewTab />
      case 'Schools':  return <SchoolsTab />
      default:         return <OverviewTab />
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-50 font-body">
      <IdleWarningOverlay open={idleWarning} countdown={countdown} onStay={keepAlive} onSignOut={handleLogout} />
      <Sidebar tab={tab} setTab={setTab} user={user} onLogout={handleLogout} />
      <main className="flex-1 overflow-auto min-w-0">
        <div className="bg-white border-b border-gray-100 px-6 py-3.5 flex items-center justify-between sticky top-0 z-30 shadow-sm">
          <div>
            <h1 className="font-display text-xl text-gray-800">{BLOCK_INFO.name} Block Office</h1>
            <p className="text-xs text-gray-400">{BLOCK_INFO.district} District · {BLOCK_INFO.state}</p>
          </div>
          <div className="flex items-center gap-3">
            <select className="px-3 py-1.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 focus:outline-none bg-white">
              <option>Academic Year 2025</option>
            </select>
            <button className="btn-primary gradient-blue px-4 py-1.5 text-sm">📥 Download Report</button>
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-base">🏢</div>
          </div>
        </div>
        <div className="p-6">{renderTab()}</div>
      </main>
    </div>
  )
}
