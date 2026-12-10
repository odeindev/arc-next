import ErrorPage from '../shared/ui/error-section';

export const NotFoundPage = () => (
  <ErrorPage 
    code="404"
    title="Ой! Мы не нашли такой страницы."
    description="Возможно, она была перемещена или удалена."
    buttonColor="purple"
    backgroundGradient="from-surface-deep via-surface to-surface-deep"
    decorationColors={{
      primary: 'bg-alt-deep',
      secondary: 'bg-alt-2-deep'
    }}
    decorationGradient="from-alt to-alt-2"
  />
);

export default NotFoundPage;
