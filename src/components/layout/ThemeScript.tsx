// Inline script that runs before hydration to apply saved theme.
// Prevents a flash of wrong theme on initial page load.
export function ThemeScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')`,
      }}
    />
  );
}
