import { COUNTRIES } from '@/lib/countries';

export default function CountryOptions() {
  return <>{COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}</>;
}
