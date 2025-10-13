import "@/styles/globals.css";
import '../styles/home.css'
import '../styles/login.css'
import '../styles/signup.css'
import { FirebaseProvider } from "../../context/Firebase";

export default function App({ Component, pageProps }) {
  return (
    <FirebaseProvider>
      <Component {...pageProps} />
    </FirebaseProvider>
  );
}
