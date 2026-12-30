// Base44 backend function specification / starter pseudocode.
export async function createGroup({ name, user }) {
  if (!user || !['teacher', 'admin'].includes(user.role)) {
    throw new Error('Only teachers or admins can create groups.')
  }
  if (!name?.trim()) throw new Error('Group name is required.')
  const code = crypto.randomUUID().replaceAll('-', '').slice(0, 6).toUpperCase()
  // TODO: persist group using the Base44 server SDK and ensure code uniqueness.
  return { name: name.trim(), code, createdBy: user.id }
}
