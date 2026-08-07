import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { useNoteStore } from '@/store/noteStore'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Markdown } from '@/components/markdown'
import type { Note, NoteCategory } from '@/lib/types'

const categories: NoteCategory[] = ['Apartment', 'University', 'Tutor', 'Checklist', 'Other']

export default function NotesPage() {
  const { notes, upsert, remove } = useNoteStore()
  const [category, setCategory] = useState<NoteCategory>('Other')
  const [content, setContent] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)

  const save = () => {
    if (!content.trim()) return
    if (editingId) {
      upsert({ id: editingId, category, content: content.trim(), updatedAt: new Date().toISOString() })
      setEditingId(null)
    } else {
      upsert({ id: `n-${Date.now()}`, category, content: content.trim(), updatedAt: new Date().toISOString() })
    }
    setContent('')
    setCategory('Other')
  }

  const startEdit = (note: Note) => {
    setEditingId(note.id)
    setCategory(note.category)
    setContent(note.content)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Catatan</h1>
        <p className="text-sm text-muted-foreground">Catatan bebas dengan kategori. Mendukung format markdown.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{editingId ? 'Edit Catatan' : 'Catatan Baru'}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as NoteCategory)}
              className="h-9 w-40 rounded-md border border-input bg-transparent px-3 text-sm"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            className="w-full rounded-md border border-input bg-transparent p-3 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            placeholder="Tulis catatan... (# judul, **tebal**, *miring*)"
          />
          <div className="flex gap-2">
            <Button onClick={save}>{editingId ? 'Simpan' : 'Tambah'}</Button>
            {editingId && (
              <Button variant="outline" onClick={() => { setEditingId(null); setContent(''); }}>
                Batal
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {categories.map((cat) => {
        const catNotes = notes.filter((n) => n.category === cat)
        if (catNotes.length === 0) return null
        return (
          <div key={cat}>
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">{cat}</h2>
            <div className="space-y-3">
              {catNotes.map((note) => (
                <Card key={note.id}>
                  <CardContent className="p-4">
                    <div className="mb-1 flex items-start justify-between">
                      <span className="text-xs text-muted-foreground">
                        {new Date(note.updatedAt).toLocaleString('id-ID')}
                      </span>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" onClick={() => startEdit(note)}>Edit</Button>
                        <Button variant="ghost" size="icon" onClick={() => remove(note.id)} aria-label="Hapus">
                          <Trash2 className="h-4 w-4 text-critical" />
                        </Button>
                      </div>
                    </div>
                    <Markdown content={note.content} />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )
      })}

      {notes.length === 0 && (
        <p className="py-6 text-center text-sm text-muted-foreground">Belum ada catatan.</p>
      )}
    </div>
  )
}
