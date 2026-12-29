import { useId } from 'react'

type Props = Omit<React.ComponentProps<'input'>, 'id'> & { label: string; hint?: string; multiline?: boolean }

export function Field({ label, hint, multiline, className = '', ...input }: Props) {
  const id = useId()
  const shared = { id, className: 'field', 'aria-describedby': hint ? `${id}-hint` : undefined }
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label} {!input.required && <span className="font-normal text-gray-500">(optional)</span>}
      </label>
      {multiline ? (
        <textarea rows={3} {...(input as React.ComponentProps<'textarea'>)} {...shared} />
      ) : (
        <input {...input} {...shared} />
      )}
      {hint && <p id={`${id}-hint`} className="mt-1 text-sm text-gray-600">{hint}</p>}
    </div>
  )
}

export function FormError({ message }: { message: string }) {
  return (
    <div role="alert">
      {message && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">{message}</p>}
    </div>
  )
}
