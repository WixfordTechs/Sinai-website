// Official company logo, used on the login page and customer portal.
export default function Brand() {
  return (
    <a href="/" className="brand" aria-label="Sinai CargoWave home">
      <span className="logo-crop"><img src="/images/silogo.jpeg" alt="Sinai CargoWave" width={1024} height={1024} /></span>
    </a>
  );
}
