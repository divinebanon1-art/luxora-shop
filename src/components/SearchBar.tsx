import { Search } from 'lucide-react'
import { Input } from './ui/Input'

type SearchBarProps = {
  value: string
  onChange: (value: string) => void
}

export const SearchBar = ({ value, onChange }: SearchBarProps) => (
  <div className="relative w-full">
    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-black/35" />
    <Input
      className="pl-11"
      onChange={(event) => onChange(event.target.value)}
      placeholder="Rechercher un produit, une categorie, une matiere..."
      value={value}
    />
  </div>
)
