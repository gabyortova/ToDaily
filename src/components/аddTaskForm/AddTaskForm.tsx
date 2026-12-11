import { useState } from "react";
import { DEFAULT_BG_COLOR, DEFAULT_TEXT_COLOR, INVALID_BG_HEX_MESSAGE, INVALID_TEXT_HEX_MESSAGE } from "../../constants/taskFormConstants";
import type { AddTaskOptions } from "../../types/todoTypes";
import { getHexError, isValidHex } from "../../utils/taskFormHelpers";
import { useTasks } from "../../hooks/useTasks";
import "./AddTaskForm.scss";

interface AddTaskFormProps {
    defaultListId?: string;
    defaultDate?: string;
}

interface TouchedFields {
    startTime?: boolean;
    endTime?: boolean;
}

interface FormErrors {
    name?: string;
    time?: string;
    bgColor?: string;
    textColor?: string;
}

const AddTaskForm = ({ defaultListId, defaultDate }: AddTaskFormProps) => {
    const { addTask } = useTasks();
    const [showMoreOptions, setShowMoreOptions] = useState(false);

    const [touched, setTouched] = useState<TouchedFields>({});
    const [errors, setErrors] = useState<FormErrors>({});

    const [bgColor, setBgColor] = useState(DEFAULT_BG_COLOR);
    const [textColor, setTextColor] = useState(DEFAULT_TEXT_COLOR);

    const hasErrors = Boolean(
        errors.name || errors.time || errors.bgColor || errors.textColor
    );

    const submitHandler = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const name = String(formData.get("name") ?? "").trim();
        const startTime = String(formData.get("startTime") ?? "").trim();
        const endTime = String(formData.get("endTime") ?? "").trim();

        const trimmedBg = bgColor.trim();
        const trimmedText = textColor.trim();

        const backgroundColor = isValidHex(trimmedBg) ? trimmedBg : undefined;
        const resolvedTextColor = isValidHex(trimmedText) ? trimmedText : undefined;

        const nextErrors: FormErrors = {};

        if (!name) {
            nextErrors.name = "Task name is required.";
        }

        if (startTime && endTime && startTime > endTime) {
            setTouched((prev) => ({ ...prev, startTime: true, endTime: true }));
            nextErrors.time = "Start time must be before end time.";
        }

        // Validate non-empty color values before submitting
        if (trimmedBg && !backgroundColor) {
            nextErrors.bgColor = INVALID_BG_HEX_MESSAGE;
        }

        if (trimmedText && !resolvedTextColor) {
            nextErrors.textColor = INVALID_TEXT_HEX_MESSAGE;
        }

        if (Object.keys(nextErrors).length > 0) {
            setErrors((prev) => ({ ...prev, ...nextErrors }));
            return;
        }

        const description = String(formData.get("description") ?? "").trim();

        const rawDate = String(formData.get("date") ?? "").trim();
        const resolvedDate = rawDate || defaultDate || undefined;

        const baseOptions = {
            backgroundColor,
            textColor: resolvedTextColor,
            listIds: defaultListId ? [defaultListId] : [],
        };

        const options: AddTaskOptions = resolvedDate
            ? {
                ...baseOptions,
                date: resolvedDate,
                startTime: startTime || undefined,
                endTime: endTime || undefined,
            }
            : baseOptions;

        addTask(name, description, options);

        e.currentTarget.reset();

        setErrors({});
        setTouched({});
        setBgColor(DEFAULT_BG_COLOR);
        setTextColor(DEFAULT_TEXT_COLOR);
    };

    const handleNameChange = () => {
        if (errors.name) {
            setErrors((prev) => ({ ...prev, name: undefined }));
        }
    };

    const handleTimeBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const { name } = e.target;
        const form = e.currentTarget.form;

        setTouched((prev) => ({ ...prev, [name]: true }));

        if (form) {
            const formData = new FormData(form);
            const startTime = String(formData.get("startTime") ?? "").trim();
            const endTime = String(formData.get("endTime") ?? "").trim();

            setErrors((prev) => ({
                ...prev,
                time:
                    startTime && endTime && startTime > endTime
                        ? "Start time must be before end time."
                        : undefined,
            }));
        }
    };

    const handleBgChange = (value: string) => {
        setBgColor(value);

        if (errors.bgColor && !getHexError(value, INVALID_BG_HEX_MESSAGE)) {
            setErrors((prev) => ({ ...prev, bgColor: undefined }));
        }
    };

    const handleTextChange = (value: string) => {
        setTextColor(value);
        if (errors.textColor && !getHexError(value, INVALID_TEXT_HEX_MESSAGE)) {
            setErrors((prev) => ({ ...prev, textColor: undefined }));
        }
    };

    const handleColorBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const field = e.currentTarget.dataset.field as "bgColor" | "textColor" | undefined;

        if (!field) return;

        const message =
            field === "bgColor"
                ? INVALID_BG_HEX_MESSAGE
                : INVALID_TEXT_HEX_MESSAGE;

        // Validate the hex value when the user leaves the color text field
        setErrors((prev) => ({
            ...prev,
            [field]: getHexError(e.target.value, message),
        }));
    };

    const showNameError = Boolean(errors.name);
    const showTimeError = Boolean(
        (touched.startTime || touched.endTime) && errors.time
    );

    return (
        <form onSubmit={submitHandler} className="add-task-form" noValidate>
            <div className="main-row">
                <input
                    type="text"
                    id="name"
                    name="name"
                    className={`task-name-input ${showNameError ? "is-invalid" : ""}`}
                    placeholder="Add a new task..."
                    onChange={handleNameChange}
                />

                <button
                    type="button"
                    className="more-options-btn"
                    onClick={() => setShowMoreOptions((prev) => !prev)}
                    aria-expanded={showMoreOptions}
                >
                    •••
                </button>

                <button
                    type="submit"
                    className="submit-btn"
                    disabled={hasErrors}
                >
                    Add
                </button>
            </div>
            {showNameError && <span className="error-text">{errors.name}</span>}

            <div className="sub-row">
                <div className="field-inline">
                    <label htmlFor="date">Date</label>
                    <input
                        type="date"
                        id="date"
                        name="date"
                        defaultValue={defaultDate}
                    />
                </div>

                <div className="field-inline">
                    <label htmlFor="startTime">Start</label>
                    <input
                        type="time"
                        id="startTime"
                        name="startTime"
                        onBlur={handleTimeBlur}
                    />
                </div>

                <div className="field-inline">
                    <label htmlFor="endTime">End</label>
                    <input
                        type="time"
                        id="endTime"
                        name="endTime"
                        onBlur={handleTimeBlur}
                    />
                </div>
            </div>
            {showTimeError && <span className="error-text">{errors.time}</span>}

            {showMoreOptions && (
                <div className="extra-options">
                    <div className="field-group">
                        <label htmlFor="description">Description</label>
                        <input
                            type="text"
                            id="description"
                            name="description"
                            placeholder="Description (optional)"
                        />
                    </div>

                    <div className="color-row">
                        <div className="field-group">
                            <label htmlFor="backgroundColor">Background color</label>
                            <div className="color-picker-field">
                                <input
                                    type="color"
                                    id="backgroundColor"
                                    name="backgroundColor"
                                    className={errors.bgColor ? "is-invalid" : ""}
                                    value={isValidHex(bgColor) ? bgColor : DEFAULT_BG_COLOR}
                                    onChange={(e) => handleBgChange(e.target.value)}
                                />
                                <input
                                    type="text"
                                    data-field="bgColor"
                                    aria-label="Background color hex"
                                    className={errors.bgColor ? "is-invalid" : ""}
                                    placeholder={DEFAULT_BG_COLOR}
                                    value={bgColor}
                                    onChange={(e) => handleBgChange(e.target.value)}
                                    onBlur={handleColorBlur}
                                />
                            </div>
                            {errors.bgColor && (
                                <span className="error-text">{errors.bgColor}</span>
                            )}
                        </div>

                        <div className="field-group">
                            <label htmlFor="textColor">Text color</label>
                            <div className="color-picker-field">
                                <input
                                    type="color"
                                    id="textColor"
                                    name="textColor"
                                    className={errors.textColor ? "is-invalid" : ""}
                                    value={
                                        isValidHex(textColor)
                                            ? textColor
                                            : DEFAULT_TEXT_COLOR
                                    }
                                    onChange={(e) => handleTextChange(e.target.value)}
                                />
                                <input
                                    type="text"
                                    aria-label="Text color hex"
                                    data-field="textColor"
                                    className={errors.textColor ? "is-invalid" : ""}
                                    placeholder={DEFAULT_TEXT_COLOR}
                                    value={textColor}
                                    onChange={(e) => handleTextChange(e.target.value)}
                                    onBlur={handleColorBlur}
                                />
                            </div>
                            {errors.textColor && (
                                <span className="error-text">{errors.textColor}</span>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </form>
    );
};

export default AddTaskForm;