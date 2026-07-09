// TypeScript auth utility library (build variant 5)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-auth-token-123'

export interface AuthOptions {
  name: string
  notes?: any // 'any' weakens typing (smell)
}

export function createAuth(opts: AuthOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
