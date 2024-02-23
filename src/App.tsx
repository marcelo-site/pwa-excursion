import "./App.css";
import { AuthProvider } from "./contexts/AuthContexts";
import { ExcursionProvider } from "./contexts/ExcursionContext";

import { AppRoutes } from "./routes";
import { BrowserRouter } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <AuthProvider>
          <ExcursionProvider>
            <AppRoutes />
          </ExcursionProvider>
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
