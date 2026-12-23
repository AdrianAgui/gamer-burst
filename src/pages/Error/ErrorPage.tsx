import Button from '@mui/material/Button'
import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

export default function ErrorPage() {
  const error = useRouteError()

  return (
    <div role='alert' className='flex min-h-[60vh] flex-col items-center justify-center text-center'>
      <h1 className='text-5xl font-bold tracking-tight text-primary'>Oops!</h1>
      <p className='mt-4 text-lg text-muted'>
        {isRouteErrorResponse(error) ? error.statusText : 'Sorry, an unexpected error has occurred.'}
      </p>
      <Button component={Link} to='/' variant='contained' className='mt-8 rounded-full px-6'>
        Back to the catalog
      </Button>
    </div>
  )
}
