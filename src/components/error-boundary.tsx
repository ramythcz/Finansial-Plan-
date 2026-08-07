import { Component, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 p-6 text-center">
          <h2 className="text-xl font-bold">Terjadi kesalahan</h2>
          <p className="text-sm text-muted-foreground">
            Maaf, terjadi masalah saat menampilkan halaman ini.
          </p>
          <Button onClick={() => window.location.reload()}>Muat Ulang</Button>
        </div>
      )
    }
    return this.props.children
  }
}
