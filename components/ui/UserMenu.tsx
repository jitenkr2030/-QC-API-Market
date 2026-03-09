'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { 
  UserCircleIcon,
  Cog6ToothIcon,
  CubeIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  ArrowRightOnRectangleIcon,
  ChevronDownIcon
} from '@heroicons/react/24/outline'
import { useAuth } from '@/contexts/AuthContext'
import { User } from '@/contexts/AuthContext'

interface UserMenuProps {
  user: User
  onMenuToggle: (open: boolean) => void
  isOpen: boolean
}

const menuItems = [
  { name: 'Dashboard', href: '/dashboard', icon: CubeIcon },
  { name: 'My APIs', href: '/my-apis', icon: Cog6ToothIcon },
  { name: 'Analytics', href: '/analytics', icon: ChartBarIcon },
  { name: 'Revenue', href: '/revenue', icon: CurrencyDollarIcon },
]

export function UserMenu({ user, onMenuToggle, isOpen }: UserMenuProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { logout } = useAuth()
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
        onMenuToggle(false)
      }
    }

    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [menuOpen, onMenuToggle])

  const handleToggle = () => {
    const newOpen = !menuOpen
    setMenuOpen(newOpen)
    onMenuToggle(newOpen)
  }

  const handleLogout = () => {
    logout()
    setMenuOpen(false)
    onMenuToggle(false)
  }

  const getRoleBadge = (role: User['role']) => {
    const badges = {
      researcher: 'bg-purple-500',
      developer: 'bg-blue-500',
      enterprise: 'bg-green-500',
      admin: 'bg-red-500'
    }
    return badges[role] || 'bg-gray-500'
  }

  const getRoleLabel = (role: User['role']) => {
    const labels = {
      researcher: 'Researcher',
      developer: 'Developer',
      enterprise: 'Enterprise',
      admin: 'Admin'
    }
    return labels[role] || role
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={handleToggle}
        className="flex items-center space-x-3 p-2 rounded-lg hover:bg-bg-surface-2 transition-colors duration-200"
      >
        <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
          <span className="text-sm font-medium text-white">
            {user.name.charAt(0).toUpperCase()}
          </span>
        </div>
        <div className="hidden md:block text-left">
          <p className="text-sm font-medium text-text-primary">{user.name}</p>
          <p className="text-xs text-text-secondary">{user.email}</p>
        </div>
        <ChevronDownIcon 
          className={`w-4 h-4 text-text-secondary transition-transform duration-200 ${
            menuOpen ? 'rotate-180' : ''
          }`} 
        />
      </button>

      {menuOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 glass rounded-lg border border-border-default shadow-lg z-50">
          {/* User info header */}
          <div className="p-4 border-b border-border-subtle">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-white">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-text-primary">{user.name}</p>
                <p className="text-xs text-text-secondary">{user.email}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className={`inline-block w-2 h-2 rounded-full ${getRoleBadge(user.role)}`} />
                  <span className="text-xs text-text-tertiary">{getRoleLabel(user.role)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Subscription info */}
          {user.subscription && (
            <div className="px-4 py-3 border-b border-border-subtle">
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-secondary">Subscription</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  user.subscription.plan === 'enterprise' 
                    ? 'bg-green-500 text-white'
                    : user.subscription.plan === 'pro'
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-600 text-white'
                }`}>
                  {user.subscription.plan.toUpperCase()}
                </span>
              </div>
            </div>
          )}

          {/* Menu items */}
          <div className="py-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-3 px-4 py-2 text-sm text-text-secondary hover:text-primary-500 hover:bg-primary-500 hover:bg-opacity-10 transition-colors duration-200"
                  onClick={() => {
                    setMenuOpen(false)
                    onMenuToggle(false)
                  }}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </div>

          {/* Settings and logout */}
          <div className="border-t border-border-subtle py-2">
            <Link
              href="/settings"
              className="flex items-center space-x-3 px-4 py-2 text-sm text-text-secondary hover:text-primary-500 hover:bg-primary-500 hover:bg-opacity-10 transition-colors duration-200"
              onClick={() => {
                setMenuOpen(false)
                onMenuToggle(false)
              }}
            >
              <Cog6ToothIcon className="w-4 h-4" />
              <span>Settings</span>
            </Link>
            
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500 hover:bg-opacity-10 transition-colors duration-200 w-full text-left"
            >
              <ArrowRightOnRectangleIcon className="w-4 h-4" />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}