export const API_CONFIG = {
  // baseUrl: '/api/',
 baseUrl: 'http://localhost:3333/',
  endpoints: {
    hikes: 'api/hike',
    users: 'api/user',
    sessions: 'api/session',
    likes: 'api/likes',
    comments: 'api/comment',
    auth: {
      login: 'auth/login',
      register: 'auth/register',
      logout: 'auth/logout',
      checkLogged: 'auth/checkLogged',
    }
  }
};
