export function EmptyState({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="page flex flex-col items-center py-16 text-center">
      <h1 className="text-3xl">{title}</h1>
      <p className="mt-2 mb-6 max-w-md text-gray-600">{text}</p>
      {children}
    </div>
  )
}
