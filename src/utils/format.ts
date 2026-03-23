export const formatDate = (iso: string) => {
  const formatter = new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
  })
  return formatter.format(new Date(iso))
}
