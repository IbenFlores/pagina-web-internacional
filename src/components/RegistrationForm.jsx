import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

const RegistrationForm = () => {
  const { t } = useTranslation();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const phoneRegex = /^9\d{8}$/;

  const onSubmit = (data) => console.log("Datos válidos:", data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      
      <label>{t('label_email')}</label>
      <input {...register("email", { pattern: emailRegex })} />
      {errors.email && <span style={{color: 'red'}}>{t('error_email')}</span>}

      <label>{t('label_phone')}</label>
      <input {...register("phone", { pattern: phoneRegex })} />
      {errors.phone && <span style={{color: 'red'}}>{t('error_phone')}</span>}

      <button type="submit">{t('submit')}</button>
    </form>
  );
};

export default RegistrationForm;