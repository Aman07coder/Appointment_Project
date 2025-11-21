export const validate=(form,SetError)=>{
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.surname.trim()) newErrors.surname = "Surname is required.";
    if (!form.Sex) newErrors.Sex = "Please select a gender.";
    if (!form.DateOfBirth) newErrors.DateOfBirth = "Date of birth is required.";
    if (!form.description.trim()) newErrors.description = "description is required.";
    if (new Date().getFullYear() - new Date(form.DateOfBirth).getFullYear() < 18) {
      newErrors.DateOfBirth = "You must be at least 18 years old.";
    }
    if (!form.WorkAddress.trim()) newErrors.WorkAddress = "Work address is required.";
    if (!form.expertise.length) newErrors.expertise = "Please select at least one area of expertise.";
    if(!form.experience || form.experience>50 || form.experience<0) newErrors.experience="you must enter a valid experience"
    if(!form.Milestone.trim()) newErrors.Milestone="Milestone is required."
    if (!form.Degree.trim()) newErrors.Degree = "Degree is required.";
    if (!form.University.trim()) newErrors.University = "University is required.";
    if (!form.YearOfGraduation ||  form.YearOfGraduation < 1900 || form.YearOfGraduation > new Date().getFullYear()) {
      newErrors.YearOfGraduation = "Enter a valid graduation year.";
    }
    SetError(newErrors);
    return Object.keys(newErrors).length === 0;
  }