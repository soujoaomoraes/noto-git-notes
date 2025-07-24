import { ThemeProvider } from '@/components/noto/ThemeProvider'
import { NewNotoApp } from '@/components/noto/NewNotoApp'

const Index = () => {
  return (
    <ThemeProvider>
      <NewNotoApp />
    </ThemeProvider>
  );
};

export default Index;
