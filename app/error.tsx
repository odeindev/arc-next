'use client';

import ErrorPage from '../shared/ui/error-section';

export const ServerErrorPage = () => (
  <ErrorPage 
    code="500"
    title="Внутренняя ошибка сервера."
    description="Что-то пошло не так. Пожалуйста, попробуйте позже."
    buttonColor="amber"
    decorationColors={{
      primary: 'bg-warning-deep',
      secondary: 'bg-primary-deep'
    }}
    decorationGradient="from-primary-hover to-warning-strong"
  />
);
  
  export default ServerErrorPage;
