import { Button, useToast } from '@arktikum/components-react'
import { useState } from 'react'

export function ToastExample() {
  const showToast = useToast()
  const [count, setCount] = useState(1)

  const handleClick = () => {
    setCount(count + 1)
    if (count % 2 === 0) {
      showToast(`${count}. The tasks can't be linked in a circle`, { variant: 'error', timeout: 8000 })
    } else {
      showToast(`${count}. The project is saved`)
    }
  }

  return <Button onClick={handleClick}>Toast</Button>
}
