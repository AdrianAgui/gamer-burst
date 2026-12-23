import CircularProgress from '@mui/material/CircularProgress'

export default function Loader() {
  return (
    <div className='grid place-content-center py-16'>
      <CircularProgress aria-label='Loading' />
    </div>
  )
}
