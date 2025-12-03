/**
 * Formats a date-time string into a specific format.
 *
 * @param {Object} options - Formatting options.
 * @param {string} options.date - The ISO 8601 date-time string to be formatted (e.g., "2024-12-26T10:13:37.106998").
 * @param {boolean} [options.displayTime=false] - Whether to include the time. Defaults to false.
 * @param {boolean} [options.useUTC=false] - Whether to format the date in UTC. Defaults to false.
 * @param {boolean} [options.timeFirst=false] - Whether to place time before the date. Defaults to false.
 * @param {string} [options.format="YYYY-MM-DD"] - Desired date format (e.g., "DD-MM-YYYY", "MM/DD/YYYY").
 * @returns {string} - The formatted date string.
 */
export const formatDateTime = ({
  date,
  displayTime = false,
  useUTC = false,
  timeFirst = false,
  format = "DD.MM.YYYY",
}: {
  date: string;
  displayTime?: boolean;
  useUTC?: boolean;
  timeFirst?: boolean;
  format?: string;
}): string => {
  const dt = new Date(date);

  const year = useUTC ? dt.getUTCFullYear() : dt.getFullYear();
  const month = (useUTC ? dt.getUTCMonth() : dt.getMonth()) + 1;
  const day = useUTC ? dt.getUTCDate() : dt.getDate();

  const formatDate = (format: string): string => {
    return format
      .replace("YYYY", String(year))
      .replace("MM", String(month).padStart(2, "0"))
      .replace("DD", String(day).padStart(2, "0"));
  };

  const datePart = formatDate(format);

  if (displayTime) {
    const hours = useUTC ? dt.getUTCHours() : dt.getHours();
    const minutes = useUTC ? dt.getUTCMinutes() : dt.getMinutes();
    const seconds = useUTC ? dt.getUTCSeconds() : dt.getSeconds();

    const timePart = `${String(hours).padStart(2, "0")}:${String(
      minutes
    ).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    return timeFirst ? `${timePart} ${datePart}` : `${datePart} ${timePart}`;
  }

  return datePart;
};
