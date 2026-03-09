'use client'

import { useAuth } from '@/contexts/AuthContext'
import { useQuantum } from '@/contexts/QuantumContext'
import { useState } from 'react'
import {
  ChartBarIcon,
  CurrencyDollarIcon,
  CubeIcon,
  UserGroupIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  PlayIcon,
  ClockIcon,
  BoltIcon,
  EyeIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const usageData = [
  { date: '2024-11-18', calls: 12450, revenue: 1245, latency: 156 },
  { date: '2024-11-19', calls: 13280, revenue: 1328, latency: 142 },
  { date: '2024-11-20', calls: 14890, revenue: 1489, latency: 138 },
  { date: '2024-11-21', calls: 15670, revenue: 1567, latency: 145 },
  { date: '2024-11-22', calls: 16920, revenue: 1692, latency: 133 },
  { date: '2024-11-23', calls: 17540, revenue: 1754, latency: 128 },
  { date: '2024-11-24', calls: 18230, revenue: 1823, latency: 125 }
]

const performanceData = [
  { metric: 'Speed', value: 92, target: 85 },
  { metric: 'Accuracy', value: 88, target: 90 },
  { metric: 'Uptime', value: 99.7, target: 99.5 },
  { metric: 'Latency', value: 95, target: 90 }
]

const frameworkData = [
  { name: 'Qiskit', value: 45, color: '#3b82f6' },
  { name: 'Cirq', value: 25, color: '#10b981' },
  { name: 'PennyLane', value: 20, color: '#f59e0b' },
  { name: 'Braket', value: 10, color: '#8b5cf6' }
]

function MetricCard({ title, value, change, icon: Icon, color = 'text-primary-500' }: any) {
  const isPositive = change >= 0
  
  return (
    <div className="metric-card">
      <div className="flex items-center justify-between mb-2">
        <div className={`w-10 h-10 rounded-lg bg-opacity-20 flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>
        <div className={`flex items-center space-x-1 text-xs font-medium ${
          isPositive ? 'text-quantum-speed' : 'text-red-400'
        }`}>
          {isPositive ? (
            <TrendingUpIcon className="w-3 h-3" />
          ) : (
            <TrendingDownIcon className="w-3 h-3" />
          )}
          <span>{Math.abs(change)}%</span>
        </div>
      </div>
      
      <div className="metric-value">{value}</div>
      <div className="metric-label">{title}</div>
    </div>
  )
}

function PerformanceChart() {
  return (
    <div className="metric-card">
      <h3 className="text-h4 text-text-primary mb-6">Performance Metrics</h3>
      <div className="space-y-4">
        {performanceData.map((item) => (
          <div key={item.metric} className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">{item.metric}</span>
            <div className="flex items-center space-x-3">
              <div className="w-32 bg-bg-surface-1 rounded-full h-2">
                <div 
                  className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${item.value}%` }}
                />
              </div>
              <span className="text-sm font-medium text-text-primary w-12">
                {item.value}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function QuickActions() {
  return (
    <div className="metric-card">
      <h3 className="text-h4 text-text-primary mb-6">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        <button className="flex items-center space-x-2 p-3 bg-bg-surface-1 rounded-lg hover:bg-primary-500 hover:bg-opacity-10 transition-colors duration-200">
          <CubeIcon className="w-4 h-4 text-primary-500" />
          <span className="text-sm text-text-primary">New API</span>
        </button>
        <button className="flex items-center space-x-2 p-3 bg-bg-surface-1 rounded-lg hover:bg-primary-500 hover:bg-opacity-10 transition-colors duration-200">
          <BoltIcon className="w-4 h-4 text-quantum-speed" />
          <span className="text-sm text-text-primary">Deploy</span>
        </button>
        <button className="flex items-center space-x-2 p-3 bg-bg-surface-1 rounded-lg hover:bg-primary-500 hover:bg-opacity-10 transition-colors duration-200">
          <ChartBarIcon className="w-4 h-4 text-quantum-accuracy" />
          <span className="text-sm text-text-primary">Analytics</span>
        </button>
        <button className="flex items-center space-x-2 p-3 bg-bg-surface-1 rounded-lg hover:bg-primary-500 hover:bg-opacity-10 transition-colors duration-200">
          <EyeIcon className="w-4 h-4 text-quantum-advantage" />
          <span className="text-sm text-text-primary">Monitor</span>
        </button>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const { user } = useAuth()
  const { analytics } = useQuantum()

  if (!analytics) {
    return (
      <div className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-text-secondary">Loading dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-h2 text-text-primary mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-body-lg text-text-secondary">
            Here's what's happening with your quantum APIs today
          </p>
        </div>

        {/* Metrics grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Revenue"
            value="$2,847"
            change={12.5}
            icon={CurrencyDollarIcon}
            color="text-quantum-speed"
          />
          <MetricCard
            title="API Calls"
            value="94.2K"
            change={8.3}
            icon={PlayIcon}
            color="text-primary-500"
          />
          <MetricCard
            title="Active APIs"
            value="12"
            change={0}
            icon={CubeIcon}
            color="text-quantum-accuracy"
          />
          <MetricCard
            title="Unique Users"
            value="1,847"
            change={15.2}
            icon={UserGroupIcon}
            color="text-quantum-advantage"
          />
        </div>

        {/* Charts section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Usage chart */}
          <div className="metric-card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-h4 text-text-primary">Usage & Revenue</h3>
              <select className="input-primary py-1 text-sm">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 90 days</option>
              </select>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis 
                  dataKey="date" 
                  stroke="#a1a1aa"
                  fontSize={12}
                  tickFormatter={(value) => new Date(value).getDate().toString()}
                />
                <YAxis stroke="#a1a1aa" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#141414', 
                    border: '1px solid #27272a',
                    borderRadius: '8px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="calls" 
                  stroke="#3b82f6" 
                  fill="url(#callsGradient)" 
                  strokeWidth={2}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#22c55e" 
                  fill="url(#revenueGradient)" 
                  strokeWidth={2}
                />
                <defs>
                  <linearGradient id="callsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Framework distribution */}
          <div className="metric-card">
            <h3 className="text-h4 text-text-primary mb-6">Framework Usage</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={frameworkData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {frameworkData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance and actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <PerformanceChart />
          <QuickActions />
          
          {/* Recent activity */}
          <div className="metric-card">
            <h3 className="text-h4 text-text-primary mb-6">Recent Activity</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-quantum-speed bg-opacity-20 rounded-full flex items-center justify-center">
                  <PlayIcon className="w-4 h-4 text-quantum-speed" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-text-primary">API called 1,247 times</p>
                  <p className="text-xs text-text-secondary">2 minutes ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-quantum-accuracy bg-opacity-20 rounded-full flex items-center justify-center">
                  <CurrencyDollarIcon className="w-4 h-4 text-quantum-accuracy" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-text-primary">Revenue increased by $124</p>
                  <p className="text-xs text-text-secondary">15 minutes ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary-500 bg-opacity-20 rounded-full flex items-center justify-center">
                  <CubeIcon className="w-4 h-4 text-primary-500" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-text-primary">New API deployed</p>
                  <p className="text-xs text-text-secondary">1 hour ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Top APIs */}
        <div className="metric-card">
          <h3 className="text-h4 text-text-primary mb-6">Your Top Performing APIs</h3>
          <div className="space-y-4">
            {analytics.topPerformers.map((api, index) => (
              <div key={api.id} className="flex items-center justify-between p-4 bg-bg-surface-1 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium text-white">{index + 1}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{api.name}</p>
                    <p className="text-xs text-text-secondary">ID: {api.id}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-text-primary">
                    {api.calls.toLocaleString()} calls
                  </p>
                  <p className="text-xs text-quantum-speed">
                    ${api.revenue.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}