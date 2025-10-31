export function FormatDate(
  date_string: string | undefined,
  separation: string
) {
  if (!date_string) {
    throw new TypeError("Date is undefined");
  }
  const date = new Date(date_string);
  return [date.getDate(), date.getMonth() + 1, date.getFullYear()].join(
    separation
  );
}
