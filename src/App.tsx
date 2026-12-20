import { useEffect, useState } from 'react'
import NepaliDate from 'nepali-datetime'

import './App.css'

function App() {
  const [now, setNow] = useState(() => new NepaliDate())

  useEffect(() => {
    const timer = setInterval(() => setNow(new NepaliDate()), 1000)
    return () => clearInterval(timer)
  }, [])

  const enDate = now.formatEnglishDate('MMMM DD, YYYY')
  const npDate = now.formatNepali('MMMM DD, YYYY')
  const npHour = String(now.getHours() % 12 || 12).padStart(2, '0')
  const npMinute = now.format('mm')
  const npSecond = now.format('ss')
  const npAmPm = now.format('A')

  return (
    <>
      <div className="time-board">
        <div className="font-montserrat english-date">
          <span>{enDate}</span>
        </div>
        <div className="nepali-date font-mukta">
          <span>{npDate}</span>
        </div>
        <div className="nepali-time font-montserrat">
          <span className="nepali-time-sub nepali-hour">{npHour}</span>
          <span className="nepali-time-sub nepali-minute">{npMinute}</span>
          <span className="nepali-time-sub nepali-second">{npSecond}</span>
          <span className="nepali-am-pm">{npAmPm}</span>
        </div>
      </div>
      <div className="org-name font-montserrat">
        Powered by{' '}
        <a
          target="_blank"
          href="https://github.com/opensource-nepal/node-nepali-datetime"
        >
          node-nepali-datetime
        </a>
      </div>
    </>
  )
}

export default App
