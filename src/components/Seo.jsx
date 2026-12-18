import { useEffect } from "react";
import { applySeoMetadata } from "../data/seo";

export default function Seo({ page }) {
  useEffect(() => {
    applySeoMetadata(page);
  }, [page]);

  return null;
}
