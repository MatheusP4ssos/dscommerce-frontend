import { useEffect, useState } from 'react'
import { describeError } from './errors'

type Snapshot<T> = {
  key: string
  data: T
  error: string | null
}

export function useAsync<T>(key: string, load: () => Promise<T>) {
  const [snapshot, setSnapshot] = useState<Snapshot<T> | null>(null)

  useEffect(() => {
    let active = true

    load()
      .then((data) => {
        if (active) {
          setSnapshot({ key, data, error: null })
        }
      })
      .catch((cause: unknown) => {
        if (active) {
          setSnapshot({ key, data: null as T, error: describeError(cause) })
        }
      })

    return () => {
      active = false
    }
  }, [key, load])

  if (!snapshot || snapshot.key !== key) {
    return { data: null, error: null, loading: true }
  }

  return { data: snapshot.data, error: snapshot.error, loading: false }
}
