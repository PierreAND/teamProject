export class HikeEntity {
  id!: number
  title!: string
  description!: string
  path!: JSON
  localisation!: string
  distance!: number
  elevation!: number
  user_id!: number

  constructor(hike: Partial<HikeEntity>) {
    Object.assign(this, hike)
  }
}
