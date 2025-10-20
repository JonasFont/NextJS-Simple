//importa o CSS global do app
import "./global.css";
//provider conecta a store Redux ao React
import { Provider } from "react-redux";
//importa o store que criamos
import { store } from "@/store/store";
//importa Header global
import Header from "@/components/Header"
//metadata (Next usa isso para o head / SEO basico)
export const metadata = {
  title: "Login com Redux + SessionStore",
  description: "Sistema de login simples com persistencia local"
};

//RotaLayout é o  layout global do NExt (envolve todas as paginas
export default function RootLayout({ children }){
  return(
    <html>
      <body>
        <Provider store={store}>
          <header>
            {children}
          </header>
        </Provider>
      </body>
    </html>
  );
}