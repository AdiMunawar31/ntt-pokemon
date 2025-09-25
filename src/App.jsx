import { BrowserRouter } from "react-router-dom";
import { Suspense } from "react";
import MainLayout from "./layouts/MainLayout";
import Router from "./routes";
import Loading from "./components/Loading";

const App = () => {
  return (
    <BrowserRouter>
      <MainLayout>
        <Suspense
          fallback={
            <div className="p-6 text-center">
              <Loading />
            </div>
          }
        >
          <Router />
        </Suspense>
      </MainLayout>
    </BrowserRouter>
  );
};

export default App;
