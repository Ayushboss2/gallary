import { PhotoGrid } from '@/components/gallery/PhotoGrid';

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="px-4 py-4">
          <h1 className="text-xl font-semibold tracking-tight">Photos</h1>
        </div>
      </header>
      
      <PhotoGrid />
    </main>
  );
};

export default Index;
