export function ArrowLink({ children, href = '#', className }) {
  console.log(children)
  return (
    <a className={className} href={href}>
      <span>{children}</span>
      <img src="/icons/arrow-right.svg" alt="" />
    </a>
  )
}
