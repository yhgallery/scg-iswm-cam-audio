import React from 'react';
import { AudioProvider } from './context/AudioContext';
import { useRouter } from './hooks/useRouter';
import { HomeView } from './views/HomeView';
import { TranscriptView } from './views/TranscriptView';
import { SummaryView } from './views/SummaryView';

function AppShell() {
  const { route, navigate } = useRouter();

  if (route.view === 'transcript') {
    return (
      <TranscriptView
        trackId={route.id}
        onBack={() => navigate('/')}
        onGoHome={() => navigate('/')}
      />
    );
  }

  if (route.view === 'summary') {
    return (
      <SummaryView
        onBack={() => navigate('/')}
        onGoHome={() => navigate('/')}
        onOpenTranscript={(id) => navigate(`/transcript/${id}`)}
      />
    );
  }

  return (
    <HomeView
      onOpenTranscript={(id) => navigate(`/transcript/${id}`)}
      onOpenSummary={() => navigate('/summary')}
    />
  );
}

export default function App() {
  return (
    <AudioProvider>
      <AppShell />
    </AudioProvider>
  );
}
