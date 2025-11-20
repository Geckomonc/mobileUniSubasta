// hooks/useGoogleAuth.js
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { API_URL } from "../constants/api";
import { auth } from "../firebaseConfig";
import { useAuthStore } from "../store/authStore";

export function useGoogleAuth() {
  const { setToken, setUser, setLoading } = useAuthStore();

  const promptAsync = async () => {
    try {
      setLoading(true);

      // 1. Login con Google vía Firebase (solo Web)
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);

      const firebaseUser = result.user;

      // 2. Obtener ID TOKEN de Firebase (este sí lo acepta tu backend)
      const firebaseIdToken = await firebaseUser.getIdToken();

      // 3. Guardar token en el store
      await setToken(firebaseIdToken);

      // 4. Consultar tu backend desplegado
      const res = await fetch(`${API_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${firebaseIdToken}`,
        },
      });

      if (!res.ok) {
        console.log("Error desde backend:", await res.text());
        return;
      }

      const userData = await res.json();
      await setUser(userData);
    } catch (err) {
      console.log("Error en login con Google/Firebase:", err);
    } finally {
      setLoading(false);
    }
  };

  return {
    request: true,     // siempre habilitado
    promptAsync,
  };
}


