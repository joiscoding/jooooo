import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomeGallery } from './pages/HomeGallery';
import { LookDetail } from './pages/LookDetail';
import { AlbumsList } from './pages/AlbumsList';
import { AlbumDetail } from './pages/AlbumDetail';
import { Amazon2000Page } from './retro-amazon/Amazon2000Page';

function Lookbook() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomeGallery />} />
        <Route path="/look/:lookId" element={<LookDetail />} />
        <Route path="/albums" element={<AlbumsList />} />
        <Route path="/albums/:albumId" element={<AlbumDetail />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/amazon-2000" element={<Amazon2000Page />} />
      <Route path="*" element={<Lookbook />} />
    </Routes>
  );
}
