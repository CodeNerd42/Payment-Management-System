export interface User {
  id: string
  name: string
  email: string
  role: string
}

interface UserState {
  users: User[]
  roles: string[]
}

const seedUsers: User[] = [
  { id: 'u1', name: 'Bhavin Turakhia', email: 'bhavin.turakhia@zeta.tech', role: 'Founder' },
  { id: 'u2', name: 'Vikas Garg', email: 'vikas.garg@zeta.tech', role: 'Graduate Engineer Trainee (GET)' },
  { id: 'u3', name: 'Priyanshu Mishra', email: 'priyanshu.mishra@zeta.tech', role: 'Software Engineer – Intern' },
  { id: 'u4', name: 'Dilip Malani', email: 'dilz3141@zeta.tech', role: 'Instructor' }
]

const generateId = (): string => `u${crypto.randomUUID()}`

export default {
  namespaced: true,
  state: (): UserState => ({
    users: [...seedUsers],
    roles: ['Founder','Manager','Instructor','Product Manager','UI/UX Designer'
            ,'Lead Designer','Business Finance Manager'
            ,'Data Engineers','Site Reliability Engineer'
            ,'SDE I','SDE II','SDE III', 'Operator'
            ,'Data Engineer','Security Engineer'
            ,'Software Engineer – Intern','Graduate Engineer Trainee (GET)'
            ,'Product Intern','HR-Intern','Backend Engineer (Java, Spring Boot, Microservices)'
            ,'Client','Vendor'
           ]
  }),
  getters: {
    allUsers: (state: UserState): User[] => state.users,
    userById: (state: UserState) => (id: string): User | undefined => state.users.find((user) => user.id === id),
    roles: (state: UserState): string[] => state.roles
  },
  mutations: {
    ADD_USER(state: UserState, payload: Omit<User, 'id'>): void {
      state.users.push({ ...payload, id: generateId() })
    },
    UPDATE_USER(state: UserState, payload: User): void {
      const index = state.users.findIndex((user) => user.id === payload.id)
      if (index !== -1) {
        state.users.splice(index, 1, { ...payload })
      }
    },
    DELETE_USER(state: UserState, userId: string): void {
      state.users = state.users.filter((user) => user.id !== userId)
    }
  },
  actions: {
    createUser({ commit }: any, payload: Omit<User, 'id'>): void {
      commit('ADD_USER', payload)
    },
    updateUser({ commit }: any, payload: User): void {
      commit('UPDATE_USER', payload)
    },
    deleteUser({ commit }: any, userId: string): void {
      commit('DELETE_USER', userId)
    }
  }
}
