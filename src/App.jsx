import './i18n/config'; // Importante para cargar la config
import { useTranslation } from 'react-i18next';
import LanguageSelector from './components/LanguageSelector';
import RegistrationForm from './components/RegistrationForm';

function App() {
  const { t } = useTranslation();

  return (
    <div style={{ padding: '40px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h1>{t('welcome')}</h1>
        <LanguageSelector />
      </header>
      <main>
        <h2>{t('form_title')}</h2>
        <RegistrationForm />
      </main>
    </div>
  );
}

export default App;