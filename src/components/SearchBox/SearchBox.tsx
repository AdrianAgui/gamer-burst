import SearchIcon from '@mui/icons-material/Search'
import InputBase from '@mui/material/InputBase'
import { ChangeEvent, useEffect, useRef } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router'

const DEBOUNCE_MS = 500
const MIN_LENGTH = 3

/** The query lives in the URL, so a search can be shared and works from any page. */
export default function SearchBox() {
  const navigate = useNavigate()
  const { key, pathname } = useLocation()
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''

  const inputRef = useRef<HTMLInputElement>(null)
  const timer = useRef<number>(undefined)

  useEffect(() => {
    const input = inputRef.current
    if (input && document.activeElement !== input) input.value = query
  }, [query])

  // Leaving the page cancels a search that is still waiting.
  useEffect(() => () => window.clearTimeout(timer.current), [key])

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.trim()
    window.clearTimeout(timer.current)
    if (value === query || (value && value.length < MIN_LENGTH)) return

    timer.current = window.setTimeout(() => {
      const search = value ? `?${new URLSearchParams({ q: value })}` : ''
      navigate({ pathname: '/', search }, { replace: pathname === '/' })
    }, DEBOUNCE_MS)
  }

  return (
    <div
      role='search'
      className='flex h-10 w-full max-w-md min-w-0 items-center rounded-full bg-white/15 px-4 transition-colors focus-within:bg-white/25 focus-within:ring-2 focus-within:ring-white/70 hover:bg-white/20'
    >
      <SearchIcon fontSize='small' className='mr-2 shrink-0' />
      <InputBase
        type='search'
        inputRef={inputRef}
        defaultValue={query}
        onChange={handleChange}
        placeholder='Minecraft, Terraria...'
        slotProps={{
          input: { 'aria-label': 'Search games', className: 'placeholder:text-white! placeholder:opacity-75!' },
        }}
        className='w-full text-white'
      />
    </div>
  )
}
