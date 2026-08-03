import { useEffect, useState } from 'react'

import { profile as defaultProfile, siteAssets as defaultAssets } from '@/lib/siteContent'
import { supabase, supabaseConfigured } from '@/lib/supabase'

export function useSiteSettings() {
  const [assets, setAssets] = useState(defaultAssets)
  const [profile, setProfile] = useState(defaultProfile)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    const loadSettings = async () => {
      if (!supabaseConfigured || !supabase) {
        setLoading(false)
        return
      }

      const { data, error } = await supabase.from('site_settings').select('*')
      if (error || !data || cancelled) {
        setLoading(false)
        return
      }

      const dbAssets = data.find((item) => item.key === 'site_assets')?.value
      const dbProfile = data.find((item) => item.key === 'profile')?.value

      if (dbAssets) {
        setAssets((prev) => ({ ...prev, ...dbAssets }))
      }
      if (dbProfile) {
        setProfile((prev) => ({ ...prev, ...dbProfile }))
      }
      setLoading(false)
    }

    void loadSettings()
    return () => {
      cancelled = true
    }
  }, [])

  return { assets, profile, loading }
}
