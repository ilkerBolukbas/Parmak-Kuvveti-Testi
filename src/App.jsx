import './styles.css'
import { useState, useEffect } from 'react'
import Thermometer from './components/Thermometer'
import Header from './components/Header'

export default function App() {
  const [timeCount, setTimeCount] = useState(0)
  const timeToDisplay = (timeCount / 100).toFixed(2)

  /*------ Eksik state'ler ----------------------------*/
  const [cursorInButton, setCursorInButton] = useState(false)
  const [buttonHeldDown, setButtonHeldDown] = useState(false)

  const buttonClass = !timeCount ? 'outsideButton' : undefined

  try {
    useEffect(() => {
      let interval
      if (cursorInButton && buttonHeldDown) {
        interval = setInterval(() => {
          setTimeCount((timeCount) => timeCount + 1)
        }, 10)
      }
      return () => {
        setTimeCount(0)
        if (buttonHeldDown && !cursorInButton) {
          setButtonHeldDown(false)
        }
        clearInterval(interval)
      }
    }, [cursorInButton, buttonHeldDown])
  } catch {
    console.log(
      `AHAHAHA, uygulamanız hacklendi. İki state'inizi ve dört event handler'ınızı sildim. Onları yakalayabilir misin, bulmaya çalış 😜`
    )
  }

  /*------ Olay handler'ları ----------------------------*/
  const handleMouseEnter = () => setCursorInButton(true)
  const handleMouseLeave = () => setCursorInButton(false)
  const handleMouseDown = () => setButtonHeldDown(true)
  const handleMouseUp = () => setButtonHeldDown(false)

  return (
    <div className='wrapper'>
      <Header time={+timeToDisplay} />
      <Thermometer time={+timeToDisplay} />
      <button
        className={buttonClass}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
      >
        Basılı Tut
      </button>
      <p className='time'>{timeToDisplay} saniye </p>
    </div>
  )
}
