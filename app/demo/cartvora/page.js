// Full-screen CartVora demo. The address bar stays on this site's domain.
export const metadata = { title: "E-commerce demo", robots: { index: false } };

export default function CartvoraDemo() {
  return (
    <iframe
      src="https://cartvora.vercel.app/"
      title="E-commerce store demo"
      className="fixed inset-0 z-[9999] h-[100dvh] w-full border-0 bg-white"
    />
  );
}
