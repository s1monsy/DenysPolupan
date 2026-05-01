import Script from "next/script";

// Runs before hydration to apply saved theme and prevent flash of wrong theme.
export function ThemeScript() {
  return (
    <Script
      id="theme-init"
      strategy="beforeInteractive"
      dangerouslySetInnerHTML={{
        __html: `document.documentElement.classList.add('no-transition');if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark');requestAnimationFrame(()=>requestAnimationFrame(()=>document.documentElement.classList.remove('no-transition')));`,
      }}
    />
  );
}
