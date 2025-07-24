import { ThemeProvider } from '@/components/noto/ThemeProvider'
import { NotoApp } from '@/components/noto/NotoApp'

const Index = () => {
  return (
    <ThemeProvider>
      <NotoApp />
    </ThemeProvider>
  );
};

export default Index;
