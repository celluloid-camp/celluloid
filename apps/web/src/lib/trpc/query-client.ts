import {
  defaultShouldDehydrateQuery,
  MutationCache,
  QueryClient,
} from "@tanstack/react-query";
import superjson from "superjson";

export function makeQueryClient() {
  const queryClient = new QueryClient({
    mutationCache: new MutationCache({
      onError: (error) => {
        console.error(error.message);
      },
      onSuccess: () => {
        queryClient.invalidateQueries();
      },
    }),
    defaultOptions: {
      queries: {
        // 24 hours in the browser, to match the persisted cache. On the server a
        // client is created per request, and a finite gcTime starts a timer that
        // keeps it in memory until it fires. Infinity starts no timer.
        gcTime: typeof window === "undefined" ? Infinity : 1000 * 60 * 60 * 24,
        refetchOnWindowFocus: true,
        retry: 2,
      },
      dehydrate: {
        serializeData: superjson.serialize,
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) ||
          query.state.status === "pending",
      },
      hydrate: {
        deserializeData: superjson.deserialize,
      },
    },
  });
  return queryClient;
}
