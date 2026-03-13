export class UserEntity {
  id?: number
  firstName!: string
  lastName!: string
  email!: string
  pseudo: string = ''
  city: string = ''
  password?: string

  constructor(user: Partial<UserEntity>) {
    Object.assign(this, user)
  }
}
