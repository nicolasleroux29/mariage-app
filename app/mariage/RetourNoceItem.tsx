'use client'

import { useEffect, useState } from 'react'

type Item = { heure: string; titre: string; description: string }

// Affiché uniquement si l'invité (identifié par le token stocké lors de l'ouverture de son lien)
// est invité au retour de noce. Par défaut (pas de token, token inconnu, non invité) : rien.
export default function RetourNoceItem() {
  const [item, setItem] = useState<Item | null>(null)

  useEffect(() => {
    const token = localStorage.getItem('rsvp_token')
    if (!token) return

    fetch('/api/programme', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    })
      .then(res => (res.ok ? res.json() : null))
      .then(data => setItem(data?.retourNoce ?? null))
      .catch(() => {})
  }, [])

  if (!item) return null

  return (
    <li className="relative">
      <span className="absolute -left-[25px] w-4 h-4 rounded-full bg-[#D98287]/20 border-2 border-[#FDF5EA]" />
      <span className="text-xs font-medium text-[#D98287] uppercase tracking-widest">{item.heure}</span>
      <h3 className="text-base font-medium text-[#E6C771] mt-1">{item.titre}</h3>
      <p className="text-base text-[#D98287] mt-1 leading-relaxed">{item.description}</p>
    </li>
  )
}
