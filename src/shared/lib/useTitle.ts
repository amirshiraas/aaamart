import { useEffect } from 'react'

export function useTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | AAA Mart` : 'AAA Mart | Kitchen, home and car finds in Sri Lanka'
  }, [title])
}
