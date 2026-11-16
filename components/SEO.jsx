import { useEffect } from "react";

export default function SEO({ title = "GranDestino Hotel" }) {
  useEffect(() => {
    document.title = title;
  }, [title]);
  return null;
}
