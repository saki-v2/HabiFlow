const base = `http://localhost:${process.env.PORT || 5000}/api`

const call = async (path, method = "GET", body, token) => {
  const res = await fetch(base + path, {
    method,
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
    body: body && JSON.stringify(body)
  })
  return { status: res.status, data: await res.json().catch(() => ({})) }
}

const today = new Date().toLocaleDateString("en-CA")
const email = `user${Date.now()}@habiflow.test`
const password = "password123"
const results = []

const test = async (name, steps) => {
  try {
    const failed = (await steps()).filter(([, ok]) => !ok).map(([label]) => label)
    results.push([name, failed.length === 0, failed.join(", ")])
  } catch (error) {
    results.push([name, false, error.message])
  }
}

let token = ""
let adminToken = ""
let userId = ""

await test("1. Registration", async () => {
  const good = await call("/signup", "POST", { name: "Test User", email, password })
  token = good.data.token
  const short = await call("/signup", "POST", { name: "Test User", email: "x" + email, password: "123" })
  const duplicate = await call("/signup", "POST", { name: "Test User", email, password })
  return [["valid details accepted", good.status === 200 && !!token], ["new account is a normal user", good.data.role === "user"], ["short password rejected", short.status === 400], ["duplicate email rejected", duplicate.status === 400]]
})

await test("2. Login", async () => {
  const good = await call("/login", "POST", { email, password })
  const bad = await call("/login", "POST", { email, password: "wrongpassword" })
  return [["right credentials accepted", good.status === 200 && !!good.data.token], ["wrong password rejected", bad.status === 400]]
})

await test("3. Habit management", async () => {
  const created = await call("/habits", "POST", { title: "Read", days: [0, 1, 2, 3, 4, 5, 6] }, token)
  const id = created.data._id
  const done = await call("/habits/" + id, "PUT", { dates: [today] }, token)
  const list = await call("/habits", "GET", undefined, token)
  await call("/habits/" + id, "DELETE", undefined, token)
  const after = await call("/habits", "GET", undefined, token)
  return [["habit created", created.status === 200 && !!id], ["habit marked done", done.data.dates?.includes(today)], ["habit listed", list.data.some(h => h._id === id)], ["habit deleted", !after.data.some(h => h._id === id)]]
})

await test("4. Task management", async () => {
  const created = await call("/tasks", "POST", { title: "Finish report", due: today }, token)
  const id = created.data._id
  const done = await call("/tasks/" + id, "PUT", { done: true }, token)
  const list = await call("/tasks", "GET", undefined, token)
  await call("/tasks/" + id, "DELETE", undefined, token)
  const after = await call("/tasks", "GET", undefined, token)
  return [["task created", created.status === 200 && !!id], ["task completed", done.data.done === true], ["task listed", list.data.some(t => t._id === id)], ["task deleted", !after.data.some(t => t._id === id)]]
})

await test("5. Reminders and settings", async () => {
  await call("/me", "PUT", { name: "Test User", timezone: "Africa/Nairobi", reminderTime: "00:00", inApp: true }, token)
  const me = await call("/me", "GET", undefined, token)
  const habit = await call("/habits", "POST", { title: "Journal", days: [0, 1, 2, 3, 4, 5, 6] }, token)
  const reminders = await call("/reminders", "GET", undefined, token)
  await call("/reminders/read", "PUT", undefined, token)
  const read = await call("/reminders", "GET", undefined, token)
  await call("/habits/" + habit.data._id, "DELETE", undefined, token)
  return [["settings saved", me.data.reminderTime === "00:00"], ["reminder created for a habit due today", reminders.data.some(r => r.title === "Habit reminder")], ["reminders marked as read", read.data.every(r => r.read)]]
})

await test("6. Administration and access control", async () => {
  const anonymous = await call("/admin")
  const normal = await call("/admin", "GET", undefined, token)
  const admin = await call("/login", "POST", { email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD })
  adminToken = admin.data.token
  const panel = await call("/admin", "GET", undefined, adminToken)
  userId = panel.data.users?.find(u => u.email === email)?._id
  await call("/admin/users/" + userId, "PUT", { suspended: true }, adminToken)
  const blocked = await call("/login", "POST", { email, password })
  await call("/admin/users/" + userId, "DELETE", undefined, adminToken)
  return [["no token is rejected", anonymous.status === 401], ["normal user is refused", normal.status === 403], ["admin can open the panel", panel.status === 200 && Array.isArray(panel.data.users)], ["suspended user cannot log in", blocked.status === 403]]
})

results.forEach(([name, ok, why]) => console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok ? "" : " (" + why + ")"}`))
console.log(`\n${results.filter(r => r[1]).length} of ${results.length} tests passed`)
process.exit(results.every(r => r[1]) ? 0 : 1)
