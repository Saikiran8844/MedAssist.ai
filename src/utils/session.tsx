export function getSession() {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split(".")[1]))
      const isExpired = payload.exp * 1000 < Date.now();
      if (isExpired) {
        return null;
      }
      return token;
    } catch (e) {
      return null;
    }
  }
  return null;
}
