




function NavBar() {
 

  return (
    <>
      <nav className='  w-1/5 h-full   border flex'>

        <ul className='flex  p-3.5 w-2xl gap-3 flex-col bg-blue-500'>
          <li className=' border rounded p-1.5 hover:bg-amber-50' >Dashboard</li>
          <li className=' border rounded p-1.5 hover:bg-amber-50 ' >Tables</li>
          <li className=' border rounded p-1.5 hover:bg-amber-50 '  >Bills</li>
          <li className=' border rounded p-1.5 hover:bg-amber-50 ' >Profile</li>
          <li className='border rounded p-1.5 hover:bg-amber-50 ' >login</li>
          <li className='border rounded p-1.5 hover:bg-amber-50 ' >Signup</li>
          <li className='border rounded p-1.5 hover:bg-amber-50 ' >Setting</li>
          
        </ul>

      </nav>
    </>
  )
}

export default NavBar
