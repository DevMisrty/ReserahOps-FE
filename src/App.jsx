import './App.css'
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {BrowserRouter} from "react-router-dom";
import ResearchopsRoutes from "./routes/ResearchopsRoutes.jsx";
import {AuthContextProvider} from "./context/AuthProvider.jsx";
import {CaseFormProvider} from "./context/CaseFromContext.jsx";
import {ToastContainer} from "react-toastify";

function App() {
  // App file contains the code for Defining the
  //  -> Context Provider for Using UseContext hook,
  //  -> BrowserRoutes for Defining the Routes,
  //  -> QueryClient for using the @tanstack/react-query

  // We don't populate the definition code inside the main.jax file, we put everything inside the App.jsx file,
  // and leaving the main.jsx file as clean as possible.


  const client = new QueryClient();


  // usual order for Wrapping the tags is, in outer to inner formate
  // 1. BrowserRoutes
  // 2. QueryClientProvider
  // 3. ContextProvider
  // 4. components
  return(
      <BrowserRouter>
        <QueryClientProvider client={client}>
            <AuthContextProvider >
                <CaseFormProvider>
                    <ResearchopsRoutes />
                </CaseFormProvider>
            </AuthContextProvider>
        </QueryClientProvider>
      </BrowserRouter>
  )
}

export default App
