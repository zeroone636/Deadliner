import { useEffect, useState } from "react";
import { api } from "./axios";

export function useApiList(path, field) {
  const [state, setState] = useState({ items: [], loading: true, error: "" });

  useEffect(() => {
    const controller = new AbortController();
    api
      .get(path, { signal: controller.signal })
      .then(({ data }) => {
        if (!controller.signal.aborted) {
          setState({ items: data[field], loading: false, error: "" });
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setState({
            items: [],
            loading: false,
            error: err.response?.data?.message ?? "Ошибка загрузки данных",
          });
        }
      });
    return () => controller.abort();
  }, [path, field]);

  const setItems = (change) => {
    setState((prev) => ({ ...prev, items: change(prev.items) }));
  };

  return { ...state, setItems };
}
