// Base44 backend function specification / starter pseudocode.
export async function joinGroup({ code, user, db }) {
  if (!user) throw new Error('Authentication required.')
  const group = await db.groups.findByCode(code?.trim().toUpperCase())
  if (!group) throw new Error('Invalid group code.')
  await db.memberships.add({ groupId: group.id, userId: user.id })
  return { groupId: group.id, groupName: group.name }
}
