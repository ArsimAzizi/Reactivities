import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import agent from "../api/agent";

const activitiesKey = ['activities'] as const;

// Stable fallback so consumers don't get a new array reference on every render while loading.
const noActivities: Activity[] = [];

/** Server-cached list of activities. Every caller shares a single request and cache entry. */
export function useActivities() {
    const { data, isPending, isFetching, error } = useQuery({
        queryKey: activitiesKey,
        queryFn: async ({ signal }) => {
            const response = await agent.get<Activity[]>('/activities', { signal });
            return response.data;
        },
    });

    return {
        activities: data ?? noActivities,
        isLoading: isPending,
        isRefreshing: isFetching && !isPending,
        error: error ? 'Could not load activities. Please try again later.' : null,
    };
}

/** Create / update / delete mutations. Each refreshes the activities list on success. */
export function useActivityMutations() {
    const queryClient = useQueryClient();
    const refreshActivities = () => queryClient.invalidateQueries({ queryKey: activitiesKey });

    const createActivity = useMutation({
        // The API responds with the id of the newly created activity.
        mutationFn: async (values: ActivityFormValues) => {
            const response = await agent.post<string>('/activities', values);
            return response.data;
        },
        onSuccess: refreshActivities,
    });

    const updateActivity = useMutation({
        mutationFn: async (activity: Activity) => {
            await agent.put('/activities', activity);
        },
        onSuccess: refreshActivities,
    });

    const deleteActivity = useMutation({
        mutationFn: async (id: string) => {
            await agent.delete(`/activities/${id}`);
        },
        onSuccess: refreshActivities,
    });

    return { createActivity, updateActivity, deleteActivity };
}
