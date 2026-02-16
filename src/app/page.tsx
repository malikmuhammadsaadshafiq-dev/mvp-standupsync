'use client'

import { useState, useEffect } from 'react'
import { 
  Mic, 
  LayoutDashboard, 
  Settings, 
  Search, 
  Plus, 
  Download, 
  Activity,
  AlertTriangle,
  CheckCircle,
  Users,
  Clock
} from 'lucide-react'
import { StandupCard } from '@/components/StandupCard'
import { SkeletonCard } from '@/components/SkeletonCard'
import { RecordingButton } from '@/components/RecordingButton'
import { Toast } from '@/components/Toast'
import { askAI } from '@/lib/ai'
import { cn } from '@/lib/utils'

interface StandupEntry {
  id: string
  userName: string
  userRole: string
  date: string
  transcription: string
  actionItems: string[]
  blockers: string[]
  status: 'completed' | 'pending' | 'escalated'
  duration: number
  hasRecording: boolean
}

export default function Home() {
  const [activeTab, setActiveTab] = useState('home')
  const [entries, setEntries] = useState<StandupEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [showSubmitForm, setShowSubmitForm] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [newTranscription, setNewTranscription] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  
  const [userName, setUserName] = useState('')
  const [userNameError, setUserNameError] = useState('')
  const [userRole, setUserRole] = useState('')
  
  const [darkMode, setDarkMode] = useState(true)
  const [displayName, setDisplayName] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('standupEntries')
    if (saved) {
      setEntries(JSON.parse(saved))
    } else {
      setEntries([
        {
          id: '1',
          userName: 'Sarah Chen',
          userRole: 'Senior Frontend Engineer',
          date: '2024-03-15',
          transcription: 'Yesterday I completed the refactoring of the authentication module and merged the PR after resolving three merge conflicts. Today I am planning to work on the new dashboard widgets for the analytics team. I noticed some latency issues in the API responses that might need attention.',
          actionItems: ['Complete dashboard widgets', 'Investigate API latency'],
          blockers: ['API latency affecting local testing'],
          status: 'completed',
          duration: 45,
          hasRecording: true
        },
        {
          id: '2',
          userName: 'Marcus Johnson',
          userRole: 'Backend Developer',
          date: '2024-03-15',
          transcription: 'Spent yesterday optimizing the database queries for the reporting feature. Reduced query time by 40 percent. Today I will be implementing the caching layer with Redis. Waiting for DevOps to provision the new staging environment.',
          actionItems: ['Implement Redis caching', 'Update documentation'],
          blockers: ['Staging environment not ready'],
          status: 'escalated',
          duration: 52,
          hasRecording: true
        },
        {
          id: '3',
          userName: 'Emily Rodriguez',
          userRole: 'Product Manager',
          date: '2024-03-15',
          transcription: 'Conducted user interviews with five enterprise clients yesterday and gathered feedback on the new workflow features. Today I am analyzing the feedback and preparing the roadmap for Q2. Need to sync with the design team on the new mockups.',
          actionItems: ['Analyze user feedback', 'Prepare Q2 roadmap'],
          blockers: [],
          status: 'completed',
          duration: 38,
          hasRecording: true
        },
        {
          id: '4',
          userName: 'David Kim',
          userRole: 'DevOps Engineer',
          date: '2024-03-14',
          transcription: 'Fixed the deployment pipeline issues that were causing failed builds. Updated the Terraform configurations for the new AWS region. Today I am setting up monitoring alerts for the production cluster. Blocked by the missing AWS credentials rotation.',
          actionItems: ['Setup monitoring alerts', 'Update Terraform docs'],
          blockers: ['AWS credentials need rotation'],
          status: 'escalated',
          duration: 48,
          hasRecording: true
        },
        {
          id: '5',
          userName: 'Lisa Thompson',
          userRole: 'Full Stack Developer',
          date: '2024-03-14',
          transcription: 'Completed the Stripe integration for the payment processing module yesterday. Wrote comprehensive tests achieving 95 percent coverage. Today I will be working on the webhook handlers for subscription events. No blockers currently.',
          actionItems: ['Implement webhook handlers', 'Write integration tests'],
          blockers: [],
          status: 'completed',
          duration: 41,
          hasRecording: true
        },
        {
          id: '6',
          userName: 'James Wilson',
          userRole: 'Mobile Developer',
          date: '2024-03-14',
          transcription: 'Released version 2.1.0 of the iOS app to TestFlight yesterday. Fixed the memory leak issue that was causing crashes on older devices. Today I am addressing the UI feedback from the design review. Waiting for the API documentation update.',
          actionItems: ['Fix UI feedback items', 'Update changelog'],
          blockers: ['API documentation outdated'],
          status: 'pending',
          duration: 36,
          hasRecording: true
        },
        {
          id: '7',
          userName: 'Anna Martinez',
          userRole: 'QA Engineer',
          date: '2024-03-13',
          transcription: 'Automated the regression test suite for the checkout flow using Cypress. Found three critical bugs in the edge case handling. Today I am performing load testing on the new microservices. Blocked by the test data sync issue.',
          actionItems: ['Complete load testing', 'File bug reports'],
          blockers: ['Test data sync failing'],
          status: 'escalated',
          duration: 55,
          hasRecording: true
        },
        {
          id: '8',
          userName: 'Robert Chen',
          userRole: 'Tech Lead',
          date: '2024-03-13',
          transcription: 'Reviewed pull requests and conducted architecture planning for the microservices migration. Yesterday we decided on the Kafka setup for event streaming. Today I am mentoring the junior developers on best practices. No blockers.',
          actionItems: ['Setup Kafka infrastructure', 'Schedule mentoring sessions'],
          blockers: [],
          status: 'completed',
          duration: 47,
          hasRecording: true
        },
        {
          id: '9',
          userName: 'Jennifer Park',
          userRole: 'UI/UX Designer',
          date: '2024-03-13',
          transcription: 'Completed the high-fidelity mockups for the mobile app redesign. Conducted usability testing with internal stakeholders. Today I am preparing the design system documentation and component library updates. Need access to the analytics dashboard.',
          actionItems: ['Update design system', 'Create component specs'],
          blockers: ['Need analytics dashboard access'],
          status: 'pending',
          duration: 42,
          hasRecording: true
        },
        {
          id: '10',
          userName: 'Michael Brown',
          userRole: 'Data Engineer',
          date: '2024-03-12',
          transcription: 'Optimized the ETL pipelines reducing processing time by 60 percent. Fixed the data quality issues in the customer insights dataset. Today I am implementing the real-time streaming pipeline using Apache Flink. Waiting for the data governance approval.',
          actionItems: ['Implement Flink pipeline', 'Data quality report'],
          blockers: ['Data governance approval pending'],
          status: 'escalated',
          duration: 50,
          hasRecording: true
        },
        {
          id: '11',
          userName: 'Sophia Lee',
          userRole: 'Security Engineer',
          date: '2024-03-12',
          transcription: 'Completed the security audit of the third-party dependencies. Patched two critical vulnerabilities in the authentication service. Today I am implementing the new SOC2 compliance requirements for audit logging. No blockers.',
          actionItems: ['Implement audit logging', 'Update security policies'],
          blockers: [],
          status: 'completed',
          duration: 44,
          hasRecording: true
        },
        {
          id: '12',
          userName: 'Daniel Garcia',
          userRole: 'Site Reliability Engineer',
          date: '2024-03-12',
          transcription: 'Reduced the P99 latency by 30 percent through query optimization and connection pooling. On-call rotation was quiet yesterday. Today I am updating the runbooks for the incident response procedures. Need the new pager duty license.',
          actionItems: ['Update runbooks', 'Optimize connection pools'],
          blockers: ['PagerDuty license renewal'],
          status: 'pending',
          duration: 39,
          hasRecording: true
        }
      ])
    }
    setTimeout(() => setLoading(false), 800)
  }, [])

  useEffect(() => {
    if (!loading && entries.length > 0) {
      localStorage.setItem('standupEntries', JSON.stringify(entries))
    }
  }, [entries, loading])

  const filteredEntries = entries.filter(entry => 
    entry.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.transcription.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.blockers.some(b => b.toLowerCase().includes(searchQuery.toLowerCase()))
  ).sort((a, b) => {
    if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime()
    if (sortBy === 'name') return a.userName.localeCompare(b.userName)
    if (sortBy === 'status') {
      const order = { escalated: 0, pending: 1, completed: 2 }
      return order[a.status] - order[b.status]
    }
    return 0
  })

  const totalEntries = entries.length
  const completedCount = entries.filter(e => e.status === 'completed').length
  const escalatedCount = entries.filter(e => e.status === 'escalated').length
  const completionRate = totalEntries > 0 ? Math.round((completedCount / totalEntries) * 100) : 0
  const totalBlockers = entries.reduce((acc, curr) => acc + curr.blockers.length, 0)
  const avgDuration = totalEntries > 0 
    ? Math.round(entries.reduce((acc, curr) => acc + curr.duration, 0) / totalEntries) 
    : 0

  const handleDelete = (id: string) => {
    setEntries(prev => prev.filter(e => e.id !== id))
    setToast({ message: 'Standup entry deleted successfully', type: 'success' })
  }

  const handleRecordingComplete = (duration: number) => {
    setRecordingTime(duration)
  }

  const handleTranscriptionReady = (text: string) => {
    setNewTranscription(text)
    setToast({ message: 'Recording transcribed successfully', type: 'success' })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!userName.trim()) {
      setUserNameError('Name is required')
      return
    }
    if (!newTranscription.trim()) {
      setToast({ message: 'Please record your update first', type: 'error' })
      return
    }

    setIsAnalyzing(true)
    setUserNameError('')

    try {
      const systemPrompt = `You are an AI assistant that analyzes daily standup updates. Extract action items and identify blockers. Return ONLY a JSON object in this format: {"actionItems": ["item1", "item2"], "blockers": ["blocker1"]}. If no blockers, return empty array for blockers.`
      
      const result = await askAI(`Analyze this standup update: "${newTranscription}"`, systemPrompt)
      
      let actionItems: string[] = []
      let blockers: string[] = []
      
      try {
        const parsed = JSON.parse(result)
        actionItems = parsed.actionItems || []
        blockers = parsed.blockers || []
      } catch {
        const lines = newTranscription.split('.')
        actionItems = lines.filter(l => l.toLowerCase().includes('today') || l.toLowerCase().includes('plan'))
          .map(l => l.trim()).filter(l => l.length > 10)
        blockers = lines.filter(l => l.toLowerCase().includes('block') || l.toLowerCase().includes('waiting'))
          .map(l => l.trim()).filter(l => l.length > 5)
      }

      const newEntry: StandupEntry = {
        id: Date.now().toString(),
        userName: userName.trim(),
        userRole: userRole.trim() || 'Team Member',
        date: new Date().toISOString().split('T')[0],
        transcription: newTranscription,
        actionItems: actionItems.length > 0 ? actionItems : ['Review update'],
        blockers,
        status: blockers.length > 0 ? 'escalated' : 'completed',
        duration: recordingTime || 30,
        hasRecording: true
      }

      setEntries(prev => [newEntry, ...prev])
      setShowSubmitForm(false)
      setNewTranscription('')
      setUserName('')
      setUserRole('')
      setRecordingTime(0)
      setToast({ message: 'Standup submitted and analyzed', type: 'success' })
    } catch (error) {
      setToast({ message: 'Failed to analyze update', type: 'error' })
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleExport = () => {
    const data = JSON.stringify(entries, null, 2)
    navigator.clipboard.writeText(data)
    setToast({ message: 'Data exported to clipboard', type: 'success' })
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    setToast({ message: `Dark mode ${!darkMode ? 'enabled' : 'disabled'}`, type: 'success' })
  }

  return (
    <div className="min-h-screen bg-bg-base">
      <nav className="sticky top-0 z-40 h-12 bg-bg-raised border-b border-border-default flex items-center px-4 justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-accent" />
          <span className="font-bold text-sm tracking-tight">StandupSync</span>
        </div>
        
        <div className="flex items-center gap-1">
          {[
            { id: 'home', label: 'Home', icon: Mic },
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'settings', label: 'Settings', icon: Settings }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150',
                activeTab === tab.id 
                  ? 'bg-accent/10 text-accent' 
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
              )}
            >
              <tab.icon size={14} />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="w-20" />
      </nav>

      <main className="max-w-[1200px] mx-auto p-4">
        {activeTab === 'home' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-lg font-bold text-text-primary mb-1">Daily Standups</h1>
                <p className="text-xs text-text-secondary">Async voice updates from your distributed team</p>
              </div>
              <button
                onClick={() => setShowSubmitForm(!showSubmitForm)}
                className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-bg-base font-semibold text-xs px-3 py-1.5 rounded-md transition-all duration-150 active:scale-95"
              >
                <Plus size={14} />
                Record Update
              </button>
            </div>

            {showSubmitForm && (
              <div className="bg-bg-raised border border-border-default rounded-lg p-4 animate-slide-up">
                <h2 className="text-sm font-semibold mb-4 text-text-primary">Record Your Standup</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-text-secondary mb-1.5">
                        Your Name <span className="text-color-error">*</span>
                      </label>
                      <input
                        type="text"
                        value={userName}
                        onChange={(e) => {
                          setUserName(e.target.value)
                          if (e.target.value.trim()) setUserNameError('')
                        }}
                        placeholder="e.g., Sarah Chen"
                        className={cn(
                          'w-full h-8 px-2.5 bg-bg-base border rounded-md text-xs text-text-primary placeholder:text-text-tertiary focus:outline-none transition-all duration-150',
                          userNameError 
                            ? 'border-color-error focus:ring-2 focus:ring-color-error/20' 
                            : 'border-border-default focus:border-accent focus:ring-2 focus:ring-accent/20'
                        )}
                      />
                      {userNameError && (
                        <p className="mt-1 text-xs text-color-error">{userNameError}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-text-secondary mb-1.5">
                        Role
                      </label>
                      <input
                        type="text"
                        value={userRole}
                        onChange={(e) => setUserRole(e.target.value)}
                        placeholder="e.g., Senior Engineer"
                        className="w-full h-8 px-2.5 bg-bg-base border border-border-default rounded-md text-xs text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-150"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col items-center py-6 bg-bg-base rounded-lg border border-dashed border-border-default">
                    <RecordingButton
                      onRecordingComplete={handleRecordingComplete}
                      onTranscriptionReady={handleTranscriptionReady}
                      isAnalyzing={isAnalyzing}
                    />
                  </div>

                  {newTranscription && (
                    <div className="bg-bg-base rounded-lg p-3 border border-border-default">
                      <label className="block text-xs font-medium text-text-secondary mb-1.5">
                        Transcription Preview
                      </label>
                      <p className="text-xs text-text-primary leading-relaxed">{newTranscription}</p>
                    </div>
                  )}

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowSubmitForm(false)}
                      className="px-3 py-1.5 text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isAnalyzing || !newTranscription}
                      className="px-3 py-1.5 bg-accent hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed text-bg-base font-semibold text-xs rounded-md transition-all duration-150 active:scale-95"
                    >
                      {isAnalyzing ? 'Analyzing...' : 'Submit Standup'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-tertiary" />
                <input
                  type="text"
                  placeholder="Search by name or content..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-8 pl-8 pr-3 bg-bg-raised border border-border-default rounded-md text-xs text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-150"
                />
              </div>
              
              <div className="flex items-center gap-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-8 px-2 bg-bg-raised border border-border-default rounded-md text-xs text-text-primary focus:outline-none focus:border-accent cursor-pointer"
                >
                  <option value="date">Sort by Date</option>
                  <option value="name">Sort by Name</option>
                  <option value="status">Sort by Status</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : filteredEntries.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 bg-bg-raised border border-border-default rounded-lg">
                <div className="w-12 h-12 rounded-full bg-bg-base flex items-center justify-center mb-3">
                  <Mic className="w-6 h-6 text-text-tertiary" />
                </div>
                <h3 className="text-sm font-semibold text-text-primary mb-1">No standups yet</h3>
                <p className="text-xs text-text-secondary mb-4">Be the first to share your update</p>
                <button
                  onClick={() => setShowSubmitForm(true)}
                  className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-bg-base font-semibold text-xs px-3 py-1.5 rounded-md transition-all duration-150"
                >
                  <Plus size={14} />
                  Add your first standup
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredEntries.map((entry) => (
                  <StandupCard
                    key={entry.id}
                    {...entry}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fade-in">
            <div className="mb-6">
              <h1 className="text-lg font-bold text-text-primary mb-1">Team Dashboard</h1>
              <p className="text-xs text-text-secondary">Overview of standup activity and blockers</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-bg-raised border border-border-default rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-text-secondary font-medium">Total Entries</span>
                  <Users size={14} className="text-accent" />
                </div>
                <div className="text-2xl font-bold text-text-primary">{totalEntries}</div>
                <div className="text-xs text-text-tertiary mt-1">All time updates</div>
              </div>

              <div className="bg-bg-raised border border-border-default rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-text-secondary font-medium">Completion Rate</span>
                  <CheckCircle size={14} className="text-color-success" />
                </div>
                <div className="text-2xl font-bold text-text-primary">{completionRate}%</div>
                <div className="text-xs text-text-tertiary mt-1">{completedCount} completed</div>
              </div>

              <div className="bg-bg-raised border border-border-default rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-text-secondary font-medium">Active Blockers</span>
                  <AlertTriangle size={14} className="text-color-error" />
                </div>
                <div className="text-2xl font-bold text-color-error">{totalBlockers}</div>
                <div className="text-xs text-text-tertiary mt-1">{escalatedCount} escalated</div>
              </div>

              <div className="bg-bg-raised border border-border-default rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-text-secondary font-medium">Avg Duration</span>
                  <Clock size={14} className="text-color-warning" />
                </div>
                <div className="text-2xl font-bold text-text-primary">{avgDuration}s</div>
                <div className="text-xs text-text-tertiary mt-1">Per update</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="bg-bg-raised border border-border-default rounded-lg p-4">
                <h3 className="text-sm font-semibold text-text-primary mb-4">Status Breakdown</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Completed', count: completedCount, color: 'bg-color-success', total: totalEntries },
                    { label: 'Escalated', count: escalatedCount, color: 'bg-color-error', total: totalEntries },
                    { label: 'Pending', count: entries.filter(e => e.status === 'pending').length, color: 'bg-color-warning', total: totalEntries }
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className="w-20 text-xs text-text-secondary">{item.label}</div>
                      <div className="flex-1 h-2 bg-bg-base rounded-full overflow-hidden">
                        <div 
                          className={cn('h-full rounded-full', item.color)}
                          style={{ width: item.total > 0 ? `${(item.count / item.total) * 100}%` : '0%' }}
                        />
                      </div>
                      <div className="w-8 text-xs text-text-primary text-right">{item.count}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-bg-raised border border-border-default rounded-lg p-4">
                <h3 className="text-sm font-semibold text-text-primary mb-4">Recent Activity</h3>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {entries.slice(0, 5).map((entry) => (
                    <div key={entry.id} className="flex items-center justify-between py-2 border-b border-border-default last:border-0">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-accent text-xs font-bold">
                          {entry.userName[0]}
                        </div>
                        <div>
                          <div className="text-xs text-text-primary">{entry.userName}</div>
                          <div className="text-[10px] text-text-tertiary">{entry.date}</div>
                        </div>
                      </div>
                      <span className={cn(
                        'text-[10px] px-1.5 py-0.5 rounded-full',
                        entry.status === 'completed' && 'bg-color-success/10 text-color-success',
                        entry.status === 'escalated' && 'bg-color-error/10 text-color-error',
                        entry.status === 'pending' && 'bg-color-warning/10 text-color-warning'
                      )}>
                        {entry.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl animate-fade-in">
            <div className="mb-6">
              <h1 className="text-lg font-bold text-text-primary mb-1">Settings</h1>
              <p className="text-xs text-text-secondary">Manage your preferences and data</p>
            </div>

            <div className="space-y-4">
              <div className="bg-bg-raised border border-border-default rounded-lg p-4">
                <h3 className="text-sm font-semibold text-text-primary mb-4">Appearance</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-text-primary font-medium">Dark Mode</div>
                    <div className="text-xs text-text-tertiary">Use dark theme throughout the app</div>
                  </div>
                  <button
                    onClick={toggleDarkMode}
                    className={cn(
                      'w-11 h-6 rounded-full transition-colors duration-150 relative',
                      darkMode ? 'bg-accent' : 'bg-bg-hover'
                    )}
                  >
                    <div className={cn(
                      'absolute top-1 w-4 h-4 rounded-full bg-white transition-transform duration-150',
                      darkMode ? 'left-6' : 'left-1'
                    )} />
                  </button>
                </div>
              </div>

              <div className="bg-bg-raised border border-border-default rounded-lg p-4">
                <h3 className="text-sm font-semibold text-text-primary mb-4">Profile</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-text-secondary mb-1.5">
                      Display Name
                    </label>
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="e.g., Alex Johnson"
                      className="w-full h-8 px-2.5 bg-bg-base border border-border-default rounded-md text-xs text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-150"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-bg-raised border border-border-default rounded-lg p-4">
                <h3 className="text-sm font-semibold text-text-primary mb-4">Data Management</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-text-primary font-medium">Export Data</div>
                    <div className="text-xs text-text-tertiary">Copy all standup data to clipboard</div>
                  </div>
                  <button
                    onClick={handleExport}
                    className="flex items-center gap-2 px-3 py-1.5 border border-border-default hover:border-accent text-text-primary text-xs rounded-md transition-all duration-150 active:scale-95"
                  >
                    <Download size={14} />
                    Export JSON
                  </button>
                </div>
              </div>

              <div className="bg-bg-raised border border-border-default rounded-lg p-4">
                <h3 className="text-sm font-semibold text-text-primary mb-2">About</h3>
                <p className="text-xs text-text-secondary">
                  StandupSync v1.0.0 - Async daily standup tool for distributed teams.
                  Built with Next.js and Tailwind CSS.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  )
}