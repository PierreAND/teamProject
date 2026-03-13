import factory from '@adonisjs/lucid/factories'
import Hike from '#models/hike'

export const HikeFactory = factory
  .define(Hike, async ({ faker }, param?: number) => {
    return {
      title: faker.lorem.words(3),
      description: faker.lorem.paragraph(),
      path: JSON.stringify(faker.lorem.words(3)),
      localisation: faker.address.city(),
      distance: 345,
      elevation: 1150,
      user_id: param || 1,
    }
  })
  .build()
