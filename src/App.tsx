/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { RootLayout } from "./components/layout/RootLayout";
import { 
  Home, 
  Heritage, 
  Services, 
  Menus, 
  Gallery, 
  ReviewsPage, 
  ContactPage 
} from "./pages";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="heritage" element={<Heritage />} />
          <Route path="services" element={<Services />} />
          <Route path="menus" element={<Menus />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="reviews" element={<ReviewsPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
