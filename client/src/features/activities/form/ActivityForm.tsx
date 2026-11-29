import { Alert, Box, Button, MenuItem, Paper, TextField, Typography } from "@mui/material";
import type { FormEvent } from "react";
import { categoryOptions } from "../../../lib/constants/categories";
import { toDateTimeLocalValue, toUtcIsoString } from "../../../lib/util/date";
import { useActivityMutations } from "../../../lib/hooks/useActivities";
import { getErrorMessages } from "../../../lib/api/errors";

type Props = {
    activity?: Activity;
    onCancel: () => void;
    /** Called with the saved activity's id once the server confirms the change. */
    onSubmitted: (id: string) => void;
};

const readFormValues = (form: HTMLFormElement): ActivityFormValues => {
    const formData = new FormData(form);
    const field = (name: keyof ActivityFormValues) => String(formData.get(name) ?? '').trim();

    return {
        title: field('title'),
        description: field('description'),
        category: field('category'),
        date: toUtcIsoString(field('date')),
        city: field('city'),
        venue: field('venue'),
    };
};

export default function ActivityForm({ activity, onCancel, onSubmitted }: Props) {
    const { createActivity, updateActivity } = useActivityMutations();
    const mutation = activity ? updateActivity : createActivity;

    // Keep an existing activity's category selectable even if it isn't one of the presets.
    const options = activity && !categoryOptions.some(o => o.value === activity.category)
        ? [...categoryOptions, { value: activity.category, label: activity.category }]
        : categoryOptions;

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const values = readFormValues(event.currentTarget);

        if (activity) {
            // Merge so fields not on the form (coordinates, isCancelled) are preserved.
            updateActivity.mutate({ ...activity, ...values }, { onSuccess: () => onSubmitted(activity.id) });
        } else {
            createActivity.mutate(values, { onSuccess: id => onSubmitted(id) });
        }
    };

    return (
        <Paper sx={{ borderRadius: 3, p: 3 }}>
            <Typography variant="h5" component="h2" gutterBottom color="primary">
                {activity ? 'Edit Activity' : 'Create Activity'}
            </Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {mutation.isError && (
                    <Alert severity="error">
                        {getErrorMessages(mutation.error, 'Could not save the activity. Please try again.')
                            .map(message => <div key={message}>{message}</div>)}
                    </Alert>
                )}
                <TextField name="title" label="Title" required fullWidth defaultValue={activity?.title} />
                <TextField name="description" label="Description" required fullWidth multiline rows={3}
                    defaultValue={activity?.description} />
                <TextField name="category" label="Category" required fullWidth select
                    defaultValue={activity?.category ?? ''}>
                    {options.map(option => (
                        <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
                    ))}
                </TextField>
                {/* New activities must be in the future (enforced by the API); edits may keep a past date. */}
                <TextField name="date" label="Date" required fullWidth type="datetime-local"
                    defaultValue={activity ? toDateTimeLocalValue(activity.date) : ''}
                    slotProps={{
                        inputLabel: { shrink: true },
                        htmlInput: activity ? undefined : { min: toDateTimeLocalValue() },
                    }} />
                <TextField name="city" label="City" required fullWidth defaultValue={activity?.city} />
                <TextField name="venue" label="Venue" required fullWidth defaultValue={activity?.venue} />
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                    <Button variant="contained" color="inherit" onClick={onCancel} disabled={mutation.isPending}>
                        Cancel
                    </Button>
                    <Button type="submit" variant="contained" color="success" loading={mutation.isPending}>
                        Submit
                    </Button>
                </Box>
            </Box>
        </Paper>
    )
}
