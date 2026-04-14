import { useTranslation } from 'react-i18next';

const LanguageSelector = () => {
  const { i18n } = useTranslation();

  return (
    <select onChange={(e) => i18n.changeLanguage(e.target.value)} defaultValue={i18n.language}>
      <option value="es">Español 🇪🇸</option>
      <option value="en">English 🇺🇸</option>
    </select>
  );
};

export default LanguageSelector;