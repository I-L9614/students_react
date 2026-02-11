import './StateBar.css'
import Statecard from './Statecard'
import { studentsNumber,honorStudents,studentsOnline, avg } from '../utils/dataFunction'
import React from 'react'
import students from './data'

function StateBar() {
  return (
    <div className='state-bar'>
        <Statecard number= {studentsNumber(students)} text="TOTAL STUDENTS"  />
        <Statecard number= {studentsOnline(students).length} text="ONLINE NOW"  />
        <Statecard number= {honorStudents(students).length} text="HONOR ROLL"  />
        <Statecard number= {avg(students)} text="AVG. GRADE" roll="avg" />
    </div>
  )
}

export default StateBar