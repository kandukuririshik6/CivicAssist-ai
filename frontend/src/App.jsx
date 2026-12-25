import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ChatProvider } from "./context/ChatContext.jsx";
import { UI_COPY } from "./data/content.js";
import { PAGES_COPY } from "./data/pagesContent.js";
import AppLayout from "./layouts/AppLayout.jsx";
import AssistantPage from "./pages/AssistantPage.jsx";
import FormGuidePage from "./pages/FormGuidePage.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import ResourcesPage from "./pages/ResourcesPage.jsx";
import SchemesPage from "./pages/SchemesPage.jsx";

function App() {
  const [language, setLanguage] = useState("en");
  const [activeModalKey, setActiveModalKey] = useState(null);
  const [selectedScheme, setSelectedScheme] = useState(null);

  const copy = UI_COPY[language];
  const pagesCopy = PAGES_COPY[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const handleCloseModal = () => {
    setActiveModalKey(null);
    setSelectedScheme(null);
  };

  return (
    <BrowserRouter>
      <ChatProvider siteLanguage={language}>
        <Routes>
          <Route
            element={
              <AppLayout
                copy={copy}
                language={language}
                onLanguageChange={setLanguage}
                activeModalKey={activeModalKey}
                onOpenModal={setActiveModalKey}
                selectedScheme={selectedScheme}
                onCloseModal={handleCloseModal}
              />
            }
          >
            <Route index element={<HomePage copy={copy} pagesCopy={pagesCopy} />} />
            <Route
              path="schemes"
              element={
                <SchemesPage
                  copy={copy}
                  pagesCopy={pagesCopy}
                  onSelectScheme={setSelectedScheme}
                />
              }
            />
            <Route
              path="assistant"
              element={<AssistantPage copy={copy} pagesCopy={pagesCopy} />}
            />
            <Route
              path="form-guide"
              element={<FormGuidePage pagesCopy={pagesCopy} />}
            />
            <Route
              path="resources"
              element={
                <ResourcesPage
                  pagesCopy={pagesCopy}
                  onOpenModal={setActiveModalKey}
                />
              }
            />
            <Route path="*" element={<NotFoundPage pagesCopy={pagesCopy} />} />
          </Route>
        </Routes>
      </ChatProvider>
    </BrowserRouter>
  );
}

export default App;
