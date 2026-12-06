import VerifyView, { type VerifyData } from './VerifyView';

const CRED_URL = process.env.CREDENTIALS_SERVICE_URL ?? 'http://localhost:4007';

interface OpenBadge {
  name:    string;
  issuer:  { name: string; id: string };
  issuedOn: string;
  credentialSubject: {
    achievement: {
      name:        string;
      description: string;
    };
  };
}

interface CredentialPayload {
  id:            string;
  issuedAt:      string;
  recipientName: string;
  credential:    OpenBadge;
}

async function fetchCredential(id: string): Promise<CredentialPayload | null> {
  try {
    const res = await fetch(`${CRED_URL}/credentials/${id}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

// El fetch al servicio sigue en el servidor; la vista (textos ES/EN, idioma y tema) es de cliente.
export default async function VerifyPage({ params }: { params: { id: string } }) {
  const payload = await fetchCredential(params.id);
  const data: VerifyData | null = payload && {
    recipientName: payload.recipientName,
    courseName:    payload.credential.credentialSubject.achievement.name,
    issuerName:    payload.credential.issuer.name,
    issuedAt:      payload.issuedAt,
  };
  return <VerifyView id={params.id} data={data} />;
}
