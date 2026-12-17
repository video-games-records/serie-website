import type { AsyncData, UseFetchOptions } from '#app'
import type { FetchError } from 'ofetch'

const toArray = <H>(hooks: H | H[] | undefined): H[] => {
  if (!hooks) return []
  return Array.isArray(hooks) ? hooks : [hooks]
}

export function useFetchApi<T>(url: MaybeRefOrGetter<string>, options: UseFetchOptions<T> = {}) {
  const config = useRuntimeConfig()
  const { token, willTokenExpireSoon, refreshAuthToken, logout } = useAuth()

  // Ensure we refresh token if needed before the request
  const refreshTokenIfNeeded = async () => {
    if (token.value && willTokenExpireSoon()) {
      try {
        await refreshAuthToken()
      } catch (error) {
        console.error('Token refresh failed:', error)
        logout()
        throw error
      }
    }
  }

  const mergedOptions: UseFetchOptions<T> = {
    baseURL: config.public.apiBaseUrl,
    ...options,
    onRequest: [
      async ({ options: requestOptions }) => {
        // Refresh token if needed before request
        await refreshTokenIfNeeded()

        if (!requestOptions.headers.has('Content-Type')) {
          requestOptions.headers.set('Content-Type', 'application/json')
        }

        // Add Authorization header if we have a token
        if (token.value) {
          requestOptions.headers.set('Authorization', `Bearer ${token.value}`)
        }
      },
      // Then the hooks provided by the caller
      ...toArray(options.onRequest),
    ],
    onResponseError: [
      async ({ response }) => {
        // Handle 401 responses by refreshing token and retrying
        if (response.status === 401 && token.value) {
          try {
            await refreshAuthToken()
            // The retry will be handled automatically by the useLazyFetch refresh mechanism
          } catch (error) {
            console.error('Token refresh failed on 401:', error)
            logout()
            throw error
          }
        }
      },
      ...toArray(options.onResponseError),
    ],
  }

  // useLazyFetch cannot resolve its return type from an unbound generic: state it explicitly
  return useLazyFetch(url, mergedOptions as UseFetchOptions<unknown>) as AsyncData<T | undefined, FetchError | undefined>
}
