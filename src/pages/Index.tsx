import { ThemeProvider } from '@/components/noto/ThemeProvider'
import { NotoApp } from '@/components/noto/NotoApp'
import { DebugPanel } from '@/components/noto/DebugPanel'

const Index = () => {
  return (
    <ThemeProvider>
      <div className="h-screen flex">
        <div className="flex-1">
          <NotoApp />
        </div>
        <div className="w-80">
          <DebugPanel />
        </div>
      </div>
    </ThemeProvider>
  );
};

export default Index;
