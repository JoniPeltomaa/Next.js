import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

function Homescreen() {
  return (
    <div className='p-5 flex flex-col gap-6 w-max'>
      <h1>Homescreen</h1>
      <Input placeholder=' Type something...'/>
      <Button>Click Me</Button>
    </div>
  )
}

export default Homescreen