import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// Les détails du retour de noce ne sont jamais inclus dans le HTML ni le bundle JS de /mariage :
// ils ne sont renvoyés qu'aux invités dont le token autorise le retour de noce.
const RETOUR_NOCE = {
  heure: '12h00',
  titre: 'Retour de noce',
  description: 'Dimanche 20 juin — Manoir de Kerleguer, Lieu dit Kerleguer, 29200 Brest',
}

export async function POST(req: NextRequest) {
  const { token } = await req.json().catch(() => ({}))

  if (typeof token !== 'string' || !token) {
    return NextResponse.json({ retourNoce: null })
  }

  const invite = await prisma.invite.findUnique({
    where: { token },
    select: { retourNoceAutorise: true },
  })

  return NextResponse.json({ retourNoce: invite?.retourNoceAutorise ? RETOUR_NOCE : null })
}
