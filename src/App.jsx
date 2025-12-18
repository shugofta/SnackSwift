import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import ShopGrid from './pages/ShopGrid.jsx'
import ShopDetail from './pages/ShopDetail.jsx'
import Review from './pages/Review.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/shops" />} />
        <Route path="/shops" element={<ShopGrid />} />
        <Route path="/shops/:id" element={<ShopDetail />} />
        <Route path="/review" element={<Review />} />
      </Routes>
    </BrowserRouter>
  )
}
