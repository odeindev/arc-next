import ErrorPage from '../shared/ui/error-section';

export const ForbiddenPage = () => (
  <ErrorPage 
    code="403"
    title="Доступ запрещен."
    description="У вас нет прав для доступа к этой странице."
    buttonColor="orange"
    decorationColors={{
      primary: 'bg-danger-deep',
      secondary: 'bg-danger-strong'
    }}
    decorationGradient="from-danger-strong to-danger-deep"
  />
);

export default ForbiddenPage;
