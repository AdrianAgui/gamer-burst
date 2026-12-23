import CircularProgress from '@mui/material/CircularProgress'

export default function Loader() {
  return (
    <div className='grid place-content-center min-h-[60vh]'>
      <CircularProgress aria-label='Loading' />
    </div>
  )
}
