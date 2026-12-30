import { DEMO_RETURN_KEY } from '@km0lab/app'
import { useEffect, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'

/** Reads the flag set before a demo scan. The success screen stays untouched. */
const ReturnToDemo = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate()
  useEffect(() => {
    let back = false
    try {
      back = window.sessionStorage.getItem(DEMO_RETURN_KEY) === '1'
    } catch {
      back = false
    }
    if (!back) return
    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.removeItem(DEMO_RETURN_KEY)
      } catch {
        /* already gone */
      }
      navigate('/demo-qr', { replace: true })
    }, 1600)
    return () => window.clearTimeout(timer)
  }, [navigate])
  return <>{children}</>
}

export default ReturnToDemo
