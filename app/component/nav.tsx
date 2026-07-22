

import Link from 'next/link'
function Nav() {
  return (
   <div>
    <nav  className='flex items-center justify-between bg-white/50  drop-shadow-amber-50 fixed backdrop-blur-2xl py-4 px-8.5 w-full rounded-full mt-3'>
      <h1 className='font-bold text-xl'>NeXt-RoUtEs</h1>
    <div className='flex gap-3 justify-center items-center font-semibold'>
      <Link className='text-xl' href="/About">About</Link>
      <Link className='text-xl' href="/Contact">Contact</Link>
       <Link className='text-xl' href="/products">Products</Link>
       <Link className='text-xl' href="/Articles">Articles</Link>
        <Link className='text-xl' href="/docs">Docs</Link>
    
      </div>
      </nav>
   </div>
  )
}

export default Nav