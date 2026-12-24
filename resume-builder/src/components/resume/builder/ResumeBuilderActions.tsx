
interface Props {
    isSaving: boolean;
    saveError: string | null;
}

export default function ResumeBuilderActions({
    isSaving,
    saveError,
}: Props) {
    return (
        <div className="flex flex-col items-end gap-3 pb-10">

            {saveError && (
                <p className="text-sm text-red-500">
                    {saveError}
                </p>
            )}

            <button
                type="submit"
                disabled={isSaving}
                className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isSaving ? "Saving..." : "Save Resume"}
            </button>

        </div>
    );
}
