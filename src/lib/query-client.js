import { QueryClient, QueryCache, MutationCache } from '@tanstack/react-query';
import { toast } from 'sonner';
import { hasSessionToken, isUnauthorizedError, reportUnauthorized } from '@/lib/sessionGuard';

export const queryClientInstance = new QueryClient({
	// An expired session surfaces once, as a "sign in again" notice, instead of
	// as a page of failed requests.
	queryCache: new QueryCache({
		onError: (error) => reportUnauthorized(error),
	}),
	mutationCache: new MutationCache({
		onError: (error, _variables, _context, mutation) => {
			const signedOut = !hasSessionToken();
			reportUnauthorized(error);
			// A save that shows its own message handles it; every other failed
			// save gets this one instead of failing silently.
			if (mutation.options.onError || mutation.meta?.handlesError) return;
			toast.error(signedOut
				? 'Please sign in and try again.'
				: "That didn't go through. Please try again.");
		},
	}),
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: false,
			// One retry for transient failures; a 401 cannot succeed on a retry.
			retry: (failureCount, error) => failureCount < 1 && !isUnauthorizedError(error),
		},
	},
});