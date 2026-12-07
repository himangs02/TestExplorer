'use client'

import { useState } from 'react'
import { SchoolMessageRole, normalizeMessageRole } from '@/lib/school-message'

interface SchoolMessageRoleSelectorProps {
  defaultRole?: string | null
  defaultCustomRole?: string | null
  onRoleChange?: (role: SchoolMessageRole, customRole: string) => void
}

const ROLE_OPTIONS: { value: SchoolMessageRole; label: string }[] = [
  { value: 'principal', label: 'Principal' },
  { value: 'director', label: 'Director' },
  { value: 'other', label: 'Other' },
]

export default function SchoolMessageRoleSelector({
  defaultRole,
  defaultCustomRole,
  onRoleChange,
}: SchoolMessageRoleSelectorProps) {
  const [role, setRole] = useState<SchoolMessageRole>(() => normalizeMessageRole(defaultRole))
  const [customRole, setCustomRole] = useState<string>(defaultCustomRole || '')

  const handleRoleSelect = (nextRole: SchoolMessageRole) => {
    setRole(nextRole)
    onRoleChange?.(nextRole, customRole)
  }

  const handleCustomRoleChange = (nextCustomRole: string) => {
    setCustomRole(nextCustomRole)
    onRoleChange?.(role, nextCustomRole)
  }

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-bold text-gray-500 mb-1.5">
          Message From (Role)
        </label>
        <input type="hidden" name="message_role" value={role} />
        <div className="grid grid-cols-3 gap-2">
          {ROLE_OPTIONS.map((option) => {
            const isSelected = role === option.value
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleRoleSelect(option.value)}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-black text-white border-black shadow-sm'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                }`}
              >
                {option.label}
              </button>
            )
          })}
        </div>
      </div>

      {role === 'other' && (
        <div>
          <label className="block text-xs font-bold text-gray-500 mb-1">
            Specify Role / Title
          </label>
          <input
            name="message_custom_role"
            type="text"
            value={customRole}
            onChange={(e) => handleCustomRoleChange(e.target.value)}
            placeholder="e.g. Teacher, Board Member, Trustee..."
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-black outline-none text-sm font-medium"
          />
        </div>
      )}
    </div>
  )
}
