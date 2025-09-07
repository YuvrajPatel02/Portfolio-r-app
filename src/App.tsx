import { Route, Routes } from "react-router-dom";

import { DefaultLayout } from "@/layouts/DefaultLayout";
import { HomePage } from "@/pages/home/HomePage";
import AboutPage from "@/pages/home/AboutMe";
import { IndexPage } from "@/pages/IndexPage";
import { ExperiencePage } from "./pages/ExperiencePage";

export const App = () => {
  return (
    <DefaultLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/index" element={<IndexPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </DefaultLayout>
  );
};

export default App;
