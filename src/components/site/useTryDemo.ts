import { useNavigate } from '@tanstack/react-router'
import { useDemo } from '@/lib/demo-store'

/** Starts (or resumes) the demo session and opens the dashboard. */
export function useTryDemo() {
  const navigate = useNavigate()
  const { session, startDemo } = useDemo()
  return () => {
    if (!session) startDemo()
    void navigate({ to: '/app' })
  }
}
