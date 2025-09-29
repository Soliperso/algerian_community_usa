import { makeSchema, objectType, queryType, mutationType, stringArg, nonNull } from 'nexus'
import { join } from 'path'

const User = objectType({
  name: 'User',
  definition(t) {
    t.nonNull.string('id')
    t.nonNull.string('email')
    t.string('fullName')
    t.string('avatarUrl')
    t.nonNull.string('membershipType')
    t.nonNull.string('createdAt')
    t.nonNull.string('updatedAt')
  },
})

const Event = objectType({
  name: 'Event',
  definition(t) {
    t.nonNull.string('id')
    t.nonNull.string('title')
    t.string('description')
    t.nonNull.string('date')
    t.string('location')
    t.nonNull.string('createdBy')
    t.int('maxAttendees')
    t.nonNull.string('createdAt')
    t.nonNull.string('updatedAt')
  },
})

const Query = queryType({
  definition(t) {
    t.list.field('events', {
      type: Event,
      resolve: async () => {
        // This will be implemented with Supabase queries
        return []
      },
    })

    t.list.field('users', {
      type: User,
      resolve: async () => {
        // This will be implemented with Supabase queries
        return []
      },
    })
  },
})

const Mutation = mutationType({
  definition(t) {
    t.field('createEvent', {
      type: Event,
      args: {
        title: nonNull(stringArg()),
        description: stringArg(),
        date: nonNull(stringArg()),
        location: stringArg(),
      },
      resolve: async (_, args) => {
        // This will be implemented with Supabase mutations
        return {
          id: '1',
          title: args.title,
          description: args.description,
          date: args.date,
          location: args.location,
          createdBy: 'user1',
          maxAttendees: null,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      },
    })
  },
})

export const schema = makeSchema({
  types: [User, Event, Query, Mutation],
  outputs: {
    schema: join(process.cwd(), 'src/graphql/generated/schema.graphql'),
    typegen: join(process.cwd(), 'src/graphql/generated/nexus.ts'),
  },
})