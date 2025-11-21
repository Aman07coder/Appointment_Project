export const validate = (form,SetError) => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.surname.trim()) newErrors.surname = "Surname is required.";
    if (!form.Sex) newErrors.Sex = "Please select a gender.";
    if (new Date().getFullYear() - new Date(form.DateOfBirth).getFullYear() < 18) {
        newErrors.DateOfBirth = "You must be at least 18 years old.";
    }
    if (!form.suggestion.length) newErrors.suggestion = "Please select at least one area of suggestion.";
    SetError(newErrors);
    return Object.keys(newErrors).length === 0;
}