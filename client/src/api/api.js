// link to your server, change it to your Render link when you deploy
const base = "http://localhost:5000"

// sends a request to the server and returns its answer
export const api = async (path, method = "GET", body) => {
  const res = await fetch(base + "/api" + path, {
    method,
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + localStorage.getItem("token") },
    body: body && JSON.stringify(body)
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error)
  return data
}

// a date written as YYYY-MM-DD
export const dayKey = d => d.toLocaleDateString("en-CA")

// today's date
export const today = () => dayKey(new Date())

// true if the habit is planned for today
export const dueToday = habit => habit.days.includes(new Date().getDay())

// counts the days in a row up to today
export const streak = dates => {
  let count = 0
  const d = new Date()
  while (dates.includes(dayKey(d))) {
    count++
    d.setDate(d.getDate() - 1)
  }
  return count
}
