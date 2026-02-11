export function studentsNumber(students) {
    return students.length
}

export function studentsOnline(students) {
    const online = students.filter(e => e.isOnline === true)
    return online
}

export function honorStudents(students) {
    const honord = students.filter(e => e.grade > 90)
    return honord
}

export function avg(students) {
    let sum = 0
    students.map(e => sum += e.grade)
    return `${sum / students.length}%`
}

