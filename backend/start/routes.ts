
import { middleware } from "#start/kernel";
import { throttle } from "#start/limiter";
import router from '@adonisjs/core/services/router';
const LikesController = () => import('#controllers/likes_controller')
const AuthController = () => import('#controllers/auth_controller')
const UserController = () => import('#controllers/users_controller')
const HikeController = () => import('#controllers/hike_controller')
const CommentsController = () => import('#controllers/comments_controller')
const SessionController = () => import('#controllers/session_controller')
// for deploy again again again again

router.get('/', async ({response}) => {
 return response.redirect('https://documenter.getpostman.com/view/26995570/2sAYBPnv4h')
})
router.get('/csrf-token', async ({ request, response }) => {
  return response.json({ csrfToken: request.csrfToken })
})

router.get('checkLogged', [AuthController, 'checkLogged']).prefix('auth')


router
  .group(() => {
    router.post('login', [AuthController, 'login'])
    router.post('register', [AuthController, 'registerUser'])
    router.post('logout', [AuthController, 'logout'])
  })
  .prefix('auth')
  .use(throttle)

router
  .group(() => {
    router.get('profil', [UserController, 'show'])
    router.put('profil', [UserController, 'update'])
    router.delete('profil', [UserController, 'delete'])
  })
  .prefix('api/user')
  .use(middleware.auth())
  .use(throttle)

router
  .group(() => {
    router.post('add/:id', [LikesController, 'add'])
    router.post('remove/:id', [LikesController, 'remove'])
  })
  .prefix('api/like')
  .use(middleware.auth())
  .use(throttle)


router
  .group(() => {
    router.post('', [CommentsController, 'post']).use(middleware.auth())
    router.get(':id', [CommentsController, 'index'])
    router.delete(':id', [CommentsController, 'deleteComment']).use(middleware.auth())
  })
  .prefix('api/comment')
  .use(throttle)


// hike
router.group(() => {
  router.get('/', [HikeController, 'getAll'])
  router.get('/user', [HikeController, 'getByUser']).use(middleware.auth())
  router.get('/:id', [HikeController, 'getById'])
  router.post('/', [HikeController, 'create']).use(middleware.auth())
  router.put('/:id', [HikeController, 'update']).use(middleware.auth())
  router.delete('/:id', [HikeController, 'delete']).use(middleware.auth())
})
.prefix("api/hike")
  .use(throttle)

// session
router.group(() => {
  router.get('/', [SessionController, 'getAllByUserId'])
  router.get('/:sessionId', [SessionController, 'getById'])
  router.post('/', [SessionController, 'create'])
  router.delete('/:sessionId', [SessionController, 'delete'])
})
.prefix("api/session")
.use(middleware.auth())
  .use(throttle)
