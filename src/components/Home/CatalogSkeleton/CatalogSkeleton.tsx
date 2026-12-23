import Card from '@mui/material/Card'
import Skeleton from '@mui/material/Skeleton'
import { gridClassName } from '../Grid/gridClassName'

const CARDS = 9

export default function CatalogSkeleton() {
  return (
    <div role='status' aria-label='Loading games'>
      <Skeleton variant='rounded' width={220} height={36} className='mb-6' />
      <div className={gridClassName}>
        {Array.from({ length: CARDS }, (_, index) => (
          <Card key={index}>
            <Skeleton variant='rectangular' height='auto' className='aspect-video' />
            <div className='p-4'>
              <Skeleton width='70%' height={28} />
              <div className='mt-2 flex items-center justify-between'>
                <Skeleton width={72} height={34} />
                <Skeleton variant='rounded' width={72} height={34} sx={{ borderRadius: 999 }} />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
