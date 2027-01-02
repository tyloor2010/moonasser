import { Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { lazyWithRetry as lazy } from "./lib/lazyWithRetry";
import Index from "./pages/Index";

const Designs = lazy(() => import("./pages/Designs"));
const Book = lazy(() => import("./pages/Book"));
const NotFound = lazy(() => import("./pages/NotFound"));

const Fallback = <div className="min-h-svh bg-background" />;

const App = () => (
  <BrowserRouter>
    <Suspense fallback={Fallback}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/designs" element={<Designs />} />
        <Route path="/book" element={<Book />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);

export default App;
