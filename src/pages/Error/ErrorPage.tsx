import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

export default function ErrorPage() {
  const error = useRouteError()

  return (
    <div role='alert' className='h-[90vh] flex flex-col justify-center items-center text-center text-2xl'>
      <h1>Oops!</h1>
      <p>{isRouteErrorResponse(error) ? error.statusText : 'Sorry, an unexpected error has occurred.'}</p>
      <Link to='/' className='mt-3 font-semibold underline'>
        Back to the catalog
      </Link>
    </div>
  )
}
