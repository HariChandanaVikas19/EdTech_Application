import { RouterProvider } from "react-router-dom";
import "./App.css";
import "./animations.css";
import { Toaster } from "react-hot-toast";
import { routing } from './router/Router';

const App = () => {
  return (
    <>
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 4000,
          style: {
            background: "#fff",
            color: "#333",
          },
          success: {
            iconTheme: {
              primary: "green",
              secondary: "#fff",
            },
          },
        }}
      />
      <RouterProvider router={routing} />
    </>
  );
};

export default App;
//! View : What it contains: HTML, CSS, templating code (like in React, Angular, or server-side templates) - Presentation layer