// Official company logo, used on the login page and customer portal.
export default function Brand() {
  return (
    <a href="/" className="brand" aria-label="Sinai Logistics home">
      <span className="logo-crop"><img src="/images/logo.jpeg" alt="Sinai Logistics" width={1344} height={756} /></span>
    </a>
  );
}
