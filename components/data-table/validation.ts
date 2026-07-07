// validation.ts

export function validateCell(columnId: string, value: string): string {
  switch (columnId) {
    case "code":
      if (!value.trim()) {
        return "Code is required";
      }

      if (value.length > 20) {
        return "Maximum 20 characters";
      }

      return "";

    case "title":
      if (!value.trim()) {
        return "Title is required";
      }

      if (value.length > 100) {
        return "Maximum 100 characters";
      }

      return "";

    case "category":
      if (!value.trim()) {
        return "Category is required";
      }

      return "";

    case "createdBy":
      if (!value.trim()) {
        return "Created By is required";
      }

      if (value.length > 50) {
        return "Maximum 50 characters";
      }

      return "";

    default:
      return "";
  }
}
