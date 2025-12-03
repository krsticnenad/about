interface IOptions {
  format?: 'YYYY-MM-DD H:i:s' | 'DD-MM-YYYY H:i:s';
  withMiliseconds?: boolean;
}

/**
 * Class for handling and formatting date and time.
 *
 * Provides utilities to get the current date with optional formatting
 * and millisecond precision.
 *
 * @param {IOptions} [options] - Optional settings for date format and millisecond inclusion.
 */
export class DateTime {
  /** The current date object */
  public date: Date;

  /** Options for formatting the date */
  private options: IOptions;

  /**
   * Initializes a new DateTime instance with optional formatting options.
   *
   * @param {IOptions} [options] - Optional format and millisecond settings.
   */
  constructor(options?: IOptions) {
    this.date = new Date();
    this.options = options;
  }

  /**
   * Returns the current date as a Date object or a formatted string.
   *
   * The format can be specified in the options:
   * - 'YYYY-MM-DD H:i:s' (default)
   * - 'DD-MM-YYYY H:i:s'
   *
   * If `withMiliseconds` is true, the time will include milliseconds.
   *
   * @returns {Date | string} The current date in the requested format or as a Date object.
   */
  public getFullDate(): Date | string {
    let getDate: Date | string = this.date
      .toISOString()
      .replace('T', ' ')
      .replace('Z', '');
    let __date = getDate.split(' ')[0];
    let __time = !this.options?.withMiliseconds
      ? getDate.split(' ')[1].split('.')[0]
      : getDate.split(' ')[1];

    switch (this.options?.format) {
      case 'DD-MM-YYYY H:i:s':
        __date = getDate.split(' ')[0].split('-').reverse().join('-');
      case 'YYYY-MM-DD H:i:s':
        return `${__date} ${__time}`;
      default:
        return this.date;
    }
  }
}
