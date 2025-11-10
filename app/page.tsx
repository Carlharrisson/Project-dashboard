import Sidebar from '@/components/Sidebar';
import TopNav from '@/components/TopNav';
import ProjectOverview from '@/components/ProjectOverview';
import { NavigationProvider } from '@/contexts/NavigationContext';

export default function Home() {
  return (
    <NavigationProvider>
      <div className="flex min-h-screen bg-white">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <TopNav />
          <main className="flex-1 bg-white">
            <ProjectOverview />
          </main>
        </div>
        </div>
    </NavigationProvider>
  );
}
