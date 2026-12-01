export default function LoadingScreen({ message = 'Cargando Aprende con Tan…' }: { message?: string }) {
  return (
    <div role="status" aria-live="polite" className="academy-loading">
      <img src={import.meta.env.BASE_URL + 'branding/banner.webp'} alt="Aprende con Tan — Tu espacio para aprender" width={960} height={540} fetchPriority="high" />
      <span className="academy-loading-spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}
