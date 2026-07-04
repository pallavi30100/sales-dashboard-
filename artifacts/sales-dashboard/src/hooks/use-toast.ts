// Simple use-toast mock to fix build errors if missing
import { useState } from "react"

export function useToast() {
  const [toasts, setToasts] = useState<any[]>([])
  
  return {
    toasts,
    toast: (t: any) => setToasts(prev => [...prev, { ...t, id: Date.now() }]),
    dismiss: (id: string) => setToasts(prev => prev.filter(t => t.id !== id))
  }
}
