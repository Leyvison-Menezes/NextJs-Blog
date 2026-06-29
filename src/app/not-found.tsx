import Link from 'next/link'
 
export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col gap-2 items-center justify-center px-4">
      <h2 className='text-8xl font-bold text-white inline-block'>404: Not Found</h2>
      <p className='text-gray-200'>Esta página não foi encontrada ou não existe</p>
      <Link href="/" className='text-gray-200 hover:text-blue-200 transition-colors duration-200'>Return Home</Link>
    </div>
  )
}