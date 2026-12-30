// Enforce these rules on the server to prevent browser-side bypass.
export async function createHomework({ input, user, db }) {
  if (!user || user.role !== 'teacher') throw new Error('Teacher access required.')
  const membership = await db.memberships.findTeacher(user.id, input.groupId)
  if (!membership) throw new Error('You are not assigned to this class.')
  const workload = await db.workload.forDate(input.groupId, input.createdOn)
  if (workload.critical) throw new Error('High stress: new homework is blocked.')
  const dailyLimit = workload.heavyWorkActive || workload.examWeek ? 2 : 3
  if (workload.teacherSubmissions >= dailyLimit) throw new Error('Daily class limit reached.')
  // TODO: persist the assignment using the Base44 server SDK.
  return db.homework.create(input)
}
